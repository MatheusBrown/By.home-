import { Question } from '../types/immunology';
import { QUESTIONS_UNIT_1 } from './questionsUnit1';
import { QUESTIONS_UNIT_2 } from './questionsUnit2';
import { QUESTIONS_UNIT_3 } from './questionsUnit3';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_UNIT_1,
  ...QUESTIONS_UNIT_2,
  ...QUESTIONS_UNIT_3,
];

export function getQuestionsByTopic(topicId: number): Question[] {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionsByUnit(unitId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.unitId === unitId);
}
