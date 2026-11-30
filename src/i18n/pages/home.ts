import type { Locale } from '../config';

export type HomeContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	ctaServices: string;
	ctaApps: string;
	products: {
		eyebrow: string;
		h2: string;
	};
	renamer: {
		title: string;
		body: string;
		tags: string[];
		visit: string;
		screenshotAlt: string;
	};
	archiver: {
		title: string;
		body: string;
		tags: string[];
		visit: string;
		screenshotAlt: string;
	};
	consulting: {
		eyebrow: string;
		h2: string;
		body: string;
		items: { label: string; text: string }[];
		ctaMail: string;
		ctaServices: string;
	};
	workshop: {
		eyebrow: string;
		h2: string;
		body: string;
		cta: string;
	};
};

export const home: Record<Locale, HomeContent> = {
	en: {
		title: 'Mapache Softworks — Independent software. Thoughtful engineering.',
		description:
			'Mapache Softworks builds useful software products like Renamer and Archiver, and helps businesses solve complex technical challenges through engineering and technology consulting in Vienna.',
		eyebrow: 'Independent software from Vienna',
		h1: 'Independent software. Thoughtful engineering.',
		lede: 'Mapache Softworks builds useful software products and helps businesses navigate technical complexity through thoughtful engineering and pragmatic technology consulting.',
		ctaServices: 'Discuss a project',
		ctaApps: 'Explore the apps',
		products: {
			eyebrow: 'Software products',
			h2: 'Apps we build, own, and maintain.',
		},
		renamer: {
			title: 'Renamer',
			body: 'Batch rename thousands of files with reusable workflows, live previews, smart undo, and local AI Assist when you need a starting point.',
			tags: ['macOS', 'Windows', 'Batch workflows'],
			visit: 'Visit Renamer',
			screenshotAlt: 'Renamer window showing a renaming workflow with a live preview of new file names',
		},
		archiver: {
			title: 'Archiver',
			body: 'Open RAR, Zip, 7zip, and dozens more archive formats on macOS. Preview without extracting and create encrypted archives when privacy matters.',
			tags: ['macOS', 'Archive preview', 'AES-256'],
			visit: 'Visit Archiver',
			screenshotAlt: 'Archiver window while opening an archive on macOS',
		},
		consulting: {
			eyebrow: 'Engineering and consulting',
			h2: 'Experienced engineering, without unnecessary layers.',
			body: 'From custom software development and architecture consulting to automation and engineering enablement, we help businesses make better technical decisions, reduce unnecessary complexity, and build reliable, maintainable software.',
			items: [
				{
					label: 'Software engineering:',
					text: 'custom web, mobile, and desktop applications, backend systems and APIs, integrations, and modernization of existing software.',
				},
				{
					label: 'Architecture and technical consulting:',
					text: 'architecture assessments, technical strategy, technology selection, roadmaps, and fractional technical leadership.',
				},
				{
					label: 'Automation and enablement:',
					text: 'business process automation, AI-assisted workflows, internal tools, workshops, and engineering mentoring.',
				},
			],
			ctaMail: 'Start a conversation',
			ctaServices: 'Services structure',
		},
		workshop: {
			eyebrow: 'Developer workshops',
			h2: 'Need to level up your engineering team?',
			body: 'Practical JavaScript, TypeScript, frontend, and testing workshops for engineering teams. Tailored to your stack and delivered by someone who builds software as well as teaches it.',
			cta: 'Discuss a workshop',
		},
	},
	es: {
		title: 'Mapache Softworks — Software independiente. Ingeniería bien pensada.',
		description:
			'Mapache Softworks crea productos de software útiles como Renamer y Archiver, y ayuda a empresas a resolver desafíos técnicos complejos con ingeniería y consultoría tecnológica desde Viena.',
		eyebrow: 'Software independiente desde Viena',
		h1: 'Software independiente. Ingeniería bien pensada.',
		lede: 'Mapache Softworks crea productos de software útiles y ayuda a empresas a dominar la complejidad técnica con ingeniería bien pensada y consultoría tecnológica pragmática.',
		ctaServices: 'Hablemos de tu proyecto',
		ctaApps: 'Ver las apps',
		products: {
			eyebrow: 'Productos de software',
			h2: 'Apps que desarrollamos, publicamos y mantenemos.',
		},
		renamer: {
			title: 'Renamer',
			body: 'Renombra miles de archivos de una vez con flujos reutilizables, vista previa en tiempo real, deshacer inteligente y AI Assist local cuando necesitas un punto de partida.',
			tags: ['macOS', 'Windows', 'Flujos reutilizables'],
			visit: 'Ir a Renamer',
			screenshotAlt: 'Ventana de Renamer mostrando un flujo de renombrado con vista previa de los nuevos nombres',
		},
		archiver: {
			title: 'Archiver',
			body: 'Abre RAR, Zip, 7zip y docenas de formatos comprimidos en macOS. Previsualiza sin extraer y crea archivos comprimidos cifrados cuando la privacidad importa.',
			tags: ['macOS', 'Vista previa', 'AES-256'],
			visit: 'Ir a Archiver',
			screenshotAlt: 'Ventana de Archiver al abrir un archivo comprimido en macOS',
		},
		consulting: {
			eyebrow: 'Ingeniería y consultoría',
			h2: 'Ingeniería experta, sin intermediarios.',
			body: 'Desde desarrollo de software a medida y consultoría de arquitectura hasta automatización y formación de equipos: ayudamos a empresas a tomar mejores decisiones técnicas, reducir complejidad innecesaria y construir software fiable y mantenible.',
			items: [
				{
					label: 'Ingeniería de software:',
					text: 'aplicaciones web, móviles y de escritorio a medida, sistemas backend y APIs, integraciones y modernización de software existente.',
				},
				{
					label: 'Arquitectura y consultoría técnica:',
					text: 'evaluaciones de arquitectura, estrategia técnica, selección de tecnología, hojas de ruta y dirección técnica externa a tiempo parcial.',
				},
				{
					label: 'Automatización y formación:',
					text: 'automatización de procesos, flujos de trabajo con IA, herramientas internas, talleres y mentoría de ingeniería.',
				},
			],
			ctaMail: 'Escríbenos',
			ctaServices: 'Ver servicios',
		},
		workshop: {
			eyebrow: 'Talleres para desarrolladores',
			h2: '¿Quieres que tu equipo de ingeniería suba de nivel?',
			body: 'Talleres prácticos de JavaScript, TypeScript, frontend y testing para equipos de ingeniería. Adaptados a tu stack e impartidos por alguien que construye software y también lo enseña.',
			cta: 'Hablemos de un taller',
		},
	},
	de: {
		title: 'Mapache Softworks — Unabhängige Software. Durchdachte Entwicklung.',
		description:
			'Mapache Softworks entwickelt nützliche Softwareprodukte wie Renamer und Archiver und hilft Unternehmen mit Entwicklungs- und Technologieberatung aus Wien, komplexe technische Herausforderungen zu lösen.',
		eyebrow: 'Unabhängige Software aus Wien',
		h1: 'Unabhängige Software. Durchdachte Entwicklung.',
		lede: 'Mapache Softworks entwickelt nützliche Softwareprodukte und hilft Unternehmen, technische Komplexität mit durchdachter Softwareentwicklung und pragmatischer Technologieberatung zu meistern.',
		ctaServices: 'Projekt besprechen',
		ctaApps: 'Apps entdecken',
		products: {
			eyebrow: 'Softwareprodukte',
			h2: 'Unsere eigenen Apps – von uns entwickelt und kontinuierlich gepflegt.',
		},
		renamer: {
			title: 'Renamer',
			body: 'Benenne Tausende Dateien auf einmal um – mit wiederverwendbaren Workflows, Live-Vorschau, smarter Rückgängig-Funktion und lokalem AI Assist, wenn du einen Einstieg brauchst.',
			tags: ['macOS', 'Windows', 'Batch-Workflows'],
			visit: 'Zu Renamer',
			screenshotAlt: 'Renamer-Fenster mit einem Umbenennungs-Workflow und Live-Vorschau der neuen Dateinamen',
		},
		archiver: {
			title: 'Archiver',
			body: 'Öffne RAR, Zip, 7zip und Dutzende weitere Archivformate unter macOS. Sieh hinein, ohne zu entpacken, und erstelle verschlüsselte Archive, wenn Datenschutz zählt.',
			tags: ['macOS', 'Archiv-Vorschau', 'AES-256'],
			visit: 'Zu Archiver',
			screenshotAlt: 'Archiver-Fenster beim Öffnen eines Archivs unter macOS',
		},
		consulting: {
			eyebrow: 'Entwicklung und Beratung',
			h2: 'Erfahrung in der Softwareentwicklung, ohne Umwege.',
			body: 'Von individueller Softwareentwicklung und Architekturberatung bis hin zu Automatisierung sowie Unterstützung und Weiterentwicklung von Entwicklungsteams: Wir helfen Unternehmen, bessere technische Entscheidungen zu treffen, unnötige Komplexität abzubauen und zuverlässige, wartbare Software zu entwickeln.',
			items: [
				{
					label: 'Softwareentwicklung:',
					text: 'individuelle Web-, Mobile- und Desktop-Anwendungen, Backend-Systeme und APIs, Integrationen und Modernisierung bestehender Software.',
				},
				{
					label: 'Architektur und technische Beratung:',
					text: 'Architekturprüfungen, technische Strategie, Technologieauswahl, Roadmaps und technische Leitung auf Abruf.',
				},
				{
					label: 'Automatisierung und Teamentwicklung:',
					text: 'Automatisierung von Geschäftsprozessen, KI-gestützte Workflows, interne Tools, Workshops und technisches Mentoring.',
				},
			],
			ctaMail: 'Kontakt aufnehmen',
			ctaServices: 'Leistungen im Überblick',
		},
		workshop: {
			eyebrow: 'Workshops für Entwickler',
			h2: 'Möchtest du dein Entwicklungsteam weiterbringen?',
			body: 'Praktische Workshops zu JavaScript, TypeScript, Frontend und Testing für Entwicklungsteams. Zugeschnitten auf deinen Stack und gehalten von jemandem, der Software entwickelt und unterrichtet.',
			cta: 'Workshop besprechen',
		},
	},
};
