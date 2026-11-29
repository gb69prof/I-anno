const glossary = [
  [
    "Polis",
    "Città-Stato con un territorio e proprie istituzioni."
  ],
  [
    "Satrapia",
    "Provincia dell’impero persiano guidata da un satrapo."
  ],
  [
    "Tributo",
    "Risorse che una comunità deve versare a un’autorità."
  ],
  [
    "Trireme",
    "Nave da guerra con rematori disposti su tre livelli."
  ],
  [
    "Oplita",
    "Fante greco equipaggiato con grande scudo e lancia."
  ],
  [
    "Coalizione",
    "Alleanza di più soggetti per un obiettivo comune."
  ],
  [
    "Egemonia",
    "Posizione di guida esercitata su altri Stati o città."
  ]
];
const QUESTIONS = [
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Dove si trovavano le città greche della Ionia?",
    "choices": [
      "Sulla costa occidentale dell’Asia Minore.",
      "Nella parte meridionale del Peloponneso.",
      "Lungo la costa occidentale dell’Attica."
    ],
    "correct": 0,
    "why": "Mileto era una polis greca sulla sponda asiatica dell’Egeo.",
    "recover": "Individua Atene e Mileto. La prima è in Europa, la seconda sulla costa dell’Anatolia."
  },
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Che cos’era una satrapia?",
    "choices": [
      "Una colonia con magistrati eletti a sorte.",
      "Una provincia governata per conto del re.",
      "Una lega di città con un tesoro comune."
    ],
    "correct": 1,
    "why": "Il satrapo amministrava una parte dell’impero.",
    "recover": "Ricostruisci la catena di governo. Il re affidava a un satrapo un territorio chiamato satrapia."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quali città aiutarono inizialmente la rivolta ionica?",
    "choices": [
      "Sparta e Corinto.",
      "Tebe e Platea.",
      "Atene ed Eretria."
    ],
    "correct": 2,
    "why": "Entrambe inviarono navi in appoggio agli insorti.",
    "recover": "Distingui i soccorsi del 499 dagli alleati del 490. Eretria aiutò Mileto, Platea combatté a Maratona."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Che cosa accadde a Mileto nel 494 a.C.?",
    "choices": [
      "La città cadde in mano persiana.",
      "La città entrò nella lega di Delo.",
      "La città sconfisse la flotta di Serse."
    ],
    "correct": 0,
    "why": "La caduta di Mileto segnò la sconfitta della rivolta ionica.",
    "recover": "Ordina due date. Nel 499 comincia la ribellione, nel 494 il suo centro viene conquistato."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale sovrano inviò la spedizione del 490 a.C.?",
    "choices": [
      "Dario III.",
      "Dario I.",
      "Serse."
    ],
    "correct": 1,
    "why": "La spedizione di Dario I affrontò gli Ateniesi a Maratona.",
    "recover": "Collega Dario I a Maratona e suo figlio Serse all’invasione del 480."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Chi combatté al fianco di Atene a Maratona?",
    "choices": [
      "I Tespiesi.",
      "I Milesi.",
      "I Plateesi."
    ],
    "correct": 2,
    "why": "La piccola polis di Platea inviò aiuto agli Ateniesi.",
    "recover": "Platea è sia la città alleata nel 490 sia il luogo di una battaglia successiva."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Quale scelta sostenne Temistocle?",
    "choices": [
      "Destinare l’argento del Laurio alla flotta.",
      "Trasferire il tesoro della lega a Mileto.",
      "Destinare i tributi della Ionia a Sparta."
    ],
    "correct": 0,
    "why": "Le entrate del Laurio permisero di costruire triremi.",
    "recover": "Segui la trasformazione di una risorsa. Dall’argento delle miniere si passa ai cantieri e alle navi."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Quale città assunse la guida militare della coalizione greca?",
    "choices": [
      "Mileto.",
      "Sparta.",
      "Eretria."
    ],
    "correct": 1,
    "why": "Sparta esercitò il comando comune della coalizione del 481.",
    "recover": "Distingui la guida della coalizione dal contributo navale, particolarmente grande per Atene."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale luogo era un passo tra mare e montagna?",
    "choices": [
      "La baia di Maratona.",
      "L’isola di Salamina.",
      "Le Termopili."
    ],
    "correct": 2,
    "why": "Le Termopili controllavano una via terrestre verso sud.",
    "recover": "Associa tre paesaggi agli eventi. Alle Termopili un passo, a Maratona una piana, a Salamina uno stretto."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "In quale battaglia del 480 fu decisiva la flotta alleata?",
    "choices": [
      "Salamina.",
      "Platea.",
      "Maratona."
    ],
    "correct": 0,
    "why": "A Salamina combatterono le flotte, nello stretto vicino all’Attica.",
    "recover": "Metti una nave accanto a Salamina sulla carta e una forza terrestre accanto a Platea."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Chi comandava le forze persiane sconfitte a Platea?",
    "choices": [
      "Temistocle.",
      "Mardonio.",
      "Leonida."
    ],
    "correct": 1,
    "why": "Serse era tornato in Asia e aveva lasciato un esercito a Mardonio.",
    "recover": "Dopo Salamina segui due percorsi distinti, quello del re e quello dell’esercito rimasto in Grecia."
  },
  {
    "type": "K",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Quale alleanza nacque sotto guida ateniese nel 478/477 a.C.?",
    "choices": [
      "La lega di Corinto.",
      "La lega peloponnesiaca.",
      "La lega di Delo."
    ],
    "correct": 2,
    "why": "La nuova alleanza navale organizzò la prosecuzione della guerra.",
    "recover": "Associa Delo ai contributi degli alleati e alla flotta diretta da Atene."
  },
  {
    "type": "C",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Un rematore parla greco e serve su una nave persiana. Quale spiegazione è coerente?",
    "choices": [
      "La sua città può essere soggetta al re persiano.",
      "La sua città deve avere rinunciato alla lingua greca.",
      "La sua città deve appartenere alla lega di Delo."
    ],
    "correct": 0,
    "why": "Alcune comunità di lingua greca erano comprese nell’impero.",
    "recover": "Separa la lingua usata in famiglia dall’autorità che poteva richiedere navi e uomini."
  },
  {
    "type": "C",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Perché l’aiuto ateniese a Mileto cambiò la scala della crisi?",
    "choices": [
      "Trasferì il comando della rivolta al re di Sparta.",
      "Coinvolse nella rivolta una città esterna all’impero.",
      "Consegnò ai ribelli tutte le risorse della Persia."
    ],
    "correct": 1,
    "why": "L’intervento da oltre l’Egeo legò il conflitto interno a rapporti fra poteri diversi.",
    "recover": "Segui sulla carta le navi ateniesi verso la costa asiatica. Dario aveva ora motivo di intervenire anche a ovest."
  },
  {
    "type": "C",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale conclusione si poteva trarre dopo Maratona?",
    "choices": [
      "Le province asiatiche erano ormai indipendenti dal re.",
      "La flotta persiana aveva perso tutte le sue basi.",
      "Atene era salva, ma l’impero poteva inviare altre forze."
    ],
    "correct": 2,
    "why": "La sconfitta di una spedizione lasciò intatte importanti risorse imperiali.",
    "recover": "Distingui la scala della piana di Maratona da quella dell’impero che poteva preparare una nuova spedizione."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Perché una flotta numerosa dava un ruolo anche ai cittadini meno abbienti?",
    "choices": [
      "Le triremi dipendevano dal lavoro coordinato dei rematori.",
      "Le triremi erano costruite da chi possedeva terra in Asia.",
      "Le triremi potevano partire soltanto con rematori nobili."
    ],
    "correct": 0,
    "why": "Il funzionamento delle navi richiedeva molti uomini, anche privi di grandi patrimoni.",
    "recover": "Immagina una nave disponibile ma priva di equipaggio. Il costo dello scafo non basta a renderla operativa."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Perché gli alleati potevano dissentire sul luogo della difesa?",
    "choices": [
      "Dovevano consegnare tributi alla medesima satrapia.",
      "Dovevano proteggere territori e popolazioni differenti.",
      "Dipendevano tutti dalle stesse miniere dell’Attica."
    ],
    "correct": 1,
    "why": "Il Peloponneso e l’Attica erano esposti in modi diversi.",
    "recover": "Confronta la posizione di Sparta con quella di una famiglia ateniese evacuata a Salamina."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Perché il passo delle Termopili poteva rallentare un esercito più grande?",
    "choices": [
      "Il passaggio impediva alle navi greche di lasciare Atene.",
      "Il passaggio separava Mileto dal resto dell’Asia Minore.",
      "Il passaggio limitava il numero di uomini schierabili insieme."
    ],
    "correct": 2,
    "why": "Lo spazio ristretto riduceva il vantaggio dato dal numero.",
    "recover": "Immagina quante persone entrano affiancate in un corridoio rispetto a una piazza."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Che cosa cambiò subito dopo la caduta delle Termopili?",
    "choices": [
      "L’avanzata persiana verso l’Attica divenne più facile.",
      "Le città ioniche ottennero tutte l’indipendenza.",
      "Gli Ateniesi persero definitivamente la loro flotta."
    ],
    "correct": 0,
    "why": "Superato il passo, l’esercito persiano poté proseguire verso sud.",
    "recover": "Ritrova sulla carta la sequenza Termopili, Attica, Salamina. La sconfitta terrestre lasciava aperta l’opzione navale."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Perché Temistocle preferiva lo stretto presso Salamina?",
    "choices": [
      "La flotta persiana vi perdeva ogni collegamento con l’Asia.",
      "La flotta più numerosa vi aveva meno spazio di manovra.",
      "La flotta più piccola poteva sbarcare direttamente a Mileto."
    ],
    "correct": 1,
    "why": "La conformazione del mare cambiava le condizioni del confronto.",
    "recover": "Disegna la stessa quantità di navi in mare aperto e in un canale. Confronta lo spazio disponibile ai lati."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Perché la vittoria a Salamina non chiuse l’invasione?",
    "choices": [
      "In Grecia non era ancora arrivato l’esercito di Serse.",
      "In Grecia era stata appena fondata la lega di Delo.",
      "In Grecia restava ancora un esercito persiano."
    ],
    "correct": 2,
    "why": "Il successo navale lasciava da affrontare le forze terrestri di Mardonio.",
    "recover": "Ripassa gli anni 480 e 479. Per spiegare la fine dell’invasione servono Salamina e Platea."
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Quale domanda si può porre ai Persiani di Eschilo?",
    "choices": [
      "Come un pubblico ateniese poteva immaginare il dolore dei vinti?",
      "Quali parole registrò uno scriba alla corte di Serse durante la battaglia?",
      "Quante triremi furono pagate da ciascuna città nel 478?"
    ],
    "correct": 0,
    "why": "La tragedia fu scritta e rappresentata ad Atene per spettatori ateniesi.",
    "recover": "Separa il luogo della scena, la corte persiana, dal luogo dello spettacolo, Atene."
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Come usare il discorso di Temistocle narrato da Erodoto?",
    "choices": [
      "Attribuire a ogni alleato lo stesso giudizio dell’oratore.",
      "Confrontare il ragionamento sullo stretto con la geografia.",
      "Leggerlo come un verbale trascritto durante il consiglio."
    ],
    "correct": 1,
    "why": "Il discorso spiega una scelta attraverso una ricostruzione dello storico.",
    "recover": "Distingui le parole ricostruite a distanza di tempo dall’argomento geografico che puoi esaminare."
  },
  {
    "type": "C",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Una polis paga per la flotta comune e costruisce meno navi. Che cosa può accadere?",
    "choices": [
      "Riesce più facilmente a uscire dalla lega con le proprie navi.",
      "Diventa automaticamente la sede del comando navale.",
      "Dipende sempre più dalla città che comanda la flotta."
    ],
    "correct": 2,
    "why": "Il modo di contribuire cambia i rapporti di potere fra gli alleati.",
    "recover": "Segui il denaro fino al cantiere. Chi incassa, costruisce e comanda conserva i mezzi per imporre decisioni."
  }
];
