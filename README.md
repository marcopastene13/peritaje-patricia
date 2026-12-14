# Patricia Santander · Peritajes psicológicos

Landing page de Patricia Santander Pérez, psicóloga clínica y perito judicial acreditada ante Cortes de Apelaciones del país (Centro Psicológico Centenario, Maipú).

## Stack

- React 19 + Vite 8
- Tailwind CSS 4 (configurado en `src/index.css` con `@theme`, sin `tailwind.config.js`)
- Íconos: `lucide-react`
- Tipografías autoalojadas: Fraunces (títulos) e Inter (texto) vía Fontsource

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # build de producción en dist/
npm run lint
```

## Editar contenido

Todos los textos, servicios, trayectoria, formación y datos de contacto están en **`src/data/site.js`**.
No hace falta tocar los componentes para cambiar un teléfono, agregar un curso o cambiar un horario.

Imágenes en `public/images/`:

- `patricia.webp` / `patricia.jpg`: retrato (640×800)
- `og-image.jpg`: imagen al compartir el link (1200×630)

Si cambias el teléfono o el correo, actualiza también el bloque JSON-LD de `index.html`.
