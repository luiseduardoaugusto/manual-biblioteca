---
title: Referencia Rápida
description: Tabla resumen de todos los modelos de contenido con sus campos y valores aceptados
---

# Referencia Rápida

Resumen de todos los tipos de contenido que puedes gestionar en Strapi. Usa esta página como consulta rápida cuando necesites recordar los campos de cada modelo.

## Bibliotecas

| Campo | Tipo | Obligatorio | Ejemplo |
|-------|------|:-----------:|---------|
| Nombre | Texto | Sí | Biblioteca Central Santiago |
| Dirección | Texto | Sí | Av. Providencia 1234, Santiago |
| Email | Texto | Sí | biblioteca.santiago@aiep.cl |
| Teléfono | Texto | Sí | +56 2 2345 6789 |
| URL_mapa | URL | No | https://maps.google.com/... |
| Región | Texto | Sí | Metropolitana |
| Horarios | Texto largo | Sí | Lunes a Viernes: 8:00 - 18:00 |
| Orden | Número | Sí | 1 |

> **Acción típica:** Editar una entrada existente. Rara vez se crean bibliotecas nuevas.

## Hero Banner

| Campo | Tipo | Obligatorio | Notas |
|-------|------|:-----------:|-------|
| Imagen | Archivo | Sí | 4096x2731px (~3:2), WebP/JPG, menos de 2 MB |

> **Acción típica:** Reemplazar la imagen de la entrada existente. **Nunca crear una entrada nueva.**

## Novedades Literarias

| Campo | Tipo | Obligatorio | Ejemplo |
|-------|------|:-----------:|---------|
| Autor | Texto | Sí | Gabriel García Márquez |
| Título | Texto | Sí | Cien Años de Soledad |
| ISBN | Texto | No | 978-0-06-088328-7 |
| Descripción | Texto largo | No | Novela que narra la historia... |
| Portada | Archivo | Sí | 400x600px (vertical 2:3), JPG/WebP, menos de 500 KB |
| Novedad | Sí/No | Sí | Sí = destacado, No = normal |
| Orden | Número | Sí | 1 |
| URL reservar | URL | No | https://... |

> **Acción típica:** Crear nuevas entradas para libros nuevos. Editar existentes para actualizar datos.

## Preguntas Frecuentes

| Campo | Tipo | Obligatorio | Ejemplo |
|-------|------|:-----------:|---------|
| Orden | Número | Sí | 1 |
| Question | Texto | Sí | ¿Cómo puedo renovar un préstamo? |
| Answer | Texto largo | Sí | Para renovar, ingresa al catálogo... |

> **Acción típica:** Agregar, editar y reordenar preguntas según las consultas más frecuentes.

## Recursos de Información

| Campo | Tipo | Obligatorio | Ejemplo |
|-------|------|:-----------:|---------|
| Name | Texto | Sí | EBSCOhost |
| URL | URL | Sí | https://search.ebscohost.com |
| Orden | Número | Sí | 1 |
| Description | Texto | No | Base de datos académica... |
| Icontype | Texto | No | database, book, link, search |

> **Acción típica:** Agregar nuevos recursos. Verificar periódicamente que las URLs sigan funcionando.

## Flujo General de Trabajo

Para cualquier tipo de contenido, el flujo es siempre el mismo:

1. **Content Manager** → Selecciona el tipo de contenido
2. **Editar** la entrada existente o **Crear** una nueva
3. **Completar** los campos requeridos
4. **Save** → Guarda como borrador
5. **Publish** → Hace visible el contenido en el portal
