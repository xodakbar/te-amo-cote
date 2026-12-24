# Regalo de Navidad

Página en React + Vite.

- Textos, fechas, destinos, carta y fotos: `src/contenido.js`
- Fotos: déjalas en `public/fotos` y agrégalas al arreglo `fotos`
- Canción: se reproduce desde YouTube; el video se cambia en `cancion.youtube`, dentro de `src/contenido.js`

```bash
npm install
npm run dev      # ver mientras editas
npm run build    # genera dist/
```

Para publicarla, sube el contenido de `dist/` a `public_html` (o a una subcarpeta) en cPanel.
La página lleva `noindex`, para que los buscadores no la listen.
