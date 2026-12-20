export function isChooseAnswerSolved(answers) {
  const correctMarked = answers.filter((answer) => answer.correct && answer.checked).length;
  const incorrectMarked = answers.filter((answer) => !answer.correct && answer.checked).length;
  const totalCorrect = answers.filter((answer) => answer.correct).length;
  return correctMarked === totalCorrect && incorrectMarked === 0;
}

export function prepareChooseAnswers(answers, shuffle, random = Math.random) {
  const prepared = answers.map((answer, index) => ({
    ...answer,
    order: index,
    checked: false
  }));
  const ordered = shuffle ? prepared.sort(() => 0.5 - random()) : prepared;
  const correctAnswersNumber = ordered.filter((answer) => answer.correct === true).length;
  return {
    answers: ordered,
    correctAnswersNumber,
    questionType: correctAnswersNumber > 1 ? 'checkbox' : 'radio'
  };
}

export function applyAnswerSelection(answers, questionType, orderId, checked) {
  const reset =
    questionType === 'radio' ? answers.map((answer) => ({ ...answer, checked: false })) : answers;
  return reset.map((answer) => (answer.order === orderId ? { ...answer, checked } : answer));
}

export function countCheckedAnswers(answers) {
  return answers.filter((answer) => answer.checked === true).length;
}

export function countCorrectAnswers(answers) {
  return answers.filter((answer) => answer == true).length;
}

export function tickCountdown({ hours, minutes, seconds }) {
  if (seconds === 0 && minutes > 0) {
    return { hours, minutes: minutes - 1, seconds: 59, expired: false };
  }
  if (seconds === 0 && minutes === 0 && hours > 0) {
    return { hours: hours - 1, minutes: 59, seconds, expired: false };
  }
  if (seconds === 0 && minutes === 0 && hours === 0) {
    return { hours, minutes, seconds, expired: true };
  }
  return { hours, minutes, seconds: seconds - 1, expired: false };
}

export function selectQuestionsByIds(questions, ids) {
  const questionnaire = [];
  ids.forEach((id) => {
    if (id < questions.length) {
      questionnaire.push(questions[id]);
    }
  });
  return questionnaire;
}

export function pickRandomQuestions(questions, limit, random = Math.random) {
  return questions
    .slice()
    .sort(() => 0.5 - random())
    .slice(0, limit);
}

export function withRealIds(questions) {
  return questions.map((question, index) => ({ ...question, realId: index }));
}

export function toggleQuestionSelection(selectedIds, id) {
  if (selectedIds.includes(id)) {
    return selectedIds.filter((selectedId) => selectedId !== id);
  }
  return [...selectedIds, id];
}

export function formatQuestionPreview(text, cut = 200) {
  const rawText = text || 'Pregunta sin enunciado';
  let cleanText = rawText.replace(/<[^>]*>/g, '');
  if (cleanText.length > cut) {
    cleanText = cleanText.substring(0, cut) + '...';
  }
  return cleanText;
}
