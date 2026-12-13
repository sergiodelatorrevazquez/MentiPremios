import { validateSurveyAnswers } from '../domain/survey.rules';
import type { Pregunta, SurveySubmission } from '../domain/survey.types';
import {
  InvalidSubmissionError,
  PersistenceError,
} from './errors';

export interface SubmitSurveyInput {
  invitationId: string;
  questions: readonly Pregunta[];
  answers: Readonly<Record<string, string | undefined>>;
  justifications: Readonly<Record<string, string | undefined>>;
  persist: (submission: SurveySubmission) => Promise<void> | void;
}

export async function submitSurvey({
  invitationId,
  questions,
  answers,
  justifications,
  persist,
}: SubmitSurveyInput): Promise<SurveySubmission> {
  const surveyValidation = validateSurveyAnswers(questions, answers);
  const justificationValidation = questions.every((question) => {
    const justification = justifications[question.id];
    return typeof justification === 'string' && justification.trim().length > 0;
  });

  if (!surveyValidation.valid || !justificationValidation) {
    throw new InvalidSubmissionError('invalid-submission', 'invalid-submission');
  }

  const submission: SurveySubmission = {
    invitationId,
    answers: Object.fromEntries(
      questions.map((question) => [question.id, answers[question.id] as string]),
    ) as SurveySubmission['answers'],
    justifications: Object.fromEntries(
      questions.map((question) => [question.id, justifications[question.id] ?? '']),
    ) as SurveySubmission['justifications'],
  };

  try {
    await persist(submission);
  } catch (error) {
    // Se guarda la causa original para que `classifyNetworkError` pueda ver el
    // código real de Firebase a través del envoltorio.
    throw new PersistenceError(
      'persistence-error',
      error instanceof Error ? error.message : 'Unknown persistence error',
      { cause: error },
    );
  }

  return submission;
}
