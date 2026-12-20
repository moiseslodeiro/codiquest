const NULLISH_LANG = { comment: /^$/ };

export function decodeHtmlEntities(str) {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = str;
  return textarea.value;
}

export function removeSharedIndentation(lines) {
  const nonEmptyLines = lines.filter((line) => line.trim() !== '');
  if (nonEmptyLines.length === 0) return lines;

  const minIndent = nonEmptyLines.reduce((min, line) => {
    const match = line.match(/^ */);
    return match ? Math.min(min, match[0].length) : min;
  }, Infinity);
  return lines.map((line) => line.slice(minIndent));
}

export async function waitForPrism() {
  if (window.Prism?.highlight) return;
  await new Promise((resolve) => {
    const interval = setInterval(() => {
      if (window.Prism?.highlight) {
        clearInterval(interval);
        resolve();
      }
    }, 10);
  });
}

export function highlightCode(code, { codeLang = 'hcl', showLines = true, prism } = {}) {
  const highlighter = prism || window.Prism;
  const lang = highlighter?.languages?.[codeLang] || NULLISH_LANG;
  const cleanedLines = removeSharedIndentation(code.split('\n'));

  if (showLines) {
    return cleanedLines
      .map((line, idx) => {
        const html = highlighter.highlight(line || ' ', lang, codeLang);
        return `<span class="line" data-line-number="${idx + 1}"><span class="line-number">${idx + 1}</span><span class="line-content">${html}</span></span>`;
      })
      .join('');
  }
  return highlighter.highlight(cleanedLines.join('\n'), lang, codeLang);
}
