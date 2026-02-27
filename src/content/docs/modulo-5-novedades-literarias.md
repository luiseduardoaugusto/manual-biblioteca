---
title: "Módulo 5: Novedades Literarias"
description: Cómo agregar y editar libros destacados con portada, autor, ISBN y más
---

# Novedades Literarias

## ¿Qué es este contenido?

La sección **Novedades Literarias** muestra los libros destacados en el portal. Cada entrada representa un libro con su información bibliográfica y una imagen de portada.

## Campos del Modelo

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| **Autor** | Texto | Nombre del autor | Gabriel García Márquez |
| **Título** | Texto | Título del libro | Cien Años de Soledad |
| **ISBN** | Texto | Código ISBN del libro | 978-0-06-088328-7 |
| **Descripción** | Texto largo | Breve reseña del libro | Novela que narra la historia... |
| **Portada** | Archivo (imagen) | Imagen de la portada | portada-cien-anos.jpg |
| **Novedad** | Booleano (Sí/No) | ¿Es una novedad actual? | Sí / No |
| **Orden** | Número | Posición en la lista | 1, 2, 3... |
| **URL reservar** | Texto (URL) | Enlace para reservar el libro | https://... |

## Cómo Agregar un Libro Nuevo

### Paso 1: Ir al Content Manager

1. Haz clic en **"Content Manager"** en el menú lateral
2. Haz clic en **"Novedades Literarias"**

### Paso 2: Crear nueva entrada

1. Haz clic en el botón **"Create new entry"** (arriba a la derecha)

### Paso 3: Completar los campos

1. **Autor:** Escribe el nombre completo del autor
2. **Título:** Escribe el título completo del libro
3. **ISBN:** Escribe el código ISBN (ver formato abajo)
4. **Descripción:** Escribe una breve reseña (2-3 oraciones)
5. **Portada:** Sube la imagen de la portada del libro
6. **Novedad:** Activa el toggle si es una novedad reciente
7. **Orden:** Asigna un número para la posición en la lista
8. **URL reservar:** Pega el enlace para reservar el libro

### Paso 4: Guardar y publicar

1. Haz clic en **"Save"**
2. Revisa que todo esté correcto
3. Haz clic en **"Publish"**

## Cómo Editar un Libro Existente

1. En la lista de Novedades Literarias, haz clic en el libro que quieras editar
2. Modifica los campos necesarios
3. Haz clic en **"Save"** y luego en **"Publish"**

## Tips Prácticos

### Formato ISBN

El ISBN es un código único que identifica cada libro. Tiene este formato:

- **ISBN-13:** `978-0-06-088328-7` (formato actual, 13 dígitos)
- **ISBN-10:** `0-06-088328-6` (formato antiguo, 10 dígitos)

> **Tip:** El ISBN se encuentra generalmente en la contraportada del libro, sobre el código de barras.

### Imagen de portada

| Aspecto | Recomendación |
|---------|---------------|
| **Ancho** | 400 píxeles |
| **Alto** | 600 píxeles |
| **Proporción** | Vertical (portrait, 2:3) |
| **Formato** | JPG o WebP |
| **Peso máximo** | Menos de 500 KB |

> **Tip:** Si la imagen pesa más de 500 KB, usa [TinyPNG](https://tinypng.com/) para comprimirla sin perder calidad visible. Solo arrastra la imagen al sitio y descarga la versión optimizada.

### Toggle "Novedad"

- **Activado (Sí):** El libro aparece destacado como novedad en el portal
- **Desactivado (No):** El libro aparece en la lista normal, sin destacarse

Activa este toggle solo para los libros más recientes que quieras destacar. Cuando lleguen nuevos libros, desactiva el toggle de los anteriores.

### Campo Orden

- Un número **menor** aparece primero en la lista
- Si quieres que un libro nuevo aparezca primero, dale el número **1** y ajusta los demás

---

**Anterior:** [← Módulo 4: Hero Banner](/modulo-4-hero-banner/) · **Siguiente:** [Módulo 6: Preguntas Frecuentes →](/modulo-6-preguntas-frecuentes/)
