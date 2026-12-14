import { readFile, writeFile } from 'node:fs/promises';
import { workbench } from '../src/workbench.mjs';
import { syntax } from '../src/syntax.mjs';
import { collection } from '../src/palettes/index.mjs';

const check = process.argv.includes('--check');

for (const { label, path, appearance, palette } of collection) {
  const theme = {
    $schema: 'vscode://schemas/color-theme',
    name: label,
    type: appearance,
    colors: workbench(palette),
    ...syntax(palette)
  };
  const output = new URL(path, new URL('../', import.meta.url));
  const json = JSON.stringify(theme, null, 2) + '\n';
  if (check) {
    const current = await readFile(output, 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (current !== json) {
      console.error(`${path} is out of date. Run npm run build.`);
      process.exitCode = 1;
    }
  } else {
    await writeFile(output, json);
  }
}
