import type { Locale } from '../config';

export type AppShowcase = {
	eyebrow: string;
	title: string;
	iconAlt: string;
	body: string;
	features: string[];
	tags: string[];
	screenshotAlt: string;
	open: string;
	download: string;
};

export type AppsContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	renamer: AppShowcase;
	archiver: AppShowcase;
};

export const apps: Record<Locale, AppsContent> = {
	en: {
		title: 'Apps — Mapache Softworks',
		description: 'Renamer and Archiver are independent productivity apps published by Mapache Softworks.',
		eyebrow: 'Products',
		h1: 'Independent tools for everyday file work.',
		lede: 'The current product line focuses on utility software that helps people work faster without hiding important choices from them.',
		renamer: {
			eyebrow: 'Renamer 7',
			title: 'Batch File Renamer',
			iconAlt: 'Renamer app icon',
			body: 'Rename thousands of files at once with reusable workflows, live previews, smart undo, and support for common photo, music, extension, CSV, and regular-expression tasks.',
			features: [
				'Reusable workflows for recurring renaming tasks.',
				'Live previews and smart undo for safe batch changes.',
				'Local AI Assist when you need a starting point.',
				'Built-in tasks for photos, music, extensions, CSV, and regular expressions.',
			],
			tags: ['macOS 15+', 'Windows 10+', 'Local AI Assist'],
			screenshotAlt: 'Renamer window showing a renaming workflow with a live preview of new file names',
			open: 'Visit Renamer',
			download: 'Download for Mac',
		},
		archiver: {
			eyebrow: 'Archiver 5',
			title: 'Archive Utility for macOS',
			iconAlt: 'Archiver app icon',
			body: 'Open RAR, Zip, 7zip, and dozens more formats. Preview archives before extracting, create password-protected archives, split large files, and handle multiple archives in parallel.',
			features: [
				'Open RAR, Zip, 7zip, and dozens more archive formats.',
				'Preview archive contents before extracting.',
				'Create password-protected, AES-256 encrypted archives.',
				'Split large archives and process multiple archives in parallel.',
			],
			tags: ['macOS 26+', 'Archive preview', 'Encrypted archives'],
			screenshotAlt: 'Archiver window while opening an archive on macOS',
			open: 'Visit Archiver',
			download: 'Download',
		},
	},
	es: {
		title: 'Apps — Mapache Softworks',
		description: 'Renamer y Archiver son apps de productividad independientes de Mapache Softworks.',
		eyebrow: 'Productos',
		h1: 'Herramientas independientes para el trabajo diario con archivos.',
		lede: 'Nuestras apps son utilidades pensadas para que trabajes más rápido, sin ocultarte opciones importantes.',
		renamer: {
			eyebrow: 'Renamer 7',
			title: 'Renombrador de archivos por lotes',
			iconAlt: 'Icono de la app Renamer',
			body: 'Renombra miles de archivos de una vez con flujos reutilizables, vista previa en tiempo real, deshacer inteligente y compatibilidad con tareas comunes de fotos, música, extensiones, CSV y expresiones regulares.',
			features: [
				'Flujos reutilizables para tareas de renombrado recurrentes.',
				'Vista previa en tiempo real y deshacer inteligente para cambios por lotes seguros.',
				'AI Assist local cuando necesitas un punto de partida.',
				'Tareas integradas para fotos, música, extensiones, CSV y expresiones regulares.',
			],
			tags: ['macOS 15+', 'Windows 10+', 'AI Assist local'],
			screenshotAlt: 'Ventana de Renamer mostrando un flujo de renombrado con vista previa de los nuevos nombres',
			open: 'Visitar Renamer',
			download: 'Descargar para Mac',
		},
		archiver: {
			eyebrow: 'Archiver 5',
			title: 'Utilidad de archivos comprimidos para macOS',
			iconAlt: 'Icono de la app Archiver',
			body: 'Abre RAR, Zip, 7zip y docenas de formatos más. Previsualiza antes de extraer, crea archivos comprimidos con contraseña, divide archivos grandes y procesa varios a la vez.',
			features: [
				'Abre RAR, Zip, 7zip y docenas de formatos comprimidos más.',
				'Previsualiza el contenido de los archivos antes de extraerlo.',
				'Crea archivos comprimidos cifrados con contraseña y AES-256.',
				'Divide archivos grandes y procesa varios a la vez.',
			],
			tags: ['macOS 26+', 'Vista previa', 'Archivos cifrados'],
			screenshotAlt: 'Ventana de Archiver al abrir un archivo comprimido en macOS',
			open: 'Visitar Archiver',
			download: 'Descargar',
		},
	},
	de: {
		title: 'Apps — Mapache Softworks',
		description: 'Renamer und Archiver sind unabhängige Produktivitäts-Apps von Mapache Softworks.',
		eyebrow: 'Produkte',
		h1: 'Unabhängige Tools für die tägliche Arbeit mit Dateien.',
		lede: 'Unsere Apps sind Werkzeuge, die dich schneller arbeiten lassen, ohne dir Entscheidungen abzunehmen.',
		renamer: {
			eyebrow: 'Renamer 7',
			title: 'Dateien stapelweise umbenennen',
			iconAlt: 'App-Icon von Renamer',
			body: 'Benenne Tausende Dateien auf einmal um – mit wiederverwendbaren Workflows, Live-Vorschau, smarter Rückgängig-Funktion und Unterstützung für typische Aufgaben rund um Fotos, Musik, Dateiendungen, CSV und reguläre Ausdrücke.',
			features: [
				'Wiederverwendbare Workflows für wiederkehrende Umbenennungsaufgaben.',
				'Live-Vorschau und smarte Rückgängig-Funktion für sichere Batch-Änderungen.',
				'Lokaler AI Assist, wenn du einen Einstieg brauchst.',
				'Eingebaute Aufgaben für Fotos, Musik, Dateiendungen, CSV und reguläre Ausdrücke.',
			],
			tags: ['macOS 15+', 'Windows 10+', 'Lokaler AI Assist'],
			screenshotAlt: 'Renamer-Fenster mit einem Umbenennungs-Workflow und Live-Vorschau der neuen Dateinamen',
			open: 'Zu Renamer',
			download: 'Für Mac laden',
		},
		archiver: {
			eyebrow: 'Archiver 5',
			title: 'Archiv-Tool für macOS',
			iconAlt: 'App-Icon von Archiver',
			body: 'Öffne RAR, Zip, 7zip und Dutzende weitere Formate. Sieh dir Archive vor dem Entpacken an, erstelle passwortgeschützte Archive, teile große Dateien auf und bearbeite mehrere Archive parallel.',
			features: [
				'Öffne RAR, Zip, 7zip und Dutzende weitere Archivformate.',
				'Sieh dir Archivinhalte vor dem Entpacken an.',
				'Erstelle passwortgeschützte, AES-256-verschlüsselte Archive.',
				'Teile große Archive auf und bearbeite mehrere parallel.',
			],
			tags: ['macOS 26+', 'Archiv-Vorschau', 'Verschlüsselte Archive'],
			screenshotAlt: 'Archiver-Fenster beim Öffnen eines Archivs unter macOS',
			open: 'Zu Archiver',
			download: 'Laden',
		},
	},
};
