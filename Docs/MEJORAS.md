# Mejoras — 70-MamasKitchen

Lista de mejoras del proyecto. Cada mejora tiene un ID (M-001, M-002, etc.) para seguirla paso a paso.

## Resumen

| ID | Nombre | Estado |
|---|---|---|
| M-001 | Crear el archivo `.env` con la clave de Spoonacular | Hecho |
| M-002 | Generar un mapa de la app | Hecho |
| M-003 | Guardar el menú de cada semana | Hecho |
| M-003.1 | Definir la llave de la semana y la forma de guardado | Hecho |
| M-003.2 | Actualizar el guardado en `src/js/utils.js` (por semana + migración) | Hecho |
| M-003.3 | Ajustar `src/js/mealPlan.mjs` para trabajar con la semana seleccionada | Hecho |
| M-003.4 | Agregar la barra lateral izquierda (año/semana) en la página principal | Hecho |
| M-003.5 | Conectar acciones (cambiar semana y guardar en la semana seleccionada) | Hecho |
| M-003.6 | Prueba completa del flujo por semanas | Hecho |
| M-004 | Agregar botón para crear una semana nueva | Hecho |

---

## Detalle de mejoras

## M-001 — Crear el archivo `.env` con la clave de Spoonacular

- **Estado:** Hecho
- **Prioridad:** Alta (sin esto la búsqueda de recetas no funciona)

### Qué
Crear el archivo `.env` dentro de `70-MamasKitchen/src/` para guardar la clave de la API de Spoonacular.

### Por qué
El código ya lee la clave desde una variable de entorno en `70-MamasKitchen/src/js/recipeService.js` (línea 3):

`const SPOONACULAR_API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;`

Si el archivo `.env` no existe, la app no tiene clave y muestra el error "Recipe search is not configured". Vite (la herramienta que corre el proyecto) solo entrega al código las variables que empiezan con `VITE_`.

### Cómo (pasos)
1. Crear el archivo `70-MamasKitchen/src/.env` (dentro de la carpeta `src/`, porque en `vite.config.js` el `root` está configurado como `src/` y Vite busca el `.env` ahí).
2. Escribir dentro esta línea (reemplaza el valor por tu clave real):
   ```env
   VITE_SPOONACULAR_API_KEY=TU_CLAVE_AQUI
   ```
3. Guardar el archivo. No hace falta tocar ningún otro archivo de código.

> Dónde está tu clave: la tienes anotada en `Spoonacular API.md` (en la raíz del espacio de trabajo). Cópiala ahí.
> Nota de seguridad: `.env` ya está en `70-MamasKitchen/.gitignore`, así que git lo va a ignorar y la clave no se subirá al repositorio. No pegues la clave en archivos que sí se suban.

### Prueba
1. Abrir una terminal en `70-MamasKitchen/`.
2. Ejecutar `npm run start`.
3. Abrir la página de búsqueda (Search).
4. Confirmar que se cargan recetas (tarjetas con imagen y nombre) y que no aparece el mensaje "Recipe search is not configured".
5. Si ya estaba corriendo, detener el servidor y volver a levantarlo (Vite lee el `.env` al iniciar) y luego haz **Ctrl+F5** en el navegador.

---

## M-002 — Generar un mapa de la app

- **Estado:** Hecho
- **Prioridad:** Media (ayuda a entender el proyecto antes de seguir cambiándolo)

### Qué
Crear un documento (por ejemplo `Docs/MAPA-APP.md`) que explique cómo está organizada la app.

### Por qué
El proyecto tiene varias páginas y varios archivos JavaScript. Un mapa claro permite ver rápido qué archivo hace qué, cómo se conectan y qué APIs usa cada parte. Esto evita perderse al hacer cambios.

### Cómo (pasos)
1. Revisar las páginas en `src/` (`index.html`, `search/`, `favorites/`, `shopping/`, `Inspiration/`).
2. Revisar los módulos en `src/js/` y anotar qué hace cada uno.
3. Explicar el flujo: qué página carga qué script y qué script llama a qué módulo.
4. Anotar las APIs externas (Spoonacular, TheMealDB) y dónde se usan.
5. Guardar el resultado en `Docs/MAPA-APP.md`.

### Prueba
1. Abrir `Docs/MAPA-APP.md`.
2. Confirmar que se entiende de un vistazo: páginas, scripts, módulos y APIs.
3. Verificar que los nombres de archivos y rutas coinciden con los reales del proyecto.

---

## M-003 — Guardar el menú de cada semana

- **Estado:** Hecho
- **Prioridad:** Media (define cómo se guardará y consultará el historial)

### Qué
Poder guardar el menú (plan de comidas) de cada semana, para no perderlo y poder consultar semanas anteriores.

### Por qué
Hoy el plan semanal se guarda como uno solo en `localStorage` (`mealPlannerMealPlan`). Si se cambia la semana, se pierde o se mezcla el menú anterior.

### Idea inicial (aún no definida)
- Mostrar una barra lateral izquierda con el **año** y la **semana**, para elegir qué semana ver en la pantalla principal.
- Todavía falta decidir el diseño y la forma exacta de guardado (esto se definirá antes de implementarlo).

### Subpasos (detalle)

#### M-003.1 — Definir la llave de la semana y la forma de guardado
- **Estado:** Hecho
- **Qué:** decidir cómo se identifica cada semana y cómo se guardan los datos.
- **Decisión:** usar llave `AÑO-Wnn` (ej. `2026-W51`), guardar en `localStorage` como `mealPlannerWeekPlans` (un objeto por semana) y guardar la semana seleccionada en `mealPlannerCurrentWeek`. Migrar una vez el dato viejo `mealPlannerMealPlan` a la semana actual.
- **Prueba:** decisión confirmada por César (sin cambio de código).

#### M-003.2 — Actualizar el guardado en `src/js/utils.js` (por semana + migración)
- **Estado:** Hecho
- **Qué:** agregar funciones para leer/guardar el plan por semana y migrar el dato viejo.
- **Cambio realizado:** en `src/js/utils.js` se agregó `getWeekKey()` y funciones en `storage` para semana actual y planes por semana (`getCurrentWeekKey`, `setCurrentWeekKey`, `getWeekPlans`, `setWeekPlans`, `getMealPlanForWeek`, `setMealPlanForWeek`). `getMealPlan()`/`setMealPlan()` siguen existiendo pero ahora leen/guardan la semana seleccionada. Si existe el dato viejo `mealPlannerMealPlan`, se migra una vez a `mealPlannerWeekPlans`.
- **Prueba:** verificar en consola del navegador que se lee/escribe la estructura nueva sin perder datos.

#### M-003.3 — Ajustar `src/js/mealPlan.mjs` para trabajar con la semana seleccionada
- **Estado:** Hecho
- **Qué:** hacer que el plan mostrado/edito corresponda a la semana seleccionada.
- **Cambio realizado:** en `src/js/mealPlan.mjs` la clase guarda `weekKey` (semana actual), muestra la semana en el encabezado y tiene `loadWeek(weekKey)` para cambiar de semana y recargar el plan.
- **Prueba:** el plan semanal se muestra normal y los cambios se guardan en la semana actual.

#### M-003.4 — Agregar la barra lateral izquierda (año/semana) en la página principal
- **Estado:** Hecho
- **Qué:** mostrar una barra lateral izquierda con año y semana para elegir qué semana ver.
- **Cambio realizado:** en `mealPlan.mjs` se agregó una barra lateral con años y semanas guardadas (y la semana actual). En `styles.css` se agregó el layout de 2 columnas (barra lateral + plan) y versión móvil en 1 columna.
- **Prueba:** se ve la barra lateral, se distingue la semana seleccionada y en móvil no rompe el diseño (Ctrl+F5).

#### M-003.5 — Conectar acciones (cambiar semana y guardar en la semana seleccionada)
- **Estado:** Hecho
- **Qué:** al hacer clic en una semana cargar su menú; al agregar receta desde Search, guardarla en la semana seleccionada.
- **Cambio realizado:** en `search.mjs` y `favorites.mjs` se reemplazó el guardado directo en `localStorage("mealPlannerMealPlan")` por `storage.getMealPlan()` / `storage.setMealPlan()`, para que usen la semana seleccionada.
- **Prueba:** cambiar de semana muestra su propio menú; agregar receta la deja en la semana correcta.

#### M-003.6 — Prueba completa del flujo por semanas
- **Estado:** Hecho
- **Qué:** validar el flujo completo de punta a punta.
- **Prueba:** crear menú en semana A, pasar a semana B, volver a A, recargar con **Ctrl+F5** y confirmar que todo se conserva. (Confirmada por César.)

---

## M-004 — Agregar botón para crear una semana nueva

- **Estado:** Hecho
- **Prioridad:** Media

### Qué
Agregar un botón para crear/agregar una semana nueva en la barra lateral.

### Por qué
Ahora la barra solo muestra semanas que ya existen en el guardado (y la semana actual). No hay una forma clara de crear una semana futura o pasada desde la interfaz.

### Cómo (pasos tentativos)
1. Definir cómo el usuario elige la semana nueva (por ejemplo, botón “+ Nueva semana” y un selector/entrada).
2. Agregar el botón en la barra lateral (`mealPlan.mjs`).
3. Guardar/seleccionar la semana nueva en `storage`.
4. Probar que la semana nueva aparece y se puede usar.

### Cambio realizado
- En `mealPlan.mjs` se agregó un selector de semana (`input type="week"`) y el botón “Agregar semana” en la barra lateral.
- Al agregar, se crea la semana vacía en el guardado (si no existe) y se selecciona.
- En `styles.css` se agregaron estilos simples para esos controles.

### Prueba
1. Abrir la página principal.
2. Elegir una semana en el selector y hacer clic en “Agregar semana”.
3. Confirmar que aparece la nueva semana en la barra lateral y queda seleccionada.
4. Agregar una receta en esa semana y confirmar que se guarda.
5. Hacer **Ctrl+F5** y confirmar que sigue ahí.
