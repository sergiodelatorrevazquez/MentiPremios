export type Paso = 'login' | 'welcome' | 'questions' | 'done';

export const QUESTION_IDS = {
  mensaje: 'mensaje',
  meme: 'meme',
  anecdota: 'anecdota',
  foto: 'foto',
  video: 'video',
  personaje: 'personaje',
  revolucion: 'revolucion',
  casper: 'casper',
  comefeas: 'comefeas',
  tonto: 'tonto',
  correa: 'correa',
} as const;

export type QuestionId = typeof QUESTION_IDS[keyof typeof QUESTION_IDS];
export type OptionId = `${QuestionId}-${number}`;

export interface Multimedia {
  tipo: 'imagen' | 'video';
  src: string;
  alt?: string;
  unavailable?: boolean;
  assetPath?: string;
  sources?: MultimediaSource[];
}

export interface MultimediaSource {
  src: string;
  type: 'video/mp4' | 'video/webm';
}

export interface Opcion {
  id: OptionId;
  texto: string;
  multimedia?: Multimedia;
}

export interface Pregunta {
  id: QuestionId;
  titulo: string;
  opciones: Opcion[];
}

export type Respuestas = Record<string, string>;
export type RespuestasEncuesta = Partial<Record<QuestionId, OptionId>>;
export type RespuestasCompletas = Record<QuestionId, OptionId>;
export type JustificacionesEncuesta = Partial<Record<QuestionId, string>>;

export interface SurveySubmission {
  invitationId: string;
  answers: RespuestasCompletas;
  justifications: Readonly<Record<QuestionId, string>>;
}

export interface PremioRespuesta {
  usuario: string;
  premios: Respuestas;
}

export interface CodigoInvitacion {
  voted: boolean;
}

export type CodigoInvitacionIdentificado = CodigoInvitacion & { id: string };