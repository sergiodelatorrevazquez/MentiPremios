import { doc, getDoc, type Firestore } from 'firebase/firestore';
import type {
  JustificacionesPorPregunta,
  ResumenResultados,
} from '../../features/results/domain/results.types';
import { QUESTION_IDS, type QuestionId } from '../../features/survey/domain/survey.types';

const INVITATIONS_COLLECTION = 'codes';
const VOTES_COLLECTION = 'votes';
const VOTES_DOCUMENT = 'actual';
const ADMIN_FIELD = 'admin';
const VOTED_FIELD = 'voted';

/**
 * Lectura de los datos de la gala. Solo `get`: ni una consulta, ni un `list`.
 * El documento de resultados tiene identificador fijo. Sus datos se leen en la
 * vista de la gala; la invitación sí se lee por identificador, igual que en el
 * login, para comprobar que la palabra es la de quien organiza los premios.
 */
export class FirestoreResultsRepository {
  constructor(private readonly db: Firestore) {}

  /** Solo la invitación de organización ya usada para votar puede ver la gala. */
  async canAccessResults(id: string): Promise<boolean> {
    const snapshot = await getDoc(doc(this.db, INVITATIONS_COLLECTION, id));
    if (!snapshot.exists()) return false;

    const data = snapshot.data();

    if (typeof data !== 'object' || data === null) return false;

    const invitation = data as Record<string, unknown>;
    return invitation[ADMIN_FIELD] === true && invitation[VOTED_FIELD] === true;
  }

  /** Contadores guardados, o `null` si el documento todavía no tiene nada. */
  async findSummary(): Promise<ResumenResultados | null> {
    const snapshot = await getDoc(doc(this.db, VOTES_COLLECTION, VOTES_DOCUMENT));
    if (!snapshot.exists()) return null;

    return parseSummary(snapshot.data());
  }
}

/**
 * Un contador que no sea un número entero positivo se descarta. El documento
 * solo lo escriben los votos válidos, pero un valor raro no debe convertirse en
 * un `NaN` pintado en la tarta.
 */
function parseSummary(data: unknown): ResumenResultados | null {
  if (typeof data !== 'object' || data === null) return null;

  const record = data as Record<string, unknown>;
  const votos: Record<string, number> = {};

  for (const [opcionId, cantidad] of Object.entries(record)) {
    if (opcionId === 'justifications') continue;
    if (typeof cantidad !== 'number' || !Number.isFinite(cantidad) || cantidad <= 0) continue;

    votos[opcionId] = Math.floor(cantidad);
  }

  if (Object.keys(votos).length === 0) return null;

  return {
    votos,
    justificaciones: parseJustifications(record.justifications),
  };
}

function parseJustifications(value: unknown): JustificacionesPorPregunta {
  if (value === undefined) return {};
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Invalid justifications summary.');
  }

  const stored = value as Record<string, unknown>;
  const justificaciones: Partial<Record<QuestionId, readonly string[]>> = {};
  const questionIds: readonly QuestionId[] = Object.values(QUESTION_IDS);

  if (
    Object.keys(stored).length !== questionIds.length
    || questionIds.some((questionId) => !Object.prototype.hasOwnProperty.call(stored, questionId))
  ) {
    throw new Error('Invalid question in justifications summary.');
  }

  for (const questionId of questionIds) {
    const entries = stored[questionId];
    if (
      !Array.isArray(entries)
      || !entries.every((entry) => typeof entry === 'string' && entry.trim().length > 0)
    ) {
      throw new Error(`Invalid justifications for question ${questionId}.`);
    }

    justificaciones[questionId] = entries;
  }

  return justificaciones;
}