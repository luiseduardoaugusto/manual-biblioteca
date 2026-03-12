---
title: "Módulo 2: Navegación del Panel"
description: Dashboard principal, Content Manager, Media Library, guardar, publicar y despublicar contenido
---

# Navegación del Panel

## Dashboard Principal

Al iniciar sesión en Strapi, llegas al **Dashboard**. Es la pantalla de inicio que te da una visión general del sistema.

Desde aquí, lo más importante es el **menú lateral izquierdo**, que tiene dos secciones que usaremos:

1. **Content Manager** — Donde vive todo el contenido del sitio
2. **Media Library** — Donde se guardan todas las imágenes

## Content Manager

El **Content Manager** es la sección más importante. Aquí encuentras todos los tipos de contenido del portal:

- **Bibliotecas** — Información de cada sede
- **Hero Banners** — Imágenes principales del sitio
- **Novedades Literarias** — Libros destacados
- **Preguntas Frecuentes** — FAQ del portal
- **Recursos de Información** — Enlaces a bases de datos y recursos

### Cómo acceder

1. Haz clic en **"Content Manager"** en el menú lateral izquierdo
2. Verás una lista de todos los tipos de contenido disponibles
3. Haz clic en el tipo de contenido que quieras editar
4. Aparecerá una lista con todas las entradas existentes

### Cómo editar una entrada

1. Haz clic en la entrada que quieras modificar
2. Se abrirá el formulario de edición con todos los campos
3. Modifica los campos que necesites
4. Haz clic en **"Save"** para guardar los cambios

## Media Library

La **Media Library** es donde se almacenan todas las imágenes y archivos del sitio.

### Cómo subir una imagen

1. Haz clic en **"Media Library"** en el menú lateral
2. Haz clic en el botón **"Upload assets"** (arriba a la derecha)
3. Arrastra la imagen o haz clic para seleccionarla desde tu computador
4. Haz clic en **"Upload"** para confirmar

> **Tip:** Organiza tus imágenes en carpetas para encontrarlas fácilmente después.

### Formatos aceptados

| Formato | Recomendado para |
|---------|------------------|
| **JPG** | Fotografías y portadas de libros |
| **PNG** | Imágenes con fondo transparente |
| **WebP** | Imágenes optimizadas para web |

> **Tip:** Antes de subir una imagen, comprímela en [TinyPNG](https://tinypng.com/) para que pese menos y el sitio cargue más rápido. Solo arrastra la imagen al sitio y descarga la versión optimizada.

## Guardar, Publicar y Despublicar

En Strapi, hay una diferencia importante entre **guardar** y **publicar**.

### Guardar (Save)

- Guarda los cambios que has hecho **sin hacerlos visibles** en el sitio web
- Es como un "borrador": los cambios quedan guardados en Strapi pero no aparecen en el portal público
- Úsalo cuando quieras guardar tu progreso pero aún no estás listo para que se vea

### Publicar (Publish)

- Hace que el contenido sea **visible en el sitio web público**
- Solo el contenido publicado aparece en [portalbibliotecas.aiep.cl](https://portalbibliotecas.aiep.cl/)
- Haz clic en el botón **"Publish"** cuando estés seguro de que todo está correcto

### Despublicar (Unpublish)

- **Oculta** el contenido del sitio web sin eliminarlo
- El contenido sigue existiendo en Strapi, pero deja de verse en el portal
- Útil cuando necesitas quitar algo temporalmente

> **Importante:** Después de hacer cambios, siempre haz clic en **"Save"** primero y luego en **"Publish"** para que los cambios se vean en el sitio web.

### Diferencia entre Borrador y Publicado

| Estado | Indicador | Visible en el sitio |
|--------|-----------|---------------------|
| **Borrador (Draft)** | Etiqueta azul | No |
| **Publicado (Published)** | Etiqueta verde | Sí |

---

**Anterior:** [← Módulo 1: Introducción](/modulo-1-introduccion/) · **Siguiente:** [Módulo 3: Bibliotecas →](/modulo-3-bibliotecas/)
