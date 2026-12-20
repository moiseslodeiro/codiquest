import { describe, expect, it } from 'vitest';
import { parseQuestionFile, renderQuestionsModule } from '../questions.js';

const questionMarkdown = `Título del módulo
---
¿Pregunta de opción?
[x] Correcta
[ ] Incorrecta
---
Rellena el código
\`\`\`js
const x = $valor$;
\`\`\`
`;

describe('parseQuestionFile', () => {
  it('parses module info and choose/fill-code levels from markdown sections', () => {
    const parsed = parseQuestionFile(questionMarkdown);

    expect(JSON.parse(parsed[0].info)).toEqual({
      title: 'Título del módulo',
      shortDescription: '',
      image: '',
      icon: 'list.svg',
      public: false,
      linksTo: ''
    });
    expect(parsed[0].levels).toEqual([
      {
        type: 'Choose',
        content: {
          checkboxes: true,
          shuffle: true,
          text: '¿Pregunta de opción?',
          answers: [
            { text: 'Correcta', correct: true },
            { text: 'Incorrecta', correct: false }
          ]
        }
      },
      {
        type: 'FillCode',
        content: {
          title: 'Descripción',
          text: 'Rellena el código',
          codeBlock: 'const x = $valor$;',
          codeLang: 'js',
          shuffle: true
        }
      }
    ]);
  });
});

describe('renderQuestionsModule', () => {
  it('renders the importable questions module with template references', () => {
    const parsed = parseQuestionFile(questionMarkdown);
    const output = renderQuestionsModule(parsed);

    expect(output).toContain('// | •⩊• | < codiquest importer!');
    expect(output).toContain("import Choose from '#lib/templates/Choose.svelte';");
    expect(output).toContain("import FillCode from '#lib/templates/FillCode.svelte';");
    expect(output).toContain(
      'export const moduleInfo = { "title":"Título del módulo","shortDescription":"","image":"","icon":"list.svg","public":false,"linksTo":"" };'
    );
    expect(output).toContain('export const levels = [{}];');
    expect(output).toContain('type: Choose,');
    expect(output).toContain('type: FillCode,');
    expect(output).toContain('text: "¿Pregunta de opción?",');
    expect(output).toContain('codeBlock: "const x = $valor$;",');
  });
});
