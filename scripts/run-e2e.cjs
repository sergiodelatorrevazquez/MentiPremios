const { spawnSync } = require('node:child_process');
const { resolve } = require('node:path');

const isWindows = process.platform === 'win32';
const command = isWindows ? process.execPath : 'bash';
const args = isWindows
  ? [resolve(__dirname, '..', 'node_modules', 'playwright', 'cli.js'), 'test', ...process.argv.slice(2)]
  : [resolve(__dirname, 'e2e.sh'), ...process.argv.slice(2)];

const result = spawnSync(command, args, { stdio: 'inherit', env: process.env });

if (result.error) throw result.error;
process.exit(result.status ?? 1);
