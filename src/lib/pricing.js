import { euro, extras, plans, shop } from './prices.js';

export const paths = { it: '/prezzi/', en: '/en/pricing/' };
export const hotelUrl = 'https://www.sitochefunziona.it/#prezzi';

const it = (/** @type {number} */ n) => euro(n, 'it');
const en = (/** @type {number} */ n) => euro(n, 'en');
const start = plans[0];

/** Plans, activities and extras follow the order of prices.js. */
export const pricing = {
	it: {
		title: 'Quanto costa un sito: prezzi e canone | Leonardo Tononi',
		description: `Siti per piccole attività da ${it(start.setup)} una volta e ${it(start.month)} al mese. Tre piani, cosa comprendono, extra e condizioni.`,
		heading: 'Quanto costa',
		lede: 'Il sito si paga una volta. Hosting e manutenzione si pagano ogni mese.',
		choose: 'Che attività hai?',
		hotel: 'Hotel o B&B',
		hotelNote: 'Hai un hotel o un B&B? Guarda qui',
		activities: [
			{
				name: 'Artigiano',
				offer: 'Una pagina',
				why: 'Ti chiamano quando serve: bastano servizi, zona e un numero da toccare.'
			},
			{
				name: 'Bar o gelateria',
				offer: 'Una pagina + menu',
				why: 'Una pagina più il menu, che i clienti aprono anche dal QR sul tavolo. Lo aggiorno una volta al mese.'
			},
			{
				name: 'Ristorante o pizzeria',
				offer: 'Cinque pagine, menu compreso',
				why: `Il menu è già compreso. Se hai clienti stranieri, ogni lingua in più costa ${it(extras[1].price)}.`
			},
			{
				name: 'Parrucchiere o estetista',
				offer: 'Cinque pagine, listino compreso',
				why: 'Listino in chiaro, oppure il collegamento all’agenda online che usi già.'
			},
			{
				name: 'Personal trainer o terapeuta',
				offer: 'Cinque pagine, prenotazioni comprese',
				why: 'Chi sei, come lavori, quanto costa e come si prenota la prima volta.'
			},
			{
				name: 'Negozio',
				offer: 'Cinque pagine, vetrina compresa',
				why: 'Una vetrina con marchi, prodotti principali e orari. Per vendere online serve un preventivo.'
			},
			{
				name: 'Studio con più servizi',
				offer: 'Dieci pagine',
				why: 'Una pagina per ogni servizio, così chi cerca trova subito quella giusta.'
			},
			{
				name: 'Affitti annuali',
				offer: 'Dieci pagine, tre lingue',
				why: 'Una pagina per ogni appartamento, anche in inglese e tedesco.'
			}
		],
		pay: { label: 'Come paghi il canone', month: 'Ogni mese', year: 'Una volta l’anno' },
		fee: { month: 'al mese', year: 'l’anno, un mese in regalo' },
		firstYear: 'Primo anno:',
		once: 'una volta',
		yours: 'Per la tua attività',
		plansTitle: 'I tre piani',
		plans: [
			{
				name: 'Una pagina',
				hook: 'Chi sei, cosa fai, come contattarti.',
				list: [
					'Una pagina, in una lingua',
					'Testi compresi, dopo una chiamata',
					'WhatsApp, telefono, mappa e orari',
					'4 piccole modifiche all’anno'
				]
			},
			{
				name: 'Cinque pagine',
				hook: 'Una pagina per ogni cosa che fai.',
				list: [
					'Fino a 5 pagine, in una lingua',
					'Uno a scelta: menu, listino, vetrina o prenotazioni',
					'Scheda Google dell’attività sistemata',
					'1 piccola modifica al mese'
				]
			},
			{
				name: 'Dieci pagine',
				hook: 'Per chi ha più servizi o clienti stranieri.',
				list: [
					'Fino a 10 pagine, fino a 3 lingue',
					'Due a scelta: menu, listino, vetrina o prenotazioni',
					'Scheda Google dell’attività sistemata',
					'2 piccole modifiche al mese e report'
				]
			}
		],
		note: 'Prezzi IVA esclusa, se dovuta, e dominio escluso. Contratto di 12 mesi, anche se paghi ogni mese; poi continua di mese in mese, con 30 giorni di preavviso. Metà del sito alla partenza, metà quando va online.',
		always: {
			title: 'Sempre compreso',
			groups: [
				{
					name: 'Nel prezzo del sito',
					list: [
						'Testi: i tuoi, o preparati con l’AI',
						'WhatsApp, mappa e orari',
						'Aiuto a comprare il dominio, che resta tuo',
						'Pensato prima per il telefono',
						'Prezzi e orari leggibili da Google e dall’AI'
					]
				},
				{
					name: 'Nel canone',
					list: [
						'Hosting, certificato SSL e backup',
						'Aggiornamenti e riparazione dei guasti',
						'Assistenza diretta con me'
					]
				}
			]
		},
		extrasTitle: 'Se ti serve altro',
		from: 'da',
		extras: [
			{ name: 'Pagina in più' },
			{ name: 'Lingua in più', detail: 'fino a 5 pagine' },
			{ name: 'Lingua in più', detail: 'fino a 10 pagine' },
			{ name: 'Menu, listino, vetrina o prenotazioni', detail: 'uno in più' },
			{ name: 'Scheda Google', detail: 'se non è compresa' },
			{ name: 'Email con il tuo dominio', detail: 'configurazione' },
			{ name: 'Lavori fuori piano', detail: 'ti dico prima quanto costano' }
		],
		extrasNote:
			'I servizi esterni, come agenda, prenotazione dei tavoli e caselle email, li paghi al fornitore.',
		faqTitle: 'Prima di iniziare',
		faq: [
			{
				q: 'Cosa conta come piccola modifica?',
				a: 'Un cambio di testi, foto, prezzi o orari che richiede fino a 30 minuti. Le modifiche che non usi non si accumulano. Se serve di più, ti dico prima quanto costa.'
			},
			{
				q: 'E se dopo un anno voglio smettere?',
				a: 'Mi avvisi 30 giorni prima. Il dominio è già tuo e ti consegno i file del sito. L’hosting compreso nel canone finisce con il contratto.'
			},
			{
				q: 'Il dominio è compreso?',
				a: 'No. Ti aiuto a sceglierlo e a comprarlo: lo paghi direttamente al fornitore ed è intestato a te.'
			},
			{
				q: 'Quante correzioni posso chiedere?',
				a: `Due giri prima di andare online sono compresi. Dal terzo ti dico prima quanto costa, da ${it(extras[6].price)}.`
			},
			{
				q: 'Come fai le traduzioni?',
				a: 'Con l’AI. Prima di andare online le rileggi e le approvi, soprattutto prezzi, orari e condizioni.'
			},
			{
				q: 'Cosa devo darti io?',
				a: 'Le foto, il logo se ce l’hai e una chiamata per raccontarmi l’attività. Se hai già i testi, uso i tuoi. Altrimenti li preparo con l’AI da quello che mi racconti, e li approvi tu prima di andare online. Mi serve tutto entro 14 giorni dalla partenza, e le tue approvazioni entro 7 giorni: se tardano, slitta la consegna.'
			},
			{
				q: 'Posso vendere online?',
				a: `Sì, da ${it(shop.setup)} più ${it(shop.month)} al mese. Ti preparo un preventivo dopo aver visto prodotti e spedizioni.`
			}
		],
		mail: {
			subject: 'Sito per la mia attività:',
			hello: 'Ciao Leonardo,',
			activity: 'attività:',
			offer: 'Mi interessa:',
			blanks: ['Nome e città dell’attività:', 'Sito attuale, se c’è:']
		},
		service: 'Siti web per piccole attività'
	},
	en: {
		title: 'What a website costs: prices and monthly fee | Leonardo Tononi',
		description: `Websites for small businesses from ${en(start.setup)} one-off and ${en(start.month)} a month. Three plans, what they include, extras and terms.`,
		heading: 'What it costs',
		lede: 'You pay for the website once. Hosting and maintenance are paid every month.',
		choose: 'What kind of business do you run?',
		hotel: 'Hotel or B&B',
		hotelNote: 'Do you run a hotel or B&B? Look here',
		activities: [
			{
				name: 'Tradesperson',
				offer: 'One page',
				why: 'People call when they need you: your services, area and a number to tap are enough.'
			},
			{
				name: 'Café or ice cream shop',
				offer: 'One page + menu',
				why: 'One page plus the menu, which customers can also open from a QR code on the table. I update it once a month.'
			},
			{
				name: 'Restaurant or pizzeria',
				offer: 'Five pages, menu included',
				why: `The menu is already included. If you have customers from abroad, each extra language costs ${en(extras[1].price)}.`
			},
			{
				name: 'Hairdresser or beautician',
				offer: 'Five pages, price list included',
				why: 'A clear price list, or a link to the online calendar you already use.'
			},
			{
				name: 'Personal trainer or therapist',
				offer: 'Five pages, bookings included',
				why: 'Who you are, how you work, what it costs and how to book the first time.'
			},
			{
				name: 'Shop',
				offer: 'Five pages, showcase included',
				why: 'A showcase with brands, main products and opening hours. Selling online needs a quote.'
			},
			{
				name: 'Practice with several services',
				offer: 'Ten pages',
				why: 'One page for each service, so people find the right one straight away.'
			},
			{
				name: 'Long-term rentals',
				offer: 'Ten pages, three languages',
				why: 'One page for each apartment, in more than one language.'
			}
		],
		pay: { label: 'How you pay the fee', month: 'Every month', year: 'Once a year' },
		fee: { month: 'a month', year: 'a year, one month free' },
		firstYear: 'First year:',
		once: 'one-off',
		yours: 'For your business',
		plansTitle: 'The three plans',
		plans: [
			{
				name: 'One page',
				hook: 'Who you are, what you do, how to reach you.',
				list: [
					'One page, in one language',
					'Copy included, after a call',
					'WhatsApp, phone, map and opening hours',
					'4 small edits a year'
				]
			},
			{
				name: 'Five pages',
				hook: 'A page for each thing you do.',
				list: [
					'Up to 5 pages, in one language',
					'Choose one: menu, price list, showcase or bookings',
					'Google Business Profile set up properly',
					'1 small edit a month'
				]
			},
			{
				name: 'Ten pages',
				hook: 'For several services or customers from abroad.',
				list: [
					'Up to 10 pages, up to 3 languages',
					'Choose two: menu, price list, showcase or bookings',
					'Google Business Profile set up properly',
					'2 small edits a month and a report'
				]
			}
		],
		note: 'Prices exclude VAT, where due, and the domain. 12-month contract, even if you pay monthly; then it continues month by month, with 30 days’ notice. Half of the website at the start, half when it goes online.',
		always: {
			title: 'Always included',
			groups: [
				{
					name: 'In the price of the website',
					list: [
						'Copy: yours, or prepared with AI',
						'WhatsApp, map and opening hours',
						'Help buying the domain, which stays yours',
						'Designed for phones first',
						'Prices and hours that Google and AI can read'
					]
				},
				{
					name: 'In the fee',
					list: [
						'Hosting, SSL certificate and backups',
						'Updates and fixes',
						'Direct support from me'
					]
				}
			]
		},
		extrasTitle: 'If you need more',
		from: 'from',
		extras: [
			{ name: 'Extra page' },
			{ name: 'Extra language', detail: 'up to 5 pages' },
			{ name: 'Extra language', detail: 'up to 10 pages' },
			{ name: 'Menu, price list, showcase or bookings', detail: 'one more' },
			{ name: 'Google Business Profile', detail: 'if not included' },
			{ name: 'Email on your domain', detail: 'setup' },
			{ name: 'Work outside the plan', detail: 'I tell you the cost first' }
		],
		extrasNote:
			'You pay external services, such as calendars, table bookings and mailboxes, directly to the provider.',
		faqTitle: 'Before we start',
		faq: [
			{
				q: 'What counts as a small edit?',
				a: 'A change to text, photos, prices or opening hours that takes up to 30 minutes. Unused edits don’t carry over. If it takes longer, I tell you the cost first.'
			},
			{
				q: 'What if I want to stop after a year?',
				a: 'Let me know 30 days before. The domain is already yours and I hand over the website files. The hosting included in the fee ends with the contract.'
			},
			{
				q: 'Is the domain included?',
				a: 'No. I help you choose and buy it: you pay the provider directly and it is registered in your name.'
			},
			{
				q: 'How many revisions can I ask for?',
				a: `Two rounds before going online are included. From the third I tell you the cost first, from ${en(extras[6].price)}.`
			},
			{
				q: 'How do you do translations?',
				a: 'With AI. Before going online you read and approve them, especially prices, opening hours and terms.'
			},
			{
				q: 'What do you need from me?',
				a: 'Photos, your logo if you have one and a call to tell me about the business. If you already have the copy, I use yours. Otherwise I prepare it with AI from what you tell me, and you approve it before going online. I need everything within 14 days of the start, and your approvals within 7 days: if they are late, delivery moves too.'
			},
			{
				q: 'Can I sell online?',
				a: `Yes, from ${en(shop.setup)} plus ${en(shop.month)} a month. I prepare a quote after seeing products and shipping.`
			}
		],
		mail: {
			subject: 'Website for my business:',
			hello: 'Hi Leonardo,',
			activity: 'business:',
			offer: 'I’m interested in:',
			blanks: ['Name and town of the business:', 'Current website, if any:']
		},
		service: 'Websites for small businesses'
	}
};
