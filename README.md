# GymLog · Tracker de Gimnasio (Ionic)

Aplicación multiplataforma desarrollada con **Ionic + React + JavaScript**
para registrar entrenamientos de gimnasio, consultar el historial,
organizar las rutinas semanales y ver el progreso con un sistema de
rangos por músculo (gamificación).

Proyecto de la asignatura de Desarrollo de Interfaces / Programación
Multimedia y Dispositivos Móviles — 2º DAM.

## ¿Qué hace la aplicación?

- **Historial de entrenamientos**: lista de entrenos con fecha, grupo
  muscular, ejercicios, volumen levantado (series × repeticiones × peso),
  duración y XP ganado. Incluye buscador, filtro por estado
  (todos / completados / pendientes), detalle en ventana modal,
  borrado con confirmación y temporizador de descanso entre series.
- **Nuevo entreno**: formulario completo (grupo muscular, fecha,
  duración, estado, ejercicios con series/repeticiones/peso y notas)
  con validación básica y mensajes toast.
- **Rutinas semanales**: tarjetas con la rutina de cada día
  (empuje, tirón, pierna, brazo), interruptor para activar/pausar
  cada rutina y botón para empezar el entreno.
- **Progreso y rangos**: estadísticas generales (entrenos completados,
  XP total, volumen total, grupo favorito) y rango por músculo
  (Bronce → Plata → Oro → Platino → Diamante → Maestro) con barra de
  progreso hacia el siguiente rango. El XP se calcula a partir del
  volumen levantado en los entrenos completados.

Los datos se guardan en el dispositivo con **localStorage**, así que
no se pierden al cerrar la aplicación. La primera vez se cargan unos
entrenos y rutinas de ejemplo para que la app no se vea vacía.

## Vistas

| Vista | Ruta | Descripción |
|---|---|---|
| Historial | `/entrenos` | Lista de entrenos, buscador, filtros, temporizador y detalle modal |
| Rutinas | `/rutinas` | Rutinas semanales activables |
| Progreso | `/progreso` | Estadísticas y rangos por músculo |
| Nuevo entreno | `/nuevo` | Formulario para registrar un entrenamiento |

La navegación principal es por pestañas inferiores (`IonTabs`) y el
formulario se abre con el botón flotante `+` (`IonFab`) o desde una rutina.

## Componentes Ionic utilizados

`IonApp`, `IonTabs`, `IonTabBar`, `IonTabButton`, `IonRouterOutlet`,
`IonPage`, `IonHeader`, `IonToolbar`, `IonTitle`, `IonContent`,
`IonSearchbar`, `IonSegment`, `IonSegmentButton`, `IonCard`
(+ header/title/subtitle/content), `IonList`, `IonItem`, `IonLabel`,
`IonBadge`, `IonChip`, `IonIcon`, `IonButton`, `IonFab`, `IonFabButton`,
`IonModal`, `IonInput`, `IonSelect`, `IonSelectOption`, `IonToggle`,
`IonTextarea`, `IonDatetime`, `IonProgressBar`, `IonGrid`, `IonRow`,
`IonCol`, además de alertas (`useIonAlert`) y toasts (`useIonToast`).

Componentes propios reutilizables:

- `TarjetaEntreno`: tarjeta resumen de un entreno.
- `TemporizadorDescanso`: cuenta atrás de descanso entre series.

## Servicios

- **`src/services/almacenamiento.js`**: guarda y lee datos en
  `localStorage` (persistencia). Solo sabe guardar/leer; no conoce
  la lógica del gimnasio.
- **`src/services/entrenos.js`**: lógica de negocio. Obtener, añadir
  y borrar entrenos; rutinas; cálculo de volumen, XP, rangos y
  estadísticas; datos de ejemplo iniciales.

Las páginas nunca acceden directamente a `localStorage`: siempre pasan
por los servicios. Así cada parte tiene una única responsabilidad.

## Estructura del proyecto

```
src/
  App.jsx                  Navegación por pestañas y rutas
  main.jsx                 Punto de entrada
  models/
    entreno.js             Modelos de datos (grupos musculares, rangos y funciones para crear entrenos, ejercicios y rutinas)
  services/
    almacenamiento.js      Persistencia con localStorage
    entrenos.js            Lógica de negocio (CRUD, XP, rangos)
  components/
    TarjetaEntreno.jsx     Tarjeta de un entreno
    TemporizadorDescanso.jsx
  pages/
    Entrenos.jsx           Historial
    Rutinas.jsx            Rutinas semanales
    Progreso.jsx           Estadísticas y rangos
    NuevoEntreno.jsx       Formulario de nuevo entreno
  theme/
    variables.css          Colores personalizados de Ionic
capturas/                  Capturas de la versión web
```

## Cómo ejecutar en local

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

Y abrir la dirección que muestra la terminal (normalmente
`http://localhost:5173`).

## Cómo desplegar la versión web

```bash
npm run build
```

Esto genera la carpeta `dist/` con la versión web lista para publicar
en cualquier hosting estático (GitHub Pages, Netlify, Vercel...).
Para probarla en local antes de publicar:

```bash
npm run preview
```

## Buenas prácticas aplicadas

- Separación por capas: modelos, servicios, componentes y páginas.
- Modelos de datos en JavaScript con constantes y funciones fábrica, documentados con comentarios.
- Componentes reutilizables en lugar de repetir código.
- Código comentado en español explicando el porqué de cada parte.
- Validación básica en el formulario y confirmación antes de borrar.
- Tema visual centralizado en `variables.css`.
- `.gitignore` para no subir `node_modules` ni `dist` al repositorio.

## Repositorio

Enlace a GitHub: _(pendiente de rellenar al subir el proyecto)_
