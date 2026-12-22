function escapeCodeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/{/g, '&#123;')
    .replace(/}/g, '&#125;');
}

function escapeLinkHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCodeBlock(code, language = '') {
  const componentMatch = language.match(/^([A-Z][\w]*)\s+(.*)/);
  if (componentMatch) {
    const [, component, props] = componentMatch;
    const safeContent = escapeCodeHtml(code.trim());

    return `<${component} ${props}>
${safeContent}
</${component}>`;
  }

  const escaped = escapeCodeHtml(code);
  return `<Code codeLang="${language}">
${escaped}
</Code>`;
}

export function renderLink(href, title, text) {
  const isInternal = href.startsWith('/');
  const safeHref = isInternal
    ? `{resolve('${href.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}')}`
    : escapeLinkHtml(href);
  const safeTitle = title ? ` title="${escapeLinkHtml(title)}"` : '';
  const safeText = escapeLinkHtml(text);
  const url = new URL(href, 'https://codiquest.com');
  const hostname = url.hostname;

  let domainClass = '';

  if (hostname.includes('youtube.com') || hostname.includes('youtu.be')) {
    domainClass = 'yt';
  } else if (hostname.includes('medium.com')) {
    domainClass = 'medium';
  } else if (hostname.includes('dev.to')) {
    domainClass = 'devto';
  } else if (hostname.includes('wikipedia.org')) {
    domainClass = 'wikipedia';
  } else if (hostname.includes('lenguajejs.com') || hostname.includes('lenguajecss.com')) {
    domainClass = 'manz';
  } else if (hostname.includes('github.com')) {
    domainClass = 'github';
  } else if (/^https?:/.test(href)) {
    domainClass = 'external';
  } else if (hostname.includes('codiquest.com') || hostname.startsWith('/')) {
    domainClass = 'internal';
  } else {
    console.log(hostname);
  }

  const rel = /^https?:/.test(href) ? ' rel="noopener noreferrer"' : '';
  const target = /^https?:/.test(href) ? ' target="_blank"' : '';

  const hrefAttr = isInternal ? `href=${safeHref}` : `href="${safeHref}"`;
  return `<a ${hrefAttr} class="link link-primary ${domainClass}"${safeTitle}${target}${rel}>${safeText}</a>`;
}

export function renderMessageHtml(messageType, text) {
  return `<Message type="${messageType}">${escapeCodeHtml(text)}</Message>`;
}

export function configureMarked(marked) {
  const renderer = new marked.Renderer();

  renderer.code = (code, language = '') => renderCodeBlock(code, language);
  renderer.link = (href, title, text) => renderLink(href, title, text);

  marked.setOptions({ gfm: true, breaks: true, renderer });

  marked.use({
    walkTokens(token) {
      if (token.type === 'paragraph' && /^::: code\s*/.test(token.raw)) {
        const match = token.raw.match(/^::: code\s*(\w*)\n([\s\S]+?)\n:::/);
        if (match) {
          token.type = 'code';
          token.lang = match[1] || '';
          token.text = match[2].trim();
          token.tokens = [];
          token.fenced = true;
        }
      }
      if (token.type === 'paragraph' && token.text?.startsWith('[!')) {
        const match = token.text.match(/^\[!(\w+)\]\s+([\s\S]+)/);
        if (match) {
          token.type = 'message';
          token.messageType = match[1].toUpperCase();
          token.text = match[2].trim();
        }
      }
    },
    extensions: [
      {
        name: 'message',
        level: 'block',
        start(src) {
          return src.match(/^\[!(\w+)\]/)?.index;
        },
        tokenizer(src) {
          const rule = /^\[!(\w+)\]\s+(.+?)(?:\n|$)/;
          const match = rule.exec(src);
          if (match) {
            return {
              type: 'message',
              raw: match[0],
              messageType: match[1].toUpperCase(),
              text: match[2].trim()
            };
          }
        },
        renderer(token) {
          return `<Message type="${token.messageType}">${marked.parseInline(token.text)}</Message>`;
        }
      }
    ]
  });
}
