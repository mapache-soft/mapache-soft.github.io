import type { Locale } from '../config';

export type CaseStudyPrimedmindContent = {
	title: string;
	description: string;
	eyebrow: string;
	h1: string;
	lede: string;
	meta: { label: string; value: string; href?: string }[];
	logoAlt: string;
	media: { eyebrow: string; h2: string; screenshots: string[] };
	overview: { eyebrow: string; h2: string; paragraphs: string[]; source: { label: string; href: string } };
	challenge: { eyebrow: string; h2: string; paragraphs: string[]; source?: { label: string; href: string } };
	revitalisation: { eyebrow: string; h2: string; paragraphs: string[]; source?: { label: string; href: string } };
	product: { eyebrow: string; h2: string; paragraphs: string[]; source?: { label: string; href: string } };
	handoff: { eyebrow: string; h2: string; paragraphs: string[]; source?: { label: string; href: string } };
	role: { eyebrow: string; h2: string; intro: string; items: { label: string; text: string }[]; outro: string };
	results: { eyebrow: string; h2: string; items: string[] };
	technologies: { eyebrow: string; h2: string; items: string[] };
	closing: { eyebrow: string; h2: string; paragraph: string; cta: string };
};

export const caseStudyPrimedmind: Record<Locale, CaseStudyPrimedmindContent> = {
	en: {
		title: 'Primed Mind case study: revitalising a React Native app | Mapache Softworks',
		description:
			'How Mapache Softworks revived the Primed Mind iOS and Android app: modernising a stagnant React Native codebase, shipping Sign in with Apple and subscription features, and handing the project over to a new agency.',
		eyebrow: 'Case study',
		h1: 'Primed Mind: Revitalising a stagnant mobile app, and handing it over well',
		lede: 'How a mindset app with a large user base got its engineering momentum back: modern builds, platform compliance, shipped features, and a clean handover.',
		meta: [
			{ label: 'Client', value: 'Primed Group (mindset and hypnosis app)', href: 'https://primedmind.com' },
			{ label: 'Product', value: 'Primed Mind for iOS and Android' },
			{ label: 'Market', value: 'Global' },
			{ label: 'Engagement', value: 'Mobile engineering and stewardship, 2020–2022' },
		],
		logoAlt: 'Primed Mind logo',
		media: {
			eyebrow: 'Screenshots',
			h2: 'The app, from home screen to session player.',
			screenshots: [
				'Primed Mind home screen: a streak tracker showing the current level and the minutes left to reach the next one, with recommended primers below.',
				'Primed Mind Sleep channel: the Better Sleep course and short power primers such as Sleep Now and Day Recap, each with its duration.',
				'Primed Mind session player: the Find Your Focus session by Elliot Roe behind a glowing visualisation, with sharing, download, and playback controls.',
			],
		},
		overview: {
			eyebrow: 'Overview',
			h2: 'A successful app on ageing foundations.',
			paragraphs: [
				'Primed Mind is a mindset and hypnosis app: guided audio sessions and courses that help users stress less, focus, and sleep better, with a subscription tier unlocking the full catalogue. It serves a large user base on both iOS and Android, and its maker, Primed Group, cites a quarter of a million users and a 4.9 out of 5 App Store rating.',
				'By early 2020 the app had been built by a succession of contributors since 2017, and development had slowed to a near stop. Mapache Softworks took over the mobile codebase in March 2020 and remained its steward until October 2022, when we handed the project over to a new development agency.',
			],
			source: {
				label: 'User and rating figures as cited by Primed Group on primedmind.com.',
				href: 'https://primedmind.com',
			},
		},
		challenge: {
			eyebrow: 'The challenge',
			h2: 'When the platforms move and the app stands still.',
			paragraphs: [
				'Mobile apps decay from the outside in. The stores and toolchains move even when nobody touches the code: new Xcode releases break iOS builds, Google Play raises target-SDK requirements, and Apple began requiring Sign in with Apple for any app offering third-party login. Primed Mind’s React Native codebase, several major versions behind, could no longer be built or released reliably.',
				'The business needed its app modernised and kept shippable, without betting the product on a full rewrite.',
			],
		},
		revitalisation: {
			eyebrow: 'Revitalisation',
			h2: 'Buildable first, modern second.',
			paragraphs: [
				'The first job was making the app build and run again: repairing the iOS build (CocoaPods autolinking, later Xcode 13 compatibility) and the Android build (Gradle updates, 64-bit support, higher target SDK, app bundles with ProGuard), then upgrading React Native through 0.59 to 0.62 and migrating the navigation stack. Abandoned dependencies were replaced, including the Sentry SDK and the Facebook SDK via its community fork, and patch-package was introduced for the fixes upstream never landed.',
				'Release discipline came with it: fastlane-based iOS releases, scripted Play Store uploads, and versioned releases from 2.5.1 through 2.5.12 over the course of the engagement.',
			],
		},
		product: {
			eyebrow: 'Product work',
			h2: 'Revitalisation included shipping.',
			paragraphs: [
				'Keeping the lights on was only half the job. During the same period we shipped Sign in with Apple end to end, EU-aware marketing consent in line with GDPR, Primed Mind Plus subscription entry points across the profile, explore, and channel screens, a notification center, deep-link repairs, and a long tail of crash fixes. Modernisation and product work advanced together, release after release.',
			],
		},
		handoff: {
			eyebrow: 'Handover',
			h2: 'Leaving the project in good hands.',
			paragraphs: [
				'In 2022, Primed Group decided to move development to a new agency. Our final responsibility was the handover: keeping the app building against current iOS and Android versions, updating dependencies and localisations, and leaving behind a codebase, release process, and documentation that a new team could pick up without archaeology. The app remains available on both stores today.',
			],
		},
		role: {
			eyebrow: 'Mapache’s role',
			h2: 'Stewards of the codebase.',
			intro: 'As the app’s dedicated mobile engineers from 2020 to 2022, our work covered the whole lifecycle of the product:',
			items: [
				{ label: 'Build modernisation:', text: 'restored broken iOS and Android builds, then upgraded React Native through 0.59 to 0.62 and react-navigation to 4.' },
				{ label: 'Platform compliance:', text: 'Sign in with Apple, Android target-SDK bumps, and EU marketing consent kept the app eligible for both stores.' },
				{ label: 'Product features:', text: 'subscription entry points for Primed Mind Plus, a notification center, deep-link fixes, and crash fixes.' },
				{ label: 'Dependency stewardship:', text: 'replaced abandoned libraries, migrated crash reporting to the modern Sentry SDK, and managed native dependencies across CocoaPods and Gradle.' },
				{ label: 'Release management:', text: 'fastlane-driven iOS releases, scripted Play Store uploads, and twelve versioned releases across the engagement.' },
				{ label: 'Handover:', text: 'prepared and supported the project’s transition to a new development agency.' },
			],
			outro: 'We did not build Primed Mind from scratch, and the case study would be weaker for pretending otherwise: the original app was built between 2017 and 2019 by a talented succession of contributors. Our role was the second act: the revitalisation, the years of stewardship, and the handover.',
		},
		results: {
			eyebrow: 'Results',
			h2: 'What the engagement delivered.',
			items: [
				'A codebase that had nearly stopped moving became buildable, testable, and releasable again within weeks, without a rewrite.',
				'Releases shipped regularly for two and a half years, through major iOS and Android platform changes.',
				'Store compliance maintained: Sign in with Apple, Android target-SDK requirements, and GDPR-aware consent.',
				'Revenue-relevant product work delivered alongside maintenance, including subscription entry points for Primed Mind Plus.',
				'A clean handover to a new development agency, with the app still available on both stores today.',
			],
		},
		technologies: {
			eyebrow: 'Technologies',
			h2: 'The stack behind the work.',
			items: [
				'React Native',
				'TypeScript',
				'Redux',
				'iOS (CocoaPods, Xcode, fastlane)',
				'Android (Gradle, Play Console)',
				'Sign in with Apple',
				'Google and Facebook sign-in',
				'In-app purchases and subscriptions',
				'Sentry',
				'Branch deep links',
				'Push notifications',
				'Mixpanel',
			],
		},
		closing: {
			eyebrow: 'Closing',
			h2: 'Sometimes the valuable engineering is maintenance.',
			paragraph:
				'Not every engagement starts with a blank repository. Primed Mind was about respecting what existed, making it healthy again, and passing it on in better shape than we found it. If your app has gone quiet while the stores keep moving, we would like to hear about it.',
			cta: 'Discuss a project',
		},
	},
	es: {
		title: 'Caso de estudio Primed Mind: revitalizar una app React Native | Mapache Softworks',
		description:
			'Cómo Mapache Softworks devolvió la vida a la app de Primed Mind para iOS y Android: modernización de una base de código React Native estancada, Sign in with Apple, funciones de suscripción y un traspaso limpio a una nueva agencia.',
		eyebrow: 'Caso de estudio',
		h1: 'Primed Mind: revitalizar una app móvil estancada y traspasarla bien',
		lede: 'Cómo una app de bienestar mental con una gran base de usuarios recuperó su ritmo de ingeniería: builds modernos, cumplimiento de plataforma, nuevas funciones y un traspaso limpio.',
		meta: [
			{ label: 'Cliente', value: 'Primed Group (app de bienestar mental e hipnosis)', href: 'https://primedmind.com' },
			{ label: 'Producto', value: 'Primed Mind para iOS y Android' },
			{ label: 'Mercado', value: 'Global' },
			{ label: 'Colaboración', value: 'Ingeniería móvil y mantenimiento de la base de código, 2020–2022' },
		],
		logoAlt: 'Logotipo de Primed Mind',
		media: {
			eyebrow: 'Capturas',
			h2: 'La app, de la pantalla de inicio al reproductor de sesiones.',
			screenshots: [
				'Pantalla de inicio de Primed Mind: un seguimiento de rachas con el nivel actual y los minutos que faltan para el siguiente, con primers recomendados debajo.',
				'Canal de sueño de Primed Mind: el curso Better Sleep y power primers cortos como Sleep Now y Day Recap, cada uno con su duración.',
				'Reproductor de sesiones de Primed Mind: la sesión Find Your Focus de Elliot Roe tras una visualización luminosa, con controles para compartir, descargar y reproducir.',
			],
		},
		overview: {
			eyebrow: 'Resumen',
			h2: 'Una app con éxito sobre una base tecnológica obsoleta.',
			paragraphs: [
				'Primed Mind es una app de bienestar mental e hipnosis: sesiones de audio guiadas y cursos que ayudan a los usuarios a estresarse menos, concentrarse y dormir mejor, con una suscripción que desbloquea el catálogo completo. Da servicio a una gran base de usuarios en iOS y Android, y su creador, Primed Group, cita un cuarto de millón de usuarios y una valoración de 4,9 sobre 5 en la App Store.',
				'A principios de 2020, la app había sido construida por una sucesión de colaboradores desde 2017 y el desarrollo estaba prácticamente parado. Mapache Softworks se hizo cargo de la base de código móvil en marzo de 2020 y permaneció a su cargo hasta octubre de 2022, cuando traspasamos el proyecto a una nueva agencia de desarrollo.',
			],
			source: {
				label: 'Cifras de usuarios y valoración según las cita Primed Group en primedmind.com.',
				href: 'https://primedmind.com',
			},
		},
		challenge: {
			eyebrow: 'El desafío',
			h2: 'Cuando las plataformas avanzan y la app se queda quieta.',
			paragraphs: [
				'Las apps móviles se deterioran de fuera hacia dentro. Las tiendas y las herramientas avanzan aunque nadie toque el código: las nuevas versiones de Xcode rompen los builds de iOS, Google Play eleva los requisitos de target SDK y Apple empezó a exigir Sign in with Apple en cualquier app con login de terceros. La base de código React Native de Primed Mind, varias versiones mayores por detrás, ya no podía compilarse ni publicarse con fiabilidad.',
				'El negocio necesitaba modernizar su app y mantenerla publicable, sin apostar el producto a una reescritura completa.',
			],
		},
		revitalisation: {
			eyebrow: 'Revitalización',
			h2: 'Primero, recuperar la compilación; después, modernizar.',
			paragraphs: [
				'El primer trabajo fue hacer que la app volviera a compilar y ejecutarse: reparar el build de iOS (autolinking de CocoaPods y, más tarde, compatibilidad con Xcode 13) y el de Android (actualizaciones de Gradle, soporte de 64 bits, target SDK más alto, app bundles con ProGuard), y después actualizar React Native de 0.59 a 0.62 y migrar el stack de navegación. Se sustituyeron dependencias abandonadas, incluidos el SDK de Sentry y el SDK de Facebook a través de su fork comunitario, y se introdujo patch-package para las correcciones que nunca llegaron al código original.',
				'La disciplina de lanzamientos vino con ello: lanzamientos para iOS con fastlane, subidas a Play Store automatizadas y versiones numeradas de la 2.5.1 a la 2.5.12 a lo largo de la colaboración.',
			],
		},
		product: {
			eyebrow: 'Trabajo de producto',
			h2: 'La revitalización también incluyó lanzar funciones.',
			paragraphs: [
				'Mantener la aplicación operativa era solo la mitad del trabajo. Durante el mismo periodo lanzamos Sign in with Apple de principio a fin, consentimiento de marketing adaptado a la UE conforme al RGPD, puntos de entrada a la suscripción Primed Mind Plus en las pantallas de perfil, exploración y canales, un centro de notificaciones, reparaciones de deep links y una larga lista de correcciones de errores que provocaban cierres inesperados. La modernización y el trabajo de producto avanzaron juntos, lanzamiento tras lanzamiento.',
			],
		},
		handoff: {
			eyebrow: 'Traspaso',
			h2: 'Dejar el proyecto en buenas manos.',
			paragraphs: [
				'En 2022, Primed Group decidió trasladar el desarrollo a una nueva agencia. Nuestra última responsabilidad fue el traspaso: mantener la app compilando contra las versiones actuales de iOS y Android, actualizar dependencias y localizaciones, y dejar una base de código, un proceso de lanzamiento y una documentación que un equipo nuevo pudiera retomar sin necesidad de reconstruir el contexto. La app sigue disponible en ambas tiendas hoy.',
			],
		},
		role: {
			eyebrow: 'El papel de Mapache',
			h2: 'Responsables de la base de código.',
			intro: 'Como ingenieros móviles dedicados de la app de 2020 a 2022, nuestro trabajo cubrió todo el ciclo de vida del producto:',
			items: [
				{ label: 'Modernización de builds:', text: 'restauramos los builds rotos de iOS y Android y después actualizamos React Native de 0.59 a 0.62 y react-navigation a 4.' },
				{ label: 'Cumplimiento de plataforma:', text: 'Sign in with Apple, aumentos de target SDK en Android y consentimiento de marketing para la UE mantuvieron la app apta para ambas tiendas.' },
				{ label: 'Funciones de producto:', text: 'puntos de entrada a la suscripción Primed Mind Plus, un centro de notificaciones, correcciones de deep links y de cierres inesperados.' },
				{ label: 'Gestión de dependencias:', text: 'sustituimos librerías abandonadas, migramos el informe de errores al SDK moderno de Sentry y gestionamos las dependencias nativas en CocoaPods y Gradle.' },
				{ label: 'Gestión de lanzamientos:', text: 'lanzamientos para iOS con fastlane, subidas a Play Store automatizadas y doce versiones numeradas durante la colaboración.' },
				{ label: 'Traspaso:', text: 'preparamos y acompañamos la transición del proyecto a una nueva agencia de desarrollo.' },
			],
			outro: 'No construimos Primed Mind desde cero, y el caso de estudio sería más débil si fingiéramos lo contrario: la app original fue construida entre 2017 y 2019 por una talentosa sucesión de colaboradores. Nuestro papel fue el segundo acto: la revitalización, los años de mantenimiento y el traspaso.',
		},
		results: {
			eyebrow: 'Resultados',
			h2: 'Lo que entregó la colaboración.',
			items: [
				'Una base de código que casi se había detenido volvió a ser compilable, testeable y publicable en cuestión de semanas, sin reescritura.',
				'Lanzamientos regulares durante dos años y medio, a través de grandes cambios de plataforma en iOS y Android.',
				'Cumplimiento de las tiendas mantenido: Sign in with Apple, requisitos de target SDK de Android y consentimiento conforme al RGPD.',
				'Trabajo de producto relevante para los ingresos entregado junto al mantenimiento, incluidos los puntos de entrada a la suscripción Primed Mind Plus.',
				'Un traspaso limpio a una nueva agencia de desarrollo, con la app todavía disponible en ambas tiendas hoy.',
			],
		},
		technologies: {
			eyebrow: 'Tecnologías',
			h2: 'El stack detrás del trabajo.',
			items: [
				'React Native',
				'TypeScript',
				'Redux',
				'iOS (CocoaPods, Xcode, fastlane)',
				'Android (Gradle, Play Console)',
				'Sign in with Apple',
				'Login con Google y Facebook',
				'Compras in-app y suscripciones',
				'Sentry',
				'Deep links de Branch',
				'Notificaciones push',
				'Mixpanel',
			],
		},
		closing: {
			eyebrow: 'Cierre',
			h2: 'A veces la ingeniería valiosa es el mantenimiento.',
			paragraph:
				'No todo proyecto empieza con un repositorio vacío. Primed Mind consistió en respetar lo que existía, devolverle la salud y entregarlo en mejor estado de lo que lo encontramos. Si tu app se ha quedado en silencio mientras las tiendas siguen avanzando, nos gustaría saber de ella.',
			cta: 'Hablemos de tu proyecto',
		},
	},
	de: {
		title: 'Fallstudie Primed Mind: Eine React-Native-App revitalisiert | Mapache Softworks',
		description:
			'Wie Mapache Softworks die Primed-Mind-App für iOS und Android wiederbelebte: eine stagnierende React-Native-Codebasis modernisiert, Sign in with Apple und Abo-Funktionen veröffentlicht und das Projekt sauber an eine neue Agentur übergeben.',
		eyebrow: 'Fallstudie',
		h1: 'Primed Mind: Eine stagnierende App wiederbeleben und sauber übergeben',
		lede: 'Wie eine App für mentales Wohlbefinden mit großer Nutzerbasis die Entwicklung wieder in Gang brachte: moderne Build-Prozesse, Plattformkonformität, veröffentlichte Funktionen und eine saubere Übergabe.',
		meta: [
			{ label: 'Kunde', value: 'Primed Group (App für mentales Wohlbefinden und Hypnose)', href: 'https://primedmind.com' },
			{ label: 'Produkt', value: 'Primed Mind für iOS und Android' },
			{ label: 'Markt', value: 'Global' },
			{ label: 'Zusammenarbeit', value: 'Mobile Entwicklung und Betreuung, 2020–2022' },
		],
		logoAlt: 'Logo von Primed Mind',
		media: {
			eyebrow: 'Screenshots',
			h2: 'Die App, vom Startbildschirm bis zur Wiedergabeansicht.',
			screenshots: [
				'Primed-Mind-Startbildschirm: ein Streak-Tracker mit dem aktuellen Level und den verbleibenden Minuten bis zum nächsten, mit empfohlenen Primern darunter.',
				'Primed-Mind-Schlafkanal: der Kurs Better Sleep und kurze Power-Primer wie Sleep Now und Day Recap, jeweils mit ihrer Dauer.',
				'Primed-Mind-Wiedergabeansicht: die Session Find Your Focus von Elliot Roe hinter einer leuchtenden Visualisierung, mit Bedienelementen zum Teilen, Herunterladen und Abspielen.',
			],
		},
		overview: {
			eyebrow: 'Überblick',
			h2: 'Eine erfolgreiche App auf veralteten Fundamenten.',
			paragraphs: [
				'Primed Mind ist eine App für mentales Wohlbefinden und Hypnose: geführte Audio-Sessions und Kurse, die Nutzern helfen, weniger gestresst zu sein, sich zu konzentrieren und besser zu schlafen – mit einem Abo, das den vollständigen Katalog freischaltet. Sie bedient eine große Nutzerbasis auf iOS und Android, und ihr Entwickler Primed Group nennt eine Viertelmillion Nutzer und eine App-Store-Bewertung von 4,9 von 5.',
				'Anfang 2020 war die App seit 2017 von einer Reihe von Mitwirkenden gebaut worden, und die Entwicklung war nahezu zum Stillstand gekommen. Mapache Softworks übernahm die mobile Codebasis im März 2020 und betreute sie bis Oktober 2022; dann übergaben wir das Projekt an eine neue Entwicklungsagentur.',
			],
			source: {
				label: 'Nutzer- und Bewertungszahlen wie von Primed Group auf primedmind.com angegeben.',
				href: 'https://primedmind.com',
			},
		},
		challenge: {
			eyebrow: 'Die Herausforderung',
			h2: 'Wenn die Plattformen sich weiterbewegen und die App stillsteht.',
			paragraphs: [
				'Mobile Apps verfallen von außen nach innen. Die Stores und Toolchains bewegen sich weiter, auch wenn niemand den Code anfasst: Neue Xcode-Releases brechen iOS-Builds, Google Play erhöht die Target-SDK-Anforderungen, und Apple begann, Sign in with Apple für jede App mit Drittanbieter-Login zu verlangen. Die React-Native-Codebasis von Primed Mind, mehrere Hauptversionen veraltet, ließ sich nicht mehr zuverlässig kompilieren oder veröffentlichen.',
				'Das Unternehmen musste seine App modernisieren und veröffentlichbar halten, ohne das Produkt auf ein vollständiges Rewrite zu verwetten.',
			],
		},
		revitalisation: {
			eyebrow: 'Revitalisierung',
			h2: 'Erst wieder kompilierbar, dann modern.',
			paragraphs: [
				'Die erste Aufgabe war, die App wieder zum Kompilieren und Laufen zu bringen: den iOS-Build reparieren (CocoaPods-Autolinking, später Xcode-13-Kompatibilität) und den Android-Build (Gradle-Updates, 64-Bit-Unterstützung, höheres Target SDK, App Bundles mit ProGuard), dann React Native von 0.59 auf 0.62 aktualisieren und den Navigations-Stack migrieren. Verwaiste Abhängigkeiten wurden ersetzt, darunter das Sentry SDK und das Facebook SDK über dessen Community-Fork, und patch-package wurde für die Fixes eingeführt, die upstream nie ankamen.',
				'Damit einher ging die Release-Disziplin: fastlane-basierte iOS-Releases, skriptgesteuerte Play-Store-Uploads und versionierte Releases von 2.5.1 bis 2.5.12 im Verlauf der Zusammenarbeit.',
			],
		},
		product: {
			eyebrow: 'Produktarbeit',
			h2: 'Revitalisierung hieß auch veröffentlichen.',
			paragraphs: [
				'Den Betrieb aufrechtzuerhalten war nur die halbe Arbeit. Im selben Zeitraum veröffentlichten wir Sign in with Apple von Anfang bis Ende, EU-konforme Marketing-Einwilligung nach DSGVO, Einstiegspunkte für das Primed-Mind-Plus-Abo auf den Profil-, Explore- und Kanal-Bildschirmen, eine Benachrichtigungszentrale, Deep-Link-Reparaturen und eine lange Reihe von Fehlerbehebungen bei App-Abstürzen. Modernisierung und Produktarbeit gingen Hand in Hand, Release für Release.',
			],
		},
		handoff: {
			eyebrow: 'Übergabe',
			h2: 'Das Projekt in gute Hände legen.',
			paragraphs: [
				'2022 entschied Primed Group, die Entwicklung an eine neue Agentur zu verlagern. Unsere letzte Verantwortung war die Übergabe: die App gegen aktuelle iOS- und Android-Versionen kompilierbar halten, Abhängigkeiten und Lokalisierungen aktualisieren und eine Codebasis, einen Release-Prozess und eine Dokumentation hinterlassen, die ein neues Team ohne langwierige Einarbeitung übernehmen kann. Die App ist bis heute in beiden Stores verfügbar.',
			],
		},
		role: {
			eyebrow: 'Mapaches Rolle',
			h2: 'Verantwortlich für die Codebasis.',
			intro: 'Als dedizierte Mobile-Entwickler der App von 2020 bis 2022 deckte unsere Arbeit den gesamten Lebenszyklus des Produkts ab:',
			items: [
				{ label: 'Build-Modernisierung:', text: 'kaputte iOS- und Android-Builds wiederhergestellt, dann React Native von 0.59 auf 0.62 und react-navigation auf 4 aktualisiert.' },
				{ label: 'Einhaltung der Plattformanforderungen:', text: 'Sign in with Apple, Android-Target-SDK-Anhebungen und EU-Marketing-Einwilligung hielten die App für beide Stores zulassungsfähig.' },
				{ label: 'Produktfunktionen:', text: 'Einstiegspunkte für das Primed-Mind-Plus-Abo, eine Benachrichtigungszentrale, Deep-Link-Fixes und Fehlerbehebungen bei App-Abstürzen.' },
				{ label: 'Pflege der Abhängigkeiten:', text: 'verwaiste Bibliotheken ersetzt, das Crash-Reporting auf das moderne Sentry SDK migriert und native Abhängigkeiten über CocoaPods und Gradle verwaltet.' },
				{ label: 'Release-Management:', text: 'fastlane-gesteuerte iOS-Releases, skriptgesteuerte Play-Store-Uploads und zwölf versionierte Releases im Verlauf der Zusammenarbeit.' },
				{ label: 'Übergabe:', text: 'die Übergabe des Projekts an eine neue Entwicklungsagentur vorbereitet und begleitet.' },
			],
			outro: 'Wir haben Primed Mind nicht von Grund auf gebaut, und wir wollen nicht so tun, als wäre es anders: Die ursprüngliche App wurde zwischen 2017 und 2019 von einer Reihe talentierter Mitwirkender entwickelt. Unsere Rolle war der zweite Akt: die Revitalisierung, die Jahre der Betreuung und die Übergabe.',
		},
		results: {
			eyebrow: 'Ergebnisse',
			h2: 'Was die Zusammenarbeit brachte.',
			items: [
				'Eine Codebasis, die sich fast nicht mehr bewegte, wurde innerhalb von Wochen wieder kompilierbar, testbar und veröffentlichbar – ohne Rewrite.',
				'Zweieinhalb Jahre lang regelmäßig veröffentlichte Releases, durch große iOS- und Android-Plattformwechsel hindurch.',
				'Store-Konformität gewahrt: Sign in with Apple, Android-Target-SDK-Anforderungen und DSGVO-konforme Einwilligung.',
				'Umsatzrelevante Produktarbeit parallel zur Wartung geliefert, einschließlich der Einstiegspunkte für das Primed-Mind-Plus-Abo.',
				'Eine saubere Übergabe an eine neue Entwicklungsagentur – die App ist bis heute in beiden Stores verfügbar.',
			],
		},
		technologies: {
			eyebrow: 'Technologien',
			h2: 'Der Stack hinter der Arbeit.',
			items: [
				'React Native',
				'TypeScript',
				'Redux',
				'iOS (CocoaPods, Xcode, fastlane)',
				'Android (Gradle, Play Console)',
				'Sign in with Apple',
				'Google- und Facebook-Login',
				'In-App-Käufe und Abos',
				'Sentry',
				'Branch-Deep-Links',
				'Push-Benachrichtigungen',
				'Mixpanel',
			],
		},
		closing: {
			eyebrow: 'Fazit',
			h2: 'Manchmal ist Wartung die wertvolle Entwicklungsarbeit.',
			paragraph:
				'Nicht jedes Projekt beginnt mit einem leeren Repository. Bei Primed Mind ging es darum, das Bestehende zu respektieren, es wieder gesund zu machen und in besserem Zustand weiterzugeben, als wir es vorgefunden hatten. Wenn deine App verstummt ist, während die Stores sich weiterbewegen, würden wir gern davon hören.',
			cta: 'Projekt besprechen',
		},
	},
};
