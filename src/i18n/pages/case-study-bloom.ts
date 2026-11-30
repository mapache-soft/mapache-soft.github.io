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
				'Every flow in the app sits inside the correctness bar of a medical product: a wrong instruction or a misleading result is not a cosmetic bug. Working in that environment means treating UX copy, edge cases, and data handling with a discipline that consumer software rarely requires.',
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
		lede: 'Cómo el desarrollo nativo en Swift llevó una experiencia de análisis de sangre con precisión de laboratorio al iPhone, dentro de las exigencias de un producto médico.',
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
				'Bloom Diagnostics se propuso llevar los análisis de sangre con precisión de laboratorio fuera del laboratorio. Su Bloom System combina tres componentes: los Bloom Tests, tiras reactivas que detectan biomarcadores específicos a partir de unas gotas de sangre; el Bloom Lab, un dispositivo que analiza la tira en minutos; y la Bloom App, que guía a la persona usuaria por todo el proceso y le entrega un Bloom Report personalizado con sus resultados.',
				'En 2019, mientras el producto aún estaba en desarrollo, Mapache Softworks trabajó directamente con Bloom Diagnostics en la app iOS: ingeniería nativa en Swift en toda la aplicación, desde sus fundamentos arquitectónicos hasta las pantallas que ve quien se hace un análisis de sangre en casa.',
			],
		},
		challenge: {
			eyebrow: 'El desafío',
			h2: 'Una prueba médica sobre la mesa de la cocina.',
			paragraphs: [
				'Un autotest médico lo realiza alguien que no es profesional sanitario, a menudo en la mesa de su propia cocina. La app tiene que guiar correctamente a esa persona por la toma de la muestra, comunicarse con el hardware del Bloom Lab de forma fiable y presentar resultados con rigor médico y, a la vez, comprensibles: todo ello tratando datos de salud sensibles con la seriedad que exige un producto médico regulado.',
			],
		},
		system: {
			eyebrow: 'El Bloom System',
			h2: 'Hardware y software como una sola experiencia.',
			paragraphs: [
				'La experiencia de uso abarca hardware y software a la vez. El test se registra acercando el teléfono al embalaje del test por NFC; la app guía después a la persona usuaria por cada paso del procedimiento con indicaciones visuales; el Bloom Lab analiza la tira; y la app convierte la medición en un informe personalizado con información práctica en lenguaje claro.',
			],
		},
		medical: {
			eyebrow: 'Contexto médico',
			h2: 'Los datos de salud no son datos cualquiera.',
			paragraphs: [
				'Cada flujo de la app debe cumplir el nivel de exactitud que exige un producto médico: una instrucción errónea o un resultado engañoso no es un fallo cosmético. Trabajar en ese entorno significa tratar los textos de la interfaz, los casos límite y el manejo de datos con una disciplina que el software de consumo rara vez exige.',
			],
		},
		role: {
			eyebrow: 'El papel de Mapache',
			h2: 'Ingeniería Swift en toda la app.',
			intro: 'Durante la fase de desarrollo de la app trabajamos por contrato directo con Bloom Diagnostics: nuestro trabajo en Swift abarcó toda la aplicación iOS:',
			items: [
				{ label: 'Fundamentos de la app:', text: 'trabajo de arquitectura en Swift, mientras el producto aún tomaba forma.' },
				{ label: 'Comunicación con el dispositivo:', text: 'conectar la app con el hardware del Bloom Lab, para que las mediciones fluyeran del dispositivo al teléfono.' },
				{ label: 'Flujo guiado del test:', text: 'la experiencia paso a paso que acompaña a la persona usuaria durante el procedimiento.' },
				{ label: 'Bloom Report:', text: 'las pantallas de resultados que presentan las mediciones y el análisis personalizado.' },
				{ label: 'En toda la app:', text: 'desarrollo general de funcionalidades iOS junto al equipo de Bloom.' },
			],
			outro: 'Formamos parte de un esfuerzo mayor, y este caso de estudio no pretende afirmar lo contrario: los propios ingenieros y colaboradores de Bloom construyeron el producto antes, durante y después de nuestra colaboración, y la app ha seguido evolucionando desde entonces. Llegó a su lanzamiento público en la App Store en 2021, y el Bloom System ganó el Red Dot Design Award ese mismo año. Nuestro capítulo es el trabajo de desarrollo de 2019 descrito arriba.',
		},
		results: {
			eyebrow: 'Resultados',
			h2: 'Lo que aportó la colaboración.',
			items: [
				'Ingeniería iOS nativa para un producto de autodiagnóstico médico, entregada por contrato directo durante su fase de desarrollo.',
				'Contribuciones en toda la app: arquitectura, comunicación con el hardware, el flujo guiado del test y la experiencia del informe.',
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
	de: {
		title: 'Fallstudie Bloom Diagnostics: iOS-Entwicklung für medizinische Selbsttests | Mapache Softworks',
		description:
			'Wie Mapache Softworks 2019 die iOS-App von Bloom Diagnostics in Swift entwickelte: App-Architektur, Kommunikation mit dem Bloom-Lab-Gerät, geführter Testablauf und der Bloom Report. Fallstudie lesen.',
		eyebrow: 'Fallstudie',
		h1: 'Bloom Diagnostics: iOS-Entwicklung für ein medizinisches Selbsttest-System',
		lede: 'Wie native Swift-Entwicklung Bluttests in Laborqualität aufs iPhone brachte – im Rahmen der Anforderungen eines Medizinprodukts.',
		meta: [
			{ label: 'Kunde', value: 'Bloom Diagnostics (medizinische Selbsttests)', href: 'https://bloomdiagnostics.com' },
			{ label: 'Produkt', value: 'Bloom App (iOS)' },
			{ label: 'Markt', value: 'Europa' },
			{ label: 'Zusammenarbeit', value: 'Direktvertrag, iOS-Entwicklung, 2019 (etwa sechs Monate)' },
		],
		logoAlt: 'Logo von Bloom Diagnostics',
		media: {
			eyebrow: 'Screenshots',
			h2: 'Die App, vom Teststreifen bis zum Befund.',
			screenshots: [
				'Vorschau der Bloom App: das Bloom-System mit dem Bloom-Lab-Gerät, einem Bloom-Testpaket und der App mit einem Testergebnis.',
				'Anleitung zur Blutentnahme in der Bloom App, die Nutzer Schritt für Schritt durch die Probenentnahme führt.',
				'Ferritin-Bericht in der Bloom App mit dem Messwert, einer Normalbereichs-Anzeige und personalisierten Empfehlungen.',
			],
		},
		overview: {
			eyebrow: 'Überblick',
			h2: 'Bluttests, ganz ohne Laborbesuch.',
			paragraphs: [
				'Bloom Diagnostics hat sich zum Ziel gesetzt, Bluttests in Laborqualität aus dem Labor herauszuholen. Das Bloom-System kombiniert drei Komponenten: Bloom Tests, Teststreifen, die spezifische Biomarker aus wenigen Tropfen Blut nachweisen; das Bloom Lab, ein Gerät, das einen Teststreifen innerhalb von Minuten analysiert; und die Bloom App, die Nutzer durch den gesamten Prozess führt und einen personalisierten Bloom Report mit den Ergebnissen liefert.',
				'2019, als das Produkt noch in der Entwicklung war, arbeitete Mapache Softworks direkt mit Bloom Diagnostics an der iOS-App: native Swift-Entwicklung in der gesamten Anwendung, von den architektonischen Grundlagen bis zu den Bildschirmen, die Nutzer sehen, wenn sie zu Hause einen Bluttest durchführen.',
			],
		},
		challenge: {
			eyebrow: 'Die Herausforderung',
			h2: 'Ein medizinischer Test auf dem Küchentisch.',
			paragraphs: [
				'Ein medizinischer Selbsttest wird von jemandem durchgeführt, der kein medizinisches Fachpersonal ist – oft am eigenen Küchentisch. Die App muss diese Person korrekt durch die Probenentnahme führen, zuverlässig mit der Bloom-Lab-Hardware kommunizieren und Ergebnisse präsentieren, die medizinisch aussagekräftig und zugleich verständlich sind. Gleichzeitig verlangen sensible Gesundheitsdaten die Sorgfalt eines regulierten Medizinprodukts.',
			],
		},
		system: {
			eyebrow: 'Das Bloom-System',
			h2: 'Hardware und Software als ein Erlebnis.',
			paragraphs: [
				'Die Nutzererfahrung umfasst Hardware und Software gleichermaßen. Ein Test wird registriert, indem das Telefon per NFC an die Testverpackung gehalten wird; die App führt den Nutzer dann mit visuellen Anleitungen durch jeden Schritt des Testverfahrens; das Bloom Lab analysiert den Streifen; und die App verwandelt die Messung in einen personalisierten Bericht mit umsetzbaren Informationen in klarer Sprache.',
			],
		},
		medical: {
			eyebrow: 'Medizinischer Kontext',
			h2: 'Gesundheitsdaten sind keine gewöhnlichen App-Daten.',
			paragraphs: [
				'Jeder Ablauf in der App muss den Genauigkeitsansprüchen eines Medizinprodukts genügen: Eine falsche Anweisung oder ein irreführendes Ergebnis ist kein kosmetischer Fehler. Wer in diesem Umfeld arbeitet, behandelt UX-Texte, Grenzfälle und den Umgang mit Daten mit einer Sorgfalt, die herkömmliche Software selten verlangt.',
			],
		},
		role: {
			eyebrow: 'Mapaches Rolle',
			h2: 'Swift-Entwicklung in der gesamten App.',
			intro: 'Während der Entwicklungsphase arbeiteten wir im Direktvertrag mit Bloom Diagnostics – unsere Swift-Arbeit umfasste die gesamte iOS-App:',
			items: [
				{ label: 'App-Grundlagen:', text: 'architektonische Grundlagenarbeit in Swift, während das Produkt noch Gestalt annahm.' },
				{ label: 'Gerätekommunikation:', text: 'die Verbindung der App mit der Bloom-Lab-Hardware, damit Messwerte vom Gerät aufs Telefon gelangen.' },
				{ label: 'Schritt-für-Schritt-Anleitung:', text: 'das Schritt-für-Schritt-Testverfahren, das Nutzer durch den Prozess begleitet.' },
				{ label: 'Bloom Report:', text: 'die Ergebnisbildschirme, die Messwerte und personalisierte Analysen präsentieren.' },
				{ label: 'In der gesamten App:', text: 'allgemeine Entwicklung von iOS-Funktionen an der Seite des Bloom-Teams.' },
			],
			outro: 'Wir waren Teil einer größeren Anstrengung, und diese Fallstudie will nichts anderes behaupten: Blooms eigene Ingenieure und Mitwirkende haben das Produkt vor, während und nach unserer Zusammenarbeit aufgebaut, und die App hat sich seitdem weiterentwickelt. 2021 kam sie offiziell in den App Store, und das Bloom-System gewann im selben Jahr den Red Dot Design Award. Unser Kapitel ist die oben beschriebene Entwicklungsarbeit aus dem Jahr 2019.',
		},
		results: {
			eyebrow: 'Ergebnisse',
			h2: 'Was die Zusammenarbeit brachte.',
			items: [
				'Native iOS-Entwicklung für ein medizinisches Selbsttest-Produkt, geliefert im Direktvertrag während seiner Entwicklungsphase.',
				'Beiträge in der gesamten App: Architektur, Hardware-Kommunikation, die Schritt-für-Schritt-Anleitung und die Darstellung der Testergebnisse.',
				'Arbeit, die in eine Produktlinie einfloss, die den App Store erreichte und ihr Testportfolio in Europa weiter ausbaute.',
				'Ein drittes Branchenfeld im Portfolio: medizinische Diagnostik neben Smart Energy und Verpflegung am Arbeitsplatz.',
			],
		},
		technologies: {
			eyebrow: 'Technologien',
			h2: 'Der Stack hinter der Arbeit.',
			items: [
				'Swift',
				'iOS',
				'Bluetooth Low Energy',
				'NFC',
				'Integration medizinischer Geräte',
			],
		},
		closing: {
			eyebrow: 'Fazit',
			h2: 'Software für anspruchsvolle Anwendungsbereiche.',
			paragraph:
				'Verschiedene Branchen stellen unterschiedliche Anforderungen an Software, aber die Aufgabe ist immer dieselbe: die Branche verstehen, ihre Anforderungen respektieren und den Teil, den Menschen berühren, mit Sorgfalt bauen. Unsere Arbeit mit Bloom Diagnostics hat genau dieses Handwerk in ein Produkt übertragen, bei dem es um die Gesundheit von Menschen geht. Wenn dein Produkt in einem anspruchsvollen Bereich angesiedelt ist, würden wir gern davon hören.',
			cta: 'Projekt besprechen',
		},
	},
};
