import { marked } from 'marked';
import { renderFillCodeFile } from './templates.js';

export function parseBrowserBlocks(content) {
  return content.replace(/````[ \t]*Browser[^\n]*\n([\s\S]*?)````/g, (_, inner) => {
    return `:::BROWSER:::\n${inner.trim()}\n:::_BROWSER:::`;
  });
}

export function maskHashesInFileBlocks(content) {
  return content.replace(/````\s*File\b([^\n]*)\n([\s\S]*?)\n````/g, (match, props, body) => {
    let maskedBody = body
      .replaceAll(/^# /gm, ':::FILE_HASH::: ')
      .replaceAll(/^#{2}/gm, ':::FILE_2HASH::: ')
      .replaceAll(/^#{3}/gm, ':::FILE_3HASH::: ')
      .replaceAll(/^#{4}/gm, ':::FILE_4HASH::: ')
      .replaceAll(/\$/gm, ':::DOLLAR:::')
      .replaceAll(/!\[/g, ':::FILE_IMG:::');
    return `\`\`\`\` File${props}\n${maskedBody}\n\`\`\`\``;
  });
}

export function slugify(text, maxLength = 100) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength);
}

export function parseMessageBlocks(content) {
  return content.replace(
    /^\[!(\w+)\]\s+(.+)$/gm,
    (_, type, text) => `<Message type="${type.toUpperCase()}">${text.trim()}</Message>`
  );
}

export function parseImagesToModal(content) {
  const re = /!\[(.*?)\]\(([^)\s]+)\)/g;
  return content.replaceAll(re, (match, alt, rawPath) => {
    const [srcRaw, query = ''] = rawPath.split('?');
    const src = srcRaw.replace(/^\/?static\//, '');
    const params = new URLSearchParams(query);
    const size = params.get('s') || params.get('size') || '';
    const align = params.get('align') || '';
    const modal = params.get('modal') || 'false';
    return `<ModalImage src="${src}" alignment="${align}" width="${size}" alt="${alt}" modal="${modal}" />`;
  });
}

export function isTestBlock(content) {
  let insideCodeBlock = false;

  const lines = content.split('\n');
  for (let line of lines) {
    if (/^\s*```/.test(line)) {
      insideCodeBlock = !insideCodeBlock;
      continue;
    }

    if (insideCodeBlock) continue;

    if (/^\s*\[[x ]]/i.test(line)) {
      return true;
    }
  }

  return false;
}

export function parseTestBlock(content, index) {
  const lines = content.trim().split('\n').filter(Boolean);
  const [text, ...answerLines] = lines;
  const resources = extractResourcesSection(content);
  const answers = answerLines
    .map((line) => {
      const match = line.match(/^\[(x| )\] (.+)/i);
      if (!match) return null;
      const correct = match[1].toLowerCase() === 'x';
      const answerText = match[2].trim();
      return `{ text: \`${answerText}\`, correct: ${correct} }`;
    })
    .filter(Boolean);

  return `
<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Choose from '#lib/templates/Choose.svelte';
  const resources = ${JSON.stringify(resources, null, 2)};
  const quiz_${index} = {
    checkboxes: true,
    shuffle: true,
    text: \`${text.trim()}\`,
    answers: [
      ${answers.join(',\n      ')}
    ]
  };
</script>
<Choose {...quiz_${index}} {resources}/>`.trim();
}

export function isFillCodeBlock(content) {
  const match = content.match(/```(\w*)\n([\s\S]+?)\n```/m);
  if (!match) return false;
  return /\$[^$\n\s]+\$/m.test(match[2]);
}

export function parseFillCodeBlock(content, title) {
  const match = content.match(/^(.*?)(```(\w*)\n([\s\S]+?)\n```)([\s\S]*)$/ms);
  if (!match) return null;

  const [, rawBefore, , codeLang = 'txt', codeBlock, rawAfter] = match;

  const before = marked.parse(parseImagesToModal(parseMessageBlocks(rawBefore.trim()))).trim();
  const after = marked.parse(parseImagesToModal(parseMessageBlocks(rawAfter.trim()))).trim();

  return renderFillCodeFile({ title, codeLang, codeBlock, before, after });
}

export function extractResourcesSection(markdown) {
  const lines = markdown.split('\n');
  const resources = [];
  let insideResources = false;

  for (let line of lines) {
    if (/^##\s+(Recursos|Resources)/i.test(line)) {
      insideResources = true;
      continue;
    }

    if (insideResources) {
      if (/^#{1,6}\s+/.test(line)) break;
      const match = line.match(/^- \[(.+?)\]\((.+?)\)/);
      if (match) {
        resources.push({
          title: match[1],
          url: match[2]
        });
      }
    }
  }

  return resources;
}

export function removeResourcesSection(markdown) {
  const lines = markdown.split('\n');
  const newLines = [];
  let insideResources = false;

  for (let line of lines) {
    if (/^##\s+(Recursos|Resources)/i.test(line)) {
      insideResources = true;
      continue;
    }

    if (insideResources) {
      if (/^#{1,6}\s+/.test(line)) {
        insideResources = false;
        newLines.push(line);
      }
      continue;
    }

    newLines.push(line);
  }

  return newLines.join('\n');
}

export function parseSections(markdown) {
  const lines = markdown.split('\n');
  const sections = [];
  let current = null;

  for (const line of lines) {
    const match = line.match(/^# (.+)/);
    if (match) {
      if (current) sections.push(current);

      const title = match[1].trim();
      const slug = slugify(title.split('::')[0].trim());

      current = { title, slug, content: '' };
    } else if (current) {
      current.content += line + '\n';
    }
  }

  if (current) sections.push(current);

  return sections;
}
