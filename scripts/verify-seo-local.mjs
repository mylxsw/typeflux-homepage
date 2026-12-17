import { access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { unstable_startWorker } from 'wrangler'
import { BILLING_API_PROBE, MOCK_BILLING_CODE, OUTBOUND_PROBES, verifySEO } from './verify-seo.mjs'

function mockUpstream(request) {
  const url = new URL(request.url)
  if (url.origin !== 'https://api.typeflux.app' || request.method !== 'GET') {
    return new Response('Unexpected outbound request', { status: 502 })
  }
  if (url.pathname === BILLING_API_PROBE && !url.search) {
    return Response.json({ code: MOCK_BILLING_CODE }, { status: 401 })
  }
  const location = OUTBOUND_PROBES.get(url.pathname)
  if (location && url.search === '?seo_check=1&value=a%2Bb') {
    return new Response(null, { status: 302, headers: { Location: location } })
  }
  return new Response('Unexpected API request', { status: 502 })
}

let worker
try {
  await access(new URL('../dist/sitemap.xml', import.meta.url)).catch(() => {
    throw new Error('dist/sitemap.xml is missing. Build the site before running verify:seo:local.')
  })
  worker = await unstable_startWorker({
    config: fileURLToPath(new URL('../wrangler.jsonc', import.meta.url)),
    dev: {
      server: { hostname: '127.0.0.1', port: 0 },
      inspector: false,
      persist: false,
      watch: false,
      outboundService: mockUpstream,
    },
  })
  await verifySEO(await worker.url, { mockOutbound: true })
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  await worker?.dispose()
}
