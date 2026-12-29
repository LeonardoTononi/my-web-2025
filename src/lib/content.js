/** @typedef {'it' | 'en'} Lang */

export const siteUrl = 'https://www.leonardotononi.com';
export const linkedin = 'https://www.linkedin.com/in/leonardo-tononi/';
export const instagram = 'https://www.instagram.com/leonardo.tononi/';

export const content = {
	it: {
		path: '/',
		locale: 'it_IT',
		title: 'Leonardo Tononi | Siti web e consulenza AI per piccole attività',
		description:
			'Costruisco siti su misura e aiuto le piccole attività a inserire l’AI nel lavoro di tutti i giorni. Seguo gestione, finanza e tecnologia di due strutture sul Lago di Garda.',
		skip: 'Vai al contenuto',
		nav: {
			home: 'torna all’inizio',
			language: 'Lingua',
			write: 'Scrivimi',
			label: 'Principale',
			work: 'Lavori',
			prices: 'Prezzi',
			story: 'Storia',
			contact: 'Contatti'
		},
		other: { lang: 'en', path: '/en/', short: 'EN', label: 'English' },
		hero: {
			seeWork: 'Guarda i lavori',
			lines: [
				'Aiuto le piccole attività a\u00a0stare al\u00a0passo.',
				'Con siti su\u00a0misura e\u00a0AI.'
			],
			lede: 'Sono Leonardo Tononi. Seguo gestione, finanza e tecnologia di due strutture sul Lago di Garda e ho fondato Camerio, un gestionale per hotel. Costruisco siti e ti aiuto a inserire l’AI nei sistemi che usi ogni giorno in azienda.'
		},
		work: {
			jump: 'Vai a un progetto',
			open: 'Apri',
			study: 'Guarda com’è cambiato',
			studyNew: 'Guarda com’è nato',
			other: 'Un altro lavoro: {name}',
			desktopAlt: 'Home page di {name} su computer',
			mobileAlt: 'Home page di {name} su telefono',
			title: 'Lavori',
			intro: 'Cinque siti realizzati e due aziende mie.',
			own: {
				title: 'Le mie aziende',
				text: 'Le ho fondate io: un gestionale per hotel e un servizio di siti per chi ospita.'
			},
			client: {
				title: 'Siti realizzati',
				text: 'Per i clienti e per le due attività della mia famiglia.'
			}
		},
		ai: {
			title: 'L’AI, in pratica',
			intro:
				'Sempre più persone fanno le loro ricerche con ChatGPT e strumenti simili. Ecco cosa ci faccio io.',
			find: {
				title: 'Siti che l’AI sa leggere',
				text: 'Quando qualcuno chiede un consiglio, l’AI cerca le risposte anche nei siti. Se prezzi, orari e regole sono chiari, può riportarli giusti. Se sono nascosti in una foto o in una frase vaga, può saltarli o sbagliarli.',
				method:
					'Non c’è una formula pronta: per trovare la struttura giusta ho lavorato per tentativi, sito dopo sito.',
				loop: ['Organizzo i dati', 'Guardo cosa legge l’AI', 'Correggo e riprovo'],
				question: 'Cerco un hotel con piscina a Toscolano Maderno. Posso portare il cane?',
				facts: [
					{ name: 'Piscine', value: 'due' },
					{ name: 'Animali', value: '6 € al giorno' },
					{ name: 'Spiaggia', value: '10 minuti a piedi' }
				],
				answer: [
					{ text: 'Hotel Vittoria ha ' },
					{ text: 'due piscine', fact: 1 },
					{ text: ' e accetta animali: ' },
					{ text: '6 € al giorno', fact: 2 },
					{ text: ', da indicare quando prenoti. La spiaggia è a circa ' },
					{ text: '10 minuti a piedi', fact: 3 },
					{ text: '.' }
				],
				caption: 'Risposta di esempio, con i dati veri del sito.'
			},
			help: {
				title: 'L’AI prepara, tu decidi',
				text: 'In Camerio l’AI traduce i messaggi degli ospiti, scrive una bozza di risposta e suggerisce i prezzi. Niente parte senza il tuo ok.',
				message: 'Können wir am Montag schon um 13:00 einchecken?',
				translation: 'Possiamo fare il check-in già alle 13:00 lunedì?',
				draftLabel: 'Bozza dell’AI',
				draft: 'Certo! Vi aspettiamo lunedì alle 13:00.',
				approve: 'Approva e invia'
			},
			connect: {
				title: 'L’AI collegata ai tuoi strumenti',
				text: 'MCP è come una presa universale: collega assistenti come Claude e ChatGPT ai programmi che usi già. In Camerio puoi chiedere com’è andata la settimana, e scegli tu a quali dati possono accedere.',
				tools: ['Messaggi', 'Statistiche', 'Prezzi']
			}
		},
		story: {
			title: 'Come sono arrivato qui',
			photo: {
				alt: 'Leonardo Tononi accovacciato accanto al suo cane, sul lungolago al tramonto',
				caption: 'Sul Lago di Garda'
			},
			secondPhotoAlt: 'Leonardo Tononi con il suo cane davanti a un paesaggio di colline',
			stops: [
				{
					label: 'Poker, dai 18 anni.',
					text: 'A 18 anni ho iniziato a giocare a poker, ed è diventato il mio lavoro. Mi ha portato in giro per il mondo: Malta, Messico, Australia.'
				},
				{
					label: 'La programmazione.',
					text: 'Verso i 25 anni mi sono appassionato alla programmazione. Ho cominciato da autodidatta, mentre ancora giocavo.'
				},
				{
					label: 'Barcellona.',
					text: 'Qui ho completato gli studi e trovato lavoro in Leadtech. Ci sono rimasto quasi un anno, poi mi sono dimesso: il lavoro non mi stimolava abbastanza.'
				},
				{
					label: 'Slovenia.',
					text: 'Mi ci sono trasferito nel 2021, dopo il Covid. Lì ho aperto con un amico un’azienda e un canale YouTube sulle criptovalute, e ho studiato Solidity per scrivere smart contract. Poi il mio amico ha lasciato, il mercato è cambiato e il progetto si è spento.'
				},
				{
					label: 'L’agriturismo.',
					text: 'Per tre o quattro anni io e la mia ragazza abbiamo gestito l’agriturismo di famiglia. Lei era sul posto; io, dalla Slovenia, seguivo finanze, prezzi, PMS e tutto l’online. Nel frattempo programmavo i primi siti su misura.'
				},
				{
					label: 'Di nuovo poker.',
					text: 'Nel 2025 sono tornato a giocare per circa un anno, in giro per l’Europa e a Las Vegas. Nel frattempo ho progettato Camerio e ho rifatto la presenza online delle aziende di famiglia, Hotel Vittoria e Borgo Antico.'
				},
				{
					label: 'Adesso.',
					text: 'Torno in Italia per lavorare. Seguo Hotel Vittoria e Borgo Antico, sviluppo Camerio, costruisco siti per piccole attività e faccio consulenza su come inserire l’AI nei sistemi aziendali.'
				}
			]
		},
		contact: {
			copy: 'Copia',
			copied: 'Copiato',
			copiedStatus: 'Indirizzo email copiato',
			title: 'Hai un’attività? Scrivimi.',
			text: 'Raccontami in due righe cosa fai e cosa vorresti migliorare: il sito, l’uso dell’AI o entrambi. Ti rispondo io.'
		},
		footer: 'Made in Italy'
	},
	en: {
		path: '/en/',
		locale: 'en_US',
		title: 'Leonardo Tononi | Websites and AI consulting for small businesses',
		description:
			'I build custom websites and help small businesses bring AI into their everyday work. I look after management, finance and technology for two places to stay on Lake Garda.',
		skip: 'Skip to content',
		nav: {
			home: 'back to top',
			language: 'Language',
			write: 'Email me',
			label: 'Main',
			work: 'Work',
			prices: 'Prices',
			story: 'Story',
			contact: 'Contact'
		},
		other: { lang: 'it', path: '/', short: 'IT', label: 'Italiano' },
		hero: {
			seeWork: 'See the work',
			lines: ['I help small businesses keep up.', 'With custom websites and AI.'],
			lede: 'I’m Leonardo Tononi. I look after management, finance and technology for two places to stay on Lake Garda, and I founded Camerio, a hotel management system. I build websites and help you bring AI into the systems your business uses every day.'
		},
		work: {
			jump: 'Go to a project',
			open: 'Open',
			study: 'See what changed',
			studyNew: 'See how it was built',
			other: 'Another project: {name}',
			desktopAlt: '{name} home page on a computer',
			mobileAlt: '{name} home page on a phone',
			title: 'Work',
			intro: 'Five websites I’ve built, and two companies of my own.',
			own: {
				title: 'My companies',
				text: 'I founded both: a hotel management system and a website service for hosts.'
			},
			client: {
				title: 'Websites I’ve built',
				text: 'For clients, and for my family’s two businesses.'
			}
		},
		ai: {
			title: 'AI, in practice',
			intro:
				'More and more people search with ChatGPT and similar tools. Here is what I do about it.',
			find: {
				title: 'Websites AI can read',
				text: 'When someone asks for advice, AI also looks for answers on websites. If prices, times and rules are clear, it can report them correctly. If they are hidden in a photo or a vague sentence, it may skip them or get them wrong.',
				method:
					'There is no ready-made formula: I found the right structure by trial and error, website after website.',
				loop: ['I organise the data', 'I check what AI reads', 'I fix it and try again'],
				question: 'I’m looking for a hotel with a pool in Toscolano Maderno. Can I bring my dog?',
				facts: [
					{ name: 'Pools', value: 'two' },
					{ name: 'Pets', value: '€6 per day' },
					{ name: 'Beach', value: '10 minutes on foot' }
				],
				answer: [
					{ text: 'Hotel Vittoria has ' },
					{ text: 'two pools', fact: 1 },
					{ text: ' and welcomes pets: ' },
					{ text: '€6 per day', fact: 2 },
					{ text: ', to be stated when you book. The beach is about ' },
					{ text: '10 minutes on foot', fact: 3 },
					{ text: '.' }
				],
				caption: 'Example answer, using real data from the website.'
			},
			help: {
				title: 'AI prepares, you decide',
				text: 'In Camerio, AI translates guest messages, drafts a reply and suggests prices. Nothing goes out without your OK.',
				message: 'Können wir am Montag schon um 13:00 einchecken?',
				translation: 'Can we check in as early as 1 pm on Monday?',
				draftLabel: 'AI draft',
				draft: 'Of course! We look forward to seeing you on Monday at 1 pm.',
				approve: 'Approve and send'
			},
			connect: {
				title: 'AI connected to your tools',
				text: 'MCP is like a universal socket: it connects assistants such as Claude and ChatGPT to the software you already use. In Camerio you can ask how the week went, and you choose which data they can access.',
				tools: ['Messages', 'Statistics', 'Prices']
			}
		},
		story: {
			title: 'How I got here',
			photo: {
				alt: 'Leonardo Tononi crouching next to his dog on the lakefront at sunset',
				caption: 'On Lake Garda'
			},
			secondPhotoAlt: 'Leonardo Tononi with his dog in front of a hilly landscape',
			stops: [
				{
					label: 'Poker, from age 18.',
					text: 'At 18 I started playing poker, and it became my job. It took me around the world: Malta, Mexico, Australia.'
				},
				{
					label: 'Programming.',
					text: 'Around 25 I got hooked on programming. I started by teaching myself, while I was still playing.'
				},
				{
					label: 'Barcelona.',
					text: 'Here I completed my studies and found a job at Leadtech. I stayed for almost a year, then resigned: the work didn’t challenge me enough.'
				},
				{
					label: 'Slovenia.',
					text: 'I moved there in 2021, after Covid. With a friend I opened a company and a YouTube channel about crypto, and I studied Solidity to write smart contracts. Then my friend left, the market turned and the project faded.'
				},
				{
					label: 'The agriturismo.',
					text: 'For three to four years my girlfriend and I ran the family agriturismo. She was on site; from Slovenia I handled finances, pricing, the PMS and everything online. Meanwhile I was building my first custom websites.'
				},
				{
					label: 'Poker again.',
					text: 'In 2025 I went back to playing for about a year, around Europe and in Las Vegas. Meanwhile I designed Camerio and rebuilt the online presence of the family businesses, Hotel Vittoria and Borgo Antico.'
				},
				{
					label: 'Now.',
					text: 'I’m moving back to Italy to work. I help run Hotel Vittoria and Borgo Antico, develop Camerio, build websites for small businesses and advise on bringing AI into company systems.'
				}
			]
		},
		contact: {
			copy: 'Copy',
			copied: 'Copied',
			copiedStatus: 'Email address copied',
			title: 'Do you run a business? Write to me.',
			text: 'Tell me in two lines what you do and what you’d like to improve: your website, how you use AI, or both. I reply myself.'
		},
		footer: 'Made in Italy'
	}
};

/** @typedef {typeof content.it} Copy */
