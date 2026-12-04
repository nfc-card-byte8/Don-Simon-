# Carta digital · Don Simón (empanadas criollas)

Web estática (HTML + CSS + JS, sin build) para tarjeta NFC. La tarjeta lleva la URL de GitHub Pages:

1. **Inicio** (`index.html`): foto, logo y dos botones — **Menú** y **Deja tu reseña** (Google).
2. **Carta** (`carta.html`): Empanadas · Platos · Bebidas, en español e inglés, con buscador y filtro de alérgenos.

## Dónde se edita cada cosa
- `data/menu.js` → nombre, categorías, platos, precios, descripciones, enlace de reseña (`links.review`), contacto.
- `data/en.js` → traducciones al inglés (la clave es el texto en español).
- `data/alergenos.js` → alérgenos por plato (`[]` ninguno, `null` = consultar al personal). **Orientativo: lo confirma el restaurante.**
- `assets/logo.webp`, `assets/cover.webp`, `assets/dishes/`, `assets/gallery/` → imágenes.

## Publicar
Settings → Pages → «Deploy from a branch» → `main` / `(root)` → Save. URL: `https://USUARIO.github.io/REPO/` (grabarla en la tarjeta como registro URL).

## Enlaces directos
`carta.html#bebidas`, `carta.html#platos`, `carta.html#empanadas`, o el `id` de una categoría (`#combos`, `#pollo-frito`, `#milanesa`, `#salchipapa`, `#extras`).
