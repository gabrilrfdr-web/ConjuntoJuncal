# Conjunto Juncal

Sitio estático en español para conocer al conjunto, ver fotos y videos de sus presentaciones y solicitar una cotización por WhatsApp. Se compone de HTML, CSS, JavaScript puro y archivos multimedia locales.

## Abrir la página

1. Abre la carpeta del proyecto y haz doble clic en **index.html**. Usa Chrome, Edge u otro navegador moderno con JavaScript activado.
2. Prueba el menú, las flechas de portada, los filtros de galería y el botón **Ver en vivo**. En el visor puedes usar las flechas del teclado o cerrar con Esc.

Puedes consultar el sitio sin instalar programas, iniciar un servidor ni conectarte a Internet. Para continuar a WhatsApp o abrir Instagram necesitas conexión. El menú, la galería y el pie de página enlazan al perfil de [@conjuntoeljuncal](https://www.instagram.com/conjuntoeljuncal?hvrq=cDZuNmp0d3JyMGN1) en una pestaña nueva.

## Solicitudes de cotización

Elige **Cotizar evento** o un servicio. Las tarjetas dejan seleccionado el tipo de evento en el formulario. Completa nombre, teléfono, tipo de evento, fecha y lugar. Los detalles adicionales son opcionales. La fecha mínima se calcula según la hora de Panamá.

Al pulsar **Continuar a WhatsApp**, el navegador valida los campos y prepara un mensaje para [+507 6491-1629](https://wa.me/50764911629). Si se bloquea la nueva pestaña, aparece un enlace para volver a abrir la solicitud. El visitante revisa y envía el mensaje en WhatsApp. El conjunto confirma disponibilidad y precio por ese medio. El sitio no guarda solicitudes ni reserva fechas.

## ¿Para qué sirve `.nojekyll`?

`.nojekyll` es un archivo que puede estar vacío. Cuando publicas desde una rama, su presencia indica a GitHub Pages que omita Jekyll, una herramienta que genera páginas web a partir de plantillas y otros archivos de texto.

El sitio del Conjunto Juncal ya tiene el HTML, los estilos y los scripts listos para publicar. **Conserva `.nojekyll` junto a `index.html` y súbelo al repositorio** para que GitHub Pages publique esos archivos directamente. No necesitas escribir nada dentro. Si lo quitas, GitHub Pages puede volver a procesar el sitio con Jekyll. El archivo no afecta la vista local ni activa la publicación por sí solo. Consulta la [guía de GitHub Pages sobre la publicación de sitios estáticos](https://docs.github.com/es/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Publicar en GitHub Pages

Sube el contenido de la carpeta del proyecto sin comprimirlo. En la raíz del repositorio deben quedar `index.html`, `README.md`, `.nojekyll` y las carpetas `assets`, `css` y `js`. Todos los archivos individuales están por debajo del [límite de 25 MiB por archivo del navegador de GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).

### Desde el navegador

En el repositorio de GitHub, elige **Add file → Upload files**. Arrastra el contenido de la carpeta del proyecto. Comprueba que se incluyan `.nojekyll`, los dos videos y sus portadas. Confirma los cambios y continúa en **Activar GitHub Pages**. Consulta la [guía de carga de archivos](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

### Con GitHub Desktop

1. En [GitHub Desktop](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop), inicia sesión y crea un repositorio llamado `conjunto-juncal` en una carpeta nueva. Si ya tienes uno, abre su copia local.
2. Copia el contenido de la carpeta del proyecto a la raíz del repositorio, sin crear una carpeta intermedia.
3. En **Changes**, comprueba que estén seleccionados los dos MP4, las fotografías, las portadas, las fuentes, sus licencias y el resto de los archivos. Escribe un resumen y elige **Commit to main**.
4. Revisa los textos de historia y servicios y confirma que deseas publicar las imágenes, los videos y el número de contacto. Pulsa **Publish repository** para un repositorio nuevo o **Push origin** si ya está conectado. Con GitHub Free usa un repositorio público.

Para publicar cambios posteriores, guarda los archivos, revisa **Changes**, crea un nuevo commit y pulsa **Push origin**.

### Activar GitHub Pages

1. En GitHub, abre **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**. Selecciona `main` y `/ (root)` y guarda con **Save**. Si tu rama tiene otro nombre, selecciona la que contiene el sitio. Consulta la [guía oficial de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
2. Cuando termine la implementación, usa **Visit site** en la configuración de Pages. La dirección habitual de proyecto es `https://TU-USUARIO.github.io/conjunto-juncal/`. Las rutas relativas también funcionan en la raíz de un dominio personalizado.

## Verificación en la dirección publicada

- Abre la dirección que muestra Pages en una ventana privada. Comprueba el icono de pestaña y el logotipo del encabezado y del pie.
- Prueba el menú y las secciones en móvil y escritorio. Comprueba que no haya desplazamiento horizontal, textos cortados ni botones tapados.
- Recorre las tres fotos de portada. En **Galería**, verifica las seis fotos, los dos videos, sus controles y el cierre del visor. Si algún archivo da un error 404, revisa mayúsculas, espacios y extensión.
- Abre Instagram desde el menú, el botón **Síguenos en Instagram** y el usuario del pie. Comprueba que los tres enlaces abran el perfil de **@conjuntoeljuncal**.
- Envía el formulario vacío para comprobar las indicaciones. Luego usa datos de prueba y revisa el número, la fecha, los acentos y los saltos de línea del borrador en WhatsApp. Cierra el borrador sin enviarlo.

## Mantenimiento

- **index.html** contiene los textos, los enlaces a los archivos, las opciones de servicio y el contacto. Para cambiar el número, actualiza los dos enlaces de WhatsApp y sus textos. El formulario toma el destino del enlace de la sección de contacto.
- **css/styles.css** define el diseño para celulares y su adaptación a pantallas mayores. Las fuentes de los títulos se distribuyen en `assets/fonts/` con sus licencias. El resto del texto usa fuentes del sistema.
- **js/script.js** controla el menú, la portada, el visor, las validaciones y el mensaje. Si cambias los servicios, mantén iguales los valores de los atributos `data-event` y las opciones del selector de evento.
- **assets/** contiene el logotipo, seis fotografías y dos videos. Respeta sus nombres, incluidos los espacios de `mienbros femeninos .jpg` y `foto de fiesta.jpg`. El HTML representa cada espacio como `%20`. El logotipo y el favicon usan `assets/logodelconjunto.jpg`.
- **assets/portadas/** contiene un fotograma de cada video. Solo se abre el MP4 al seleccionarlo. Al sustituir un video, actualiza también su imagen, descripción y duración en la galería.
