import {existsSync, readFileSync, mkdirSync, statSync} from 'node:fs';
import {resolve, dirname, extname, sep} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validate} from './validate.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (args.length % 2 || args.some((x, i) => i % 2 === 0 && !['--timing', '--output'].includes(x))) {
  console.error('Usage: npm run render -- --output out/v001.mp4 [--timing projects/first-light/timing.json]'); process.exit(1);
}
const options = Object.fromEntries(Array.from({length: args.length / 2}, (_, i) => [args[i * 2], args[i * 2 + 1]]));
if (!options['--output']) { console.error('Provide a new --output path.'); process.exit(1); }
const output = resolve(root, options['--output']);
if (extname(output).toLowerCase() !== '.mp4' || !output.startsWith(resolve(root, 'out') + sep)) { console.error('Output must be an .mp4 inside out/.'); process.exit(1); }
if (existsSync(output)) { console.error('Output already exists; choose a new version.'); process.exit(1); }
const timing = resolve(root, options['--timing'] || 'projects/first-light/timing.json');
try {
  const data = JSON.parse(readFileSync(timing, 'utf8'));
  validate(data);
  for (const asset of [data.audio, ...data.shots.map(s => s.image)]) {
    const path = resolve(root, 'public', asset);
    if (!path.startsWith(resolve(root, 'public') + sep) || !existsSync(path) || !statSync(path).isFile()) throw new Error(`Missing or invalid local asset: ${asset}`);
  }
  mkdirSync(dirname(output), {recursive: true});
  const cli = resolve(root, 'node_modules/@remotion/cli/remotion-cli.js');
  const result = spawnSync(process.execPath, [cli, 'render', 'src/index.jsx', 'FirstLight', output, `--props=${timing}`], {cwd: root, stdio: 'inherit'});
  if (result.error) throw result.error;
  process.exit(result.status ?? 1);
} catch (error) {console.error(error.message); process.exit(1);}
