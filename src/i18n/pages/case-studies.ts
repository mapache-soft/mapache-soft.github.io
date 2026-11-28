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
					"CraftStrom's smart-energy hardware needed an app customers could rely on. We created the original mobile app in 2018, then led its complete redesign and rebuild with React Native and Expo, from product planning and architecture to release management and years of technical guidance.",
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
		],
	},
	es: {
		title: 'Casos de estudio | Mapache Softworks',
		description:
			'Proyectos de ingeniería reales de Mapache Softworks: desarrollo de producto a largo plazo, arquitectura y modernización para clientes.',
		eyebrow: 'Casos de estudio',
		h1: 'Trabajo seleccionado, a fondo.',
		lede: 'Una mirada a cómo trabajamos con nuestros clientes a largo plazo: visión de producto, ingeniería práctica y responsabilidad técnica que va más allá de cualquier release.',
		studies: [
			{
				client: 'CraftStrom',
				title: 'Reconstruir una app de energía inteligente para el largo plazo',
				summary:
					'El hardware de energía inteligente de CraftStrom necesitaba una app fiable. Creamos la aplicación móvil original en 2018 y luego dirigimos su rediseño y reconstrucción completos con React Native y Expo: desde la planificación del producto y la arquitectura hasta las releases y años de orientación técnica.',
				cta: 'Leer el caso de estudio',
				href: '/case-studies/craftstrom/',
			},
			{
				client: 'Meet & Eat',
				title: 'Ingeniería de un ecosistema completo de pedidos de comida, del software al hardware',
				summary:
					'El almuerzo en el trabajo es fácil de pedir y difícil de entregar. Desde 2014 somos el socio externo de ingeniería de Meet & Eat en myLunch.app: pedidos en kioscos, identificación RFID, bases del TPV y pagos con tarjeta, conectando el pedido del empleado con cocinas, terminales e impresoras. La colaboración continúa hoy.',
				cta: 'Leer el caso de estudio',
				href: '/case-studies/mylunch/',
			},
		],
	},
};
