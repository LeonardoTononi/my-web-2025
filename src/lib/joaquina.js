/** Case study texts, published with her written consent. Facts come from the site's history and public pages. */
export const paths = { it: '/lavori/joaquina/', en: '/en/work/joaquina/' };

/** @type {import('./studies.js').Study} */
export const joaquina = {
	id: 'joaquina',
	paths,
	quote: true,
	foundMobile: [780, 1110],
	shot: { small: 1000, large: 1720, height: 640, mobile: { width: 600, height: 600 } },
	it: {
		title: 'Joaquina Trainer: un sito da zero, clienti da ChatGPT | Leonardo Tononi',
		description:
			'Come ho costruito da zero il sito di una personal trainer di Barcellona. Alcuni clienti la trovano già su ChatGPT.',
		all: 'Tutti i lavori',
		heading: 'Un sito da zero. Clienti da ChatGPT.',
		lede: 'Joaquina è una personal trainer di Barcellona. Ho costruito il suo sito da zero e lo seguo dal 2023.',
		visit: 'Apri',
		why: {
			title: 'Voleva farsi trovare e farsi capire.',
			text: 'Le serviva più presenza online: un sito che dicesse subito quanto costa, che percorso su misura offre e come contattarla.'
		},
		changes: {
			title: 'Cosa trova chi vuole allenarsi',
			alt: 'I tre piani mensili: 220 €, 400 € e 580 €, con il prezzo di ogni seduta e il pulsante per prenotare',
			caption: 'I piani mensili sul sito, a dicembre 2026.',
			list: [
				{
					title: 'Prezzi chiari',
					text: 'Ogni piano dice quanto costa al mese e quanto costa la singola seduta.'
				},
				{
					title: 'Un percorso su misura',
					text: 'Tre passi spiegati in poche righe: ci si parla, si valuta, si comincia.'
				},
				{
					title: 'Un contatto facile',
					text: 'Un modulo sul sito oppure un messaggio su WhatsApp. Sceglie chi scrive.'
				},
				{
					title: 'Anche a distanza',
					text: 'L’allenamento online ha una sua sezione, con tutto quello che include.'
				}
			]
		},
		found: {
			title: 'Dodici pagine per farsi trovare.',
			text: 'Il sito è partito con una pagina sola. Poi ho aggiunto quelle che rispondono alle domande vere: dove ci si allena, da dove si parte se si è alle prime armi, come funziona dopo uno stop. Servono a chi legge, a Google e soprattutto all’AI.',
			alt: 'La pagina sull’allenamento in Passeig de Gràcia: durata, metro vicina, prezzo di partenza e foto di Joaquina',
			caption: 'La pagina per chi cerca una personal trainer vicino a Passeig de Gràcia.'
		},
		revised: {
			title: 'Ho riscritto i testi con la sua voce.',
			fromLabel: 'La prima stesura',
			from: 'Joaquina è una personal trainer con base a Barcellona, Spagna.',
			toLabel: 'Quella che leggi oggi sul sito',
			to: 'Mi chiamo Joaquina. Vivo e lavoro a Barcellona.',
			text: 'Volevo che Google e l’AI capissero bene chi è e cosa fa. Così avevo scritto testi precisi, ma freddi: sembravano una scheda tecnica. Li ho rifatti in prima persona. Prezzi, indirizzo e formazione sono rimasti chiari, e adesso si sente che parla lei. (Frasi tradotte dallo spagnolo.)'
		},
		next: {
			title: 'I primi clienti da ChatGPT.',
			text: 'Alcuni clienti sono già arrivati da Joaquina dopo averla trovata lì. Non ho ancora numeri precisi, quindi non ne scrivo. Il sito però puoi giudicarlo da solo: guarda se in un minuto capisci chi è, quanto costa e come iniziare.'
		}
	},
	en: {
		title: 'Joaquina Trainer: a new website, clients from ChatGPT | Leonardo Tononi',
		description:
			'How I built the website of a personal trainer in Barcelona from scratch. Some clients already find her on ChatGPT.',
		all: 'All work',
		heading: 'A website from scratch. Clients from ChatGPT.',
		lede: 'Joaquina is a personal trainer in Barcelona. I built her website from scratch and have looked after it since 2023.',
		visit: 'Open',
		why: {
			title: 'She wanted to be found, and understood.',
			text: 'She needed a stronger online presence: a website that says right away what it costs, what tailored programme she offers and how to reach her.'
		},
		changes: {
			title: 'What people who want to train find',
			alt: 'The three monthly plans: €220, €400 and €580, with the price of each session and a button to book',
			caption: 'The monthly plans on the website, in December 2026.',
			list: [
				{
					title: 'Clear prices',
					text: 'Every plan shows the monthly price and what a single session costs.'
				},
				{
					title: 'A tailored programme',
					text: 'Three steps explained in a few lines: you talk, you assess, you start.'
				},
				{
					title: 'Easy to contact',
					text: 'A form on the website or a message on WhatsApp. It is up to them.'
				},
				{
					title: 'Online too',
					text: 'Online training has its own section, with everything it includes.'
				}
			]
		},
		found: {
			title: 'Twelve pages to be found.',
			text: 'The website started with a single page. Then I added the ones that answer real questions: where you train, where to start if you are a beginner, how it works after a break. They help readers, Google and above all AI.',
			alt: 'The page about training in Passeig de Gràcia: session length, nearest metro, starting price and a photo of Joaquina',
			caption: 'The page for people looking for a personal trainer near Passeig de Gràcia.'
		},
		revised: {
			title: 'I rewrote the copy in her voice.',
			fromLabel: 'The first draft',
			from: 'Joaquina is a personal trainer based in Barcelona, Spain.',
			toLabel: 'What you read on the website today',
			to: 'My name is Joaquina. I live and work in Barcelona.',
			text: 'I wanted Google and AI to understand who she is and what she does. So I had written copy that was precise but cold: it read like a data sheet. I redid it in the first person. Prices, address and qualifications are still clear, and now you can tell it is her talking. (Quotes translated from Spanish.)'
		},
		next: {
			title: 'The first clients from ChatGPT.',
			text: 'Some clients have already come to Joaquina after finding her there. I have no precise numbers yet, so I am not writing any. But you can judge the website yourself: see if in one minute you understand who she is, what it costs and how to start.'
		}
	}
};
