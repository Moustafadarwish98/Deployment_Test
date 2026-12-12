# Orvelle Atelier — Accessory Design Archive

A showcase-only website for a fictional accessories atelier (jewellery, eyewear, bags, scarves, watches).
Built with Vite and vanilla JavaScript. All products, people and data are invented; nothing is for sale.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
npm run preview
```

## Structure

- `src/data.js` – fake catalogue: 4 collections, 4 designers, 28 products, 78 colourways
- `src/art.js` – procedural SVG illustrations, drawn per product type/variant and tinted per colourway (no image files)
- `src/main.js` – hero carousel, collection & category filters, search, sort, saved items (localStorage), product viewer
- `src/style.css` – design system and responsive layout
