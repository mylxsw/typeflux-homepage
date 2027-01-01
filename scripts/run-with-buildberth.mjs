import { spawnSync } from 'node:child_process';
import { accessSync, constants, existsSync, readdirSync, statSync } from 'node:fs';
import { delimiter, dirname, isAbsolute, join } from 'node:path';
import process from 'node:process';

const [task, ...args] = process.argv.slice(2);
const env = process.env;

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.signal) process.kill(process.pid, result.signal);
  process.exit(result.status ?? 1);
}

function fallbackReason(slotEnv) {
  if (env.BUILDBERTH_NPM === '0') return 'disabled';
  if (env.CI || env.GITHUB_ACTIONS || env.CF_PAGES || env.WORKERS_CI ||
      env.WORKERS_CI_BRANCH || env.TYPEFLUX_IAAS_RELEASE) return 'CI or release environment';
  if (!['linux', 'darwin'].includes(process.platform)) return 'unsupported platform';
  if (args.length) return 'command-line arguments';
  if (task === 'test' && existsSync('node_modules')) return 'worktree dependencies';
  if (readdirSync('.').some(name => /^\.env(?:\.|$)/.test(name) && name !== '.env.example')) {
    return 'worktree .env files';
  }
  if (env.GIT_DIR || env.GIT_WORK_TREE || env.GIT_INDEX_FILE) return 'custom Git checkout';
  const status = spawnSync('git', ['--no-optional-locks', 'status', '--porcelain', '--untracked-files=normal',
    '--ignore-submodules=none'], { encoding: 'utf8', env: slotEnv });
  if (status.status !== 0 || status.stdout) return 'dirty or unavailable Git checkout';

  // Git status can omit files with assume-unchanged or skip-worktree bits.
  // Inspect the entire index, including when npm runs from a nested app.
  const index = spawnSync('git', ['--no-optional-locks', 'ls-files', '-v', '-z', '--', ':/'],
    { encoding: 'utf8', env: slotEnv });
  if (index.status !== 0) return 'unavailable Git index';
  if (/(?:^|\0)[a-zS] /.test(index.stdout)) return 'Git index hides tracked files';
}

// npm adds paths from the calling checkout and sets its own lifecycle metadata.
// Keep the user's npm configuration and toolchain, with a stable slot environment.
function slotEnvironment() {
  const checkoutBins = new Set();
  for (let directory = process.cwd(); ; directory = dirname(directory)) {
    checkoutBins.add(join(directory, 'node_modules', '.bin'));
    if (directory === dirname(directory)) break;
  }
  // npm run can export allow-scripts from npmrc, which npm ci rejects as an environment override.
  const effectiveEnv = Object.fromEntries(Object.entries(env).filter(([key]) =>
    !/^(?:npm_lifecycle_.*|npm_package_.*|npm_config_local_prefix|npm_command|INIT_CWD)$/i.test(key) &&
    !/^npm_config_allow[-_]scripts$/i.test(key)));
  effectiveEnv.PATH = (env.PATH ?? '').split(delimiter)
    .filter(path => isAbsolute(path) && !checkoutBins.has(path)).join(delimiter);
  return effectiveEnv;
}

function hasBuildBerth(path) {
  return path.split(delimiter).some(directory => {
    if (!directory) return false;
    try {
      const executable = join(directory, 'buildberth');
      accessSync(executable, constants.X_OK);
      return statSync(executable).isFile();
    } catch {
      return false;
    }
  });
}

const slotEnv = slotEnvironment();
const reason = fallbackReason(slotEnv);
if (!reason && hasBuildBerth(slotEnv.PATH)) {
  run('sh', ['scripts/build-with-buildberth.sh', task], { env: slotEnv });
}
if (task === 'build') console.error(`BuildBerth: using native build (${reason ?? 'tool unavailable'})`);
run(process.execPath, [env.npm_execpath, 'run', task === 'test' ? 'test:native' : 'build', '--', ...args]);
