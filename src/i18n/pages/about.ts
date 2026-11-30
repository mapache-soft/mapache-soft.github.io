import type { Locale } from '../config';

export type AboutContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	principles: {
		eyebrow: string;
		h2: string;
		items: { label: string; text: string }[];
	};
		founder: {
			eyebrow: string;
			h2: string;
			photoAlt: string;
			p1: string;
			p2: string;
			p3: string;
			ctaHello: string;
			ctaServices: string;
		};
		teaching: {
			eyebrow: string;
			h2: string;
			p1Before: string;
			p1Link: string;
			p1After: string;
			p2: string;
		};
		cards: {
		location: { title: string; body: string };
		company: { title: string; bodyBefore: string; impressum: string; bodyAfter: string };
		contact: { title: string; bodyBefore: string; bodyAfter: string };
	};
};

export const about: Record<Locale, AboutContent> = {
	en: {
		title: 'About — Mapache Softworks',
		description:
			'Learn about Mapache Softworks: the founder, operating principles, and how we build independent apps and software consulting services.',
		eyebrow: 'About the company',
		h1: 'Small studio, careful software.',
		lede: 'Mapache Softworks is an independent software company run from Vienna. We ship our own apps and help teams build software that is useful, understandable, and respectful of the people who use it.',
		principles: {
			eyebrow: 'Principles',
			h2: 'How we work.',
			items: [
				{
					label: 'Own the product:',
					text: 'We build things we are proud to maintain and support for years.',
				},
				{
					label: 'Respect the user:',
					text: 'Privacy defaults, local processing, and clear choices matter.',
				},
				{
					label: 'Keep it understandable:',
					text: 'Simple systems and clear code age better than clever ones.',
				},
				{
					label: 'Ship steadily:',
					text: 'Small improvements, released often, beat giant unreleased plans.',
				},
			],
		},
		founder: {
			eyebrow: 'Founder',
			h2: 'Carmen Huidobro',
			photoAlt: 'Carmen Huidobro',
			p1: 'Carmen is the founder of Mapache Softworks. She builds independent apps and helps teams create software that is useful, understandable, and respectful of the people who use it.',
			p2: 'Mapache Softworks is intentionally small, which keeps communication direct and decisions fast. For larger projects we collaborate with a trusted network of designers, engineers, and specialists.',
			p3: 'The two sides of the company feed each other. Building and maintaining our own products, like Renamer and Archiver, is where our product engineering experience comes from. Consulting is how we apply that experience to the technical challenges of other businesses.',
			ctaHello: 'Say hello',
			ctaServices: 'See services',
		},
		teaching: {
			eyebrow: 'Teaching',
			h2: 'Engineering through teaching.',
			p1Before:
				'Carmen enjoys helping developers become more confident and independent. Alongside building software, she teaches CSS at UpLeveled, has delivered corporate TypeScript training for kununu, and runs an annual free HTML and JavaScript bootcamp through ',
			p1Link: 'Bad Website Club',
			p1After: '.',
			p2: 'For Mapache, that experience translates into practical developer workshops, mentoring, and technical enablement for teams.',
		},
		cards: {
			location: {
				title: 'Location',
				body: 'Based in Vienna, Austria. Remote-friendly and happy to work with teams across Europe and beyond.',
			},
			company: {
				title: 'Company',
				bodyBefore: 'Mapache Softworks is registered in Austria. For legal details, see the ',
				impressum: 'Imprint',
				bodyAfter: '.',
			},
			contact: {
				title: 'Contact',
				bodyBefore: 'Questions, project ideas, or support requests are welcome at ',
				bodyAfter: '.',
			},
		},
	},
	es: {
		title: 'Nosotros — Mapache Softworks',
		description:
			'Conoce Mapache Softworks: la fundadora, los principios de trabajo y cómo creamos apps independientes y servicios de consultoría.',
		eyebrow: 'Sobre la empresa',
		h1: 'Estudio pequeño, software con criterio.',
		lede: 'Mapache Softworks es una empresa de software independiente con base en Viena. Publicamos nuestras propias apps y ayudamos a equipos a crear software útil, claro y respetuoso con quienes lo usan.',
		principles: {
			eyebrow: 'Principios',
			h2: 'Cómo trabajamos.',
			items: [
				{
					label: 'Hacernos cargo del producto:',
					text: 'Construimos cosas que nos enorgullece mantener y dar soporte durante años.',
				},
				{
					label: 'Respetar a quien usa el producto:',
					text: 'Nos importan la privacidad por defecto, el procesamiento local y las opciones claras.',
				},
				{
					label: 'Mantenerlo comprensible:',
					text: 'Los sistemas simples y el código claro envejecen mejor que las soluciones rebuscadas.',
				},
				{
					label: 'Entregar con constancia:',
					text: 'Mejoras pequeñas y frecuentes superan a planes enormes que nunca salen.',
				},
			],
		},
		founder: {
			eyebrow: 'Fundadora',
			h2: 'Carmen Huidobro',
			photoAlt: 'Carmen Huidobro',
			p1: 'Carmen es la fundadora de Mapache Softworks. Crea apps independientes y ayuda a equipos a construir software útil, claro y respetuoso con quienes lo usan.',
			p2: 'Mapache Softworks es pequeña a propósito: la comunicación es directa y las decisiones, rápidas. En proyectos más grandes colaboramos con una red de confianza de diseñadores, ingenieros y especialistas.',
			p3: 'Las dos caras de la empresa se alimentan mutuamente. Crear y mantener nuestros propios productos, como Renamer y Archiver, es el origen de nuestra experiencia en ingeniería de producto. A través de la consultoría aplicamos esa experiencia a los desafíos técnicos de otras empresas.',
			ctaHello: 'Escríbenos',
			ctaServices: 'Ver servicios',
		},
		teaching: {
			eyebrow: 'Docencia',
			h2: 'Ingeniería a través de la enseñanza.',
			p1Before:
				'A Carmen le encanta ayudar a otras personas desarrolladoras a ganar confianza e independencia. Además de construir software, enseña CSS en UpLeveled, ha impartido formación corporativa de TypeScript para kununu y organiza un bootcamp anual y gratuito de HTML y JavaScript a través de ',
			p1Link: 'Bad Website Club',
			p1After: '.',
			p2: 'Para Mapache, esa experiencia se traduce en talleres prácticos para desarrolladores, mentoría y habilitación técnica para equipos.',
		},
		cards: {
			location: {
				title: 'Ubicación',
				body: 'Con sede en Viena, Austria. Trabajamos en remoto y con equipos en Europa y más allá.',
			},
			company: {
				title: 'Empresa',
				bodyBefore: 'Mapache Softworks está registrada en Austria. Para detalles legales, consulta el ',
				impressum: 'Aviso legal',
				bodyAfter: '.',
			},
			contact: {
				title: 'Contacto',
				bodyBefore: 'Preguntas, ideas de proyecto o soporte: escríbenos a ',
				bodyAfter: '.',
			},
		},
	},
	de: {
		title: 'Über uns — Mapache Softworks',
		description:
			'Lerne Mapache Softworks kennen: die Gründerin, die Arbeitsprinzipien und wie wir unabhängige Apps und Beratungsleistungen entwickeln.',
		eyebrow: 'Über das Unternehmen',
		h1: 'Kleines Studio, Software mit Sorgfalt.',
		lede: 'Mapache Softworks ist ein unabhängiges Softwareunternehmen mit Sitz in Wien. Wir veröffentlichen unsere eigenen Apps und helfen Teams, Software zu entwickeln, die nützlich, verständlich und respektvoll gegenüber ihren Nutzenden ist.',
		principles: {
			eyebrow: 'Prinzipien',
			h2: 'Wie wir arbeiten.',
			items: [
				{
					label: 'Verantwortung fürs Produkt:',
					text: 'Wir entwickeln Dinge, die wir über Jahre gerne pflegen und unterstützen.',
				},
				{
					label: 'Respekt für die Nutzenden:',
					text: 'Datenschutz ab Werk, lokale Verarbeitung und klare Optionen sind für uns selbstverständlich.',
				},
				{
					label: 'Verständlich bleiben:',
					text: 'Einfache Systeme und klarer Code altern besser als clevere.',
				},
				{
					label: 'Konstant liefern:',
					text: 'Kleine, häufige Releases schlagen große Pläne, die nie fertig werden.',
				},
			],
		},
		founder: {
			eyebrow: 'Gründerin',
			h2: 'Carmen Huidobro',
			photoAlt: 'Carmen Huidobro',
			p1: 'Carmen ist die Gründerin von Mapache Softworks. Sie entwickelt unabhängige Apps und hilft Teams, Software zu schaffen, die nützlich, verständlich und respektvoll gegenüber ihren Nutzenden ist.',
			p2: 'Mapache Softworks ist bewusst klein – das hält die Kommunikation direkt und Entscheidungen schnell. Bei größeren Projekten arbeiten wir mit einem vertrauenswürdigen Netzwerk aus Designern, Entwicklern und Spezialisten.',
			p3: 'Die beiden Bereiche des Unternehmens ergänzen sich gegenseitig. Wir entwickeln und pflegen unsere eigenen Produkte wie Renamer und Archiver – daraus schöpfen wir unsere Erfahrung in der Produktentwicklung. In der Beratung bringen wir diese Erfahrung in die technischen Herausforderungen anderer Unternehmen ein.',
			ctaHello: 'Sag Hallo',
			ctaServices: 'Leistungen ansehen',
		},
		teaching: {
			eyebrow: 'Lehre',
			h2: 'Entwicklung durch Lehre.',
			p1Before:
				'Carmen hilft Entwicklerinnen und Entwicklern gerne dabei, sicherer und unabhängiger zu werden. Neben der Softwareentwicklung unterrichtet sie CSS bei UpLeveled, hat eine firmeninterne TypeScript-Schulung für kununu gehalten und veranstaltet jährlich ein kostenloses HTML- und JavaScript-Bootcamp über ',
			p1Link: 'Bad Website Club',
			p1After: '.',
			p2: 'Für Mapache bedeutet diese Erfahrung praktische Entwickler-Workshops, Mentoring und technische Befähigung für Teams.',
		},
		cards: {
			location: {
				title: 'Standort',
				body: 'Ansässig in Wien, Österreich. Wir arbeiten remote mit Teams in ganz Europa und darüber hinaus.',
			},
			company: {
				title: 'Unternehmen',
				bodyBefore: 'Mapache Softworks ist in Österreich registriert. Rechtliche Details findest du im ',
				impressum: 'Impressum',
				bodyAfter: '.',
			},
			contact: {
				title: 'Kontakt',
				bodyBefore: 'Bei Fragen, Projektideen oder Support-Anfragen schreib an ',
				bodyAfter: '.',
			},
		},
	},
};
