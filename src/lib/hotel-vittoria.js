/** Case study texts. Every fact comes from the site's own history or from its public pages. */
export const paths = { it: '/lavori/hotel-vittoria/', en: '/en/work/hotel-vittoria/' };

/** @type {import('./studies.js').Study} */
export const hotelVittoria = {
	id: 'hotel-vittoria',
	paths,
	slider: true,
	pair: { before: [780, 1240], after: [700, 1328] },
	foundMobile: [780, 1180],
	shot: { small: 1200, large: 2336, height: 548 },
	it: {
		title: 'Hotel Vittoria: il sito rifatto da chi gestisce l’hotel | Leonardo Tononi',
		description:
			'Com’era il sito di un hotel 3 stelle sul Lago di Garda, cosa ho cambiato e perché ho abbassato una promessa.',
		all: 'Tutti i lavori',
		heading: 'Il sito rifatto da chi gestisce l’hotel.',
		lede: 'Hotel Vittoria è un 3 stelle a Toscolano Maderno, sul Lago di Garda. Ne seguo gestione, finanza e tecnologia. Nel 2026 ho rifatto il suo sito.',
		visit: 'Apri',
		why: {
			title: 'Chi prenota deve sapere cosa sta pagando.',
			text: 'L’ho rifatto per questo: informazioni aggiornate, regole chiare su cancellazioni e rimborsi, e quanto risparmia chi prenota direttamente. E se vuoi più prenotazioni dirette, prenotare dal tuo sito deve essere facile come su Booking o Airbnb.'
		},
		before: {
			title: 'Prima, il prezzo della camera non c’era.',
			text: 'A giugno 2026 la pagina delle camere aveva belle foto e un pulsante. Per sapere quanto costava una notte bisognava uscire dal sito. Oggi scegli le date e vedi camere libere e prezzi.',
			slider: 'Confronta prima e dopo',
			old: 'Giugno 2026',
			now: 'Oggi',
			oldAlt:
				'La vecchia pagina delle camere: titolo, sei foto e un pulsante, nessun prezzo delle camere',
			nowAlt: 'La pagina di oggi: date, filtri e la prima camera con il prezzo per due notti'
		},
		changes: {
			title: 'Cosa trova oggi chi cerca una camera',
			alt: 'Scheda della camera Vista Lago: 260 € per 2 notti, risparmio di circa 32 € sulla stima di Booking.com',
			caption: 'Una camera sul sito, per due notti a marzo 2027.',
			list: [
				{
					title: 'Il prezzo vero',
					text: 'Il totale per le sue date, con la tassa di soggiorno già dentro e la data entro cui può cancellare gratis.'
				},
				{
					title: 'Un motivo per prenotare qui',
					text: 'Accanto al prezzo c’è quanto risparmia, circa, rispetto a Booking.com.'
				},
				{
					title: 'Un solo carrello',
					text: 'Una famiglia può prendere due camere insieme, senza prenotare due volte.'
				},
				{ title: 'La sua lingua', text: 'Le lingue erano tre. Ora sono cinque.' }
			]
		},
		found: {
			title: 'Da 3 pagine a 27.',
			text: 'Il vecchio sito aveva home, camere e come arrivare. Mancavano molte informazioni, e Google e l’AI avevano poco da leggere. Ora ogni tipo di camera ha la sua pagina, e ce l’hanno anche colazione, animali, piscine e condizioni. Così chi cerca trova la risposta, ovunque la cerchi.',
			alt: 'La pagina Eventi sul Lago di Garda: ricerca, filtri per tipo e calendario, 95 eventi in programma',
			caption:
				'C’è anche una pagina eventi: concerti, sagre e mercati sul lago, per sapere cosa fare in zona. A dicembre 2026 ne elenca 95.',
			map: {
				place: 'Toscolano Maderno',
				alt: 'Mappa del Lago di Garda: Hotel Vittoria è a Toscolano Maderno, sulla sponda ovest'
			}
		},
		revised: {
			title: 'Ho abbassato la promessa.',
			from: 'fino al 15%',
			to: 'in genere il 10%',
			fromLabel: 'Prima il sito diceva',
			toLabel: 'Ora dice',
			text: 'Prima di ripetere sul sito nuovo “risparmia fino al 15%” ho rifatto i conti su 192 combinazioni di camera, date e ospiti. La differenza con Booking.com stava tra il 10 e il 12%. Così ho scelto il numero più basso: chi controlla trova quello che ha letto.'
		},
		next: {
			title: 'E i risultati?',
			text: 'È presto per dirlo. L’hotel riapre il 26 marzo 2027 e questa sarà la prima stagione intera con il sito nuovo. Guarderò quante prenotazioni arrivano dal sito e quante dai portali.'
		}
	},
	en: {
		title: 'Hotel Vittoria: a website rebuilt by the person who runs it | Leonardo Tononi',
		description:
			'What the website of a 3-star hotel on Lake Garda looked like, what I changed, and why I lowered a promise.',
		all: 'All work',
		heading: 'A website rebuilt by the person who runs the hotel.',
		lede: 'Hotel Vittoria is a 3-star hotel in Toscolano Maderno, on Lake Garda. I look after its management, finance and technology. In 2026 I rebuilt its website.',
		visit: 'Open',
		why: {
			title: 'Guests should know what they are paying for.',
			text: 'That is why I rebuilt it: up-to-date information, clear rules on cancellations and refunds, and how much guests save by booking direct. And if you want more direct bookings, booking on your website has to be as easy as on Booking or Airbnb.'
		},
		before: {
			title: 'Before, the room price was missing.',
			text: 'In June 2026 the rooms page had nice photos and a button. To find out what a night cost, you had to leave the website. Today you pick your dates and see available rooms and prices.',
			slider: 'Compare before and after',
			old: 'June 2026',
			now: 'Today',
			oldAlt: 'The old rooms page: a title, six photos and a button, no room prices',
			nowAlt: 'The page today: dates, filters and the first room with its price for two nights'
		},
		changes: {
			title: 'What people looking for a room find today',
			alt: 'Lake view room card: €260 for 2 nights, about €32 less than the Booking.com estimate',
			caption: 'A room on the website, for two nights in March 2027 (Italian version).',
			list: [
				{
					title: 'The real price',
					text: 'The total for their dates, with the tourist tax already included and the date until which they can cancel for free.'
				},
				{
					title: 'A reason to book direct',
					text: 'Next to the price, roughly how much they save compared with Booking.com.'
				},
				{
					title: 'One cart',
					text: 'A family can take two rooms together, without booking twice.'
				},
				{ title: 'Their language', text: 'There were three languages. Now there are five.' }
			]
		},
		found: {
			title: 'From 3 pages to 27.',
			text: 'The old website had a home page, rooms and how to get there. A lot of information was missing, and Google and AI had little to read. Now every room type has its own page, and so do breakfast, pets, pools and booking terms. So people find the answer, wherever they look for it.',
			alt: 'The Lake Garda events page: search, filters by type and a calendar, 95 events listed',
			caption:
				'There is an events page too: concerts, festivals and markets on the lake, so guests know what is on nearby. In December 2026 it lists 95.',
			map: {
				place: 'Toscolano Maderno',
				alt: 'Map of Lake Garda: Hotel Vittoria is in Toscolano Maderno, on the western shore'
			}
		},
		revised: {
			title: 'I lowered the promise.',
			from: 'up to 15%',
			to: 'usually 10%',
			fromLabel: 'The website used to say',
			toLabel: 'Now it says',
			text: 'Before repeating “save up to 15%” on the new website, I redid the maths on 192 combinations of room, dates and guests. The gap with Booking.com was between 10 and 12%. So I chose the lower number: anyone who checks finds what they read.'
		},
		next: {
			title: 'And the results?',
			text: 'It is too early to say. The hotel reopens on 26 March 2027, and this will be the first full season with the new website. I will look at how many bookings come from the website and how many from booking sites.'
		}
	}
};
