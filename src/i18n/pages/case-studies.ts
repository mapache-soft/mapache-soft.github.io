import type { Locale } from '../config';

export type CaseStudiesContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	studies: {
		client: string;
		title: string;
		summary: string;
		cta: string;
		href: string;
	}[];
};

export const caseStudies: Record<Locale, CaseStudiesContent> = {
	en: {
		title: 'Case studies | Mapache Softworks',
		description:
			'Real engineering engagements from Mapache Softworks: long-term product development, architecture, and modernisation work for clients.',
		eyebrow: 'Case studies',
		h1: 'Selected work, in depth.',
		lede: 'A look at how we work with clients over the long run: product thinking, hands-on engineering, and technical responsibility that outlasts any single release.',
		studies: [
			{
				client: 'CraftStrom',
				title: 'Rebuilding a smart-energy app for the long run',
				summary:
					"CraftStrom's smart-energy hardware needed an app customers could rely on. We created the original mobile app in 2018, then led the rebuild and technical architecture of its redesigned app with React Native and Expo, from product planning to release management and years of technical guidance.",
				cta: 'Read the case study',
				href: '/case-studies/craftstrom/',
			},
			{
				client: 'Meet & Eat',
				title: 'Engineering a complete food-ordering ecosystem, software to hardware',
				summary:
					"Since 2014, we've been Meet & Eat's external engineering partner on myLunch.app, building kiosk ordering, RFID identification, POS foundations, and card payments into a platform that connects employee ordering to kitchens, terminals, and printers. The partnership continues today.",
				cta: 'Read the case study',
				href: '/case-studies/mylunch/',
			},
			{
				client: 'Bloom Diagnostics',
				title: 'iOS engineering for a medical self-testing system',
				summary:
					'Bloom Diagnostics set out to make laboratory-grade blood testing available at home. In 2019 we worked directly with their team on the iOS app in Swift: app architecture, communication with the Bloom Lab device, the guided testing flow, and the personalised Bloom Report, inside the constraints of a medical product.',
				cta: 'Read the case study',
				href: '/case-studies/bloom/',
			},
			{
				client: 'Primed Mind',
				title: 'Revitalising a stagnant mobile app, and handing it over well',
				summary:
					"Primed Mind's mindset and hypnosis app had gone quiet on an ageing React Native codebase. From 2020 to 2022 we made it buildable and modern again, shipped Sign in with Apple and subscription features, kept releases flowing on iOS and Android, and handed the project over to a new development agency.",
				cta: 'Read the case study',
				href: '/case-studies/primedmind/',
			},
		],
	},
	es: {
		title: 'Casos de estudio | Mapache Softworks',
		description:
			'Proyectos de ingeniería reales de Mapache Softworks: desarrollo de producto a largo plazo, arquitectura y modernización para clientes.',
		eyebrow: 'Casos de estudio',
		h1: 'Trabajo seleccionado, a fondo.',
		lede: 'Una mirada a cómo trabajamos con nuestros clientes a largo plazo: visión de producto, ingeniería práctica y responsabilidad técnica que va más allá de cualquier lanzamiento.',
		studies: [
			{
				client: 'CraftStrom',
				title: 'Reconstruir una app de energía inteligente para el largo plazo',
				summary:
					'El hardware de energía inteligente de CraftStrom necesitaba una app fiable. Creamos la aplicación móvil original en 2018 y luego dirigimos la reconstrucción y la arquitectura técnica de la app rediseñada con React Native y Expo: desde la planificación del producto hasta la gestión de lanzamientos y años de acompañamiento técnico.',
				cta: 'Leer el caso de estudio',
				href: '/case-studies/craftstrom/',
			},
			{
				client: 'Meet & Eat',
				title: 'Ingeniería de un ecosistema completo de pedidos de comida, del software al hardware',
				summary:
					'Desde 2014 somos el socio externo de ingeniería de Meet & Eat en myLunch.app: pedidos en kioscos, identificación RFID, bases del TPV y pagos con tarjeta, conectando el pedido del empleado con cocinas, terminales e impresoras. La colaboración continúa hoy.',
				cta: 'Leer el caso de estudio',
				href: '/case-studies/mylunch/',
			},
			{
				client: 'Bloom Diagnostics',
				title: 'Ingeniería iOS para un sistema de autodiagnóstico médico',
				summary:
					'Bloom Diagnostics se propuso llevar los análisis de sangre con precisión de laboratorio al hogar. En 2019 trabajamos directamente con su equipo en la app iOS en Swift: arquitectura de la app, comunicación con el dispositivo Bloom Lab, el flujo guiado del test y el Bloom Report personalizado, dentro de las exigencias de un producto médico.',
				cta: 'Leer el caso de estudio',
				href: '/case-studies/bloom/',
			},
			{
				client: 'Primed Mind',
				title: 'Revitalizar una app móvil estancada y traspasarla bien',
				summary:
					'La app de bienestar mental e hipnosis de Primed Mind se había quedado quieta sobre una base de código React Native obsoleta. De 2020 a 2022 la hicimos compilable y moderna de nuevo, lanzamos Sign in with Apple y funciones de suscripción, mantuvimos el ritmo de lanzamientos en iOS y Android, y traspasamos el proyecto a una nueva agencia de desarrollo.',
				cta: 'Leer el caso de estudio',
				href: '/case-studies/primedmind/',
			},
		],
	},
	de: {
		title: 'Fallstudien | Mapache Softworks',
		description:
			'Echte Entwicklungsprojekte von Mapache Softworks: langfristige Produktentwicklung, Architektur und Modernisierung für Kunden.',
		eyebrow: 'Fallstudien',
		h1: 'Ausgewählte Projekte, im Detail.',
		lede: 'Ein Blick darauf, wie wir langfristig mit Kunden arbeiten: Produktdenken, praktische Entwicklungsarbeit und technische Verantwortung, die über jede einzelne Release hinausgeht.',
		studies: [
			{
				client: 'CraftStrom',
				title: 'Eine Smart-Energy-App für die Langstrecke neu gebaut',
				summary:
					'Die Smart-Energy-Hardware von CraftStrom brauchte eine App, auf die sich Kunden verlassen können. Wir haben die erste Version der mobilen App 2018 entwickelt und danach den Neuaufbau und die technische Architektur der neu gestalteten App mit React Native und Expo geleitet – von der Produktplanung über das Release-Management bis zu jahrelanger technischer Begleitung.',
				cta: 'Fallstudie lesen',
				href: '/case-studies/craftstrom/',
			},
			{
				client: 'Meet & Eat',
				title: 'Ein komplettes Ökosystem für Essensbestellungen entwickelt – von Software bis Hardware',
				summary:
					'Seit 2014 sind wir der externe Entwicklungspartner von Meet & Eat für myLunch.app: Kiosk-Bestellungen, RFID-Identifikation, Kassensysteme und Kartenzahlungen – verbunden zu einer Plattform, die Mitarbeiterbestellungen mit Küchen, Terminals und Druckern verknüpft. Die Zusammenarbeit läuft bis heute.',
				cta: 'Fallstudie lesen',
				href: '/case-studies/mylunch/',
			},
			{
				client: 'Bloom Diagnostics',
				title: 'iOS-Entwicklung für ein medizinisches Selbsttest-System',
				summary:
					'Bloom Diagnostics wollte Bluttests in Laborqualität für zu Hause verfügbar machen. 2019 arbeiteten wir direkt mit ihrem Team an der iOS-App in Swift: App-Architektur, Kommunikation mit dem Bloom-Lab-Gerät, der geführte Testablauf und der personalisierte Bloom Report – innerhalb der Anforderungen eines Medizinprodukts.',
				cta: 'Fallstudie lesen',
				href: '/case-studies/bloom/',
			},
			{
				client: 'Primed Mind',
				title: 'Eine stagnierende Mobile-App revitalisiert – und sauber übergeben',
				summary:
					'Die App für mentales Wohlbefinden und Hypnose von Primed Mind war auf einer veralteten React-Native-Codebasis eingeschlafen. Von 2020 bis 2022 machten wir sie wieder zuverlässig kompilierbar und modern, lieferten Sign in with Apple und Abo-Funktionen, hielten den Release-Rhythmus auf iOS und Android und übergaben das Projekt an eine neue Entwicklungsagentur.',
				cta: 'Fallstudie lesen',
				href: '/case-studies/primedmind/',
			},
		],
	},
};
