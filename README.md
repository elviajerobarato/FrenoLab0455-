# FrenoLab 0455

App educativa estática para **GitHub Pages** orientada al módulo **0455 – Sistemas de transmisión y frenado** del ciclo de **Técnico/a en Electromecánica de Vehículos Automóviles**.

## Archivos
- `index.html`
- `styles.css`
- `app.js`

## Qué hace
- Presenta **casos prácticos** sobre ABS, fading térmico y circuito hidráulico.
- Evalúa respuestas de **tipo test**, **verdadero/falso**, **selección múltiple** y **respuesta breve**.
- Proporciona **feedback automático** y una **retroalimentación opcional con Gemini** si el usuario introduce su propia API key.

## Despliegue en GitHub Pages
1. Crea un repositorio en GitHub.
2. Sube estos archivos a la rama principal (`main`) o a la rama que uses para Pages.
3. En **Settings > Pages**, selecciona la rama y carpeta raíz (`/root`).
4. Guarda y espera a que GitHub Pages publique la web.

## Importante sobre Gemini
- **No** incluyas una API key en el código.
- La app está pensada como **prototipo**: el usuario pega su propia clave en el navegador si quiere activar el feedback con IA.
- Para entornos de producción o centros educativos conviene usar una solución del lado servidor o una capa adicional de seguridad.
