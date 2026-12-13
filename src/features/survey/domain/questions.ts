import { QUESTION_IDS, type Opcion, type Pregunta, type QuestionId } from './survey.types';
import { MULTIMEDIA_ASSET_PATHS, resolveMultimediaAsset } from './multimediaRegistry';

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

const textosMensaje = [
  '"Oye tú se nota que estabas gorda tienes que perder muchísimos kilos pedazo de puta chupasela a mi amigo con esa cara de cerda" - Fran sobre la muchcha que se comió Enrique, que entrenaba en el gimnasio de Jorge',
  '"Maroto gordo si tuvieras el cerebro igual que la polla . Madremia" - Dani',
  '"José es un cabronazo de novio , y de soltero eres un cachorro abandonado venga" - Dani',
  '"Novea Jose encima con poca experiencia que le va a dar igual que te corras rápido o que no se te empalme" - Fran',
  '"Estáis preparados para que migue venda su viaje del plaza a la casa como la mayor epopeya jamás contada" - Pablo, un día que hubo una buena tormenta',
  '"El banquete es una rave" - Dani, sobre la boda de Álvaro con la alternativa',
  '"Hay gustos y gustos, si al jose le gustan FEISIMAS, que se le va a hacer" - Víctor (eran mensajes separados pero los he juntado, Víctor aprende a escribir del tirón)',
  '"Oye lo digo ya, primera y última vez q me tomáis por gilipollas y hoy porque me he contenido pero la próxima os pego una torta y me la suda quien haya sido y por muy amigo que sea" - Rodri, no hace falta el contexto',
  '"No se Sergio loco pero yo había pensado el puerto que lo mismo conil se nos hace pesao y eso asiq a ver si el puerto o algo no se al final conil ya hemos estao y eso y no se lo mismo el puerto de Maria esa jajaja o puerto de Santa María creo que no se pero que se me había ocurrio de ir o algo al final conil Yoqse el Jose ya ha follado allí y eso jajaja q buena historia fue esa yo al final creo q se la inventaron el Miguel y esta gente pero no se al final como en el puerto podemos ir por eso del Jose q allí no ha follado todavía pues a ver se me había ocurrió de ir al puerto de María jajaja perdón de Santa María jaja a ver pues lo había pensado así y digo a ver que dice esta gente" - Raúl',
  '"Porque se ríe el pelo nancy" - Dani'];

const textosMeme = [
  'El pato que interrumpe',
  'Joseal dice: que baiteada',
  'Dani prime',
  'Viva el Rock and Roll'];

const textosAnecdota = [
  'Chinada de Rodri por la caída a lo Fernando Torres',
  'Enrique le vende a la profesora de religión del Revello que estudió allí',
  'Rodri se pasa 15 minutos de la segunda parte en Granada perdido en las gradas',
  'Hinda le pregunta a Jose cómo te llamas después de una hora hablando',
  'Enrique calvo en Movistar 1,1M de reproducciones',
  'La policía se lleva a Sergiodltv por mear como si fuera un pederasta',
  'Dani prime',
  'Ale le dice a Ornella: Pero bueno nos liamos tu y yo'];
  
const textosFoto = ['Placeholder 1', 'Placeholder 2', 'Placeholder 3', 'Placeholder 4'];
const textosVideo = ['Placeholder 1', 'Placeholder 2', 'Placeholder 3', 'Placeholder 4'];
const textosPersonaje = ['Placeholder 1', 'Placeholder 2', 'Placeholder 3', 'Placeholder 4'];

const audiosDelAno = [
  { texto: 'Sergio y la aventura con la policía', path: MULTIMEDIA_ASSET_PATHS.audio1 },
  { texto: 'Enrique, no se que hace', path: MULTIMEDIA_ASSET_PATHS.audio2 },
  { texto: 'Maroto y el trabajo más original', path: MULTIMEDIA_ASSET_PATHS.audio3 },
  { texto: 'La madre de Maroto quería que se enteraran del robo en Marruecos', path: MULTIMEDIA_ASSET_PATHS.audio4 },
];

function opcionesIntegrantes(questionId: QuestionId): Opcion[] {
  return integrantesGrupo.map((texto, index) => ({
    id: `${questionId}-${index + 1}` as Opcion['id'],
    texto,
  }));
}

function opcionesPlaceholder(questionId: QuestionId, textos: readonly string[]): Opcion[] {
  return textos.map((texto, index) => ({
    id: `${questionId}-${index + 1}` as Opcion['id'],
    texto,
  }));
}

function opcionesAudio(): Opcion[] {
  return audiosDelAno.map((audio, index) => ({
    id: `${QUESTION_IDS.audio}-${index + 1}` as Opcion['id'],
    texto: audio.texto,
    multimedia: resolveMultimediaAsset(audio.path, audio.texto),
  }));
}

export const preguntas: Pregunta[] = [
  {
    id: QUESTION_IDS.mensaje,
    titulo: 'Mensaje del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.mensaje, textosMensaje),
  },
  {
    id: QUESTION_IDS.meme,
    titulo: 'Meme del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.meme, textosMeme),
  },
  {
    id: QUESTION_IDS.anecdota,
    titulo: 'Anécdota del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.anecdota, textosAnecdota),
  },
  {
    id: QUESTION_IDS.foto,
    titulo: 'Foto del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.foto, textosFoto),
  },
  {
    id: QUESTION_IDS.video,
    titulo: 'Video del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.video, textosVideo),
  },
  {
    id: QUESTION_IDS.audio,
    titulo: 'Audio del Año',
    opciones: opcionesAudio(),
  },
  {
    id: QUESTION_IDS.personaje,
    titulo: 'Personaje secundario del Año',
    opciones: opcionesPlaceholder(QUESTION_IDS.personaje, textosPersonaje),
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
