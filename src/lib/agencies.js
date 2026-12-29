import { agencyRates } from './prices.js';

export const paths = { it: '/agenzie/', en: '/en/agencies/' };
/** Same terms as the page, in Italian. When a price or a rule changes, the file has to be made again. */
export const pdf = '/leonardo-tononi-agenzie.pdf';

const { commission, discount } = agencyRates;

export const agencies = {
	it: {
		title: 'Collaborazioni con agenzie: siti per i vostri clienti | Leonardo Tononi',
		description: `Siti web per i clienti della vostra agenzia: ${commission}% di commissione se me li presentate, ${discount}% di sconto se li rivendete voi.`,
		teaser: {
			title: 'Sei un’agenzia? Collaboriamo.',
			text: 'Se un tuo cliente ha bisogno di un sito, lo faccio io. Puoi presentarmelo e ricevere una commissione, oppure rivenderlo tu.',
			more: 'Guarda come funziona'
		},
		download: 'Scarica il PDF',
		heading: ['Voi portate il cliente.', 'Io faccio il sito.'],
		lede: 'Siti su misura per bar, ristoranti, artigiani, negozi e professionisti. Preparo i testi, metto online il sito e lo seguo ogni mese.',
		ways: {
			title: 'Come guadagnate',
			refer: {
				title: 'Mi presentate il cliente',
				text: `Al resto penso io: chiamata, sito, incasso e assistenza. Il cliente paga il listino e voi ricevete il ${commission}% sul sito.`,
				label: 'La vostra commissione'
			},
			resell: {
				title: 'Lo rivendete voi',
				text: `Seguite voi il cliente e decidete il prezzo finale. Io vi fatturo il sito con il ${discount}% di sconto.`,
				label: 'Quanto lo pagate a me'
			}
		},
		offer: {
			title: 'Cosa potete proporre',
			once: 'una volta',
			month: 'al mese',
			plans: [
				{ name: 'Una pagina', list: ['Una pagina, in una lingua', '4 piccole modifiche all’anno'] },
				{
					name: 'Cinque pagine',
					list: [
						'Fino a 5 pagine, in una lingua',
						'Menu, listino, vetrina o prenotazioni: uno a scelta',
						'Scheda Google sistemata',
						'1 piccola modifica al mese'
					]
				},
				{
					name: 'Dieci pagine',
					list: [
						'Fino a 10 pagine, fino a 3 lingue',
						'Menu, listino, vetrina o prenotazioni: due a scelta',
						'Scheda Google sistemata',
						'2 piccole modifiche al mese e report'
					]
				}
			],
			note: 'Sempre compresi: testi (del cliente, o preparati con l’AI e approvati da lui), WhatsApp, mappa e orari, hosting, backup, riparazione dei guasti e assistenza. Prezzi IVA esclusa, se dovuta. Hotel, B&B e negozi online hanno prezzi a parte: chiedetemi.'
		},
		rules: {
			title: 'Le regole, in breve',
			list: [
				{
					title: 'Pagamento',
					text: 'Metà alla partenza, metà alla messa online. La commissione arriva quando il cliente ha pagato.'
				},
				{
					title: 'Canone',
					text: 'Dura almeno 12 mesi ed è a prezzo pieno: commissione e sconto valgono solo sul sito.'
				},
				{
					title: 'Correzioni',
					text: 'Due giri compresi prima di andare online. Dal terzo, prezzo concordato prima.'
				},
				{
					title: 'Dominio e foto',
					text: 'Il dominio lo paga il cliente e resta suo. Foto e logo li fornisce lui.'
				}
			]
		},
		contact: {
			title: 'Avete un cliente in mente?',
			text: 'Scrivetemi in due righe chi è e cosa gli serve. Ne parliamo in 15 minuti.'
		}
	},
	en: {
		title: 'Working with agencies: websites for your clients | Leonardo Tononi',
		description: `Websites for your agency’s clients: ${commission}% commission if you introduce them to me, ${discount}% off if you resell.`,
		teaser: {
			title: 'Are you an agency? Let’s work together.',
			text: 'If a client of yours needs a website, I’ll build it. You can introduce them and earn a commission, or resell it yourself.',
			more: 'See how it works'
		},
		download: 'Download the PDF (in Italian)',
		heading: ['You bring the client.', 'I build the website.'],
		lede: 'Custom websites for cafés, restaurants, tradespeople, shops and professionals. I prepare the copy, put the website online and look after it every month.',
		ways: {
			title: 'How you earn',
			refer: {
				title: 'You introduce the client',
				text: `I do the rest: call, website, payments and support. The client pays the list price and you get ${commission}% of the website.`,
				label: 'Your commission'
			},
			resell: {
				title: 'You resell it',
				text: `You look after the client and set the final price. I invoice you for the website at ${discount}% off.`,
				label: 'What you pay me'
			}
		},
		offer: {
			title: 'What you can offer',
			once: 'one-off',
			month: 'a month',
			plans: [
				{ name: 'One page', list: ['One page, in one language', '4 small edits a year'] },
				{
					name: 'Five pages',
					list: [
						'Up to 5 pages, in one language',
						'Menu, price list, showcase or bookings: choose one',
						'Google Business Profile set up properly',
						'1 small edit a month'
					]
				},
				{
					name: 'Ten pages',
					list: [
						'Up to 10 pages, up to 3 languages',
						'Menu, price list, showcase or bookings: choose two',
						'Google Business Profile set up properly',
						'2 small edits a month and a report'
					]
				}
			],
			note: 'Always included: copy (the client’s own, or prepared with AI and approved by them), WhatsApp, map and opening hours, hosting, backups, fixes and support. Prices exclude VAT, where due. Hotels, B&Bs and online shops are priced separately: ask me.'
		},
		rules: {
			title: 'The rules, in short',
			list: [
				{
					title: 'Payment',
					text: 'Half at the start, half when the website goes online. The commission arrives once the client has paid.'
				},
				{
					title: 'Monthly fee',
					text: 'It runs for at least 12 months at full price: commission and discount only apply to the website.'
				},
				{
					title: 'Revisions',
					text: 'Two rounds included before going online. From the third, a price agreed in advance.'
				},
				{
					title: 'Domain and photos',
					text: 'The client pays for the domain and owns it. They also provide photos and logo.'
				}
			]
		},
		contact: {
			title: 'Do you have a client in mind?',
			text: 'Tell me in two lines who they are and what they need. We’ll talk it through in 15 minutes.'
		}
	}
};
