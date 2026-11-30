import type { Locale } from '../config';

export type ServicesContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	cta: string;
	categories: {
		eyebrow: string;
		h2: string;
		items: string[];
	}[];
	audiences: {
		eyebrow: string;
		h2: string;
		cards: { title: string; body: string }[];
	};
	agency: {
		eyebrow: string;
		h2: string;
		body: string;
		items: string[];
		cta: string;
	};
	collab: {
		eyebrow: string;
		h2: string;
		items: string[];
	};
	work: {
		eyebrow: string;
		h2: string;
		body: string;
		cta: string;
	};
};

export const services: Record<Locale, ServicesContent> = {
	en: {
		title: 'Engineering and consulting — Mapache Softworks',
		description:
			'Software engineering, architecture and technical consulting, and automation services from Mapache Softworks, an independent software company in Vienna.',
		eyebrow: 'Engineering and consulting',
		h1: 'Experienced engineering, from first sketch to shipped software.',
		lede: 'We combine architecture, technical judgment, and hands-on implementation to help businesses make better technical decisions, reduce unnecessary complexity, and build reliable, maintainable software.',
		cta: 'Discuss a project',
		categories: [
			{
				eyebrow: 'Software engineering',
				h2: 'Custom software, built to last.',
				items: [
					'Custom software development for web, mobile, and desktop.',
					'Backend systems and APIs.',
					'System integrations that connect the tools you already use.',
					'Improvements, maintenance, and modernization of existing software.',
				],
			},
			{
				eyebrow: 'Architecture and technical consulting',
				h2: 'Clear technical direction.',
				items: [
					'Software architecture and architecture assessments.',
					'Technical strategy, technology selection, and technical roadmaps.',
					'Engineering consulting and technical due diligence.',
					'Fractional technical leadership during growth or transition.',
				],
			},
			{
				eyebrow: 'Automation and enablement',
				h2: 'Less busywork, stronger teams.',
				items: [
					'Business process automation and AI-assisted workflows.',
					'Internal tools that remove repetitive work.',
					'Developer workshops and technical training.',
					'Developer relations: technical content, demos, talks, and adoption work for developer-facing products.',
					'Engineering practices, documentation, and mentoring.',
				],
			},
		],
		audiences: {
			eyebrow: 'Who we work with',
			h2: 'Useful at every stage of technical complexity.',
			cards: [
				{
					title: 'Founders and growing technology businesses',
					body: 'Experienced engineering expertise without building a large internal team: from first architecture decisions to a shipped, maintainable product.',
				},
				{
					title: 'Small and medium-sized businesses',
					body: 'Pragmatic help to improve existing systems, automate inefficient processes, and make technology choices that age well.',
				},
				{
					title: 'Established companies',
					body: 'Support for complex technical systems: architecture assessments, modernization, integrations, and maintainable improvements.',
				},
			],
		},
		agency: {
			eyebrow: 'Agency partnerships',
			h2: 'A reliable technical partner for agencies.',
			body: 'Digital agencies and consultancies can bring us in as a trusted engineering partner for the technical side of their client work.',
			items: [
				'Software implementation and custom application development.',
				'Architecture, backend, and API development.',
				'Technical problem-solving for tricky requirements.',
				'Additional engineering capacity when projects grow.',
			],
			cta: 'Explore a partnership',
		},
		collab: {
			eyebrow: 'Collaboration style',
			h2: 'Direct collaboration, pragmatic decisions.',
			items: [
				'Discovery calls that turn vague problems into concrete options.',
				'Short advisory engagements for strategy, architecture, or product direction.',
				'Implementation sprints with clear scope and useful handover material.',
				'Remote-friendly work across Europe and beyond, with Vienna as a home base.',
			],
		},
		work: {
			eyebrow: 'Selected work',
			h2: 'See how this looks in practice.',
			body: 'Our case studies go into depth on real engagements: how we rebuilt CraftStrom’s smart-energy mobile app with React Native and Expo, how a decade-long partnership with Meet & Eat connects workplace food ordering to terminals, RFID, card payments, and printing, how native Swift work for Bloom Diagnostics brought a medical self-testing system to the iPhone, and how we revitalised the Primed Mind mindset app on iOS and Android before handing it over to a new agency.',
			cta: 'Read the case studies',
		},
	},
	es: {
		title: 'Ingeniería y consultoría — Mapache Softworks',
		description:
			'Ingeniería de software, consultoría de arquitectura y automatización con Mapache Softworks, una empresa de software independiente en Viena.',
		eyebrow: 'Ingeniería y consultoría',
		h1: 'Ingeniería experta, del primer boceto al software entregado.',
		lede: 'Combinamos arquitectura, criterio técnico e implementación práctica para ayudar a empresas a tomar mejores decisiones técnicas, reducir complejidad innecesaria y construir software fiable y mantenible.',
		cta: 'Hablemos de tu proyecto',
		categories: [
			{
				eyebrow: 'Ingeniería de software',
				h2: 'Software a medida, hecho para durar.',
				items: [
					'Desarrollo de software a medida para web, móvil y escritorio.',
					'Sistemas backend y APIs.',
					'Integraciones que conectan las herramientas que ya usas.',
					'Mejoras, mantenimiento y modernización de software existente.',
				],
			},
			{
				eyebrow: 'Arquitectura y consultoría técnica',
				h2: 'Dirección técnica con claridad.',
				items: [
					'Arquitectura de software y evaluaciones de arquitectura.',
					'Estrategia técnica, selección de tecnología y hojas de ruta.',
					'Consultoría de ingeniería y due diligence técnica.',
					'Dirección técnica externa a tiempo parcial en etapas de crecimiento o transición.',
				],
			},
			{
				eyebrow: 'Automatización y formación',
				h2: 'Menos trabajo repetitivo, equipos más fuertes.',
				items: [
					'Automatización de procesos de negocio y flujos de trabajo con IA.',
					'Herramientas internas que eliminan trabajo repetitivo.',
					'Talleres para desarrolladores y formación técnica.',
					'Relaciones con la comunidad de desarrolladores: contenido técnico, demos, charlas y adopción de productos para desarrolladores.',
					'Prácticas de ingeniería, documentación y mentoría.',
				],
			},
		],
		audiences: {
			eyebrow: 'Con quién trabajamos',
			h2: 'Útiles en cualquier nivel de complejidad técnica.',
			cards: [
				{
					title: 'Fundadores y empresas tecnológicas en crecimiento',
					body: 'Experiencia en ingeniería sin montar un gran equipo interno: desde las primeras decisiones de arquitectura hasta un producto entregado y mantenible.',
				},
				{
					title: 'Pequeñas y medianas empresas',
					body: 'Ayuda pragmática para mejorar sistemas existentes, automatizar procesos ineficientes y tomar decisiones tecnológicas que envejecen bien.',
				},
				{
					title: 'Empresas consolidadas',
					body: 'Apoyo con sistemas técnicos complejos: evaluaciones de arquitectura, modernización, integraciones y mejoras mantenibles.',
				},
			],
		},
		agency: {
			eyebrow: 'Colaboración con agencias',
			h2: 'Un socio técnico fiable para agencias.',
			body: 'Agencias digitales y consultoras pueden contar con nosotros como socio de ingeniería de confianza para la parte técnica de sus proyectos.',
			items: [
				'Implementación de software y desarrollo de aplicaciones a medida.',
				'Arquitectura, backend y desarrollo de APIs.',
				'Resolución de problemas técnicos complejos.',
				'Capacidad de ingeniería adicional cuando los proyectos crecen.',
			],
			cta: 'Hablemos de una colaboración',
		},
		collab: {
			eyebrow: 'Cómo colaboramos',
			h2: 'Colaboración directa, decisiones pragmáticas.',
			items: [
				'Llamadas iniciales que convierten problemas difusos en opciones concretas.',
				'Asesorías cortas de estrategia, arquitectura o dirección de producto.',
				'Sprints de implementación con alcance claro y buena documentación de entrega.',
				'Trabajo remoto en Europa y más allá, con Viena como base.',
			],
		},
		work: {
			eyebrow: 'Trabajo seleccionado',
			h2: 'Mira cómo es esto en la práctica.',
			body: 'Nuestros casos de estudio profundizan en proyectos reales: cómo reconstruimos la app móvil de energía inteligente de CraftStrom con React Native y Expo, cómo una colaboración de más de una década con Meet & Eat conecta los pedidos de comida en empresas con terminales, RFID, pagos con tarjeta e impresión, cómo el desarrollo nativo en Swift para Bloom Diagnostics llevó un sistema de autodiagnóstico médico al iPhone, y cómo revitalizamos la app de bienestar mental Primed Mind en iOS y Android antes de traspasarla a una nueva agencia.',
			cta: 'Leer los casos de estudio',
		},
	},
	de: {
		title: 'Entwicklung und Beratung — Mapache Softworks',
		description:
			'Softwareentwicklung, Architektur- und Technologieberatung sowie Automatisierung von Mapache Softworks, einem unabhängigen Softwareunternehmen in Wien.',
		eyebrow: 'Entwicklung und Beratung',
		h1: 'Erfahrung in der Softwareentwicklung – vom ersten Entwurf bis zum fertigen Produkt.',
		lede: 'Wir verbinden Architektur, technisches Urteilsvermögen und praktische Umsetzung, um Unternehmen zu besseren technischen Entscheidungen zu verhelfen, unnötige Komplexität zu reduzieren und zuverlässige, wartbare Software zu bauen.',
		cta: 'Projekt besprechen',
		categories: [
			{
				eyebrow: 'Softwareentwicklung',
				h2: 'Maßgeschneiderte Software, die Bestand hat.',
				items: [
					'Individuelle Softwareentwicklung für Web, Mobile und Desktop.',
					'Backend-Systeme und APIs.',
					'Integrationen, die deine bestehenden Tools miteinander verbinden.',
					'Verbesserung, Wartung und Modernisierung bestehender Software.',
				],
			},
			{
				eyebrow: 'Architektur und technische Beratung',
				h2: 'Klare technische Richtung.',
				items: [
					'Softwarearchitektur und Architekturprüfungen.',
					'Technische Strategie, Technologieauswahl und technische Roadmaps.',
					'Entwicklungsberatung und technische Due Diligence.',
					'Externe technische Leitung auf Teilzeitbasis in Wachstums- oder Umbruchphasen.',
				],
			},
			{
				eyebrow: 'Automatisierung und Teamentwicklung',
				h2: 'Weniger Routinearbeit, stärkere Teams.',
				items: [
					'Automatisierung von Geschäftsprozessen und KI-gestützte Workflows.',
					'Interne Tools, die repetitive Arbeit abschaffen.',
					'Workshops für Entwickler und technische Schulungen.',
					'Developer Relations: technische Inhalte, Demos, Vorträge sowie Einführung und Nutzung von Produkten für Entwickler.',
					'Entwicklungspraktiken, Dokumentation und Mentoring.',
				],
			},
		],
		audiences: {
			eyebrow: 'Mit wem wir arbeiten',
			h2: 'Unterstützung in jeder Phase technischer Komplexität.',
			cards: [
				{
					title: 'Gründer und wachsende Technologieunternehmen',
					body: 'Entwicklungserfahrung ohne großes internes Team: von den ersten Architekturentscheidungen bis zum fertigen, wartbaren Produkt.',
				},
				{
					title: 'Kleine und mittlere Unternehmen',
					body: 'Pragmatische Hilfe, um bestehende Systeme zu verbessern, ineffiziente Prozesse zu automatisieren und Technologieentscheidungen zu treffen, die gut altern.',
				},
				{
					title: 'Etablierte Unternehmen',
					body: 'Unterstützung bei komplexen technischen Systemen: Architekturprüfungen, Modernisierung, Integrationen und wartbare Verbesserungen.',
				},
			],
		},
		agency: {
			eyebrow: 'Agenturpartnerschaften',
			h2: 'Ein verlässlicher technischer Partner für Agenturen.',
			body: 'Digitalagenturen und Beratungen können uns als vertrauenswürdigen Entwicklungspartner für die technische Seite ihrer Kundenprojekte hinzuziehen.',
			items: [
				'Software-Implementierung und Entwicklung individueller Anwendungen.',
				'Architektur-, Backend- und API-Entwicklung.',
				'Technische Problemlösung für knifflige Anforderungen.',
				'Zusätzliche Entwicklungskapazität, wenn Projekte wachsen.',
			],
			cta: 'Partnerschaft erkunden',
		},
		collab: {
			eyebrow: 'Wie wir zusammenarbeiten',
			h2: 'Direkte Zusammenarbeit, pragmatische Entscheidungen.',
			items: [
				'Erstgespräche, die vage Probleme in konkrete Optionen verwandeln.',
				'Kurze Beratungsmandate zu Strategie, Architektur oder Produktausrichtung.',
				'Umsetzungssprints mit klarem Umfang und nützlichem Übergabematerial.',
				'Remote-Arbeit in ganz Europa und darüber hinaus, mit Wien als Basis.',
			],
		},
		work: {
			eyebrow: 'Ausgewählte Projekte',
			h2: 'So sieht das in der Praxis aus.',
			body: 'Unsere Fallstudien tauchen tief in echte Projekte ein: wie wir die mobile Smart-Energy-App von CraftStrom mit React Native und Expo neu gebaut haben, wie eine über zehnjährige Partnerschaft mit Meet & Eat die Essensbestellung am Arbeitsplatz mit Terminals, RFID, Kartenzahlung und Druck verbindet, wie native Swift-Entwicklung für Bloom Diagnostics ein medizinisches Selbsttestsystem aufs iPhone brachte, und wie wir die App Primed Mind für mentales Wohlbefinden auf iOS und Android revitalisiert haben, bevor wir sie an eine neue Agentur übergaben.',
			cta: 'Fallstudien lesen',
		},
	},
};
