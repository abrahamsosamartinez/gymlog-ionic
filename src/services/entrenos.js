// Servicio de entrenos: la "lógica de negocio" de la app.
// Las páginas no guardan datos directamente; le piden todo a este
// servicio. Así el código queda ordenado y es fácil de defender:
// páginas = lo que se ve, servicios = lo que se hace con los datos.

import {
  GRUPOS_MUSCULARES,
  RANGOS,
} from '../models/entreno';
import { guardar, leer } from './almacenamiento';

const CLAVE_ENTRENOS = 'entrenos';
const CLAVE_RUTINAS = 'rutinas';

/** Fecha de hace N días en formato ISO (para los datos de ejemplo). */
function haceDias(dias) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() - dias);
  return fecha.toISOString().slice(0, 10);
}

/**
 * Datos de ejemplo que se cargan la primera vez que se abre la app,
 * para que no se vea vacía. En cuanto el usuario guarda algo, mandan
 * sus datos reales.
 */
function entrenosDeEjemplo() {
  return [
    {
      id: 'ejemplo-1',
      fecha: haceDias(1),
      grupoMuscular: 'Brazo',
      duracionMin: 55,
      completado: true,
      notas: 'Buenas sensaciones, subí peso en curl.',
      ejercicios: [
        { nombre: 'Curl con barra', series: 4, repeticiones: 10, pesoKg: 30 },
        { nombre: 'Press francés', series: 4, repeticiones: 12, pesoKg: 25 },
        { nombre: 'Curl martillo', series: 3, repeticiones: 12, pesoKg: 14 },
      ],
    },
    {
      id: 'ejemplo-2',
      fecha: haceDias(3),
      grupoMuscular: 'Pecho',
      duracionMin: 65,
      completado: true,
      notas: '',
      ejercicios: [
        { nombre: 'Press banca', series: 4, repeticiones: 8, pesoKg: 70 },
        { nombre: 'Press inclinado con mancuernas', series: 3, repeticiones: 10, pesoKg: 26 },
        { nombre: 'Aperturas en polea', series: 3, repeticiones: 14, pesoKg: 15 },
      ],
    },
    {
      id: 'ejemplo-3',
      fecha: haceDias(5),
      grupoMuscular: 'Espalda',
      duracionMin: 60,
      completado: true,
      notas: 'Dominadas con lastre por primera vez.',
      ejercicios: [
        { nombre: 'Dominadas', series: 4, repeticiones: 8, pesoKg: 5 },
        { nombre: 'Remo con barra', series: 4, repeticiones: 10, pesoKg: 60 },
        { nombre: 'Jalón al pecho', series: 3, repeticiones: 12, pesoKg: 55 },
      ],
    },
    {
      id: 'ejemplo-4',
      fecha: haceDias(7),
      grupoMuscular: 'Pierna',
      duracionMin: 70,
      completado: true,
      notas: '',
      ejercicios: [
        { nombre: 'Sentadilla', series: 4, repeticiones: 8, pesoKg: 90 },
        { nombre: 'Peso muerto rumano', series: 3, repeticiones: 10, pesoKg: 80 },
        { nombre: 'Prensa', series: 3, repeticiones: 12, pesoKg: 160 },
      ],
    },
    {
      id: 'ejemplo-5',
      fecha: haceDias(9),
      grupoMuscular: 'Hombro',
      duracionMin: 45,
      completado: false,
      notas: 'Quedó a medias por falta de tiempo.',
      ejercicios: [
        { nombre: 'Press militar', series: 4, repeticiones: 8, pesoKg: 40 },
        { nombre: 'Elevaciones laterales', series: 4, repeticiones: 14, pesoKg: 10 },
      ],
    },
  ];
}

function rutinasDeEjemplo() {
  return [
    {
      id: 'rutina-1',
      nombre: 'Empuje',
      dia: 'Lunes',
      grupoMuscular: 'Pecho',
      ejercicios: ['Press banca', 'Press inclinado', 'Fondos', 'Elevaciones laterales'],
      activa: true,
    },
    {
      id: 'rutina-2',
      nombre: 'Tirón',
      dia: 'Miércoles',
      grupoMuscular: 'Espalda',
      ejercicios: ['Dominadas', 'Remo con barra', 'Jalón al pecho', 'Curl con barra'],
      activa: true,
    },
    {
      id: 'rutina-3',
      nombre: 'Pierna completa',
      dia: 'Viernes',
      grupoMuscular: 'Pierna',
      ejercicios: ['Sentadilla', 'Peso muerto rumano', 'Prensa', 'Gemelos de pie'],
      activa: true,
    },
    {
      id: 'rutina-4',
      nombre: 'Brazo y abdomen',
      dia: 'Sábado',
      grupoMuscular: 'Brazo',
      ejercicios: ['Curl martillo', 'Press francés', 'Plancha', 'Crunch en polea'],
      activa: false,
    },
  ];
}

/** Devuelve todos los entrenos, del más reciente al más antiguo. */
export function obtenerEntrenos() {
  const entrenos = leer(CLAVE_ENTRENOS, null);
  if (entrenos === null) {
    const ejemplo = entrenosDeEjemplo();
    guardar(CLAVE_ENTRENOS, ejemplo);
    return ejemplo;
  }
  return [...entrenos].sort((a, b) => b.fecha.localeCompare(a.fecha));
}

/** Añade un entreno nuevo y lo guarda. */
export function anadirEntreno(entreno) {
  const nuevo = {
    ...entreno,
    id: Date.now().toString(),
  };
  const entrenos = obtenerEntrenos();
  guardar(CLAVE_ENTRENOS, [nuevo, ...entrenos]);
  return nuevo;
}

/** Borra un entreno por su id. */
export function borrarEntreno(id) {
  const entrenos = obtenerEntrenos().filter((e) => e.id !== id);
  guardar(CLAVE_ENTRENOS, entrenos);
}

/** Devuelve las rutinas semanales. */
export function obtenerRutinas() {
  const rutinas = leer(CLAVE_RUTINAS, null);
  if (rutinas === null) {
    const ejemplo = rutinasDeEjemplo();
    guardar(CLAVE_RUTINAS, ejemplo);
    return ejemplo;
  }
  return rutinas;
}

/** Activa o desactiva una rutina y guarda el cambio. */
export function cambiarRutinaActiva(id, activa) {
  const rutinas = obtenerRutinas().map((r) =>
    r.id === id ? { ...r, activa } : r
  );
  guardar(CLAVE_RUTINAS, rutinas);
  return rutinas;
}

/**
 * Volumen de un entreno: series x repeticiones x peso de cada
 * ejercicio, sumado. Es la medida básica de cuánto se ha levantado.
 */
export function volumenEntreno(entreno) {
  return entreno.ejercicios.reduce(
    (total, ej) => total + ej.series * ej.repeticiones * ej.pesoKg,
    0
  );
}

/**
 * XP que da un entreno. Idea de gamificación: cuanto más volumen,
 * más experiencia, y con la experiencia se sube de rango.
 */
export function xpEntreno(entreno) {
  return Math.round(volumenEntreno(entreno) / 10);
}

/** XP total acumulado en un grupo muscular. */
export function xpPorGrupo(
  entrenos,
  grupo
) {
  return entrenos
    .filter((e) => e.grupoMuscular === grupo && e.completado)
    .reduce((total, e) => total + xpEntreno(e), 0);
}

// XP necesaria para alcanzar cada rango (índice = posición en RANGOS).
const XP_POR_RANGO = [0, 300, 800, 1500, 2500, 4000];

/** Calcula el rango y el progreso de un grupo muscular según su XP. */
export function progresoDeGrupo(
  entrenos,
  grupo
) {
  const xp = xpPorGrupo(entrenos, grupo);
  let indice = 0;
  for (let i = 0; i < XP_POR_RANGO.length; i++) {
    if (xp >= XP_POR_RANGO[i]) indice = i;
  }
  const esMaximo = indice === RANGOS.length - 1;
  const xpActual = XP_POR_RANGO[indice];
  const xpSiguiente = esMaximo ? null : XP_POR_RANGO[indice + 1];
  const progreso = esMaximo
    ? 1
    : (xp - xpActual) / (xpSiguiente - xpActual);
  return { rango: RANGOS[indice], xp, progreso, xpSiguienteRango: xpSiguiente };
}

/** Estadísticas generales para la vista de progreso. */
export function estadisticas(entrenos) {
  const completados = entrenos.filter((e) => e.completado);
  const xpTotal = completados.reduce((t, e) => t + xpEntreno(e), 0);
  const volumenTotal = completados.reduce((t, e) => t + volumenEntreno(e), 0);
  const minutosTotales = completados.reduce((t, e) => t + e.duracionMin, 0);
  // Grupo muscular más entrenado.
  let grupoFavorito = GRUPOS_MUSCULARES[0];
  let maximo = -1;
  for (const grupo of GRUPOS_MUSCULARES) {
    const veces = completados.filter((e) => e.grupoMuscular === grupo).length;
    if (veces > maximo) {
      maximo = veces;
      grupoFavorito = grupo;
    }
  }
  return {
    totalEntrenos: entrenos.length,
    completados: completados.length,
    xpTotal,
    volumenTotal,
    minutosTotales,
    grupoFavorito,
  };
}
