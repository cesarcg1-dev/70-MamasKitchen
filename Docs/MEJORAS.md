# Mejoras — 70-MamasKitchen

Lista de mejoras del proyecto. Cada mejora tiene un ID (M-001, M-002, etc.) para seguirla paso a paso.

## Estado

- Hecho: M-001
- Pendiente: M-002

---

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

- **Estado:** Pendiente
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
