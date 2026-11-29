import assert from 'node:assert/strict'
import { execFile, spawnSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as vm from 'node:vm'
import { setTimeout as delay } from 'node:timers/promises'
import { promisify } from 'node:util'

const [mode, build] = process.argv.slice(2)
const origin = process.env.HOMEPAGE_ORIGIN
const apiOrigin = process.env.VITE_API_BASE_URL
const callback = process.env.VITE_WEB_AUTH_APP_REDIRECTS
const invoke = promisify(execFile)
const random = () => randomBytes(32).toString('base64url')
const route = '/zh-CN/login'
const auth = '/api/v1/auth/web'

async function request(url, { headers = {}, body, jar, expected = /^application\/json\b/ } = {}) {
  const args = ['--fail', '--silent', '--show-error', '--max-time', '12', '--write-out', '\n%{content_type}']
  if (jar) args.push('--cookie', jar, '--cookie-jar', jar)
  for (const [key, value] of Object.entries(headers)) args.push('--header', `${key}: ${value}`)
  if (body) args.push('--data-binary', body)
  const { stdout } = await invoke('curl', [...args, url], { maxBuffer: 4 * 1024 * 1024 })
  const end = stdout.lastIndexOf('\n')
  const type = stdout.slice(end + 1)
  assert.match(type, expected, 'Unexpected response content type')
  return new Response(stdout.slice(0, end), { headers: { 'Content-Type': type } })
}

export function assetPaths(html) {
  const assets = [...html.matchAll(/<script\b[^>]*\bsrc="(\/assets\/[\w.-]+\.js)"[^>]*>/g)].map(match => match[1])
  assert.ok(assets.length, 'Login HTML does not reference a built JavaScript asset')
  return assets
}

export function assetPath(html) {
  return assetPaths(html).at(-1)
}

// Keep the original browser modules intact, including lazy imports and import.meta.url.
export async function evaluateModules(entry, context, read) {
  const modules = new Map()
  const imports = new Set()
  const getModule = (url) => {
    if (!modules.has(url)) modules.set(url, (async () => new vm.SourceTextModule(await read(url), {
      context,
      identifier: url,
      initializeImportMeta(meta) { meta.url = url },
      importModuleDynamically(specifier, parent) {
        const pending = (async () => {
          const module = await getModule(new URL(specifier, parent.identifier).href)
          if (module.status === 'unlinked') await module.link(link)
          if (module.status === 'linked') await module.evaluate()
          return module
        })()
        imports.add(pending)
        pending.then(() => imports.delete(pending), () => imports.delete(pending))
        return pending
      },
    }))())
    return modules.get(url)
  }
  const link = (specifier, parent) => getModule(new URL(specifier, parent.identifier).href)
  for (const url of Array.isArray(entry) ? entry : [entry]) {
    const main = await getModule(url)
    if (main.status === 'unlinked') await main.link(link)
    if (main.status === 'linked') await main.evaluate()
  }
  return {
    async settle() {
      do {
        await Promise.all([...imports])
        // Allow import().then handlers and React effects to finish before closing the DOM.
        await delay(0)
      } while (imports.size)
    },
  }
}

export function builtAssets(directory, publicOrigin, live, download = request) {
  const files = new Map()
  const load = (url) => {
    const target = new URL(url, publicOrigin)
    assert.ok(target.origin === publicOrigin && /^(?:\/assets\/[\w.-]+\.(js|css)|\/fonts\/fonts\.css)$/.test(target.pathname), 'Unexpected built asset URL')
    const path = target.pathname
    if (!files.has(path)) files.set(path, (async () => {
      const expected = await readFile(join(directory, 'dist', path), 'utf8')
      if (live) {
        const type = path.endsWith('.js') ? /^(?:application|text)\/javascript\b/ : /^text\/css\b/
        const served = await (await download(publicOrigin + path, { expected: type })).text()
        assert.equal(served, expected, `Online asset does not match the verified build: ${path}`)
      }
      return expected
    })())
    return files.get(path)
  }
  return { load, async contains(text) { return (await Promise.all(files.values())).some(source => source.includes(text)) } }
}

async function macTransaction() {
  const response = await request(`${apiOrigin}/api/v1/auth/app/transactions`, {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: 'typeflux-macos', redirect_uri: callback, state: random(),
      code_challenge: createHash('sha256').update(random()).digest('base64url'), code_challenge_method: 'S256' }),
  })
  const { code, data } = await response.json()
  assert.equal(code, 'OK', 'API could not create a Mac sign-in transaction')
  assert.match(data.transaction_id, /^[A-Za-z0-9_-]{43}$/)
  const expected = new URL('/login', origin)
  expected.searchParams.set('transaction', data.transaction_id)
  assert.ok(data.login_url === expected.href, 'API did not return the production login URL')
  return data.transaction_id
}

async function renderSignIn(html, assets, jar, transaction) {
  const { JSDOM, ResourceLoader } = createRequire(join(build, 'package.json'))('jsdom')
  let assetFailure
  class BuiltResources extends ResourceLoader {
    fetch(url) {
      return assets.load(url).then(source => Buffer.from(source)).catch(error => {
        assetFailure = error
        throw error
      })
    }
  }
  const url = new URL(route, origin)
  if (transaction) url.searchParams.set('transaction', transaction)
  const dom = new JSDOM(html, { url, runScripts: 'outside-only', resources: new BuiltResources(), pretendToBeVisual: true })
  const { window } = dom
  const requests = new Set()
  let failure
  let runtime
  try {
    Object.assign(window, { TextEncoder, TextDecoder, AbortController })
    window.fetch = async (input, { headers, body } = {}) => {
      const target = new URL(input, origin)
      if (target.origin === origin && target.pathname.startsWith('/assets/')) {
        return new Response(await assets.load(target.href), { headers: { 'Content-Type': target.pathname.endsWith('.css') ? 'text/css' : 'application/javascript' } })
      }
      assert.ok(target.origin === origin && target.pathname.startsWith(`${auth}/`), 'Unexpected sign-in API origin or path')
      try {
        const response = await request(target.href, { headers: { ...headers, Origin: origin, 'Sec-Fetch-Site': 'same-origin' }, body, jar })
        requests.add(target.pathname)
        return response
      } catch {
        failure = `Sign-in request to ${target.pathname} failed`
        throw new Error(failure)
      }
    }
    runtime = await evaluateModules(assetPaths(html).map(path => new URL(path, origin).href), dom.getInternalVMContext(), assets.load)
    for (let attempt = 0; attempt < 100 && !window.document.querySelector('input[type="email"]') && !failure; attempt++) {
      if (window.document.querySelector('h1')?.textContent === '请在 Typeflux 应用中登录') break
      await delay(100)
    }
    assert.ok(!failure, failure)
    if (assetFailure) throw assetFailure
    assert.equal(window.document.querySelector('h1')?.textContent, '登录 Typeflux')
    assert.ok(window.document.querySelector('input[type="email"]'), 'Email sign-in is unavailable')
    assert.match(window.document.body.textContent, /Google/)
    assert.match(window.document.body.textContent, /GitHub/)
    assert.ok(requests.has(`${auth}/session`), 'Login page did not load a real session')
    assert.equal(requests.has(`${auth}/transactions`), !transaction, 'Incorrect sign-in flow')
  } finally {
    try { await runtime?.settle() }
    finally { window.close() }
  }
}

async function run() {
  if (!vm.SourceTextModule) {
    // Node keeps browser-compatible VM modules behind this flag, including on Node 24.
    const child = spawnSync(process.execPath, ['--experimental-vm-modules', fileURLToPath(import.meta.url), ...process.argv.slice(2)], { stdio: 'inherit' })
    if (child.error) throw child.error
    process.exitCode = child.status ?? 1
    return
  }
  let html = await readFile(join(build, 'dist/auth.html'), 'utf8')
  const asset = assetPath(html)
  const entries = assetPaths(html)
  const assets = builtAssets(build, origin, mode === 'live')
  if (mode === 'live') {
    for (let attempt = 0; attempt < 6; attempt++) {
      html = await (await request(origin + route, { expected: /^text\/html\b/ })).text()
      if (JSON.stringify(assetPaths(html)) === JSON.stringify(entries)) break
      if (attempt < 5) await delay(2000)
    }
    assert.deepEqual(assetPaths(html), entries, 'Online login has not switched to the expected release')
  }
  const work = await mkdtemp(join(tmpdir(), 'typeflux-login-'))
  try {
    await renderSignIn(html, assets, join(work, 'mac'), await macTransaction())
    await renderSignIn(html, assets, join(work, 'web'))
    assert.ok(await assets.contains(callback), 'Built JavaScript is missing the production Mac callback')
    console.log(`${mode}: Mac and website login forms verified against the production API (${asset})`)
  } finally { await rm(work, { recursive: true, force: true }) }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  try { await run() }
  catch (error) {
    console.error(error.code === 'ERR_ASSERTION' ? error.message : 'Typeflux sign-in smoke test failed')
    process.exitCode = 1
  }
}
