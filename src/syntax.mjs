const rules = [
  ['Comments', 'comment', 'italic', 'comment', 'punctuation.definition.comment'],
  ['Documentation tags', 'attribute', '', 'storage.type.class.jsdoc', 'keyword.other.phpdoc', 'entity.name.type.instance.jsdoc'],
  ['Keywords and declarations', 'keyword', '', 'keyword', 'storage', 'keyword.control', 'keyword.other.unit'],
  ['Operators', 'operator', '', 'keyword.operator', 'punctuation.separator', 'punctuation.accessor'],
  ['Punctuation', 'punctuation', '', 'punctuation.terminator', 'punctuation.definition', 'punctuation.section', 'punctuation.separator.key-value'],
  ['Functions and methods', 'call', '', 'entity.name.function', 'support.function', 'variable.function', 'meta.function-call variable.other', 'meta.method-call variable.other', 'support.function.any-method.swift'],
  ['Types, classes and interfaces', 'type', '', 'entity.name.type', 'entity.name.class', 'entity.name.struct', 'entity.name.enum', 'entity.other.inherited-class', 'support.class', 'support.type', 'storage.type.primitive', 'storage.type.built-in', 'keyword.other.type.php', 'keyword.other.type.never.php', 'entity.name.type.class.php', 'variable.other.class.php'],
  ['Namespaces', 'namespace', '', 'entity.name.namespace', 'entity.name.type.namespace.php', 'entity.name.module', 'support.module', 'support.other.namespace.php', 'entity.name.type.module.swift'],
  ['Variables', 'variable', '', 'variable', 'meta.embedded'],
  ['Parameters', 'parameter', '', 'variable.parameter', 'entity.name.variable.parameter'],
  ['Self and contextual variables', 'parameter', 'italic', 'variable.language', 'constant.language.this.php'],
  ['Properties and object keys', 'property', '', 'variable.other.property', 'variable.other.object.property', 'constant.other.class.php', 'meta.object-literal.key', 'support.type.property-name', 'string.quoted.double.json support.type.property-name', 'entity.name.tag.yaml', 'entity.name.section.group-title.ini'],
  ['Constants', 'constant', '', 'constant.other', 'constant.language', 'constant.character.entity', 'variable.other.constant', 'support.constant', 'constant.other.key'],
  ['Strings', 'string', '', 'string', 'string punctuation.definition.string', 'string.unquoted.plain', 'markup.inline.raw', 'markup.raw'],
  ['Template expressions', 'variable', '', 'meta.template.expression', 'meta.interpolation'],
  ['Interpolation punctuation', 'keyword', '', 'punctuation.definition.template-expression', 'punctuation.section.embedded', 'punctuation.definition.interpolation', 'punctuation.section.embedded.begin.php', 'punctuation.section.embedded.end.php'],
  ['Numbers', 'number', '', 'constant.numeric'],
  ['Booleans and null', 'boolean', '', 'constant.language.boolean', 'constant.language.true', 'constant.language.false', 'constant.language.null', 'constant.language.undefined'],
  ['Regular expressions', 'regex', '', 'string.regexp', 'constant.other.character-class.regexp', 'keyword.control.anchor.regexp', 'keyword.operator.quantifier.regexp'],
  ['Escapes and substitutions', 'escape', '', 'constant.character.escape', 'constant.character.escape.regexp', 'constant.other.placeholder', 'keyword.other.substitution'],
  ['HTML, XML and template tags', 'tag', '', 'entity.name.tag', 'meta.tag.sgml.doctype', 'entity.name.tag.support', 'entity.name.tag.nunjucks', 'entity.name.tag.twig'],
  ['JSX components', 'type', '', 'support.class.component', 'entity.name.tag.js.jsx', 'entity.name.tag.tsx'],
  ['Attributes, decorators and filters', 'attribute', '', 'entity.other.attribute-name', 'variable.other.attribute', 'meta.decorator entity.name.function', 'punctuation.definition.decorator', 'support.function.filter', 'entity.name.function.filter', 'storage.modifier.attribute.swift', 'punctuation.definition.attribute.swift', 'entity.name.function.twig', 'entity.name.function.nunjucks'],
  ['Selectors', 'tag', '', 'entity.other.attribute-name.class.css', 'entity.other.attribute-name.id.css', 'entity.other.attribute-name.pseudo-class.css', 'entity.other.attribute-name.pseudo-element.css', 'meta.selector entity.other.attribute-name'],
  ['Style variables and custom properties', 'call', '', 'variable.css', 'variable.scss', 'variable.sass', 'variable.other.custom-property', 'support.type.custom-property', 'support.type.property-name.custom-property'],
  ['Template directives', 'keyword', '', 'keyword.control.twig', 'keyword.control.nunjucks', 'entity.name.function.block.twig'],
  ['CSS values and units', 'constant', '', 'support.constant.property-value', 'support.constant.color', 'constant.other.color', 'keyword.other.unit.css'],
  ['Markdown headings', 'tag', 'bold', 'markup.heading', 'entity.name.section.markdown'],
  ['Markdown bold', 'variable', 'bold', 'markup.bold'],
  ['Markdown italics', 'variable', 'italic', 'markup.italic'],
  ['Markdown links', 'call', 'underline', 'markup.underline.link', 'string.other.link.title', 'string.other.link.description'],
  ['Markdown quote and lists', 'attribute', '', 'markup.quote', 'punctuation.definition.list.begin.markdown', 'punctuation.definition.blockquote.markdown'],
  ['SQL names and configuration keys', 'type', '', 'entity.name.table', 'entity.name.schema', 'entity.name.section.ini', 'keyword.other.definition.ini'],
  ['SQL built-ins', 'call', '', 'entity.name.function.sql', 'support.function.aggregate.sql', 'support.function.scalar.sql'],
  ['Shell and Docker commands', 'call', '', 'entity.name.command', 'meta.function-call.shell support.function', 'support.function.builtin.shell'],
  ['Invalid', 'error', 'underline', 'invalid.illegal'],
  ['Deprecated', 'comment', 'strikethrough', 'invalid.deprecated']
];

const semantic = {
  string: 'string', regexp: 'regex', number: 'number',
  keyword: 'keyword', operator: 'operator', variable: 'variable', parameter: 'parameter',
  property: 'property', 'variable.readonly': 'constant', 'property.readonly': 'constant',
  enumMember: 'constant', function: 'call', method: 'call', macro: 'call',
  class: 'type', interface: 'type', enum: 'type', struct: 'type', type: 'type',
  typeParameter: 'type', namespace: 'namespace', decorator: 'attribute', event: 'attribute',
  label: 'parameter', 'function.defaultLibrary': 'call', 'method.defaultLibrary': 'call',
  'class.defaultLibrary': 'type', 'type.defaultLibrary': 'type',
  'variable.defaultLibrary': 'constant', 'variable.language': 'parameter',
  boolean: 'boolean', constant: 'constant', punctuation: 'punctuation'
};

export function syntax(palette) {
  const roles = { ...palette.syntax, error: palette.error };
  return {
    semanticHighlighting: true,
    tokenColors: rules.map(([name, role, fontStyle, ...scope]) => ({
      name, scope, settings: { foreground: roles[role], ...(fontStyle && { fontStyle }) }
    })),
    semanticTokenColors: {
      ...Object.fromEntries(Object.entries(semantic).map(([selector, role]) => [selector, roles[role]])),
      comment: { foreground: roles.comment, italic: true },
      '*.deprecated': { strikethrough: true }
    }
  };
}
