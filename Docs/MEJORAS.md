# Mejoras — 70-MamasKitchen

Lista de mejoras del proyecto. Cada mejora tiene un ID (M-001, M-002, etc.) para seguirla paso a paso.

## Estado

- Pendiente: M-001

---

## M-001 — Crear el archivo `.env` con la clave de Spoonacular

- **Estado:** Pendiente
- **Prioridad:** Alta (sin esto la búsqueda de recetas no funciona)

### Qué
Crear el archivo `.env` dentro de `70-MamasKitchen/` para guardar la clave de la API de Spoonacular.

### Por qué
El código ya lee la clave desde una variable de entorno en `70-MamasKitchen/src/js/recipeService.js` (línea 3):

`const SPOONACULAR_API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;`

Si el archivo `.env` no existe, la app no tiene clave y muestra el error "Recipe search is not configured". Vite (la herramienta que corre el proyecto) solo entrega al código las variables que empiezan con `VITE_`.

### Cómo (pasos)
1. Crear el archivo `70-MamasKitchen/.env` (junto a `package.json`).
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
5. Si ya estaba corriendo, detener el servidor y volver a levantarlo (Vite lee el `.env` al iniciar) y hacer **Ctrl+F5** en el navegador.
