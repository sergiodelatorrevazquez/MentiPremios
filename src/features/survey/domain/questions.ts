import { QUESTION_IDS, type Opcion, type Pregunta, type QuestionId } from './survey.types';

const integrantesGrupo = [
  'Ale',
  '"Álvaro"',
  'Dani',
  'Enrique',
  'Fran',
  'Jorge',
  'Maroto',
  'Miguel',
  'Pablo',
  'Raúl',
  'Rodri',
  'Sergiodltv',
  'Sergio Reyes',
  'Víctor',
];

const textosPlaceholder = ['Placeholder 1', 'Placeholder 2', 'Placeholder 3', 'Placeholder 4'];

function opcionesIntegrantes(questionId: QuestionId): Opcion[] {
  return integrantesGrupo.map((texto, index) => ({
    id: `${questionId}-${index + 1}` as Opcion['id'],
    texto,
  }));
}

function opcionesPlaceholder(questionId: QuestionId): Opcion[] {
  return textosPlaceholder.map((texto, index) => ({
    id: `${questionId}-${index + 1}` as Opcion['id'],
    texto,
  }));
}

export const preguntas: Pregunta[] = [
  {
    id: QUESTION_IDS.mensaje,
    titulo: 'Mensaje del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.mensaje),
  },
  {
    id: QUESTION_IDS.meme,
    titulo: 'Meme del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.meme),
  },
  {
    id: QUESTION_IDS.anecdota,
    titulo: 'Anécdota del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.anecdota),
  },
  {
    id: QUESTION_IDS.foto,
    titulo: 'Foto del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.foto),
  },
  {
    id: QUESTION_IDS.video,
    titulo: 'Video del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.video),
  },
  {
    id: QUESTION_IDS.personaje,
    titulo: 'Personaje secundario del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.personaje),
  },
  {
    id: QUESTION_IDS.revolucion,
    titulo: 'Revolución del Año',
    opciones: opcionesIntegrantes(QUESTION_IDS.revolucion),
  },
  {
    id: QUESTION_IDS.casper,
    titulo: 'Casper del Año',
    opciones: opcionesIntegrantes(QUESTION_IDS.casper),
  },
  {
    id: QUESTION_IDS.comefeas,
    titulo: 'Comefeas del Año',
    opciones: opcionesIntegrantes(QUESTION_IDS.comefeas),
  },
  {
    id: QUESTION_IDS.tonto,
    titulo: 'Tonto del Año',
    opciones: opcionesIntegrantes(QUESTION_IDS.tonto),
  },
  {
    id: QUESTION_IDS.correa,
    titulo: 'Correa del Año',
    opciones: opcionesIntegrantes(QUESTION_IDS.correa),
  },
];
