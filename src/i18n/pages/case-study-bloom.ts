import type { Locale } from '../config';

export type CaseStudyBloomContent = {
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
	system: { eyebrow: string; h2: string; paragraphs: string[] };
	medical: { eyebrow: string; h2: string; paragraphs: string[] };
	role: { eyebrow: string; h2: string; intro: string; items: { label: string; text: string }[]; outro: string };
	results: { eyebrow: string; h2: string; items: string[] };
	technologies: { eyebrow: string; h2: string; items: string[] };
	closing: { eyebrow: string; h2: string; paragraph: string; cta: string };
};

export const caseStudyBloom: Record<Locale, CaseStudyBloomContent> = {
	en: {
		title: 'Bloom Diagnostics case study: iOS engineering for medical self-testing | Mapache Softworks',
		description:
			'How Mapache Softworks built the Bloom Diagnostics iOS app in Swift in 2019: app architecture, Bloom Lab device communication, guided test flow, and the Bloom Report. Read the case study.',
		eyebrow: 'Case study',
		h1: 'Bloom Diagnostics: iOS engineering for a medical self-testing system',
		lede: 'How native Swift development brought a laboratory-grade blood-testing experience to the iPhone, inside the constraints of a medical product.',
		meta: [
			{ label: 'Client', value: 'Bloom Diagnostics (medical self-testing)', href: 'https://bloomdiagnostics.com' },
			{ label: 'Product', value: 'Bloom App (iOS)' },
			{ label: 'Market', value: 'Europe' },
			{ label: 'Engagement', value: 'Direct contract, iOS development, 2019 (about six months)' },
		],
		logoAlt: 'Bloom Diagnostics logo',
		media: {
			eyebrow: 'Screenshots',
			h2: 'The app, from test strip to report.',
			screenshots: [
				'Bloom App preview: the Bloom System with the Bloom Lab device, a Bloom test package, and the app showing a test result.',
				'Bloom App blood collection instructions, guiding the user through sample collection step by step.',
				'Bloom App Ferritin report with the measured value, a normal-range indicator, and personalised recommendations.',
			],
		},
		overview: {
			eyebrow: 'Overview',
			h2: 'Blood testing, without the laboratory visit.',
			paragraphs: [
				'Bloom Diagnostics set out to make laboratory-grade blood testing available outside the laboratory. Their Bloom System combines three components: Bloom Tests, strips that capture specific biomarkers from a few drops of blood; the Bloom Lab, a device that analyses a test strip within minutes; and the Bloom App, which guides the user through the whole process and delivers a personalised Bloom Report with their results.',
				'In 2019, while the product was still in development, Mapache Softworks worked directly with Bloom Diagnostics on the iOS app: native Swift engineering across the application, from its architectural foundations to the screens a user sees while taking a blood test at home.',
			],
		},
		challenge: {
			eyebrow: 'The challenge',
			h2: 'A medical test on the kitchen table.',
			paragraphs: [
				'A medical self-test is performed by someone who is not a medical professional, often at their own kitchen table. The app has to guide that person through sample collection correctly, communicate with the Bloom Lab hardware reliably, and present results that are medically meaningful yet understandable: all while handling sensitive health data with the seriousness a regulated medical product demands.',
			],
		},
		system: {
			eyebrow: 'The Bloom System',
			h2: 'Hardware and software as one experience.',
			paragraphs: [
				'The user experience spans hardware and software at once. A test is registered by holding the phone against the test packaging over NFC; the app then walks the user through every step of the testing procedure with visual guidance; the Bloom Lab analyses the strip; and the app turns the measurement into a personalised report with actionable, plain-language information.',
			],
		},
		medical: {
			eyebrow: 'Medical context',
			h2: 'Health data is not ordinary app data.',
			paragraphs: [
				'The Bloom System encrypts user data so that only the user can decrypt it, and every flow in the app sits inside the correctness bar of a medical product: a wrong instruction or a misleading result is not a cosmetic bug. Working in that environment means treating UX copy, edge cases, and data handling with a discipline that consumer software rarely requires.',
			],
		},
		role: {
			eyebrow: 'Mapache’s role',
			h2: 'Swift engineering across the app.',
			intro: 'Working under direct contract with Bloom Diagnostics during the app’s development phase, our Swift work spanned the iOS application:',
			items: [
				{ label: 'App foundations:', text: 'architectural groundwork in Swift, while the product was still taking shape.' },
				{ label: 'Device communication:', text: 'connecting the app to the Bloom Lab hardware, so measurements flow from the device to the phone.' },
				{ label: 'Guided test flow:', text: 'the step-by-step testing experience that walks users through the procedure.' },
				{ label: 'Bloom Report:', text: 'the results screens that present measurements and personalised analysis.' },
				{ label: 'Across the app:', text: 'general iOS feature work alongside Bloom’s team.' },
			],
			outro: 'We were part of a larger effort, and this case study does not claim otherwise: Bloom’s own engineers and contributors built the product before, during, and after our engagement, and the app has kept evolving since. It went on to its public App Store release in 2021, and the Bloom System won the Red Dot Design Award the same year. Our chapter is the 2019 development work described above.',
		},
		results: {
			eyebrow: 'Results',
			h2: 'What the engagement delivered.',
			items: [
				'Native iOS engineering for a medical self-testing product, delivered under direct contract during its development phase.',
				'Contributions across the app: architecture, hardware communication, the guided test flow, and the report experience.',
				'Work that shipped into a product line that reached the App Store and continued to grow its test portfolio across Europe.',
				'A third industry in the portfolio: medical diagnostics alongside smart energy and food service.',
			],
		},
		technologies: {
			eyebrow: 'Technologies',
			h2: 'The stack behind the work.',
			items: [
				'Swift',
				'iOS',
				'Bluetooth Low Energy',
				'NFC',
				'Medical device integration',
				'Encrypted health data',
			],
		},
		closing: {
			eyebrow: 'Closing',
			h2: 'Software for demanding domains.',
			paragraph:
				'Different industries ask different things of software, but the job is always the same: understand the domain, respect its constraints, and build the part people touch with care. Our work with Bloom Diagnostics put that craft into a product where the stakes are someone’s health. If your product lives in a demanding domain, we’d like to hear about it.',
			cta: 'Discuss a project',
		},
	},
	es: {
		title: 'Caso de estudio Bloom Diagnostics: ingeniería iOS para autodiagnóstico médico | Mapache Softworks',
		description:
			'Cómo Mapache Softworks desarrolló la app iOS de Bloom Diagnostics en Swift en 2019: arquitectura, comunicación con el dispositivo Bloom Lab, flujo guiado de pruebas y el Bloom Report.',
		eyebrow: 'Caso de estudio',
		h1: 'Bloom Diagnostics: ingeniería iOS para un sistema de autodiagnóstico médico',
		lede: 'Cómo el desarrollo nativo en Swift llevó una experiencia de análisis de sangre de nivel de laboratorio al iPhone, dentro de las exigencias de un producto médico.',
		meta: [
			{ label: 'Cliente', value: 'Bloom Diagnostics (autodiagnóstico médico)', href: 'https://bloomdiagnostics.com' },
			{ label: 'Producto', value: 'Bloom App (iOS)' },
			{ label: 'Mercado', value: 'Europa' },
			{ label: 'Colaboración', value: 'Contrato directo, desarrollo iOS, 2019 (unos seis meses)' },
		],
		logoAlt: 'Logotipo de Bloom Diagnostics',
		media: {
			eyebrow: 'Capturas',
			h2: 'La app, de la tira reactiva al informe.',
			screenshots: [
				'Presentación de la Bloom App: el Bloom System con el dispositivo Bloom Lab, un paquete de Bloom Test y la app mostrando un resultado.',
				'Instrucciones de toma de la muestra de sangre en la Bloom App, guiando a la persona usuaria paso a paso.',
				'Informe de ferritina en la Bloom App con el valor medido, un indicador de rango normal y recomendaciones personalizadas.',
			],
		},
		overview: {
			eyebrow: 'Resumen',
			h2: 'Análisis de sangre, sin ir al laboratorio.',
			paragraphs: [
				'Bloom Diagnostics se propuso llevar los análisis de sangre de nivel de laboratorio fuera del laboratorio. Su Bloom System combina tres componentes: los Bloom Tests, tiras que capturan biomarcadores específicos a partir de unas gotas de sangre; el Bloom Lab, un dispositivo que analiza la tira en minutos; y la Bloom App, que guía a la persona usuaria por todo el proceso y le entrega un Bloom Report personalizado con sus resultados.',
				'En 2019, mientras el producto aún estaba en desarrollo, Mapache Softworks trabajó directamente con Bloom Diagnostics en la app iOS: ingeniería nativa en Swift por toda la aplicación, desde sus cimientos de arquitectura hasta las pantallas que ve quien se hace un análisis de sangre en casa.',
			],
		},
		challenge: {
			eyebrow: 'El desafío',
			h2: 'Una prueba médica sobre la mesa de la cocina.',
			paragraphs: [
				'Un autotest médico lo realiza alguien que no es profesional sanitario, a menudo en la mesa de su propia cocina. La app tiene que guiar correctamente a esa persona por la toma de la muestra, comunicarse con el hardware del Bloom Lab de forma fiable y presentar resultados con sentido médico y a la vez comprensibles: todo ello tratando datos de salud sensibles con la seriedad que exige un producto médico regulado.',
			],
		},
		system: {
			eyebrow: 'El Bloom System',
			h2: 'Hardware y software como una sola experiencia.',
			paragraphs: [
				'La experiencia de uso abarca hardware y software a la vez. El test se registra acercando el teléfono al embalaje del test por NFC; la app guía después a la persona usuaria por cada paso del procedimiento con indicaciones visuales; el Bloom Lab analiza la tira; y la app convierte la medición en un informe personalizado con información accionable en lenguaje claro.',
			],
		},
		medical: {
			eyebrow: 'Contexto médico',
			h2: 'Los datos de salud no son datos cualquiera.',
			paragraphs: [
				'El Bloom System cifra los datos de la persona usuaria de modo que solo ella pueda descifrarlos, y cada flujo de la app se somete al listón de corrección de un producto médico: una instrucción errónea o un resultado engañoso no es un fallo cosmético. Trabajar en ese entorno significa tratar los textos de la interfaz, los casos límite y el manejo de datos con una disciplina que el software de consumo rara vez exige.',
			],
		},
		role: {
			eyebrow: 'El papel de Mapache',
			h2: 'Ingeniería Swift por toda la app.',
			intro: 'Trabajando por contrato directo con Bloom Diagnostics durante la fase de desarrollo de la app, nuestro trabajo en Swift abarcó toda la aplicación iOS:',
			items: [
				{ label: 'Cimientos de la app:', text: 'trabajo de arquitectura en Swift, mientras el producto aún tomaba forma.' },
				{ label: 'Comunicación con el dispositivo:', text: 'conectar la app con el hardware del Bloom Lab, para que las mediciones fluyeran del dispositivo al teléfono.' },
				{ label: 'Flujo guiado del test:', text: 'la experiencia paso a paso que acompaña a la persona usuaria durante el procedimiento.' },
				{ label: 'Bloom Report:', text: 'las pantallas de resultados que presentan las mediciones y el análisis personalizado.' },
				{ label: 'Por toda la app:', text: 'desarrollo general de funcionalidades iOS junto al equipo de Bloom.' },
			],
			outro: 'Formamos parte de un esfuerzo mayor, y este caso de estudio no pretende afirmar lo contrario: los propios ingenieros y colaboradores de Bloom construyeron el producto antes, durante y después de nuestra colaboración, y la app ha seguido evolucionando desde entonces. Llegó a su lanzamiento público en la App Store en 2021, y el Bloom System ganó el Red Dot Design Award ese mismo año. Nuestro capítulo es el trabajo de desarrollo de 2019 descrito arriba.',
		},
		results: {
			eyebrow: 'Resultados',
			h2: 'Lo que aportó la colaboración.',
			items: [
				'Ingeniería iOS nativa para un producto de autodiagnóstico médico, entregada por contrato directo durante su fase de desarrollo.',
				'Contribuciones por toda la app: arquitectura, comunicación con el hardware, el flujo guiado del test y la experiencia del informe.',
				'Trabajo que se integró en una línea de producto que llegó a la App Store y siguió ampliando su catálogo de tests por Europa.',
				'Un tercer sector en el portafolio: diagnóstico médico junto a energía inteligente y servicio de comidas.',
			],
		},
		technologies: {
			eyebrow: 'Tecnologías',
			h2: 'La tecnología detrás del trabajo.',
			items: [
				'Swift',
				'iOS',
				'Bluetooth Low Energy',
				'NFC',
				'Integración con dispositivos médicos',
				'Datos de salud cifrados',
			],
		},
		closing: {
			eyebrow: 'Cierre',
			h2: 'Software para dominios exigentes.',
			paragraph:
				'Cada sector pide algo distinto al software, pero el trabajo es siempre el mismo: entender el dominio, respetar sus exigencias y construir con cuidado la parte que la gente toca. Nuestro trabajo con Bloom Diagnostics llevó ese oficio a un producto donde lo que está en juego es la salud de alguien. Si tu producto vive en un dominio exigente, nos encantaría conocerlo.',
			cta: 'Hablemos de tu proyecto',
		},
	},
};
