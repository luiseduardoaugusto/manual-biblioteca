// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Manual del Nuevo Portal de Biblioteca AIEP',
			description: 'Material de capacitación para la gestión de contenido del portal de bibliotecas AIEP con Strapi',
			sidebar: [
				{
					label: 'Módulos',
					items: [
						{ label: '1. Introducción a Strapi', slug: 'modulo-1-introduccion' },
						{ label: '2. Navegación del Panel', slug: 'modulo-2-navegacion' },
						{ label: '3. Bibliotecas', slug: 'modulo-3-bibliotecas' },
						{ label: '4. Hero Banner', slug: 'modulo-4-hero-banner' },
						{ label: '5. Novedades Literarias', slug: 'modulo-5-novedades-literarias' },
						{ label: '6. Preguntas Frecuentes', slug: 'modulo-6-preguntas-frecuentes' },
						{ label: '7. Recursos de Información', slug: 'modulo-7-recursos-informacion' },
					],
				},
				{
					label: 'Recursos',
					items: [
						{ label: 'Referencia Rápida', slug: 'recursos/referencia-rapida' },
						{ label: 'Solución de Problemas', slug: 'recursos/solucion-problemas' },
						{ label: 'Glosario', slug: 'recursos/glosario' },
					],
				},
			],
			customCss: [
				'./src/styles/custom.css',
			],
		}),
	],
});
