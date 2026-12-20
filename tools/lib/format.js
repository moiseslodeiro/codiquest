import prettier from 'prettier';

function protectRawSvelteBlocks(content) {
  return content.replace(/^([ \t]*)(<(?:Code|File)\b)/gm, (match, indent, tag, offset, source) => {
    const before = source.slice(Math.max(0, offset - 80), offset);
    if (before.includes('<!-- prettier-ignore -->')) return match;
    return `${indent}<!-- prettier-ignore -->\n${indent}${tag}`;
  });
}

export async function formatGenerated(filePath, content) {
  const config = await prettier.resolveConfig(filePath);
  const options = { ...config, filepath: filePath };
  const source = filePath.endsWith('.svelte') ? protectRawSvelteBlocks(content) : content;
  // The Svelte formatter needs a second pass to reach its stable layout for some long text blocks.
  const firstPass = await prettier.format(source, options);
  return prettier.format(firstPass, options);
}
