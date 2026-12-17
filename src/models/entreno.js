// Modelos de datos de la aplicación.
// Tenerlos en un archivo aparte es una buena práctica: así todas las
// páginas y servicios usan exactamente la misma forma de datos.
// Como el proyecto está en JavaScript, la forma de cada objeto se
// documenta con comentarios y con funciones que crean objetos nuevos.

/** Grupos musculares con los que trabaja la app. */
export const GRUPOS_MUSCULARES = [
  'Pecho',
  'Espalda',
  'Pierna',
  'Brazo',
  'Hombro',
  'Abdomen',
];

/** Rangos por músculo, de menor a mayor, como en los videojuegos. */
export const RANGOS = [
  'Bronce',
  'Plata',
  'Oro',
  'Platino',
  'Diamante',
  'Maestro',
];

/**
 * Crea un ejercicio con la forma que usa la app:
 * { nombre, series, repeticiones, pesoKg }.
 */
export function crearEjercicio(nombre, series, repeticiones, pesoKg) {
  return { nombre, series, repeticiones, pesoKg };
}

/**
 * Crea un entrenamiento con la forma que usa la app:
 * { id, fecha, grupoMuscular, ejercicios, duracionMin, completado, notas }.
 * La fecha va en formato ISO, por ejemplo 2026-12-16.
 */
export function crearEntreno(datos) {
  return {
    id: datos.id ?? Date.now().toString(),
    fecha: datos.fecha,
    grupoMuscular: datos.grupoMuscular,
    ejercicios: datos.ejercicios ?? [],
    duracionMin: datos.duracionMin ?? 0,
    completado: datos.completado ?? false,
    notas: datos.notas ?? '',
  };
}

/**
 * Crea una rutina semanal con la forma que usa la app:
 * { id, nombre, dia, grupoMuscular, ejercicios, activa }.
 */
export function crearRutina(datos) {
  return {
    id: datos.id ?? Date.now().toString(),
    nombre: datos.nombre,
    dia: datos.dia,
    grupoMuscular: datos.grupoMuscular,
    ejercicios: datos.ejercicios ?? [],
    activa: datos.activa ?? true,
  };
}
