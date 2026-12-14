// Family palettes define the editor, two workbench surfaces, accents and syntax hues.
export const families = {
  'ember-and-tide': {
    dark: {
      canvas: '#201b1c', surface: '#282123', chrome: '#30262a',
      text: '#eee0d8', muted: '#b9a5a3', accent: '#ff927c', secondary: '#edbd85',
      selection: '#493237',
      syntax: {
        keyword: '#f7a1b4', call: '#8fd8cc', type: '#f1bf81', constant: '#d4b5ff',
        property: '#b7c7ef', string: '#c4d6a2', number: '#f5ac88', parameter: '#e8bcb1',
        regex: '#eeafdc', tag: '#ff9d86', attribute: '#9ed4ad', namespace: '#b9b7ed'
      }
    },
    light: {
      canvas: '#f7f3ea', surface: '#f1ece2', chrome: '#ebe5da',
      text: '#35434a', muted: '#615c57', accent: '#086e73', secondary: '#92522f',
      selection: '#d4e8e4',
      syntax: {
        keyword: '#913750', call: '#056469', type: '#7a5018', constant: '#71428c',
        property: '#3c5383', string: '#496126', number: '#8d461e', parameter: '#834738',
        regex: '#8d3a70', tag: '#a33d36', attribute: '#32624e', namespace: '#55478f'
      }
    }
  },
  'ember-and-tide-amethyst': {
    name: 'Amethyst',
    dark: {
      canvas: '#1c1927', surface: '#232030', chrome: '#2b2539',
      text: '#ebe2f6', muted: '#b8abc9', accent: '#ba9fff', secondary: '#efa8d5',
      selection: '#423459',
      syntax: {
        keyword: '#c4a7ff', call: '#a6d1ff', type: '#f4c4a0', constant: '#eda9d6',
        property: '#c7bfe9', string: '#b7dbb1', number: '#f6b2ac', parameter: '#d1bcf6',
        regex: '#f1a4be', tag: '#e0aafa', attribute: '#9bd9d8', namespace: '#aebdf6'
      }
    },
    light: {
      canvas: '#f8f5fc', surface: '#f1ecf8', chrome: '#ebe4f5',
      text: '#393049', muted: '#625674', accent: '#7140b0', secondary: '#993377',
      selection: '#e8dbf7',
      syntax: {
        keyword: '#6d35ac', call: '#2f5697', type: '#81522d', constant: '#923470',
        property: '#534975', string: '#39632f', number: '#983f49', parameter: '#704a83',
        regex: '#a1335b', tag: '#843c97', attribute: '#25636b', namespace: '#434b94'
      }
    }
  },
  'ember-and-tide-golden-hour': {
    name: 'Golden Hour',
    dark: {
      canvas: '#201e18', surface: '#28241c', chrome: '#302a20',
      text: '#f0e6d2', muted: '#bcb19a', accent: '#f5c451', secondary: '#f2a56b',
      selection: '#473b26',
      syntax: {
        keyword: '#f7ca69', call: '#a4d7dc', type: '#ffb98c', constant: '#ddbaed',
        property: '#e4c9a7', string: '#c4d09a', number: '#efab9c', parameter: '#f0c295',
        regex: '#f0b1c7', tag: '#f0af73', attribute: '#b8d4ac', namespace: '#b8c9f2'
      }
    },
    light: {
      canvas: '#faf7ed', surface: '#f4efdf', chrome: '#eee7d4',
      text: '#443c2b', muted: '#605744', accent: '#825400', secondary: '#924f23',
      selection: '#efe1b8', focus: '#a7700d',
      syntax: {
        keyword: '#7e5000', call: '#1d5d73', type: '#954320', constant: '#6a457e',
        property: '#684e36', string: '#4b5e26', number: '#8e4137', parameter: '#7a5030',
        regex: '#8d3a63', tag: '#984921', attribute: '#33634d', namespace: '#465382'
      }
    }
  },
  'ember-and-tide-verdant': {
    name: 'Verdant',
    dark: {
      canvas: '#19231f', surface: '#202b25', chrome: '#26332c',
      text: '#e2ece4', muted: '#a9bfb3', accent: '#65e1a6', secondary: '#b0df83',
      selection: '#30463c',
      syntax: {
        keyword: '#8de9bb', call: '#97d7e1', type: '#e9ce8d', constant: '#d5b6ee',
        property: '#b7d3cb', string: '#c0df96', number: '#f2b497', parameter: '#9ed4b4',
        regex: '#eeb3ca', tag: '#8bdbc4', attribute: '#bdd1f0', namespace: '#b3c2e9'
      }
    },
    light: {
      canvas: '#f2f8f3', surface: '#eaf2eb', chrome: '#e1ede4',
      text: '#2c4036', muted: '#52635a', accent: '#086b48', secondary: '#4e6922',
      selection: '#d3e8dc',
      syntax: {
        keyword: '#12634a', call: '#155d73', type: '#74541b', constant: '#704584',
        property: '#3d5d53', string: '#4b611e', number: '#8d492b', parameter: '#2e6249',
        regex: '#893d67', tag: '#1c625d', attribute: '#42568b', namespace: '#4d5080'
      }
    }
  }
};
