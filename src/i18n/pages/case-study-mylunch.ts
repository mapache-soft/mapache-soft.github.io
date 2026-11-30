import type { Locale } from '../config';

export type CaseStudyMylunchContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	meta: { label: string; value: string; href?: string }[];
	logoAlt: string;
	overview: { eyebrow: string; h2: string; paragraphs: string[] };
	challenge: { eyebrow: string; h2: string; paragraphs: string[] };
	ecosystem: { eyebrow: string; h2: string; paragraphs: string[] };
	employee: { eyebrow: string; h2: string; paragraphs: string[] };
	operational: { eyebrow: string; h2: string; paragraphs: string[] };
	hardware: { eyebrow: string; h2: string; paragraphs: string[] };
	role: { eyebrow: string; h2: string; intro: string; items: { label: string; text: string }[]; outro: string };
	partnership: { eyebrow: string; h2: string; paragraphs: string[] };
	evolution: { eyebrow: string; h2: string; paragraphs: string[] };
	results: { eyebrow: string; h2: string; items: string[] };
	technologies: { eyebrow: string; h2: string; items: string[] };
	closing: { eyebrow: string; h2: string; paragraph: string; cta: string };
};

export const caseStudyMylunch: Record<Locale, CaseStudyMylunchContent> = {
	en: {
		title: 'Meet & Eat case study: food-ordering platform engineering | Mapache Softworks',
		description:
			'How Mapache Softworks has engineered myLunch.app with Meet & Eat since 2014: Rails platform, kiosks, RFID, POS, card payments and printing. Read the case study.',
		eyebrow: 'Case study',
		h1: 'Meet & Eat: Engineering a complete food-ordering ecosystem, software to hardware',
		lede: 'How a decade-long engineering partnership connected workplace lunch ordering to the kitchens, terminals, and payment systems behind it.',
		meta: [
			{ label: 'Client', value: 'Meet & Eat GmbH (workplace food service)', href: 'https://mylunch.app' },
			{ label: 'Product', value: 'myLunch.app' },
			{ label: 'Market', value: 'Austria' },
			{ label: 'Engagement', value: 'External engineering partnership, since 2014, ongoing' },
		],
		logoAlt: 'Meet & Eat logo',
		overview: {
			eyebrow: 'Overview',
			h2: 'The app employees see, and the operation behind it.',
			paragraphs: [
				'myLunch.app lets employees order lunch at their workplace, from a phone, a tablet, or a PC, with no app to install. Behind that simple experience sits the machinery of a food-service business: planning production, preparing and portioning meals, packaging and labelling, delivery logistics, billing, and handing the right meal to the right person.',
				'Mapache Softworks has been Meet & Eat’s external engineering partner since 2014, working across both sides of that system: the software employees and administrators touch, and the physical infrastructure (terminals, card readers, printers) that connects it to the shop floor. The partnership continues today.',
			],
		},
		challenge: {
			eyebrow: 'The challenge',
			h2: 'What makes workplace lunch difficult.',
			paragraphs: [
				'Meals must be planned, cooked, portioned, packaged, labelled, transported, and collected: on time, at the right location, for the right price, with the right subsidy applied. Meet & Eat needed a digital platform that didn’t stop at the browser: one that reaches all the way to the counter, the chip reader, and the receipt printer.',
			],
		},
		ecosystem: {
			eyebrow: 'The ecosystem',
			h2: 'One platform, from menu to monthly invoice.',
			paragraphs: [
				'The platform runs as a central Ruby on Rails application that has grown with the business for well over a decade. Employees order in a responsive web application; the same system drives the operation behind their order: production planning, kitchen instructions, packaging labels, trip logging for deliveries, and consolidated monthly billing for client companies.',
				'At food-service locations, the platform meets the physical world through Android terminals: all-in-one point-of-sale terminals handling sales, ordering, pickup, card payment, and a customer display, and single-purpose self-service terminals for ordering, pickup, or chip activation.',
			],
		},
		employee: {
			eyebrow: 'Employee experience',
			h2: 'Ordering and pickup.',
			paragraphs: [
				'Ordering takes seconds: browse the menu with allergen information, order once or from a recurring template, and pay through the arrangements the employer has configured (subsidies included). At pickup, employees identify themselves with their existing staff card or chip where RFID readers are deployed. No app installation, no separate accounts to manage beyond the workplace login.',
			],
		},
		operational: {
			eyebrow: 'Operational platform',
			h2: 'The back office behind the lunch.',
			paragraphs: [
				'For the business, the same platform is the back office: companies and employees, menus and allergens in multiple languages, subsidies per customer, production and portioning instructions, printed packaging labels, delivery trip records, invoicing with direct debit, Excel exports for reporting, and a full audit trail. Administration happens in the browser, next to the workflows it manages.',
			],
		},
		hardware: {
			eyebrow: 'Software meets hardware',
			h2: 'Where the platform meets the shop floor.',
			paragraphs: [
				'This is where the engagement goes beyond conventional web development. The platform identifies people through RFID chip readers, takes card payments through Stripe terminals at the point of sale, and prints receipts and packaging labels on thermal printers: software output turned into physical artefacts on devices installed and maintained at real locations. Getting this right means networking, installation, configuration, and being on site when a terminal misbehaves before lunch service.',
			],
		},
		role: {
			eyebrow: 'Mapache’s role',
			h2: 'A long-term engineering partner.',
			intro: 'As Meet & Eat’s long-term external engineering partner, our work has spanned the ecosystem, always as part of a team alongside Meet & Eat’s principal developer and other contributors:',
			items: [
				{ label: 'Kiosk ordering:', text: 'we introduced the platform’s first kiosk ordering workflow, bringing ordering to self-service terminals.' },
				{ label: 'RFID identification:', text: 'we built the application’s first chip-card foundations, so employees could identify themselves at terminals with their staff cards.' },
				{ label: 'Point of sale:', text: 'we drafted the POS foundations and later contributed to card payment work, including Stripe configuration, in close collaboration with another developer on the integration.' },
				{ label: 'Hardware in the field:', text: 'card-reader configuration for customer sites, plus setup, networking, installation, and on-site troubleshooting.' },
				{ label: 'Web platform and website:', text: 'years of feature and maintenance work across the responsive web application and its administrative interfaces, and the creation of the original marketing website.' },
				{ label: 'Ongoing development:', text: 'recent hands-on work includes consolidating the orders and sales areas, Excel export of filtered sales, stronger order authorisation, recording which terminal handled each pickup, and systematically hardening the test suite.' },
			],
			outro: 'We did not build this platform alone, and the case study would be weaker for pretending otherwise: Meet & Eat’s principal developer has authored the majority of the application, and other developers have made substantial contributions, including the payment integration groundwork and the printing components. Our role is the long-term engineering partnership around and inside that work.',
		},
		partnership: {
			eyebrow: 'Technical partnership',
			h2: 'More than hands-on implementation.',
			paragraphs: [
				'The collaboration has never been only hands-on implementation. Code reviews, mentoring of junior developers, and technical guidance have been constant threads of the partnership, including a period between 2022 and 2026 when our direct code contributions slowed while reviews, mentoring, and support continued. In June 2026 the work expanded again into substantial hands-on development, which continues today. The nature of the contribution changed over time; the partnership did not.',
			],
		},
		evolution: {
			eyebrow: 'Evolution',
			h2: 'Keeping a long-lived platform modern.',
			paragraphs: [
				'A platform this long-lived survives through maintenance rather than rewrites. The application has moved steadily through Rails generations, from Rails 5 through Rails 8.1 today and from older Ruby versions to Ruby 4, with a disciplined release history, continuous integration, and automated testing. Our recent work sits exactly there: keeping a business-critical system modern, safe to change, and well tested while new features keep shipping.',
			],
		},
		results: {
			eyebrow: 'Results',
			h2: 'What the partnership delivered.',
			items: [
				'A digital workplace food-ordering platform, launched and in continuous operation and development for well over a decade.',
				'Previously manual processes automated, from ordering to label printing to monthly billing.',
				'Physical food-service locations connected to one central system: terminals, chip readers, card payments, and printers working from the same platform.',
				'Ordering and payment capabilities introduced and expanded, supporting the business as it grew to more locations and customers.',
				'A partnership that has adapted to what the business needed at each stage: implementation, reviews, mentoring, and guidance.',
			],
		},
		technologies: {
			eyebrow: 'Technologies',
			h2: 'The stack behind the work.',
			items: [
				'Ruby on Rails',
				'PostgreSQL',
				'Hotwire (Turbo & Stimulus)',
				'Sidekiq',
				'Responsive web application',
				'Stripe & Stripe Terminal',
				'RFID identification',
				'ESC/POS thermal printing',
				'Android POS and self-service terminals',
				'Docker',
				'GitHub Actions',
			],
		},
		closing: {
			eyebrow: 'Closing',
			h2: 'Software that works in the physical world.',
			paragraph:
				'Software that serves a physical business has to work in the physical world: at the counter, in the kitchen, on the terminal that someone is tapping at 11:58. Our work with Meet & Eat is the kind of engineering we like best: long-term, hands-on, and measured by whether lunch arrives on time. If your business runs on software that touches the real world, we’d like to hear about it.',
			cta: 'Discuss a project',
		},
	},
	es: {
		title: 'Caso de estudio Meet & Eat: ingeniería de una plataforma de pedidos de comida | Mapache Softworks',
		description:
			'Cómo Mapache Softworks ha desarrollado myLunch.app con Meet & Eat desde 2014: plataforma Rails, kioscos, RFID, TPV, pagos con tarjeta e impresión térmica.',
		eyebrow: 'Caso de estudio',
		h1: 'Meet & Eat: ingeniería de un ecosistema completo de pedidos de comida, del software al hardware',
		lede: 'Cómo una colaboración de ingeniería de más de una década conectó los pedidos de almuerzo en el trabajo con las cocinas, terminales y sistemas de pago que hay detrás.',
		meta: [
			{ label: 'Cliente', value: 'Meet & Eat GmbH (servicio de comidas para empresas)', href: 'https://mylunch.app' },
			{ label: 'Producto', value: 'myLunch.app' },
			{ label: 'Mercado', value: 'Austria' },
			{ label: 'Colaboración', value: 'Socio externo de ingeniería, desde 2014, en curso' },
		],
		logoAlt: 'Logotipo de Meet & Eat',
		overview: {
			eyebrow: 'Resumen',
			h2: 'Pedir la comida es la parte fácil.',
			paragraphs: [
				'myLunch.app permite a los empleados pedir el almuerzo en su lugar de trabajo: desde un teléfono, una tablet o un PC, sin instalar ninguna app. Detrás de esa experiencia sencilla está toda la operativa de una empresa de restauración: planificar la producción, preparar y porcionar, empaquetar y etiquetar, la logística de entrega, la facturación y entregar la comida correcta a la persona correcta.',
				'Mapache Softworks es el socio externo de ingeniería de Meet & Eat desde 2014, trabajando en ambas caras de ese sistema: el software que tocan empleados y administradores, y la infraestructura física (terminales, lectores de tarjetas, impresoras) que lo conecta con el local. La colaboración continúa hoy.',
			],
		},
		challenge: {
			eyebrow: 'El desafío',
			h2: 'Fácil de pedir, difícil de entregar.',
			paragraphs: [
				'Un almuerzo en el trabajo es fácil de pedir y difícil de entregar. Hay que planificar, cocinar, porcionar, empaquetar, etiquetar, transportar y entregar las comidas: a tiempo, en el lugar correcto, al precio correcto y con el subsidio correcto aplicado. Meet & Eat necesitaba una plataforma digital que no se detuviera en el navegador: una que llegara hasta el mostrador, el lector de chips y la impresora de recibos.',
			],
		},
		ecosystem: {
			eyebrow: 'El ecosistema',
			h2: 'Una plataforma, del menú a la factura mensual.',
			paragraphs: [
				'La plataforma funciona como una aplicación central de Ruby on Rails que ha crecido con el negocio durante más de una década. Los empleados piden en una aplicación web adaptable; el mismo sistema impulsa la operación detrás de su pedido: planificación de producción, instrucciones de cocina, etiquetas de empaquetado, registro de rutas de reparto y facturación mensual consolidada para las empresas clientes.',
				'En los puntos de venta de comida, la plataforma se encuentra con el mundo físico a través de terminales Android: terminales TPV todo en uno que gestionan ventas, pedidos, recogida, pago con tarjeta y pantalla de cliente, y terminales de autoservicio de función única para pedir, recoger o activar el chip.',
			],
		},
		employee: {
			eyebrow: 'Experiencia del empleado',
			h2: 'Pedir en segundos, recoger con un toque de tarjeta.',
			paragraphs: [
				'Pedir lleva segundos: consultar el menú con información de alérgenos, pedir una vez o desde una plantilla recurrente y pagar según la configuración de la empresa, subsidios incluidos. En la recogida, los empleados se identifican con su tarjeta o chip de personal donde hay lectores RFID instalados. Sin instalar apps y sin cuentas adicionales más allá del acceso de la empresa.',
			],
		},
		operational: {
			eyebrow: 'Plataforma operativa',
			h2: 'La trastienda detrás del almuerzo.',
			paragraphs: [
				'Para el negocio, la misma plataforma es el sistema de gestión interno: empresas y empleados, menús y alérgenos en varios idiomas, subsidios por cliente, instrucciones de producción y porcionado, etiquetas de empaquetado impresas, registros de rutas de reparto, facturación con domiciliación bancaria, exportaciones a Excel para informes y un registro de auditoría completo. La administración se hace en el navegador, junto a los flujos de trabajo que gestiona.',
			],
		},
		hardware: {
			eyebrow: 'El software se encuentra con el hardware',
			h2: 'Donde la plataforma llega al local.',
			paragraphs: [
				'Aquí es donde el proyecto va más allá del desarrollo web convencional. La plataforma identifica personas mediante lectores de chips RFID, acepta pagos con tarjeta a través de terminales Stripe en el punto de venta e imprime recibos y etiquetas de empaquetado en impresoras térmicas: salida de software convertida en objetos físicos, en dispositivos instalados y mantenidos en ubicaciones reales. Hacerlo bien implica redes, instalación, configuración y estar in situ cuando un terminal falla justo antes del servicio de comidas.',
			],
		},
		role: {
			eyebrow: 'El rol de Mapache',
			h2: 'Un socio de ingeniería a largo plazo.',
			intro: 'Como socio externo de ingeniería de Meet & Eat a largo plazo, nuestro trabajo ha abarcado todo el ecosistema, siempre como parte de un equipo, junto al desarrollador principal de Meet & Eat y otros contribuidores:',
			items: [
				{ label: 'Pedidos en kiosco:', text: 'introdujimos el primer flujo de pedidos en kiosco de la plataforma, llevando los pedidos a los terminales de autoservicio.' },
				{ label: 'Identificación RFID:', text: 'construimos las primeras bases de tarjetas chip de la aplicación, para que los empleados pudieran identificarse en los terminales con sus tarjetas de personal.' },
				{ label: 'Punto de venta:', text: 'diseñamos las bases del TPV y después contribuimos al trabajo de pagos con tarjeta, incluida la configuración de Stripe, en estrecha colaboración con otro desarrollador en la integración.' },
				{ label: 'Hardware sobre el terreno:', text: 'configuración de lectores de tarjetas para ubicaciones de clientes, además de montaje, redes, instalación y resolución de problemas in situ.' },
				{ label: 'Plataforma web y sitio web:', text: 'años de trabajo en funcionalidades y mantenimiento en la aplicación web adaptable y sus interfaces de administración, y la creación del sitio web original de marketing.' },
				{ label: 'Desarrollo continuo:', text: 'el trabajo práctico reciente incluye consolidar las áreas de pedidos y ventas, exportar ventas filtradas a Excel, reforzar la autorización de pedidos, registrar qué terminal gestionó cada recogida y reforzar sistemáticamente la suite de tests.' },
			],
			outro: 'No construimos esta plataforma solos, y el caso de estudio sería más débil si fingiéramos lo contrario: el desarrollador principal de Meet & Eat ha escrito la mayor parte de la aplicación, y otros desarrolladores han hecho contribuciones sustanciales, incluidas las bases de la integración de pagos y los componentes de impresión. Nuestro rol es la colaboración de ingeniería a largo plazo, tanto alrededor como dentro de ese trabajo.',
		},
		partnership: {
			eyebrow: 'Colaboración técnica',
			h2: 'Más que implementación práctica.',
			paragraphs: [
				'La colaboración nunca se ha limitado a la implementación práctica. Las revisiones de código, la mentoría de desarrolladores junior y el acompañamiento técnico han sido hilos constantes de la colaboración, incluido un periodo entre 2022 y 2026 en el que nuestras contribuciones directas de código se ralentizaron mientras continuaban las revisiones, la mentoría y el soporte. En junio de 2026 el trabajo volvió a ampliarse a un desarrollo práctico sustancial, que continúa hoy. La naturaleza de la contribución cambió con el tiempo; la colaboración, no.',
			],
		},
		evolution: {
			eyebrow: 'Evolución',
			h2: 'Mantenida, no reescrita.',
			paragraphs: [
				'Una plataforma tan longeva sobrevive gracias al mantenimiento, no a las reescrituras. La aplicación ha avanzado con constancia por las generaciones de Rails, de Rails 5 a Rails 8.1 hoy y de versiones antiguas de Ruby a Ruby 4, con un historial de lanzamientos disciplinado, integración continua y tests automatizados. Nuestro trabajo reciente está exactamente ahí: mantener un sistema crítico para el negocio moderno, seguro de cambiar y bien probado mientras se siguen lanzando funciones nuevas.',
			],
		},
		results: {
			eyebrow: 'Resultados',
			h2: 'Lo que entregó la colaboración.',
			items: [
				'Una plataforma digital de pedidos de comida para empresas, lanzada y en operación y desarrollo continuos durante más de una década.',
				'Procesos antes manuales, automatizados: del pedido a la impresión de etiquetas y la facturación mensual.',
				'Ubicaciones físicas de servicio de comidas conectadas a un sistema central: terminales, lectores de chips, pagos con tarjeta e impresoras funcionando desde la misma plataforma.',
				'Capacidades de pedido y pago introducidas y ampliadas, apoyando al negocio a medida que crecía a más ubicaciones y clientes.',
				'Una colaboración que se ha adaptado a lo que el negocio necesitaba en cada etapa: implementación, revisiones, mentoría y acompañamiento.',
			],
		},
		technologies: {
			eyebrow: 'Tecnologías',
			h2: 'El stack detrás del trabajo.',
			items: [
				'Ruby on Rails',
				'PostgreSQL',
				'Hotwire (Turbo y Stimulus)',
				'Sidekiq',
				'Aplicación web adaptable',
				'Stripe y Stripe Terminal',
				'Identificación RFID',
				'Impresión térmica ESC/POS',
				'Terminales TPV y de autoservicio Android',
				'Docker',
				'GitHub Actions',
			],
		},
		closing: {
			eyebrow: 'Cierre',
			h2: 'Software que funciona en el mundo físico.',
			paragraph:
				'El software que sirve a un negocio físico tiene que funcionar en el mundo físico: en el mostrador, en la cocina, en el terminal que alguien está tocando a las 11:58. Nuestro trabajo con Meet & Eat es el tipo de ingeniería que más nos gusta: a largo plazo, práctica y medida por si la comida llega a tiempo. Si tu empresa funciona con software que toca el mundo real, nos gustaría conocerlo.',
			cta: 'Hablemos de tu proyecto',
		},
	},
	de: {
		title: 'Fallstudie Meet & Eat: Entwicklung einer Plattform für Essensbestellungen | Mapache Softworks',
		description:
			'Wie Mapache Softworks seit 2014 gemeinsam mit Meet & Eat myLunch.app entwickelt: Rails-Plattform, Kioske, RFID, POS, Kartenzahlung und Druck. Fallstudie lesen.',
		eyebrow: 'Fallstudie',
		h1: 'Meet & Eat: Ein komplettes Ökosystem für Essensbestellungen entwickelt – von Software bis Hardware',
		lede: 'Wie eine über ein Jahrzehnt währende Entwicklungspartnerschaft die Mittagsbestellung am Arbeitsplatz mit den Küchen, Terminals und Zahlungssystemen dahinter verband.',
		meta: [
			{ label: 'Kunde', value: 'Meet & Eat GmbH (Verpflegung am Arbeitsplatz)', href: 'https://mylunch.app' },
			{ label: 'Produkt', value: 'myLunch.app' },
			{ label: 'Markt', value: 'Österreich' },
			{ label: 'Zusammenarbeit', value: 'Externe Entwicklungspartnerschaft, seit 2014, fortlaufend' },
		],
		logoAlt: 'Logo von Meet & Eat',
		overview: {
			eyebrow: 'Überblick',
			h2: 'Die App, die Mitarbeitende sehen – und der Betrieb dahinter.',
			paragraphs: [
				'myLunch.app ermöglicht es Mitarbeitenden, am Arbeitsplatz ihr Mittagessen zu bestellen – vom Smartphone, Tablet oder PC, ganz ohne App-Installation. Hinter diesem einfachen Erlebnis stecken die gesamten Abläufe eines Verpflegungsbetriebs: Produktionsplanung, Zubereitung und Portionierung, Verpackung und Etikettierung, Lieferlogistik, Abrechnung und die Übergabe des richtigen Essens an die richtige Person.',
				'Mapache Softworks ist seit 2014 externer Entwicklungspartner von Meet & Eat und arbeitet an beiden Seiten dieses Systems: an der Software, die Mitarbeitende und Administratoren berühren, und an der physischen Infrastruktur (Terminals, Kartenleser, Drucker), die sie mit dem Verkaufsbereich vor Ort verbindet. Die Partnerschaft besteht bis heute.',
			],
		},
		challenge: {
			eyebrow: 'Die Herausforderung',
			h2: 'Was Mittagessen am Arbeitsplatz so schwierig macht.',
			paragraphs: [
				'Essen muss geplant, gekocht, portioniert, verpackt, etikettiert, transportiert und abgeholt werden: pünktlich, am richtigen Ort, zum richtigen Preis, mit dem richtigen Zuschuss. Meet & Eat brauchte eine digitale Plattform, die nicht im Browser aufhört: eine, die bis zur Theke, zum Chipkartenleser und zum Bondrucker reicht.',
			],
		},
		ecosystem: {
			eyebrow: 'Das Ökosystem',
			h2: 'Eine Plattform, vom Menü bis zur Monatsrechnung.',
			paragraphs: [
				'Die Plattform läuft als zentrale Ruby-on-Rails-Anwendung, die seit weit über einem Jahrzehnt mit dem Unternehmen gewachsen ist. Mitarbeitende bestellen in einer responsiven Webanwendung; dasselbe System steuert den Betrieb hinter ihrer Bestellung: Produktionsplanung, Küchenanweisungen, Verpackungsetiketten, Dokumentation der Lieferrouten und konsolidierte Monatsabrechnung für die Kundenunternehmen.',
				'An den Verpflegungsstandorten trifft die Plattform über Android-Terminals auf die physische Welt: All-in-one-Kassenterminals für Verkauf, Bestellung, Abholung, Kartenzahlung und Kundendisplay sowie spezialisierte Selbstbedienungsterminals zum Bestellen, Abholen oder zur Chip-Aktivierung.',
			],
		},
		employee: {
			eyebrow: 'Erlebnis für Mitarbeitende',
			h2: 'Bestellen und Abholen.',
			paragraphs: [
				'Bestellen dauert Sekunden: das Menü mit Allergeninformationen durchsehen, einmalig oder aus einer wiederkehrenden Vorlage bestellen und nach den vom Arbeitgeber konfigurierten Regelungen bezahlen (Zuschüsse inklusive). Bei der Abholung identifizieren sich Mitarbeitende dort, wo RFID-Leser im Einsatz sind, mit ihrer bestehenden Mitarbeiterkarte oder ihrem Chip. Keine App-Installation, keine separaten Konten über den Firmenzugang hinaus.',
			],
		},
		operational: {
			eyebrow: 'Betriebsplattform',
			h2: 'Das Backoffice hinter dem Mittagessen.',
			paragraphs: [
				'Für das Unternehmen ist dieselbe Plattform das Backoffice: Unternehmen und Mitarbeitende, Menüs und Allergene in mehreren Sprachen, Zuschüsse pro Kunde, Produktions- und Portionierungsanweisungen, gedruckte Verpackungsetiketten, Lieferrouten-Dokumentation, Rechnungsstellung mit Lastschrift, Excel-Exporte für das Reporting und eine vollständige Audit-Historie. Die Verwaltung erfolgt im Browser, direkt neben den Workflows, die sie steuert.',
			],
		},
		hardware: {
			eyebrow: 'Software trifft Hardware',
			h2: 'Wo die Plattform auf den Verkaufsbereich trifft.',
			paragraphs: [
				'Hier geht die Zusammenarbeit über konventionelle Webentwicklung hinaus. Die Plattform identifiziert Personen über RFID-Chipkartenleser, nimmt im Verkaufsbereich Kartenzahlungen über Stripe-Terminals entgegen und druckt Belege und Verpackungsetiketten auf Thermodruckern. Hier wird Software zu etwas Physischem – auf Geräten, die an echten Standorten installiert und gewartet werden. Das richtig hinzubekommen bedeutet Netzwerktechnik, Installation, Konfiguration – und vor Ort zu sein, wenn ein Terminal kurz vor dem Mittagsservice streikt.',
			],
		},
		role: {
			eyebrow: 'Mapaches Rolle',
			h2: 'Ein langfristiger Entwicklungspartner.',
			intro: 'Als langfristiger externer Entwicklungspartner von Meet & Eat umfasste unsere Arbeit das gesamte Ökosystem – immer als Teil eines Teams, an der Seite des leitenden Entwicklers von Meet & Eat und weiterer Mitwirkender:',
			items: [
				{ label: 'Kiosk-Bestellung:', text: 'wir führten den ersten Kiosk-Bestellworkflow der Plattform ein und brachten das Bestellen an Selbstbedienungsterminals.' },
				{ label: 'RFID-Identifikation:', text: 'wir bauten die ersten Chipkarten-Grundlagen der Anwendung, damit sich Mitarbeitende an Terminals mit ihren Mitarbeiterkarten identifizieren konnten.' },
				{ label: 'Kassensystem:', text: 'wir entwarfen die Grundlagen des Kassensystems und trugen später zur Kartenzahlung bei, einschließlich der Stripe-Konfiguration, in enger Zusammenarbeit mit einem anderen Entwickler an der Integration.' },
				{ label: 'Hardware im Feld:', text: 'Kartenleser-Konfiguration für Kundenstandorte sowie Aufbau, Netzwerk, Installation und Fehlerbehebung vor Ort.' },
				{ label: 'Webplattform und Website:', text: 'jahrelange Weiterentwicklung und Wartung der responsiven Webanwendung und ihrer Administrationsoberflächen sowie die Erstellung der ursprünglichen Marketing-Website.' },
				{ label: 'Laufende Entwicklung:', text: 'zu den jüngsten praktischen Arbeiten gehören die Konsolidierung der Bereiche Bestellungen und Verkäufe, der Excel-Export gefilterter Verkäufe, eine stärkere Bestell-Autorisierung, die Erfassung, welches Terminal jede Abholung abgewickelt hat, und die systematische Verbesserung und Stabilisierung der Testsuite.' },
			],
			outro: 'Wir haben diese Plattform nicht allein gebaut, und wir wollen hier nicht so tun, als wäre es anders: Der leitende Entwickler von Meet & Eat hat den Großteil der Anwendung geschrieben, und andere Entwickler haben wesentliche Beiträge geleistet, darunter die Grundlagen der Zahlungsintegration und die Druckkomponenten. Unsere Rolle ist die langfristige Entwicklungspartnerschaft, die diese Arbeit umgibt und von innen heraus mitgestaltet.',
		},
		partnership: {
			eyebrow: 'Technische Partnerschaft',
			h2: 'Mehr als praktische Entwicklungsarbeit.',
			paragraphs: [
				'Die Zusammenarbeit beschränkte sich nie auf praktische Entwicklungsarbeit. Code Reviews, Mentoring von Junior-Entwicklern und technische Beratung waren durchgängige Fäden der Partnerschaft, einschließlich eines Zeitraums zwischen 2022 und 2026, in dem unsere direkten Code-Beiträge zurückgingen, während Reviews, Mentoring und Unterstützung weitergingen. Im Juni 2026 wuchs die Arbeit wieder zu umfangreicher praktischer Entwicklung an, die bis heute andauert. Die Art des Beitrags änderte sich im Lauf der Zeit; die Partnerschaft nicht.',
			],
		},
		evolution: {
			eyebrow: 'Weiterentwicklung',
			h2: 'Eine langlebige Plattform modern halten.',
			paragraphs: [
				'Eine so langlebige Plattform überlebt durch Wartung statt durch Rewrites. Die Anwendung ist stetig durch die Rails-Generationen gewandert, von Rails 5 bis zu Rails 8.1 heute und von älteren Ruby-Versionen zu Ruby 4, mit einer disziplinierten Release-Historie, Continuous Integration und automatisierten Tests. Unsere jüngste Arbeit sitzt genau dort: ein geschäftskritisches System modern, sicher zu ändern und gut getestet halten, während weiter neue Funktionen veröffentlicht werden.',
			],
		},
		results: {
			eyebrow: 'Ergebnisse',
			h2: 'Was die Partnerschaft brachte.',
			items: [
				'Eine digitale Plattform für Essensbestellungen am Arbeitsplatz, gestartet und seit weit über einem Jahrzehnt in kontinuierlichem Betrieb und Weiterentwicklung.',
				'Zuvor manuelle Prozesse automatisiert, von der Bestellung über den Etikettendruck bis zur Monatsabrechnung.',
				'Physische Verpflegungsstandorte mit einem zentralen System verbunden: Terminals, Chipkartenleser, Kartenzahlungen und Drucker, die von derselben Plattform aus arbeiten.',
				'Bestell- und Zahlungsfunktionen eingeführt und erweitert – und das Unternehmen dabei unterstützt, zu mehr Standorten und Kunden zu wachsen.',
				'Eine Partnerschaft, die sich an das angepasst hat, was das Unternehmen in jeder Phase brauchte: Implementierung, Reviews, Mentoring und Beratung.',
			],
		},
		technologies: {
			eyebrow: 'Technologien',
			h2: 'Der Stack hinter der Arbeit.',
			items: [
				'Ruby on Rails',
				'PostgreSQL',
				'Hotwire (Turbo & Stimulus)',
				'Sidekiq',
				'Responsive Webanwendung',
				'Stripe & Stripe Terminal',
				'RFID-Identifikation',
				'ESC/POS-Thermodruck',
				'Android-POS- und Selbstbedienungsterminals',
				'Docker',
				'GitHub Actions',
			],
		},
		closing: {
			eyebrow: 'Fazit',
			h2: 'Software, die in der physischen Welt funktioniert.',
			paragraph:
				'Software, die einem physischen Geschäft dient, muss in der physischen Welt funktionieren: an der Theke, in der Küche, am Terminal, das um 11:58 jemand bedient. Unsere Arbeit mit Meet & Eat ist die Art von Entwicklung, die uns am meisten liegt: langfristig, praxisnah und daran gemessen, ob das Mittagessen pünktlich ankommt. Wenn dein Unternehmen auf Software läuft, die die reale Welt berührt, würden wir gern davon hören.',
			cta: 'Projekt besprechen',
		},
	},
};
