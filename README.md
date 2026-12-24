# Regalo de Navidad

Página en React + Vite.

- Textos, fechas, destinos, carta y fotos: `src/contenido.js`
- Fotos: déjalas en `public/fotos` y agrégalas al arreglo `fotos`
- Canción de fondo: deja el MP3 en `public/musica/2022.mp3`

```bash
npm install
npm run dev      # ver mientras editas
npm run build    # genera dist/
```

Para publicarla, sube el contenido de `dist/` a `public_html` (o a una subcarpeta) en cPanel.
La página lleva `noindex`, para que los buscadores no la listen.
