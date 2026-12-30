import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { release } from 'node:os';

const modules = 'node_modules';
const marker = `${modules}/.buildberth-npm-install`;
const registry = 'https://registry.npmjs.org/';

function readOptional(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function installKey() {
  if (process.env.BUILDBERTH_NPM_CLEAN === '1' || process.env.ESBUILD_BINARY_PATH) return null;

  // Root lifecycle scripts can depend on source files beyond the manifests.
  const manifest = readFileSync('package.json', 'utf8');
  const { scripts = {}, workspaces } = JSON.parse(manifest);
  const lifecycle = ['preinstall', 'install', 'postinstall', 'prepublish', 'preprepare', 'prepare', 'postprepare'];
  if (workspaces || lifecycle.some(name => scripts[name]) ||
      existsSync('binding.gyp') || existsSync('npm-shrinkwrap.json')) return null;

  const lock = readFileSync('package-lock.json', 'utf8');
  const { lockfileVersion, packages } = JSON.parse(lock);
  if (lockfileVersion !== 3 || !packages) return null;
  // These release tarballs either carry their native executable or select
  // a platform package at install time. Other lifecycle scripts run every time.
  const registryVersion = /^\d+\.\d+\.\d+(?:[-+][\w.-]+)*$/;
  const nativeHook = /(?:^|\/)node_modules\/(?:esbuild|fsevents|workerd)$/;
  for (const [path, entry] of Object.entries(packages)) {
    if (path === '') continue;
    if (!path.startsWith('node_modules/') || entry.link ||
        (entry.resolved ? !entry.resolved.startsWith(registry) : !registryVersion.test(entry.version)) ||
        (entry.hasInstallScript && !nativeHook.test(path))) return null;
  }

  const result = spawnSync('npm', ['config', 'list', '--json', '--long'], { encoding: 'utf8' });
  if (result.status !== 0) return null;
  const config = JSON.parse(result.stdout);
  if (config.global || config.workspace?.length || config.workspaces ||
      config['dry-run'] || config['package-lock-only'] ||
      config.registry !== registry ||
      Object.entries(config).some(([key, value]) => key.endsWith(':registry') && value !== registry)) return null;

  // The effective npm settings cover dependency selection and npm's script
  // policy. Include ambient inputs used by Node and the native install hooks.
  const installEnv = Object.entries(process.env)
    .filter(([name]) => /^(npm_|node_|esbuild_|path$|ld_|dyld_)/i.test(name))
    .sort(([a], [b]) => a.localeCompare(b, 'en'));
  const node = [process.execPath, process.version, process.versions.modules,
    process.platform, process.arch, release(), process.report.getReport().header.glibcVersionRuntime];
  return createHash('sha256').update(JSON.stringify([
    readFileSync(new URL(import.meta.url), 'utf8'),
    manifest, lock, readOptional('.npmrc'), Object.entries(config).sort(), node, installEnv,
  ])).digest('hex');
}

const key = installKey();
const metadata = `${modules}/.package-lock.json`;
if (key && existsSync(modules) && lstatSync(modules).isDirectory() &&
    existsSync(metadata) && readOptional(marker) === `${key}\n`) {
  console.log('BuildBerth npm: reusing node_modules');
} else {
  console.log('BuildBerth npm: running npm ci');
  // A cache miss starts with the same empty tree as an unretained slot.
  rmSync(modules, { recursive: true, force: true });
  const result = spawnSync('npm', ['ci', '--prefer-offline'], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
  if (key && existsSync(metadata)) {
    const pending = `${marker}.tmp`;
    writeFileSync(pending, `${key}\n`, { flag: 'wx' });
    renameSync(pending, marker);
  }
}
