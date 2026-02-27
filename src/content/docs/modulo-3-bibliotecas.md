---
title: "Módulo 3: Bibliotecas"
description: Cómo gestionar la información de cada biblioteca — nombre, dirección, contacto, horarios y más
---

# Bibliotecas

## ¿Qué es este contenido?

La sección **Bibliotecas** contiene la información de cada sede de biblioteca AIEP que aparece en el portal. Cada entrada representa una biblioteca con sus datos de contacto, ubicación y horarios.

## Campos del Modelo

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| **Nombre** | Texto | Nombre de la biblioteca | Biblioteca Central Santiago |
| **Dirección** | Texto | Dirección física | Av. Providencia 1234, Santiago |
| **Email** | Texto | Correo electrónico de contacto | biblioteca.santiago@aiep.cl |
| **Teléfono** | Texto | Número de teléfono | +56 2 2345 6789 |
| **URL_mapa** | Texto (URL) | Enlace de Google Maps | https://maps.google.com/... |
| **Región** | Texto | Región donde se ubica | Metropolitana |
| **Horarios** | Texto largo | Horarios de atención | Lunes a Viernes: 8:00 - 18:00 |
| **Orden** | Número | Posición en la lista del sitio | 1, 2, 3... |

## Cómo Editar una Biblioteca

### Paso 1: Ir al Content Manager

1. Haz clic en **"Content Manager"** en el menú lateral
2. Haz clic en **"Bibliotecas"** en la lista de tipos de contenido

### Paso 2: Seleccionar la biblioteca

1. Verás la lista de todas las bibliotecas registradas
2. Haz clic en la biblioteca que quieras editar

### Paso 3: Modificar los campos

1. Cambia los campos que necesites actualizar
2. Revisa que la información sea correcta
3. Haz clic en **"Save"**
4. Haz clic en **"Publish"** para que los cambios se vean en el portal

## Tips Prácticos

### Formato de teléfono

Usa el formato con código de país para mantener consistencia:

- **Correcto:** `+56 2 2345 6789`
- **Incorrecto:** `022345678` o `(02) 2345-6789`

### URL de Google Maps

Para obtener la URL correcta de Google Maps:

1. Abre [Google Maps](https://www.google.com/maps)
2. Busca la dirección de la biblioteca
3. Haz clic en **"Compartir"**
4. Selecciona **"Copiar enlace"**
5. Pega ese enlace en el campo **URL_mapa**

> **Tip:** Verifica que el enlace abra la ubicación correcta antes de guardarlo.

### Campo Orden

El campo **Orden** determina en qué posición aparece la biblioteca en el listado del portal. Un número menor aparece primero:

- Orden **1** = Primera posición
- Orden **2** = Segunda posición
- Y así sucesivamente...

---

**Anterior:** [← Módulo 2: Navegación](/modulo-2-navegacion/) · **Siguiente:** [Módulo 4: Hero Banner →](/modulo-4-hero-banner/)
