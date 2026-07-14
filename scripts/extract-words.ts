// Prints one `id\thy` line per word in the bank. Bundled with esbuild and run
// under node by gen-audio.sh to drive pronunciation-clip generation.
import { CATEGORIES } from '../src/data';

for (const c of CATEGORIES) {
  for (const w of c.words) {
    process.stdout.write(`${w.id}\t${w.hy}\n`);
  }
}
