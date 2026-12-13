import { describe, expect, it } from 'vitest';
import { preguntas } from '../../../src/features/survey/domain/questions';
import { QUESTION_IDS, type Pregunta } from '../../../src/features/survey/domain/survey.types';

/** Grid sizes the presentation layer knows how to lay out. */
const SUPPORTED_OPTION_COUNTS = [4, 6, 8, 14];
const INTEGRANTES_GRUPO = [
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
const PREMIOS_DE_GRUPO = [
  QUESTION_IDS.revolucion,
  QUESTION_IDS.casper,
  QUESTION_IDS.comefeas,
  QUESTION_IDS.tonto,
  QUESTION_IDS.correa,
];
const PREMIOS_CON_PLACEHOLDERS = [
  QUESTION_IDS.mensaje,
  QUESTION_IDS.meme,
  QUESTION_IDS.anecdota,
  QUESTION_IDS.foto,
  QUESTION_IDS.video,
  QUESTION_IDS.personaje,
];

const optionIdsOf = (pregunta: Pregunta) => pregunta.opciones.map((opcion) => opcion.id);

describe('catálogo de preguntas', () => {
  it('cubre exactamente los identificadores declarados en el dominio', () => {
    expect(preguntas.map((pregunta) => pregunta.id).sort()).toEqual(
      Object.values(QUESTION_IDS).sort(),
    );
  });

  it('presenta los premios en el orden solicitado', () => {
    expect(preguntas.map((pregunta) => pregunta.titulo)).toEqual([
      'Mensaje del Año',
      'Meme del Año',
      'Anécdota del Año',
      'Foto del Año',
      'Video del Año',
      'Personaje secundario del Año',
      'Revolución del Año',
      'Casper del Año',
      'Comefeas del Año',
      'Tonto del Año',
      'Correa del Año',
    ]);
  });

  it('incluye a todos los integrantes en cada premio de grupo', () => {
    for (const questionId of PREMIOS_DE_GRUPO) {
      const pregunta = preguntas.find((item) => item.id === questionId)!;

      expect(pregunta.opciones.map((opcion) => opcion.texto)).toEqual(INTEGRANTES_GRUPO);
    }
  });

  it('usa cuatro placeholders en los premios restantes', () => {
    for (const questionId of PREMIOS_CON_PLACEHOLDERS) {
      const pregunta = preguntas.find((item) => item.id === questionId)!;

      expect(pregunta.opciones.map((opcion) => opcion.texto)).toEqual([
        'Placeholder 1',
        'Placeholder 2',
        'Placeholder 3',
        'Placeholder 4',
      ]);
    }
  });

  it('no repite identificadores de pregunta', () => {
    const ids = preguntas.map((pregunta) => pregunta.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('no repite identificadores de opcion dentro de una pregunta', () => {
    const offenders = preguntas
      .filter((pregunta) => new Set(optionIdsOf(pregunta)).size !== pregunta.opciones.length)
      .map((pregunta) => pregunta.id);

    expect(offenders).toEqual([]);
  });

  it('no repite identificadores de opcion entre preguntas distintas', () => {
    const ids = preguntas.flatMap(optionIdsOf);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('deriva el identificador de opcion del identificador de su pregunta', () => {
    const offenders = preguntas.flatMap((pregunta) =>
      pregunta.opciones
        .filter((opcion) => !opcion.id.startsWith(`${pregunta.id}-`))
        .map((opcion) => opcion.id),
    );

    expect(offenders).toEqual([]);
  });

  it('ofrece un titulo y un texto visibles en cada pregunta y opcion', () => {
    const offenders = preguntas.flatMap((pregunta) => [
      ...(pregunta.titulo.trim().length > 0 ? [] : [`titulo:${pregunta.id}`]),
      ...pregunta.opciones
        .filter((opcion) => opcion.texto.trim().length === 0)
        .map((opcion) => `opcion:${opcion.id}`),
    ]);

    expect(offenders).toEqual([]);
  });

  it('mantiene el numero de opciones dentro de las retículas que la interfaz soporta', () => {
    const counts = preguntas.map((pregunta) => pregunta.opciones.length);

    expect(Math.min(...counts)).toBeGreaterThanOrEqual(2);
    expect(counts.every((count) => SUPPORTED_OPTION_COUNTS.includes(count))).toBe(true);
  });

  it('deja las opciones provisionales sin contenido multimedia', () => {
    expect(preguntas.flatMap((pregunta) => pregunta.opciones)
      .some((opcion) => opcion.multimedia)).toBe(false);
  });

  it('describe el mismo tipo de medio en todas las opciones de su pregunta', () => {
    const offenders = preguntas
      .filter((pregunta) => new Set(
        pregunta.opciones.map((opcion) => opcion.multimedia?.tipo).filter(Boolean),
      ).size > 1)
      .map((pregunta) => pregunta.id);

    expect(offenders).toEqual([]);
  });

  it('no expone campos fuera de los declarados por el dominio', () => {
    const offenders = preguntas.flatMap((pregunta) => [
      ...Object.keys(pregunta)
        .filter((key) => !['id', 'opciones', 'titulo'].includes(key))
        .map((key) => `pregunta:${pregunta.id}.${key}`),
      ...pregunta.opciones.flatMap((opcion) => Object.keys(opcion)
        .filter((key) => !['id', 'texto', 'multimedia'].includes(key))
        .map((key) => `opcion:${opcion.id}.${key}`)),
    ]);

    expect(offenders).toEqual([]);
  });
});
