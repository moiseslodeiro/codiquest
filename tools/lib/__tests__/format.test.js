import { describe, expect, it } from 'vitest';
import { formatGenerated } from '../format.js';

describe('formatGenerated', () => {
  it('preserves multi-line code content inside File and Code blocks', async () => {
    const source = `<Page>
<File icon="js" name="test.js">
export const moduleInfo = &#123;
  title: 'Instalando Codiquest',
  public: true
&#125;;
</File>
<Code codeLang="js">
const a = 1;
const b = 2;
</Code>
</Page>`;

    const formatted = await formatGenerated('src/modules/__format_test__.svelte', source);

    expect(formatted).toContain(
      '<File icon="js" name="test.js">\nexport const moduleInfo = &#123;\n  title: \'Instalando Codiquest\',\n  public: true\n&#125;;\n</File>'
    );
    expect(formatted).toContain('<Code codeLang="js">\nconst a = 1;\nconst b = 2;\n</Code>');
    expect(formatted).toContain('<!-- prettier-ignore -->');
  });
});
