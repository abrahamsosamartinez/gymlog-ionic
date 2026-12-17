// Servicio de almacenamiento.
// Se encarga SOLO de guardar y leer datos en el navegador con
// localStorage. Así, si el usuario cierra la app, sus entrenos
// siguen ahí la próxima vez que la abra (persistencia de datos).

const PREFIJO = 'gymlog-';

/** Guarda un valor (lo convierte a texto JSON) con una clave. */
export function guardar(clave, valor) {
  localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
}

/** Lee un valor guardado. Si no existe, devuelve el valor por defecto. */
export function leer(clave, porDefecto) {
  const texto = localStorage.getItem(PREFIJO + clave);
  if (texto === null) {
    return porDefecto;
  }
  try {
    return JSON.parse(texto);
  } catch {
    // Si el dato guardado está corrupto, mejor devolver el defecto
    // que romper la aplicación.
    return porDefecto;
  }
}
