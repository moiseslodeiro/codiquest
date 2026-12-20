const ALLOWED_TAGS = new Set([
  'a',
  'abbr',
  'b',
  'blockquote',
  'br',
  'caption',
  'code',
  'dd',
  'del',
  'details',
  'div',
  'dl',
  'dt',
  'em',
  'figcaption',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'i',
  'img',
  'ins',
  'kbd',
  'li',
  'mark',
  'ol',
  'p',
  'pre',
  'q',
  's',
  'section',
  'small',
  'span',
  'strong',
  'sub',
  'summary',
  'sup',
  'table',
  'tbody',
  'td',
  'tfoot',
  'th',
  'thead',
  'tr',
  'u',
  'ul'
]);

const ALLOWED_ATTRIBUTES = {
  a: new Set(['href', 'name', 'target', 'rel', 'class', 'title']),
  img: new Set(['src', 'alt', 'title', 'width', 'height', 'class']),
  span: new Set(['data-line-number'])
};

const GLOBAL_ATTRIBUTES = new Set(['class', 'id', 'title']);
const ALLOWED_SCHEMES = new Set(['http', 'https', 'mailto', 'tel']);

function stripControlAndWhitespace(value) {
  let result = '';
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (code <= 0x20 || code === 0x7f) continue;
    result += char;
  }
  return result;
}

function isSafeUrl(value) {
  const compact = stripControlAndWhitespace(value);
  if (!compact) return true;
  if (compact.startsWith('//')) return false;
  if (compact.startsWith('{base}')) return true;

  const schemeMatch = compact.match(/^([a-z][a-z0-9+.-]*):/i);
  if (!schemeMatch) return true;
  return ALLOWED_SCHEMES.has(schemeMatch[1].toLowerCase());
}

function cleanNode(node) {
  for (const child of [...node.childNodes]) {
    if (child.nodeType === 8) {
      child.remove();
      continue;
    }
    if (child.nodeType !== 1) continue;

    const tag = child.tagName.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      child.remove();
      continue;
    }

    for (const attribute of [...child.attributes]) {
      const name = attribute.name.toLowerCase();
      const allowed = GLOBAL_ATTRIBUTES.has(name) || (ALLOWED_ATTRIBUTES[tag]?.has(name) ?? false);
      if (!allowed) {
        child.removeAttribute(attribute.name);
        continue;
      }
      if ((name === 'href' || name === 'src') && !isSafeUrl(attribute.value)) {
        child.removeAttribute(attribute.name);
      }
    }

    cleanNode(child);
  }
}

export function sanitize(html) {
  if (typeof html !== 'string' || html.length === 0) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  cleanNode(doc.body);
  return doc.body.innerHTML;
}
