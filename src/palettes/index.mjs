import { families } from './collection.mjs';

const modes = {
  dark: {
    uiTheme: 'vs-dark',
    onAction: '#19161a',
    shadow: '#110e16',
    semantic: { error: '#ffa29d', warning: '#ffcc7a', info: '#98cbef', success: '#abe4af' },
    terminal: { blue: '#a4c4f1', magenta: '#d8b0eb', cyan: '#92d6d7' },
    brighten: '#fff4ea'
  },
  light: {
    uiTheme: 'vs',
    onAction: '#fffdf7',
    shadow: '#443a4e',
    semantic: { error: '#9d3739', warning: '#7c510c', info: '#245e83', success: '#286333' },
    terminal: { blue: '#3a558f', magenta: '#754681', cyan: '#22636e' },
    brighten: '#221f2a'
  }
};

function mix(base, tint, amount) {
  const bytes = hex => hex.slice(1).match(/../g).map(byte => Number.parseInt(byte, 16));
  const tintChannels = bytes(tint);
  return '#' + bytes(base).map((channel, index) => (
    Math.round(channel + (tintChannels[index] - channel) * amount).toString(16).padStart(2, '0')
  )).join('');
}

function palette(variant, appearance) {
  const { canvas, surface, chrome, text, muted, accent, secondary, link = accent } = variant;
  const { semantic, terminal, onAction, shadow, brighten } = modes[appearance];
  const { error, warning, info, success } = semantic;
  const ansi = [muted, error, success, warning, terminal.blue, terminal.magenta, terminal.cyan, text];
  const action = appearance === 'light' ? link : accent;
  const selection = mix(canvas, accent, 0.17);

  return {
    ...variant, ...semantic, onAction, shadow,
    raised: mix(canvas, chrome, 0.53),
    overlay: mix(chrome, text, 0.035),
    hover: mix(chrome, accent, 0.075),
    border: mix(chrome, muted, 0.15),
    guide: mix(canvas, muted, 0.22),
    controlBorder: mix(chrome, muted, 0.74),
    focus: accent,
    action,
    actionHover: mix(action, brighten, 0.12),
    link,
    selection,
    inactiveSelection: mix(canvas, selection, 0.6),
    find: mix(canvas, secondary, 0.18),
    findActive: mix(canvas, secondary, 0.24),
    findOutline: secondary,
    line: mix(canvas, muted, 0.03),
    code: mix(canvas, muted, 0.07),
    errorSurface: mix(surface, error, 0.10),
    warningSurface: mix(surface, warning, 0.11),
    infoSurface: mix(surface, info, 0.10),
    added: mix(canvas, success, 0.16),
    removed: mix(canvas, error, 0.16),
    changed: mix(canvas, warning, 0.16),
    syntax: {
      ...variant.syntax,
      variable: text, comment: muted,
      boolean: variant.syntax.constant,
      operator: mix(text, muted, 0.45),
      punctuation: mix(text, muted, 0.8),
      escape: secondary
    },
    // Keep both intensities legible when a CLI uses any ANSI colour as plain foreground.
    ansi: [...ansi, ...ansi.map(color => mix(color, brighten, 0.2))]
  };
}

export const collection = Object.entries(families).flatMap(([slug, family]) =>
  Object.entries(modes).map(([appearance, { uiTheme }]) => ({
    label: ['Ember & Tide', family.name, appearance === 'dark' ? 'Dark' : 'Light'].filter(Boolean).join(' '),
    path: `./themes/${slug}-${appearance}-color-theme.json`,
    uiTheme,
    appearance,
    slug,
    palette: palette(family[appearance], appearance)
  }))
);
