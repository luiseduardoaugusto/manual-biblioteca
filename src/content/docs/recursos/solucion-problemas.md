---
title: Solución de Problemas
description: Respuestas a los problemas más comunes al usar el CMS Strapi
---

# Solución de Problemas

Guía rápida para resolver los problemas más frecuentes al usar Strapi.

## No puedo iniciar sesión

**Síntoma:** Escribo mi correo y contraseña pero no puedo entrar al panel.

**Soluciones:**
1. Verifica que estés ingresando a la URL correcta: **[cmsbiblioteca.aiep.cl](https://cmsbiblioteca.aiep.cl/)**
2. Revisa que el correo electrónico esté escrito correctamente
3. Asegúrate de que la contraseña no tenga espacios al inicio o al final
4. Verifica que no tengas las mayúsculas activadas (Caps Lock)
5. Si el problema persiste, contacta al administrador para restablecer tu contraseña

---

## No puedo guardar los cambios

**Síntoma:** Al hacer clic en "Save" aparece un error o no pasa nada.

**Soluciones:**
1. Revisa que todos los **campos obligatorios** estén completos (los campos con asterisco *)
2. Verifica que los campos de texto no excedan el límite de caracteres
3. Si subiste una imagen, verifica que no sea demasiado grande (máximo 2 MB)
4. Intenta recargar la página con **Ctrl + R** (o **Cmd + R** en Mac) y vuelve a intentar
5. Si el error persiste, copia el contenido que escribiste, cierra la pestaña, vuelve a entrar y pega el contenido

---

## La imagen no se sube

**Síntoma:** Intento subir una imagen pero da error o se queda cargando.

**Soluciones:**
1. Verifica el **tamaño del archivo**: debe ser menor a 2 MB. Si pesa más, comprímela en [TinyPNG](https://tinypng.com/) antes de subirla
2. Verifica el **formato**: usa JPG, PNG o WebP
3. Renombra el archivo eliminando caracteres especiales (ñ, tildes, espacios). Usa guiones o guiones bajos en su lugar
   - **Incorrecto:** `portada año nuevo.jpg`
   - **Correcto:** `portada-ano-nuevo.jpg`
4. Intenta con un navegador diferente (Chrome suele funcionar mejor)
5. Verifica tu conexión a internet

---

## No veo los cambios en el sitio web

**Síntoma:** Hice cambios en Strapi pero no aparecen en el portal público.

**Soluciones:**
1. **¿Publicaste el contenido?** Verifica que hayas hecho clic en **"Publish"** además de "Save". Si solo guardaste (Save), el contenido queda como borrador y no se ve en el sitio
2. **Limpia el caché del navegador:**
   - En Chrome: presiona **Ctrl + Shift + R** (o **Cmd + Shift + R** en Mac)
   - Esto fuerza al navegador a cargar la versión más reciente de la página
3. **Espera unos minutos:** A veces los cambios tardan 1-2 minutos en reflejarse
4. **Abre en ventana privada:** Abre una ventana de incógnito y visita el portal para verificar

---

## El contenido se ve diferente a como lo escribí

**Síntoma:** El texto o las imágenes se ven distinto en el portal comparado con lo que escribí en Strapi.

**Soluciones:**
1. **Imágenes cortadas:** Verifica que la imagen tenga las dimensiones recomendadas (ver [Referencia Rápida](/recursos/referencia-rapida/))
2. **Texto mal formateado:** Evita copiar texto desde Word o Google Docs, ya que puede incluir formato oculto. Pega el texto primero en un editor de texto simple (Bloc de notas) y luego cópialo desde ahí a Strapi
3. **Caracteres extraños:** Verifica que no haya caracteres especiales inesperados en el texto

---

## No encuentro el tipo de contenido que busco

**Síntoma:** No veo "Bibliotecas" o "Novedades Literarias" en el Content Manager.

**Soluciones:**
1. Asegúrate de estar en **"Content Manager"** (menú lateral izquierdo)
2. Revisa si la lista de tipos de contenido está desplegada completamente
3. Tu usuario podría no tener permisos para ver todos los tipos de contenido. Contacta al administrador

---

## Eliminé algo por error

**Síntoma:** Borré una entrada o una imagen que no debía.

**Soluciones:**
1. **No desesperes.** Si solo despublicaste (Unpublish), el contenido sigue en Strapi. Búscalo filtrando por "Draft" o "Borrador"
2. Si eliminaste la entrada completamente, contacta al administrador. Es posible que se pueda recuperar desde un respaldo
3. **Para el futuro:** Antes de eliminar, considera solo **despublicar** el contenido en lugar de borrarlo

---

## ¿Necesitas más ayuda?

Si tu problema no está en esta lista, contacta al equipo de soporte técnico o al administrador del sistema.
