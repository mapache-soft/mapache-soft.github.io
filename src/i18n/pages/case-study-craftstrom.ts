import type { Locale } from '../config';

export type CaseStudyCraftstromContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	meta: { label: string; value: string; href?: string }[];
	logoAlt: string;
	media: { eyebrow: string; h2: string; screenshots: string[] };
	overview: { eyebrow: string; h2: string; paragraphs: string[] };
	challenge: { eyebrow: string; h2: string; paragraphs: string[] };
	original: { eyebrow: string; h2: string; paragraphs: string[] };
	rewrite: { eyebrow: string; h2: string; paragraphs: string[] };
	role: { eyebrow: string; h2: string; intro: string; items: { label: string; text: string }[] };
	technical: { eyebrow: string; h2: string; intro: string; items: { label: string; text: string }[]; outro: string };
	collaboration: { eyebrow: string; h2: string; paragraphs: string[] };
	maintenance: { eyebrow: string; h2: string; paragraphs: string[] };
	results: { eyebrow: string; h2: string; items: string[] };
	technologies: { eyebrow: string; h2: string; items: string[] };
	closing: { eyebrow: string; h2: string; paragraph: string; cta: string };
};

export const caseStudyCraftstrom: Record<Locale, CaseStudyCraftstromContent> = {
	en: {
		title: 'CraftStrom case study: rebuilding a smart-energy app | Mapache Softworks',
		description:
			"How Mapache Softworks built CraftStrom's smart-energy mobile app in 2018 and later led the rebuild and technical architecture of its redesigned app with React Native and Expo. Read the case study.",
		eyebrow: 'Case study',
		h1: 'CraftStrom: Rebuilding a smart-energy app for the long run',
		lede: 'How we helped CraftStrom turn an unmaintained mobile app into a modern, maintainable product, from product planning through release and beyond.',
		meta: [
			{ label: 'Client', value: 'CraftStrom (smart-energy hardware and software)', href: 'https://craftstrom.com' },
			{ label: 'Engagement', value: 'Mobile product development, from 2018' },
			{ label: 'Scope', value: 'Product planning, UX/UI design collaboration, architecture, implementation, release management, technical guidance' },
		],
		logoAlt: 'CraftStrom logo',
		media: {
			eyebrow: 'Screenshots',
			h2: 'The app in customers\u2019 hands.',
			screenshots: [
				"CraftStrom app dashboard showing a home's live energy balance: solar production, grid draw, and household consumption.",
				'CraftStrom app usage screen with power consumption charts per phase, selectable by day, week, month, or year.',
				"CraftStrom app production screen with a yearly solar production chart for the home's panels.",
			],
		},
		overview: {
			eyebrow: 'Overview',
			h2: 'The app is where customers meet the product.',
			paragraphs: [
				"CraftStrom builds connected hardware that lets households monitor their solar energy production and battery storage. The hardware measures; the mobile app is where customers actually experience the product: pairing devices, following their energy data, and staying in control.",
				'We were part of that app from its very first commit in 2018. When the application later became difficult to maintain, we collaborated with CraftStrom on a complete redesign and rebuilt it with React Native and Expo. Our involvement continued for several years after the rewrite, through releases, maintenance, and mentoring the team that carries the product today.',
			],
		},
		challenge: {
			eyebrow: 'The challenge',
			h2: 'Why a redesign was needed.',
			paragraphs: [
				"The original application had served well, but over time maintenance slowed and the codebase aged: an early React Native stack, manual release processes, and UI foundations that made every change harder than it needed to be. CraftStrom didn't want a patch. They wanted a full redesign of the product experience, on a technical foundation that a team could build on for years.",
			],
		},
		original: {
			eyebrow: 'The original application',
			h2: 'Built from the first commit.',
			paragraphs: [
				"We created the first CraftStrom app from scratch in 2018: a bare React Native application that paired directly with CraftStrom's WiFi hardware from the customer's phone, walked users through device setup, and visualised their energy data. We built and released it through version 1.4, working alongside other developers and the backend engineer, and handled the unglamorous essentials of mobile ownership: store submissions, build failures, SDK upgrades, and the device-communication edge cases that only appear in customers' homes.",
			],
		},
		rewrite: {
			eyebrow: 'The rewrite',
			h2: 'A guided migration.',
			paragraphs: [
				'By 2023, the honest assessment was that the app needed replacing, not repairing. After a short technical spike, we began the rebuild in August 2023.',
				'Rather than starting blind, we ran a guided migration: a fresh Expo application written in TypeScript, into which we deliberately carried over the parts of the old app worth keeping (the design language and the API layer) while rethinking structure, navigation, and release engineering from the ground up. The first new version was built and released to users, and development continued on the new foundation.',
			],
		},
		role: {
			eyebrow: "Mapache's role",
			h2: 'What Mapache contributed.',
			intro: 'This engagement was never just writing code. Across both generations of the app, our work included:',
			items: [
				{ label: 'Product and requirements:', text: 'shaping the product idea and defining requirements together with the client.' },
				{ label: 'Design collaboration:', text: 'UX/UI decisions and the redesign of the application experience.' },
				{ label: 'Architecture and technology selection:', text: 'choosing and justifying the stack for both generations.' },
				{ label: 'Implementation:', text: 'the largest share of application code in both the original app and the rewrite.' },
				{ label: 'Release management:', text: 'build and submission pipelines, signing, release documentation, and store processes.' },
				{ label: 'Technical guidance:', text: 'code reviews, direction, and stakeholder communication, including technical conversations with potential investors.' },
			],
		},
		technical: {
			eyebrow: 'Technical approach',
			h2: 'Decisions made for maintainability.',
			intro: 'The rebuild moved the product from a bare React Native codebase to a managed Expo workflow, a decision made for practical reasons:',
			items: [
				{ label: 'File-based routing', text: '(Expo Router) gave the app a navigation structure that stays understandable as screens multiply, replacing a hand-wired setup from an older generation of React Native libraries.' },
				{ label: 'A managed build pipeline', text: '(EAS Build and EAS Submit) turned releases from a local machine ritual into a documented, repeatable process, including TestFlight and Google Play submission, which we documented for the team.' },
				{ label: 'Validated forms', text: '(Formik and Yup) made the device-pairing and account flows safer to change, because invalid states are caught before they reach the hardware.' },
				{ label: 'Native charting', text: '(Victory Native) renders the energy dashboards customers check daily.' },
				{ label: 'Error monitoring', text: '(Sentry) gave the team visibility into failures on real devices in the field.' },
				{ label: 'Code quality tooling', text: '(ESLint, Prettier, pre-commit hooks) kept a multi-contributor codebase consistent without review friction.' },
			],
			outro: "Underneath the app, device pairing talks directly to CraftStrom's WiFi modules, and barcode scanning accelerates device registration. This is the kind of hardware-adjacent mobile work where the details decide whether setup feels effortless or impossible.",
		},
		collaboration: {
			eyebrow: 'Collaboration and process',
			h2: 'Working as a product partner.',
			paragraphs: [
				'We worked as CraftStrom’s product-engineering partner, not as an isolated contractor. That meant close day-to-day collaboration with the backend developer on the API the app consumes, design collaboration with the client, and participation in stakeholder discussions where technical judgement was needed.',
				"Other developers contributed to both generations of the app. When the time came to hand over, we didn't simply step away: we offboarded and mentored the incoming engineering team, walking them through the architecture and the device-pairing pitfalls, sharing the release runbooks we had written, reviewing code, and staying available for technical direction while they found their footing. That team has since continued development on the foundation we built, shipping new battery-monitoring features and further platform upgrades. We think that's the right outcome for a client: a codebase, a release process, and a team that outlive any single contributor, including us.",
			],
		},
		maintenance: {
			eyebrow: 'Release and maintenance',
			h2: 'Looking after the app after release.',
			paragraphs: [
				'Shipping the rewrite was a milestone rather than a finish line. We stayed involved for several years afterwards, first through releases and maintenance, and later through offboarding and mentoring the team that took over: technical direction, code reviews, and support beyond day-to-day implementation. The app is live and actively developed today.',
			],
		},
		results: {
			eyebrow: 'Results',
			h2: 'What the engagement delivered.',
			items: [
				'An unmaintained application replaced by a modern app that customers actually use, released and continuously developed since.',
				'A release process any team member can run: documented, repeatable, and no longer tied to one person’s machine.',
				'A handover done properly: a new team onboarded, mentored, and shipping on the foundation we built, proof that the rewrite achieved what a rewrite should.',
				'A multi-year product partnership spanning two complete generations of the app.',
			],
		},
		technologies: {
			eyebrow: 'Technologies',
			h2: 'The stack behind the work.',
			items: [
				'React Native',
				'TypeScript',
				'Expo',
				'Expo Router',
				'EAS Build & Submit',
				'Axios',
				'Formik',
				'Yup',
				'Victory Native',
				'Sentry',
				'ESLint & Prettier',
				'WiFi device pairing',
				'Barcode scanning',
			],
		},
		closing: {
			eyebrow: 'Closing',
			h2: 'Thoughtful engineering, in practice.',
			paragraph:
				"Smart-energy products live or die by the software that customers touch. Our work with CraftStrom shows what we mean by thoughtful engineering: product thinking and hands-on implementation in the same engagement, decisions made for maintainability, and a product that kept moving after our part was done. If you're building a product that needs this kind of long-term engineering responsibility, we'd like to hear about it.",
			cta: 'Discuss a project',
		},
	},
	es: {
		title: 'Caso de estudio CraftStrom: reconstrucción de una app de energía inteligente | Mapache Softworks',
		description:
			'Cómo Mapache Softworks creó la app de energía inteligente de CraftStrom en 2018 y dirigió después la reconstrucción y la arquitectura técnica de la app rediseñada con React Native y Expo. Lee el caso de estudio.',
		eyebrow: 'Caso de estudio',
		h1: 'CraftStrom: reconstruir una app de energía inteligente para el largo plazo',
		lede: 'Cómo ayudamos a CraftStrom a convertir una app móvil sin mantenimiento en un producto moderno y mantenible: desde la planificación del producto hasta el lanzamiento y más allá.',
		meta: [
			{ label: 'Cliente', value: 'CraftStrom (hardware y software de energía inteligente)', href: 'https://craftstrom.com' },
			{ label: 'Proyecto', value: 'Desarrollo de producto móvil, desde 2018' },
			{ label: 'Alcance', value: 'Planificación de producto, colaboración en diseño UX/UI, arquitectura, implementación, gestión de lanzamientos, asesoramiento técnico' },
		],
		logoAlt: 'Logotipo de CraftStrom',
		media: {
			eyebrow: 'Capturas',
			h2: 'La app en manos de los clientes.',
			screenshots: [
				'Panel de la app CraftStrom con el balance energético del hogar en directo: producción solar, consumo de red y consumo del hogar.',
				'Pantalla de consumo de la app CraftStrom con gráficos de consumo eléctrico por fase, por día, semana, mes o año.',
				'Pantalla de producción de la app CraftStrom con un gráfico anual de producción solar de los paneles del hogar.',
			],
		},
		overview: {
			eyebrow: 'Resumen',
			h2: 'La app es donde los clientes conocen el producto.',
			paragraphs: [
				'CraftStrom construye hardware conectado que permite a los hogares monitorizar su producción de energía solar y sus baterías. El hardware mide; la app móvil es donde los clientes viven realmente el producto: emparejando dispositivos, siguiendo sus datos de energía y manteniendo el control.',
				'Formamos parte de esa app desde su primer commit en 2018. Cuando la aplicación se volvió difícil de mantener, colaboramos con CraftStrom en un rediseño completo y la reconstruimos con React Native y Expo. Nuestra implicación continuó varios años después de la reescritura: lanzamientos, mantenimiento y la mentoría del equipo que hoy mantiene el producto.',
			],
		},
		challenge: {
			eyebrow: 'El desafío',
			h2: 'Un rediseño, no un parche.',
			paragraphs: [
				'La aplicación original había funcionado bien, pero con el tiempo el mantenimiento se ralentizó y el código envejeció: un stack de React Native de primera generación, procesos de lanzamiento manuales y unos componentes fundamentales de la interfaz que hacían cada cambio más difícil de lo necesario. CraftStrom no quería un parche: quería un rediseño completo de la experiencia de producto, sobre una base técnica en la que un equipo pudiera construir durante años.',
			],
		},
		original: {
			eyebrow: 'La aplicación original',
			h2: 'Construida desde el primer commit.',
			paragraphs: [
				'Creamos la primera app de CraftStrom desde cero en 2018: una aplicación «bare» de React Native que se emparejaba directamente con el hardware WiFi de CraftStrom desde el teléfono del cliente, guiaba a los usuarios en la configuración de dispositivos y visualizaba sus datos de energía. La construimos y publicamos hasta la versión 1.4, trabajando junto a otros desarrolladores y el ingeniero de backend, y nos ocupamos de las tareas esenciales y poco glamurosas de mantener una app móvil: envíos a las tiendas, builds fallidos, actualizaciones de SDK y los casos límite de comunicación con dispositivos que solo aparecen en los hogares de los clientes.',
			],
		},
		rewrite: {
			eyebrow: 'La reescritura',
			h2: 'Una migración guiada, no un comienzo a ciegas.',
			paragraphs: [
				'En 2023, la evaluación honesta era que la app necesitaba ser reemplazada, no reparada. Tras una breve prueba de viabilidad técnica, comenzamos la reconstrucción en agosto de 2023.',
				'En lugar de empezar a ciegas, hicimos una migración guiada: una aplicación nueva de Expo escrita en TypeScript, a la que trasladamos deliberadamente las partes de la app antigua que merecía la pena conservar (el lenguaje de diseño y la capa de API) mientras repensábamos la estructura, la navegación y la ingeniería de lanzamientos desde cero. La primera nueva versión se construyó y se publicó para los usuarios, y el desarrollo continuó sobre la nueva base.',
			],
		},
		role: {
			eyebrow: 'El rol de Mapache',
			h2: 'Más que escribir código.',
			intro: 'Este proyecto nunca fue solo "escribir el código". A lo largo de ambas generaciones de la app, nuestro trabajo incluyó:',
			items: [
				{ label: 'Producto y requisitos:', text: 'dar forma a la idea de producto y definir requisitos junto con el cliente.' },
				{ label: 'Colaboración en diseño:', text: 'decisiones de UX/UI y el rediseño de la experiencia de la aplicación.' },
				{ label: 'Arquitectura y selección de tecnología:', text: 'elegir y justificar el stack para ambas generaciones.' },
				{ label: 'Implementación:', text: 'la mayor parte del código de la aplicación, tanto en la app original como en la reescritura.' },
				{ label: 'Gestión de lanzamientos:', text: 'pipelines de build y envío, firma, documentación de lanzamientos y procesos de las tiendas.' },
				{ label: 'Asesoramiento técnico:', text: 'revisiones de código, dirección y comunicación con las partes interesadas, incluidas conversaciones técnicas con posibles inversores.' },
			],
		},
		technical: {
			eyebrow: 'Enfoque técnico',
			h2: 'Decisiones tomadas pensando en el mantenimiento.',
			intro: 'La reconstrucción llevó el producto de una base de React Native sin gestionar a un flujo de trabajo gestionado con Expo, una decisión tomada por razones prácticas:',
			items: [
				{ label: 'Enrutado basado en archivos', text: '(Expo Router) dio a la app una estructura de navegación que sigue siendo comprensible a medida que se multiplican las pantallas, reemplazando una configuración manual de una generación anterior de librerías de React Native.' },
				{ label: 'Un pipeline de build gestionado', text: '(EAS Build y EAS Submit) convirtió los lanzamientos de un ritual en una máquina local en un proceso documentado y repetible, incluidos los envíos a TestFlight y Google Play, que documentamos para el equipo.' },
				{ label: 'Formularios validados', text: '(Formik y Yup) hicieron que los flujos de emparejamiento de dispositivos y de cuenta fueran más seguros de modificar, porque los estados inválidos se detectan antes de llegar al hardware.' },
				{ label: 'Gráficos nativos', text: '(Victory Native) renderizan los paneles de energía que los clientes consultan a diario.' },
				{ label: 'Monitorización de errores', text: '(Sentry) dio al equipo visibilidad sobre los fallos en dispositivos reales sobre el terreno.' },
				{ label: 'Herramientas de calidad de código', text: '(ESLint, Prettier, hooks de pre-commit) mantuvieron consistente una base de código con varios contribuidores sin fricción en las revisiones.' },
			],
			outro: 'Bajo la app, el emparejamiento de dispositivos habla directamente con los módulos WiFi de CraftStrom, y el escaneo de códigos de barras acelera el registro de dispositivos: ese tipo de trabajo móvil cercano al hardware donde los detalles deciden si la configuración resulta sencilla o imposible.',
		},
		collaboration: {
			eyebrow: 'Colaboración y proceso',
			h2: 'Un socio, no un contratista aislado.',
			paragraphs: [
				'Trabajamos como socio de ingeniería de producto de CraftStrom, no como un contratista aislado. Eso significó colaboración diaria con el desarrollador de backend sobre la API que consume la app, colaboración en diseño con el cliente y participación en conversaciones con las partes interesadas en las que se necesitaba criterio técnico.',
				'Otros desarrolladores contribuyeron a ambas generaciones de la app. Cuando llegó el momento del traspaso, no nos limitamos a apartarnos: hicimos el traspaso y la mentoría del equipo de ingeniería entrante, guiándolos por la arquitectura y las trampas del emparejamiento de dispositivos, compartiendo las guías de lanzamiento que habíamos escrito, revisando código y permaneciendo disponibles para la dirección técnica mientras se asentaban. Ese equipo ha continuado desde entonces el desarrollo sobre la base que construimos, lanzando nuevas funciones de monitorización de baterías y más mejoras de plataforma. Creemos que ese es el resultado correcto para un cliente: una base de código, un proceso de lanzamiento y un equipo que sobreviven a cualquier contribuidor individual, incluidos nosotros.',
			],
		},
		maintenance: {
			eyebrow: 'Lanzamiento y mantenimiento',
			h2: 'Un hito, no una meta.',
			paragraphs: [
				'Lanzar la reescritura fue un hito, no una meta. Seguimos implicados durante varios años después: primero con lanzamientos y mantenimiento, y después con el traspaso y la mentoría del equipo que tomó el relevo: dirección técnica, revisiones de código y apoyo más allá de la implementación diaria. La app está en producción y en desarrollo activo hoy.',
			],
		},
		results: {
			eyebrow: 'Resultados',
			h2: 'Lo que entregó el proyecto.',
			items: [
				'Una aplicación sin mantenimiento reemplazada por una app moderna que los clientes usan de verdad: publicada y en desarrollo continuo desde entonces.',
				'Un proceso de lanzamiento que cualquier miembro del equipo puede ejecutar: documentado, repetible y ya no atado a la máquina de una sola persona.',
				'Un traspaso bien hecho: un equipo nuevo incorporado, con mentoría y lanzando sobre la base que construimos; la prueba de que la reescritura logró lo que una reescritura debe lograr.',
				'Una colaboración de producto de varios años que abarca dos generaciones completas de la app.',
			],
		},
		technologies: {
			eyebrow: 'Tecnologías',
			h2: 'El stack detrás del trabajo.',
			items: [
				'React Native',
				'TypeScript',
				'Expo',
				'Expo Router',
				'EAS Build & Submit',
				'Axios',
				'Formik',
				'Yup',
				'Victory Native',
				'Sentry',
				'ESLint & Prettier',
				'Emparejamiento WiFi de dispositivos',
				'Escaneo de códigos de barras',
			],
		},
		closing: {
			eyebrow: 'Cierre',
			h2: 'Ingeniería con criterio, en la práctica.',
			paragraph:
				'Los productos de energía inteligente triunfan o fracasan por el software que los clientes tocan. Nuestro trabajo con CraftStrom es lo que entendemos por ingeniería con criterio: visión de producto e implementación práctica en el mismo proyecto, decisiones tomadas pensando en el mantenimiento y un producto que siguió avanzando cuando nuestra parte terminó. Si estás construyendo un producto que necesita este tipo de responsabilidad técnica a largo plazo, nos gustaría conocerlo.',
			cta: 'Hablemos de tu proyecto',
		},
	},
	de: {
		title: 'Fallstudie CraftStrom: Neuaufbau einer Smart-Energy-App | Mapache Softworks',
		description:
			'Wie Mapache Softworks 2018 die Smart-Energy-App von CraftStrom entwickelte und später den Neuaufbau und die technische Architektur der neu gestalteten App mit React Native und Expo leitete. Fallstudie lesen.',
		eyebrow: 'Fallstudie',
		h1: 'CraftStrom: Eine Smart-Energy-App neu aufgebaut – für die lange Sicht',
		lede: 'Wie wir CraftStrom dabei halfen, aus einer vernachlässigten mobilen App ein modernes, wartbares Produkt zu machen – von der Produktplanung über das Release bis darüber hinaus.',
		meta: [
			{ label: 'Kunde', value: 'CraftStrom (Smart-Energy-Hardware und -Software)', href: 'https://craftstrom.com' },
			{ label: 'Zusammenarbeit', value: 'Mobile Produktentwicklung, seit 2018' },
			{ label: 'Umfang', value: 'Produktplanung, UX/UI-Designzusammenarbeit, Architektur, Implementierung, Release-Management, technische Beratung' },
		],
		logoAlt: 'Logo von CraftStrom',
		media: {
			eyebrow: 'Screenshots',
			h2: 'Die App in den Händen der Kunden.',
			screenshots: [
				'Dashboard der CraftStrom-App mit der aktuellen Energiebilanz eines Haushalts: Solarproduktion, Netzbezug und Hausverbrauch.',
				'Verbrauchsbildschirm der CraftStrom-App mit Stromverbrauchsdiagrammen pro Phase, wählbar nach Tag, Woche, Monat oder Jahr.',
				'Produktionsbildschirm der CraftStrom-App mit einem Jahresdiagramm der Solarproduktion der Hauspaneele.',
			],
		},
		overview: {
			eyebrow: 'Überblick',
			h2: 'In der App begegnen Kunden dem Produkt.',
			paragraphs: [
				'CraftStrom baut vernetzte Hardware, mit der Haushalte ihre Solarstromproduktion und Batteriespeicher überwachen können. Die Hardware misst; die mobile App ist der Ort, an dem Kunden das Produkt tatsächlich erleben: Geräte koppeln, ihre Energiedaten verfolgen und die Kontrolle behalten.',
				'Wir waren von Anfang an Teil dieser App – von der ersten Codezeile im Jahr 2018 an. Als die Anwendung später schwer wartbar wurde, arbeiteten wir mit CraftStrom an einem vollständigen Redesign und bauten sie mit React Native und Expo neu. Unsere Beteiligung dauerte nach dem Neuaufbau noch mehrere Jahre an – durch Releases, Wartung und die Betreuung des Teams, das das Produkt heute trägt.',
			],
		},
		challenge: {
			eyebrow: 'Die Herausforderung',
			h2: 'Warum ein Redesign nötig war.',
			paragraphs: [
				'Die ursprüngliche Anwendung hatte gute Dienste geleistet, doch mit der Zeit verlangsamte sich die Wartung und die Codebasis veraltete: ein React-Native-Stack aus den Anfangsjahren, manuelle Release-Prozesse und Grundlagen der Benutzeroberfläche, die jede Änderung schwieriger machten als nötig. CraftStrom wollte kein Flickwerk. Sie wollten ein vollständiges Redesign des Produkterlebnisses auf einer technischen Grundlage, auf der ein Team jahrelang aufbauen kann.',
			],
		},
		original: {
			eyebrow: 'Die ursprüngliche Anwendung',
			h2: 'Von der ersten Codezeile an gebaut.',
			paragraphs: [
				'Wir haben die erste CraftStrom-App 2018 von Grund auf neu erstellt: eine reine React-Native-App, die sich direkt vom Telefon des Kunden mit der WiFi-Hardware von CraftStrom verband, Nutzer durch die Geräteeinrichtung führte und ihre Energiedaten visualisierte. Wir bauten und veröffentlichten sie bis Version 1.4, arbeiteten dabei mit anderen Entwicklern und dem Backend-Engineer zusammen und kümmerten uns um die unscheinbaren, aber wesentlichen Pflichten mobiler Produktverantwortung: Store-Einreichungen, fehlgeschlagene Builds, SDK-Upgrades und die Grenzfälle der Gerätekommunikation, die nur in den Haushalten der Kunden auftauchen.',
			],
		},
		rewrite: {
			eyebrow: 'Der Neuaufbau',
			h2: 'Eine geführte Migration.',
			paragraphs: [
				'2023 lautete die ehrliche Einschätzung, dass die App ersetzt und nicht repariert werden musste. Nach einer kurzen technischen Machbarkeitsprüfung begannen wir den Neuaufbau im August 2023.',
				'Statt blind von vorn zu beginnen, führten wir eine geführte Migration durch: eine frische, in TypeScript geschriebene Expo-Anwendung, in die wir bewusst die Teile der alten App übernahmen, die es wert waren, erhalten zu bleiben (die Designsprache und die API-Schicht), während wir Struktur, Navigation und den Release-Prozess von Grund auf neu dachten. Die erste neue Version wurde gebaut und an Nutzer ausgeliefert, und die Entwicklung ging auf dem neuen Fundament weiter.',
			],
		},
		role: {
			eyebrow: 'Mapaches Rolle',
			h2: 'Was Mapache beigetragen hat.',
			intro: 'Dieses Projekt war nie nur das Schreiben von Code. Über beide Generationen der App hinweg umfasste unsere Arbeit:',
			items: [
				{ label: 'Produkt und Anforderungen:', text: 'die Produktidee mitgestalten und Anforderungen gemeinsam mit dem Kunden definieren.' },
				{ label: 'Designzusammenarbeit:', text: 'UX/UI-Entscheidungen und das Redesign des Anwendungserlebnisses.' },
				{ label: 'Architektur und Technologieauswahl:', text: 'den Stack für beide Generationen auswählen und begründen.' },
				{ label: 'Implementierung:', text: 'der größte Anteil am Anwendungscode, sowohl in der ursprünglichen App als auch im Neuaufbau.' },
				{ label: 'Release-Management:', text: 'Build- und Einreichungs-Pipelines, Signierung, Release-Dokumentation und Store-Prozesse.' },
				{ label: 'Technische Beratung:', text: 'Code Reviews, fachliche Orientierung und Stakeholder-Kommunikation, einschließlich technischer Gespräche mit potenziellen Investoren.' },
			],
		},
		technical: {
			eyebrow: 'Technischer Ansatz',
			h2: 'Entscheidungen im Sinne der Wartbarkeit.',
			intro: 'Der Neuaufbau brachte das Produkt von einer reinen React-Native-Codebasis zu einem Managed-Expo-Workflow – eine Entscheidung aus praktischen Gründen:',
			items: [
				{ label: 'Dateibasiertes Routing', text: '(Expo Router) gab der App eine Navigationsstruktur, die auch bei wachsender Zahl von Bildschirmen verständlich bleibt, und ersetzte ein handverdrahtetes Setup aus einer älteren Generation von React-Native-Bibliotheken.' },
				{ label: 'Eine verwaltete Build-Pipeline', text: '(EAS Build und EAS Submit) verwandelte Releases von einem Ritual auf einem lokalen Rechner in einen dokumentierten, wiederholbaren Prozess, einschließlich TestFlight- und Google-Play-Einreichung, die wir für das Team dokumentierten.' },
				{ label: 'Validierte Formulare', text: '(Formik und Yup) machten die Gerätekopplungs- und Konto-Abläufe sicherer zu ändern, weil ungültige Zustände abgefangen werden, bevor sie die Hardware erreichen.' },
				{ label: 'Native Diagramme', text: '(Victory Native) rendern die Energie-Dashboards, die Kunden täglich aufrufen.' },
				{ label: 'Fehlerüberwachung', text: '(Sentry) gab dem Team Einblick in Fehler auf echten Geräten im Feld.' },
				{ label: 'Codequalitäts-Werkzeuge', text: '(ESLint, Prettier, Pre-Commit-Hooks) hielten eine Codebasis mit mehreren Mitwirkenden konsistent – ohne Reibung bei den Reviews.' },
			],
			outro: 'Unter der App spricht die Gerätekopplung direkt mit den WiFi-Modulen von CraftStrom, und die Barcode-Erkennung beschleunigt die Geräteregistrierung. Das ist die Art hardwarenaher mobiler Arbeit, bei der die Details darüber entscheiden, ob sich die Einrichtung mühelos oder unmöglich anfühlt.',
		},
		collaboration: {
			eyebrow: 'Zusammenarbeit und Prozess',
			h2: 'Als Produktpartner arbeiten.',
			paragraphs: [
				'Wir arbeiteten als Produktentwicklungspartner von CraftStrom, nicht als isolierter Auftragnehmer. Das bedeutete enge tägliche Zusammenarbeit mit dem Backend-Entwickler an der API, die die App nutzt, Designzusammenarbeit mit dem Kunden und die Teilnahme an Stakeholder-Diskussionen, in denen technisches Urteilsvermögen gefragt war.',
				'Weitere Entwickler haben zu beiden Generationen der App beigetragen. Als die Zeit der Übergabe kam, zogen wir uns nicht einfach zurück: Wir führten die Übergabe und Einarbeitung des übernehmenden Entwicklungsteams durch, zeigten ihm die Architektur und die typischen Stolpersteine bei der Gerätekopplung, teilten die von uns geschriebenen Release-Anleitungen, führten Code Reviews durch und blieben für technische Orientierung erreichbar, während sich das Team einarbeitete. Dieses Team hat die Entwicklung seitdem auf dem von uns gebauten Fundament fortgesetzt und neue Funktionen zur Batterieüberwachung sowie weitere Plattform-Upgrades veröffentlicht. Wir halten das für das richtige Ergebnis für einen Kunden: eine Codebasis, ein Release-Prozess und ein Team, die jeden einzelnen Mitwirkenden überdauern – uns eingeschlossen.',
			],
		},
		maintenance: {
			eyebrow: 'Release und Wartung',
			h2: 'Die App nach dem Release betreuen.',
			paragraphs: [
				'Den Neuaufbau zu veröffentlichen war ein Meilenstein, keine Ziellinie. Wir blieben danach mehrere Jahre beteiligt, zunächst durch Releases und Wartung, später durch Übergabe und Einarbeitung des neuen Teams: technische Orientierung, Code Reviews und Unterstützung jenseits der täglichen Implementierung. Die App ist heute live und wird aktiv weiterentwickelt.',
			],
		},
		results: {
			eyebrow: 'Ergebnisse',
			h2: 'Was die Zusammenarbeit brachte.',
			items: [
				'Eine vernachlässigte Anwendung, ersetzt durch eine moderne App, die Kunden tatsächlich nutzen – veröffentlicht und seitdem kontinuierlich weiterentwickelt.',
				'Ein Release-Prozess, den jedes Teammitglied ausführen kann: dokumentiert, wiederholbar und nicht mehr an den Rechner einer einzelnen Person gebunden.',
				'Eine Übergabe, wie sie sein soll: ein neues Team, das wir eingearbeitet und betreut haben und das nun auf dem von uns gebauten Fundament liefert – der Beweis, dass der Neuaufbau geleistet hat, was er leisten sollte.',
				'Eine mehrjährige Produktpartnerschaft über zwei komplette Generationen der App hinweg.',
			],
		},
		technologies: {
			eyebrow: 'Technologien',
			h2: 'Der Stack hinter der Arbeit.',
			items: [
				'React Native',
				'TypeScript',
				'Expo',
				'Expo Router',
				'EAS Build & Submit',
				'Axios',
				'Formik',
				'Yup',
				'Victory Native',
				'Sentry',
				'ESLint & Prettier',
				'WiFi-Gerätekopplung',
				'Barcode-Scanning',
			],
		},
		closing: {
			eyebrow: 'Fazit',
			h2: 'Durchdachte Entwicklung, in der Praxis.',
			paragraph:
				'Smart-Energy-Produkte stehen und fallen mit der Software, die Kunden berühren. Unsere Arbeit mit CraftStrom zeigt, was wir unter durchdachter Entwicklung verstehen: Produktdenken und praktische Entwicklungsarbeit im selben Projekt, Entscheidungen im Sinne der Wartbarkeit und ein Produkt, das sich weiterbewegte, nachdem unser Teil getan war. Wenn du ein Produkt entwickelst, das diese Art langfristiger technischer Verantwortung braucht, würden wir gern davon hören.',
			cta: 'Projekt besprechen',
		},
	},
};
