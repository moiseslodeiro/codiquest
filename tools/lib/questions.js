export function parseQuestionFile(fileContent) {
  const questions = [];

  const questionSections = fileContent.split('---\n').filter((section) => section.trim() !== '');

  questionSections.forEach((section, index) => {
    const lines = section.split('\n').filter((line) => line.trim() !== '');

    if (index === 0) {
      let _moduleInfo = {
        title: lines[0].trim(),
        shortDescription: '',
        image: '',
        icon: 'list.svg',
        public: false,
        linksTo: ''
      };
      questions.push({ info: JSON.stringify(_moduleInfo), icon: '', levels: [] });
    } else {
      const questionText = lines[0].trim();

      const codeBlockMatch = section.match(/```(\w+)\n([\s\S]*?)```/);
      if (codeBlockMatch) {
        const codeLang = codeBlockMatch[1].trim();
        const codeContent = codeBlockMatch[2].trim();

        questions[questions.length - 1].levels.push({
          type: 'FillCode',
          content: {
            title: 'Descripción',
            text: questionText.startsWith('```') ? '' : questionText,
            codeBlock: codeContent,
            codeLang,
            shuffle: true
          }
        });
      } else {
        const answers = [];
        for (let i = 1; i < lines.length; i++) {
          const answerMatch = lines[i].match(/\[(x|\s|)\]\s*(.*)/);
          if (answerMatch) {
            const correct = answerMatch[1] === 'x';
            const answerText = answerMatch[2].trim();
            answers.push({ text: answerText, correct });
          }
        }

        questions[questions.length - 1].levels.push({
          type: 'Choose',
          content: {
            checkboxes: true,
            shuffle: true,
            text: questionText,
            answers
          }
        });
      }
    }
  });

  return questions;
}

export function renderQuestionsModule(questions) {
  return `// | •⩊• | < codiquest importer!
import Choose from '#lib/templates/Choose.svelte';
import FillCode from '#lib/templates/FillCode.svelte';

export const moduleInfo = '${
    questions[0].info
  }';\nexport const levels = [{}];\nexport const questions = ${JSON.stringify(
    questions[0].levels,
    null,
    2
  )
    .replaceAll(/"type": "Choose"/g, 'type: Choose')
    .replaceAll(/"type": "FillCode"/g, 'type: FillCode')
    .replaceAll(/"text":/g, 'text:')
    .replaceAll(/"title":/g, 'title:')
    .replaceAll(/"codeBlock":/g, 'codeBlock:')
    .replaceAll(/"codeLang":/g, 'codeLang:')
    .replaceAll(/"correct":/g, 'correct:')};\n`
    .replace(/moduleInfo = '{(.*?)}';/, 'moduleInfo = { $1 };')
    .replaceAll('"answers":', 'answers:')
    .replaceAll('"checkboxes":', 'checkboxes:')
    .replaceAll('"shuffle":', 'shuffle:')
    .replaceAll('"content":', 'content:');
}
