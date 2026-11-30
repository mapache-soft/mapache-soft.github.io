import type { Locale } from './config';

export type UiStrings = {
	skipToContent: string;
	primaryNav: string;
	footerNav: string;
	nav: {
		home: string;
		apps: string;
		services: string;
		caseStudies: string;
		about: string;
	};
	footer: {
		rights: string;
		logoCredit: string;
		privacy: string;
		cookies: string;
		terms: string;
		impressum: string;
	};
	language: string;
	ogImageAlt: string;
	defaultDescription: string;
	caseStudiesServicesCta: string;
};

export const ui: Record<Locale, UiStrings> = {
	en: {
		skipToContent: 'Skip to content',
		primaryNav: 'Primary navigation',
		footerNav: 'Footer navigation',
		nav: {
			home: 'Home',
			apps: 'Apps',
			services: 'Consulting',
			caseStudies: 'Case studies',
			about: 'About',
		},
		footer: {
			rights: '© 2026 Mapache Softworks. All rights reserved.',
			logoCredit: 'Logo & colour theme by',
			privacy: 'Privacy',
			cookies: 'Cookies',
			terms: 'Terms',
			impressum: 'Imprint',
		},
		language: 'Language',
		ogImageAlt: 'Mapache Softworks — thoughtful apps and product-minded software work',
		defaultDescription:
			'Independent software company for thoughtful Mac apps and product-minded engineering consulting.',
		caseStudiesServicesCta: 'Explore our consulting services',
	},
	es: {
		skipToContent: 'Saltar al contenido',
		primaryNav: 'Navegación principal',
		footerNav: 'Enlaces del pie de página',
		nav: {
			home: 'Inicio',
			apps: 'Apps',
			services: 'Consultoría',
			caseStudies: 'Casos de estudio',
			about: 'Nosotros',
		},
		footer: {
			rights: '© 2026 Mapache Softworks. Todos los derechos reservados.',
			logoCredit: 'Logo y paleta de color por',
			privacy: 'Privacidad',
			cookies: 'Cookies',
			terms: 'Términos',
			impressum: 'Aviso legal',
		},
		language: 'Idioma',
		ogImageAlt: 'Mapache Softworks — apps bien pensadas y software con enfoque de producto',
		defaultDescription:
			'Empresa de software independiente: apps de Mac bien pensadas y consultoría de ingeniería con enfoque de producto.',
		caseStudiesServicesCta: 'Descubre nuestros servicios de consultoría',
	},
	de: {
		skipToContent: 'Zum Inhalt springen',
		primaryNav: 'Hauptnavigation',
		footerNav: 'Footer-Navigation',
		nav: {
			home: 'Start',
			apps: 'Apps',
			services: 'Beratung',
			caseStudies: 'Fallstudien',
			about: 'Über uns',
		},
		footer: {
			rights: '© 2026 Mapache Softworks. Alle Rechte vorbehalten.',
			logoCredit: 'Logo & Farbschema von',
			privacy: 'Datenschutz',
			cookies: 'Cookies',
			terms: 'AGB',
			impressum: 'Impressum',
		},
		language: 'Sprache',
		ogImageAlt: 'Mapache Softworks — durchdachte Apps und produktorientierte Softwareentwicklung',
		defaultDescription:
			'Unabhängiges Softwareunternehmen für durchdachte Mac-Apps und produktorientierte Entwicklungsberatung.',
		caseStudiesServicesCta: 'Entdecke unsere Beratungsleistungen',
	},
};

export function t(locale: Locale): UiStrings {
	return ui[locale];
}
