# Portafolio · Marco Huaman

Mi portafolio personal como desarrollador Full Stack / Backend. Hecho con React + Vite, sin librerías de UI.

## Correr en local

```bash
npm install
npm run dev
```

## Actualizar el contenido

Todo el texto (experiencia, proyectos, stack, formación) está en `src/data/cv.js`.
La web y el CV en PDF salen de ese mismo archivo.

## Generar el CV en PDF

```bash
npm run cv
```

Crea `public/CV_Marco_Huaman.pdf` usando Edge o Chrome en modo headless.
Si el navegador está en otra ruta, defínela con la variable `CHROME_PATH`.

## Build

```bash
npm run build
```

La salida queda en `dist/`.
