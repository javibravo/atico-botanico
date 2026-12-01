# Ático en alquiler · Edificio Vilella, El Botánico

Página estática, de una sola pantalla, para anunciar el alquiler del ático de
C/ Luis Rodríguez Figueroa, 39, Edificio Vilella, 38400 Puerto de la Cruz
(Tenerife). Solo HTML, CSS y JavaScript: no hay backend ni paso de compilación.

La página está en español y en inglés. Por defecto se abre en español.
`?lang=en` la abre en inglés, y la elección se recuerda en el navegador.

## Verla en local

Desde esta carpeta:

```bash
python3 -m http.server 47321
```

Abre [http://127.0.0.1:47321](http://127.0.0.1:47321).

## Cambiar las fotos

1. Copia los JPG en la carpeta `fotos/`.
2. Edita el array `FOTOS`, al principio de `js/anuncio.js`. La primera foto es la portada.

```js
const FOTOS = [
  {
    src: "fotos/IMG_0001.jpg",
    alt: { es: "Terraza superior al sol", en: "Upper terrace in the sun" },
    pie: { es: "Terraza de la planta cubierta", en: "Roof terrace" },
    wide: false,
  },
];
```

`alt` es el texto para quien no ve la imagen. `pie` es el texto bajo la foto y en el visor. Los dos van en español y en inglés. `wide: true` sirve para una panorámica: en escritorio ocupa dos columnas.

El croquis no va en ese array. Déjalo como `fotos/plano.jpg` (el nombre ya está en `PLANO`, en el mismo archivo). Si el archivo está, el plano aparece con zoom.

La web publicada está en [https://javibravo.github.io/atico-botanico/](https://javibravo.github.io/atico-botanico/).

Para que WhatsApp muestre la portada, `og:image` en `index.html` apunta a `https://javibravo.github.io/atico-botanico/fotos/IMG_20180804_100319.jpg`. El resto de imágenes, estilos y scripts usan rutas relativas (`css/styles.css`, `js/anuncio.js`, `fotos/…`), sin barra inicial, para que funcionen dentro de esa carpeta.

## Cambiar el precio

En `js/anuncio.js`, dentro de `CONFIG`:

```js
precioMensual: 1400,
```

Ese número actualiza los precios visibles, el título y la descripción para compartir. El texto que rodea al precio (`€ al mes`, `/ month`) está en `TEXTOS`.

## Cambiar el contacto

En el mismo objeto `CONFIG`:

```js
telefonoWhatsapp: "34626740196",
telefonoVisible: "+34 626 74 01 96",
emailContacto: "javibravo85@gmail.com",
```

- Teléfono para el enlace: solo dígitos, con prefijo de país, sin espacios. Ejemplo: `34626740196`.
- `telefonoVisible` es el número tal como se muestra en el botón.
- Correo: una dirección normal.

Mientras sigan los textos `TELEFONO_WHATSAPP` o `EMAIL_CONTACTO`, el botón correspondiente no se muestra y la página avisa de que falta rellenarlo. El mensaje de WhatsApp y el asunto del correo están en `TEXTOS` (`mensajeWhatsapp`, `asuntoEmail`, `cuerpoEmail`), en español y en inglés.

## Cambiar los textos

En `js/anuncio.js`, el objeto `TEXTOS` tiene dos bloques: `es` y `en`. Cada clave es la misma en los dos idiomas y coincide con el atributo `data-i18n` del HTML. Para cambiar una frase, edita las dos versiones.

Los pies y los textos alternativos de las fotos están en el array `FOTOS`, también con `es` y `en`.

El selector de idioma está en la cabecera. `?lang=en` fuerza el inglés; `?lang=es`, el español. Si no hay parámetro, se usa lo que la persona eligió la última vez.

## Publicarlo gratis

Sube el contenido de esta carpeta (no hace falta instalar nada).

### GitHub Pages

El sitio está en el repositorio [javibravo/atico-botanico](https://github.com/javibravo/atico-botanico), rama `main`, carpeta raíz. Hay un archivo vacío `.nojekyll` en la raíz para que Pages publique también las carpetas tal cual.

La dirección pública es [https://javibravo.github.io/atico-botanico/](https://javibravo.github.io/atico-botanico/).

Si hubiera que volver a activarlo: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

### Netlify Drop

1. Entra en [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra esta carpeta.
3. Netlify te da una URL al momento. Puedes cambiar el nombre del sitio en la configuración.

### Cloudflare Pages

1. En el panel de Cloudflare: Workers y Pages → Crear → Pages → Cargar activos directamente (Direct Upload).
2. Sube esta carpeta.
3. Al terminar, Cloudflare muestra la URL del sitio.

Cuando tengas la URL pública, actualiza `og:image` en `index.html` para que la vista previa de WhatsApp incluya la foto de portada.
