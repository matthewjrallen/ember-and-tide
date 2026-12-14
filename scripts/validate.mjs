import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const file = path => fileURLToPath(new URL(path, root));
const read = path => readFileSync(file(path));
const json = path => JSON.parse(read(path));
const manifest = json('package.json');
const lock = json('package-lock.json');
const colorIds = new Set(json('scripts/workbench-color-ids.json'));
const hex = /^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i;
const opaqueHex = /^#[0-9a-f]{6}$/i;
const scopeList = /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*(?: [A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*)*$/;
const semanticSelector = /^(?:\*|[\w-]+)(?:\.[\w-]+)*(?::[\w-]+)?$/;
const textStyles = new Set(['italic', 'bold', 'underline', 'strikethrough']);
const textStyle = /^(?:italic|bold|underline|strikethrough)(?: (?:italic|bold|underline|strikethrough))*$/;
const ansiNames = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];
const ansi = ['', 'Bright'].flatMap(variant => ansiNames.map(name => `terminal.ansi${variant}${name}`));

assert.equal(manifest.name, 'ember-and-tide');
assert.equal(manifest.displayName, 'Ember & Tide');
assert.match(manifest.publisher, /^[a-z0-9][a-z0-9-]+$/);
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
assert.match(manifest.engines.vscode, /^\^\d+\.\d+\.\d+$/);
assert.equal(manifest.description.length > 0, true);
assert.deepEqual(manifest.categories, ['Themes']);
assert.deepEqual(Object.keys(manifest.contributes), ['themes']);
for (const key of ['main', 'browser', 'activationEvents', 'extensionDependencies', 'extensionPack', 'dependencies', 'optionalDependencies']) {
  assert(!Object.hasOwn(manifest, key), `Unexpected runtime manifest entry: ${key}`);
}
assert.equal(lock.version, manifest.version);
assert.equal(lock.name, manifest.name);
assert.deepEqual(lock.packages[''].devDependencies, manifest.devDependencies);
assert.deepEqual(manifest.contributes.themes.map(({ label, uiTheme }) => [label, uiTheme]), [
  ['Ember & Tide Dark', 'vs-dark'],
  ['Ember & Tide Light', 'vs']
]);
const artwork = ['assets/palette-dark.png', 'assets/palette-light.png', 'assets/screenshots/dark.png', 'assets/screenshots/light.png'];
for (const path of artwork) {
  assert.equal(read(path).subarray(1, 4).toString(), 'PNG', `Invalid PNG: ${path}`);
}
const icon = read(manifest.icon);
assert.equal(icon.subarray(1, 4).toString(), 'PNG');
assert.equal(icon.readUInt32BE(16), 256);
assert.equal(icon.readUInt32BE(20), 256);

function channels(color) {
  return color.slice(1).match(/../g).map(byte => Number.parseInt(byte, 16) / 255);
}

function composite([red, green, blue, a = 1], background) {
  return [red, green, blue].map((channel, index) => channel * a + background[index] * (1 - a));
}

function luminance(color) {
  return color.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
}

function contrast(foreground, background) {
  const a = luminance(composite(channels(foreground), background));
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const textPairs = [
  ['editor.foreground', 'editor.background'],
  ['editorGhostText.foreground', 'editor.background'],
  ['editorLineNumber.foreground', 'editor.background'],
  ['editorLineNumber.activeForeground', 'editor.background'],
  ['tab.activeForeground', 'tab.activeBackground'],
  ['tab.inactiveForeground', 'tab.inactiveBackground'],
  ['sideBar.foreground', 'sideBar.background'],
  ['activityBar.inactiveForeground', 'activityBar.background'],
  ['statusBar.foreground', 'statusBar.background'],
  ['titleBar.activeForeground', 'titleBar.activeBackground'],
  ['commandCenter.foreground', 'commandCenter.background'],
  ['input.foreground', 'input.background'],
  ['input.placeholderForeground', 'input.background'],
  ['button.foreground', 'button.background'],
  ['button.foreground', 'button.hoverBackground'],
  ['button.secondaryForeground', 'button.secondaryBackground'],
  ['button.secondaryForeground', 'button.secondaryHoverBackground'],
  ['editorSuggestWidget.selectedForeground', 'editorSuggestWidget.selectedBackground'],
  ['editorHoverWidget.foreground', 'editorHoverWidget.background'],
  ['quickInputList.focusForeground', 'quickInputList.focusBackground'],
  ['list.activeSelectionForeground', 'list.activeSelectionBackground'],
  ['list.hoverForeground', 'list.hoverBackground'],
  ['notifications.foreground', 'notifications.background'],
  ['terminal.foreground', 'terminal.background'],
  ['terminal.foreground', 'terminal.selectionBackground'],
  ['editor.findMatchForeground', 'editor.findMatchBackground'],
  ['problemsErrorIcon.foreground', 'panel.background'],
  ['problemsWarningIcon.foreground', 'panel.background'],
  ['gitDecoration.untrackedResourceForeground', 'sideBar.background'],
  ['gitDecoration.deletedResourceForeground', 'sideBar.background']
];

const failures = [];
const coveredFamilies = [
  'activityBar', 'agent', 'breadcrumb', 'chat', 'commandCenter', 'debugIcon', 'diffEditor',
  'editor', 'editorSuggestWidget', 'editorHoverWidget', 'editorStickyScroll', 'gitDecoration',
  'inlineChat', 'input', 'list', 'markdownAlert', 'mergeEditor', 'minimap', 'notebook',
  'notifications', 'panel', 'peekView', 'problemsErrorIcon', 'quickInput', 'scrollbarSlider',
  'searchEditor', 'settings', 'sideBar', 'statusBar', 'tab', 'terminal', 'testing', 'titleBar'
];
let previousIds;
for (const { label, path, uiTheme } of manifest.contributes.themes) {
  const theme = json(path);
  assert.equal(theme.$schema, 'vscode://schemas/color-theme');
  assert.equal(theme.name, label);
  assert.equal(theme.type, uiTheme === 'vs-dark' ? 'dark' : 'light');
  assert.equal(theme.semanticHighlighting, true);
  const { colors, tokenColors, semanticTokenColors } = theme;
  const ids = Object.keys(colors);
  if (previousIds) assert.deepEqual(ids, previousIds, 'Variants must style the same workbench IDs');
  previousIds = ids;
  for (const [key, color] of Object.entries(colors)) {
    assert(colorIds.has(key), `Undocumented workbench colour: ${key}`);
    assert(hex.test(color), `Invalid workbench colour: ${key}`);
  }
  for (const family of coveredFamilies) {
    assert(ids.some(id => id.startsWith(family)), `Unstyled workbench family: ${family}`);
  }
  const selectors = tokenColors.flatMap(rule => rule.scope);
  assert.equal(new Set(selectors).size, selectors.length, 'Repeated TextMate scope selector');
  for (const rule of tokenColors) {
    assert(rule.name && Array.isArray(rule.scope) && rule.scope.length, 'Incomplete TextMate rule');
    assert(rule.scope.every(selector => scopeList.test(selector)), `Invalid TextMate scope in ${rule.name}`);
    assert(opaqueHex.test(rule.settings.foreground), `Invalid TextMate foreground in ${rule.name}`);
    if (rule.settings.fontStyle) assert(textStyle.test(rule.settings.fontStyle), `Invalid TextMate font style in ${rule.name}`);
  }
  for (const [selector, style] of Object.entries(semanticTokenColors)) {
    assert(semanticSelector.test(selector), `Invalid semantic token selector: ${selector}`);
    if (typeof style === 'string') {
      assert(opaqueHex.test(style), `Invalid semantic token colour: ${selector}`);
    } else {
      const entries = Object.entries(style);
      assert(entries.length && entries.every(([key, value]) => key === 'foreground'
        ? opaqueHex.test(value) : textStyles.has(key) && typeof value === 'boolean'), `Invalid semantic token style: ${selector}`);
    }
  }

  const editor = channels(colors['editor.background']);
  const minimum = { ratio: Infinity, name: '' };
  const check = (name, foreground, background, target = 4.5) => {
    assert(hex.test(foreground), `Missing or invalid foreground for ${name}`);
    const ratio = contrast(foreground, background);
    if (ratio < target) failures.push(`${label} — ${name}: ${ratio.toFixed(2)}:1 (target ${target}:1)`);
    if (target === 4.5 && ratio < minimum.ratio) Object.assign(minimum, { ratio, name });
  };
  const background = id => {
    assert(hex.test(colors[id]), `Missing or invalid background: ${id}`);
    return composite(channels(colors[id]), editor);
  };
  for (const [fg, bg] of textPairs) check(fg, colors[fg], background(bg));
  for (const id of ansi) check(id, colors[id], background('terminal.background'));
  const syntaxColors = [
    ...tokenColors.map(rule => [rule.name, rule.settings.foreground]),
    ...Object.entries(semanticTokenColors).map(([selector, style]) => [selector, style.foreground ?? style])
      .filter(([, color]) => typeof color === 'string')
  ];
  for (const [name, color] of syntaxColors) {
    for (const bg of ['editor.background', 'editor.lineHighlightBackground', 'editor.selectionBackground']) {
      check(`${name} on ${bg}`, color, background(bg));
    }
  }
  for (const bg of ['editor.background', 'sideBar.background', 'input.background']) {
    check(`Focus on ${bg}`, colors.focusBorder, background(bg), 3);
  }
  check('Active tab indicator', colors['tab.activeBorderTop'], background('tab.activeBackground'), 3);
  for (const id of ['editorError.foreground', 'editorWarning.foreground', 'editorInfo.foreground']) {
    check(id, colors[id], editor, 3);
  }
  console.log(`${label} — ${ids.length} workbench colours, ${tokenColors.length} TextMate rules, ${Object.keys(semanticTokenColors).length} semantic selectors, ${ansi.length} ANSI colours. Minimum checked text contrast ${minimum.ratio.toFixed(2)}:1 (${minimum.name}).`);
}

assert.equal(failures.length, 0, failures.join('\n'));
execFileSync(process.execPath, [file('scripts/build.mjs'), '--check'], { stdio: 'inherit' });

if (process.argv.includes('--vsix')) {
  const archive = file(`${manifest.name}-${manifest.version}.vsix`);
  const entries = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split('\n');
  const included = [
    '[Content_Types].xml', 'extension.vsixmanifest', 'extension/package.json', 'extension/readme.md',
    'extension/changelog.md', 'extension/LICENSE.txt', 'extension/THIRD_PARTY_NOTICES.md',
    `extension/${manifest.icon}`, ...artwork.map(path => `extension/${path}`),
    ...manifest.contributes.themes.map(({ path }) => `extension/${path.slice(2)}`)
  ];
  assert.deepEqual(entries.sort(), included.sort(), 'Unexpected VSIX contents');
  const entry = path => execFileSync('unzip', ['-p', archive, path]);
  const vsixManifest = entry('extension.vsixmanifest').toString();
  assert(vsixManifest.includes(`Id="${manifest.name}"`) && vsixManifest.includes(`Version="${manifest.version}"`)
    && vsixManifest.includes(`Publisher="${manifest.publisher}"`), 'VSIX identity does not match package.json');
  const packedManifest = JSON.parse(entry('extension/package.json'));
  assert.deepEqual(packedManifest, manifest);
  for (const { path } of manifest.contributes.themes) {
    assert.deepEqual(entry(`extension/${path.slice(2)}`), read(path));
  }
  console.log(`VSIX verified — ${entries.length} expected files and matching manifest and themes.`);
}
