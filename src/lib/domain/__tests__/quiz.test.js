import { describe, expect, it } from 'vitest';
import {
  applyAnswerSelection,
  countCheckedAnswers,
  countCorrectAnswers,
  formatQuestionPreview,
  isChooseAnswerSolved,
  pickRandomQuestions,
  prepareChooseAnswers,
  selectQuestionsByIds,
  tickCountdown,
  toggleQuestionSelection,
  withRealIds
} from '../quiz.js';

describe('isChooseAnswerSolved', () => {
  const answers = [
    { text: 'A', correct: true, checked: true },
    { text: 'B', correct: false, checked: false }
  ];

  it('returns true when every correct answer is checked and no incorrect one is checked', () => {
    expect(isChooseAnswerSolved(answers)).toBe(true);
  });

  it('returns false when a correct answer is not checked', () => {
    expect(isChooseAnswerSolved([{ text: 'A', correct: true, checked: false }])).toBe(false);
  });

  it('returns false when an incorrect answer is checked', () => {
    expect(
      isChooseAnswerSolved([
        { text: 'A', correct: true, checked: true },
        { text: 'B', correct: false, checked: true }
      ])
    ).toBe(false);
  });
});

describe('prepareChooseAnswers', () => {
  const answers = [
    { text: 'A', correct: true },
    { text: 'B', correct: false },
    { text: 'C', correct: true }
  ];

  it('assigns order and unchecked state without mutating the input', () => {
    const prepared = prepareChooseAnswers(answers, false);

    expect(prepared.answers).toEqual([
      { text: 'A', correct: true, order: 0, checked: false },
      { text: 'B', correct: false, order: 1, checked: false },
      { text: 'C', correct: true, order: 2, checked: false }
    ]);
    expect(answers[0].order).toBeUndefined();
  });

  it('uses checkbox type when more than one answer is correct', () => {
    const prepared = prepareChooseAnswers(answers, false);

    expect(prepared.correctAnswersNumber).toBe(2);
    expect(prepared.questionType).toBe('checkbox');
  });

  it('uses radio type when only one answer is correct', () => {
    const prepared = prepareChooseAnswers([{ text: 'A', correct: true }], false);

    expect(prepared.correctAnswersNumber).toBe(1);
    expect(prepared.questionType).toBe('radio');
  });

  it('keeps the order with a neutral shuffle comparator', () => {
    const prepared = prepareChooseAnswers(answers, true, () => 0.5);

    expect(prepared.answers.map((answer) => answer.text)).toEqual(['A', 'B', 'C']);
  });
});

describe('applyAnswerSelection', () => {
  const answers = [
    { order: 0, checked: true },
    { order: 1, checked: false }
  ];

  it('clears the other answers when the question type is radio', () => {
    expect(applyAnswerSelection(answers, 'radio', 1, true)).toEqual([
      { order: 0, checked: false },
      { order: 1, checked: true }
    ]);
  });

  it('keeps the other answers when the question type is checkbox', () => {
    expect(applyAnswerSelection(answers, 'checkbox', 1, true)).toEqual([
      { order: 0, checked: true },
      { order: 1, checked: true }
    ]);
  });
});

describe('answer counters', () => {
  it('counts only checked answers', () => {
    expect(countCheckedAnswers([{ checked: true }, { checked: false }, { checked: true }])).toBe(2);
  });

  it('counts only answers strictly equal to true', () => {
    expect(countCorrectAnswers([true, false, undefined, true])).toBe(2);
  });
});

describe('tickCountdown', () => {
  it('decrements seconds when there are seconds left', () => {
    expect(tickCountdown({ hours: 0, minutes: 1, seconds: 5 })).toEqual({
      hours: 0,
      minutes: 1,
      seconds: 4,
      expired: false
    });
  });

  it('borrows a minute when seconds reach zero', () => {
    expect(tickCountdown({ hours: 0, minutes: 1, seconds: 0 })).toEqual({
      hours: 0,
      minutes: 0,
      seconds: 59,
      expired: false
    });
  });

  it('borrows an hour when minutes and seconds reach zero', () => {
    expect(tickCountdown({ hours: 1, minutes: 0, seconds: 0 })).toEqual({
      hours: 0,
      minutes: 59,
      seconds: 0,
      expired: false
    });
  });

  it('marks the timer expired when everything reaches zero', () => {
    expect(tickCountdown({ hours: 0, minutes: 0, seconds: 0 })).toEqual({
      hours: 0,
      minutes: 0,
      seconds: 0,
      expired: true
    });
  });
});

describe('question selection', () => {
  const questions = [{ id: 'q0' }, { id: 'q1' }, { id: 'q2' }];

  it('selects questions by ids in order and ignores out-of-range ids', () => {
    expect(selectQuestionsByIds(questions, ['2', '0', '9'])).toEqual([{ id: 'q2' }, { id: 'q0' }]);
  });

  it('picks a limited shuffled list without mutating the input', () => {
    const picked = pickRandomQuestions(questions, 2, () => 0.5);

    expect(picked).toEqual([{ id: 'q0' }, { id: 'q1' }]);
    expect(questions[0].realId).toBeUndefined();
  });

  it('attaches real ids to copied questions without mutating the input', () => {
    const withIds = withRealIds(questions);

    expect(withIds.map((question) => question.realId)).toEqual([0, 1, 2]);
    expect(questions[0].realId).toBeUndefined();
  });

  it('toggles a question id in a new selection array', () => {
    expect(toggleQuestionSelection([0, 2], 1)).toEqual([0, 2, 1]);
    expect(toggleQuestionSelection([0, 2, 1], 2)).toEqual([0, 1]);
  });
});

describe('formatQuestionPreview', () => {
  it('strips HTML tags from the question text', () => {
    expect(formatQuestionPreview('<p>Hola <strong>mundo</strong></p>')).toBe('Hola mundo');
  });

  it('falls back to a default label when the text is empty', () => {
    expect(formatQuestionPreview('')).toBe('Pregunta sin enunciado');
  });

  it('truncates long text with an ellipsis at the cut length', () => {
    expect(formatQuestionPreview('abcdefghij', 4)).toBe('abcd...');
  });
});
