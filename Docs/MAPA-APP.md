# Mapa de la app — Mama's Kitchen

Documento de referencia rápida para entender cómo está organizada la app.
Basado en el código real del proyecto (`70-MamasKitchen`).

## 1) Qué es

- **Nombre:** Mama's Kitchen (planificador de comidas semanal).
- **Tipo:** sitio web de varias páginas (multi-página), hecho con HTML, CSS y JavaScript "vanilla" (sin framework).
- **Herramienta de desarrollo/build:** Vite (`vite.config.js`).
- **Carpeta fuente:** `src/` (Vite usa `root: "src/"`).
- **Guardado de datos:** `localStorage` del navegador (no hay base de datos ni login).

## 2) Páginas (HTML) y qué script carga cada una

| Página (archivo) | URL típica | Script que carga | Qué muestra |
|---|---|---|---|
| `src/index.html` | `/` | `src/js/mealPlan.js` | Plan semanal (Meal Plan). |
| `src/search/index.html` | `/search/` | `src/js/search.js` | Búsqueda de recetas (Spoonacular). |
| `src/favorites/index.html` | `/favorites/` | `src/js/favorites.js` | Recetas guardadas como favoritas. |
| `src/shopping/index.html` | `/shopping/` | `src/js/shopping.js` | Lista de compras generada del plan. |
| `src/Inspiration/index.html` | `/Inspiration/` | `src/js/inspiration.js` | Recetas de inspiración (TheMealDB). |

Todas las páginas comparten la misma estructura: `#site-header`, `#main`, `#site-footer` y `#toast-container`.

## 3) Módulos JavaScript (`src/js/`)

| Archivo | Rol | Depende de |
|---|---|---|
| `utils.js` | Utilidades compartidas: cargar header/footer (`loadHeaderFooter`), modal (`showModal`, `showRecipeDetailsModal`), notificaciones (`toast`), y almacenamiento en `localStorage` (`storage.get/setFavorites`, `storage.get/setMealPlan`). | DOM / `localStorage` |
| `recipeService.js` | **Conexión con Spoonacular**. Lee la clave de `import.meta.env.VITE_SPOONACULAR_API_KEY` y llama a `https://api.spoonacular.com`. Exporta `getAllRecipes`, `searchRecipes`, `getRecipeById`, `getRandomRecipes`. | `utils.js` (toast), API Spoonacular |
| `RecipeCard.mjs` | Componente reutilizable para dibujar una tarjeta de receta (imagen, título, tiempo, porciones, etiquetas, botones). | `utils.js` |
| `search.mjs` | Clase `SearchView`: muestra el buscador y la grilla de recetas; filtra; permite agregar al plan y marcar favoritos. | `utils.js`, `recipeService.js`, `RecipeCard.mjs` |
| `search.js` | Punto de entrada de la página Search. Carga header/footer, pide recetas a Spoonacular (al azar o por tipo según la URL) y crea `SearchView`. | `utils.js`, `search.mjs`, `recipeService.js` |
| `mealPlan.mjs` | Clase `MealPlan`: dibuja el plan semanal (grilla en escritorio, tarjetas apiladas en móvil), permite ver/quitar recetas y redirige a Search para agregar. | `utils.js` |
| `mealPlan.js` | Punto de entrada de la página inicio. Carga header/footer y monta `MealPlan`. | `utils.js`, `mealPlan.mjs` |
| `favorites.mjs` | Clase `FavoritesView`: lista favoritos guardados, permite agregar al plan o quitar de favoritos. | `utils.js`, `RecipeCard.mjs` |
| `favorites.js` | Punto de entrada de la página Favoritos. Monta `FavoritesView`. | `favorites.mjs` |
| `shoppingView.mjs` | Clase `ShoppingView`: lee el plan semanal, extrae ingredientes (`extendedIngredients`), los agrupa por pasillo y combina cantidades si la unidad coincide. | `utils.js` |
| `shopping.js` | Punto de entrada de la página Compras. Monta `ShoppingView`. | `shoppingView.mjs` |
| `inspiration.mjs` | Clase `InspirationView`: pide 3 recetas al azar a TheMealDB y las muestra con botón para refrescar. | `utils.js` |
| `inspiration.js` | Punto de entrada de la página Inspiración. Carga header/footer y monta `InspirationView`. | `utils.js`, `inspiration.mjs` |
| `main.js` | Solo carga header/footer. **No está conectado a ninguna página HTML** actualmente (la página de inicio usa `mealPlan.js`). | `utils.js` |

## 4) Flujo (cómo se conectan)

```text
Página HTML
  └─ carga su script de entrada (*.js)
       ├─ loadHeaderFooter()  -> trae src/public/partials/header.html y footer.html
       ├─ lee/escribe localStorage (utils.storage)
       │    ├─ mealPlannerMealPlan   (plan semanal)
       │    └─ mealPlannerFavorites  (favoritos)
       └─ monta una Vista (*.mjs)
            ├─ SearchView  -> recipeService.js -> Spoonacular API
            ├─ MealPlan    -> (lee plan) -> enlace a /search/?type=...&day=...&meal=...
            ├─ FavoritesView -> (lee favoritos)
            ├─ ShoppingView  -> (lee plan y arma lista)
            └─ InspirationView -> TheMealDB API
```

## 5) APIs externas

| API | Dónde se usa | Para qué | Clave |
|---|---|---|---|
| Spoonacular (`https://api.spoonacular.com`) | `src/js/recipeService.js` (usado por Search) | Buscar recetas, recetas al azar, detalle por id | Sí. Variable `VITE_SPOONACULAR_API_KEY` en `src/.env` (no se sube a git). |
| TheMealDB (`https://www.themealdb.com/api/json/v1/1`) | `src/js/inspiration.mjs` | Recetas de inspiración al azar | No requiere clave. |

## 6) Datos guardados en el navegador (localStorage)

- `mealPlannerMealPlan`: objeto por día y tipo de comida (breakfast/lunch/dinner/snack) con la receta guardada.
- `mealPlannerFavorites`: lista (arreglo) de recetas favoritas.

## 7) Notas útiles (cosas que conviene saber)

- Para que Spoonacular funcione, el `.env` debe estar en `src/.env` (porque `vite.config.js` define `root: "src/"`) y hay que reiniciar `npm run start` después de crearlo.
- `main.js` existe pero ninguna página lo usa hoy.
- La página de Favoritos envuelve `#main` dentro de un `<main>`; las otras páginas usan `#main` como `<section>` directamente (pequeña inconsistencia de estructura).
- No hay pruebas automáticas de la app en sí; el script `npm run test` existe (Jest) pero no se revisaron pruebas en este mapa.
