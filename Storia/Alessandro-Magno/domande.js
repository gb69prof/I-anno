const glossary = [
  [
    "Monarchia",
    "Forma di governo in cui la suprema autorità spetta a un sovrano."
  ],
  [
    "Sarissa",
    "Lunga lancia dei fanti della falange macedone."
  ],
  [
    "Satrapia",
    "Provincia amministrata da un governatore per conto del re."
  ],
  [
    "Dinastia",
    "Famiglia che trasmette o rivendica il potere da una generazione all’altra."
  ],
  [
    "Diadochi",
    "Successori di Alessandro che si disputarono il controllo delle conquiste."
  ],
  [
    "Ellenismo",
    "Periodo dei regni sorti dopo Alessandro e delle connessioni culturali che li attraversarono."
  ],
  [
    "Koinè",
    "Forma comune di greco usata come lingua di comunicazione in molte regioni."
  ]
];
const QUESTIONS = [
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Quale sovrano preparò l’esercito e l’espansione macedone prima di Alessandro?",
    "choices": [
      "Filippo II.",
      "Dario III.",
      "Lisimaco."
    ],
    "correct": 0,
    "why": "Filippo II rafforzò monarchia ed esercito prima della successione del figlio.",
    "recover": "Distingui l’eredità ricevuta nel 336 dalle decisioni che Alessandro prese durante la spedizione."
  },
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Quale battaglia del 338 a.C. consolidò la guida macedone sulle poleis?",
    "choices": [
      "Isso.",
      "Cheronea.",
      "Gaugamela."
    ],
    "correct": 1,
    "why": "A Cheronea Filippo II sconfisse la coalizione guidata da Atene e Tebe.",
    "recover": "Colloca Cheronea prima della morte di Filippo. Granico, Isso e Gaugamela vengono dopo."
  },
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Che cos’era la sarissa?",
    "choices": [
      "Una moneta delle città della Ionia.",
      "La veste cerimoniale del satrapo.",
      "La lunga lancia della falange macedone."
    ],
    "correct": 2,
    "why": "La sarissa caratterizzava i fanti della falange macedone.",
    "recover": "Associa la parola al fante schierato con i compagni e distinguila da satrapia, che indica una provincia."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale città greca fu distrutta nel 335 a.C.?",
    "choices": [
      "Tebe.",
      "Atene.",
      "Corinto."
    ],
    "correct": 0,
    "why": "Alessandro represse la ribellione di Tebe e ne fece distruggere la città.",
    "recover": "La repressione avvenne in Grecia prima dell’attraversamento dell’Ellesponto."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Dove Alessandro ottenne una prima vittoria in Asia Minore nel 334?",
    "choices": [
      "Presso l’Ifasi.",
      "Presso il Granico.",
      "Presso l’Idaspe."
    ],
    "correct": 1,
    "why": "Il Granico è un fiume dell’Asia Minore legato alla prima fase della spedizione.",
    "recover": "Granico a ovest, Idaspe e Ifasi a est. Controlla la distanza fra questi luoghi sulla carta."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Chi fu sconfitto a Isso e poi a Gaugamela?",
    "choices": [
      "Filippo II.",
      "Il re Poro.",
      "Dario III."
    ],
    "correct": 2,
    "why": "Dario III era il sovrano achemenide affrontato da Alessandro.",
    "recover": "Distingui Dario III, avversario in Persia, da Poro, incontrato in seguito nel Punjab."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale città fondò Alessandro presso il delta del Nilo?",
    "choices": [
      "Alessandria.",
      "Babilonia.",
      "Persepoli."
    ],
    "correct": 0,
    "why": "Alessandria d’Egitto fu fondata vicino al delta nel 331 a.C.",
    "recover": "Segui il Nilo fino al Mediterraneo. Babilonia e Persepoli appartenevano già all’impero persiano."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Quale iniziativa coinvolse ufficiali macedoni e famiglie aristocratiche iraniche?",
    "choices": [
      "La fondazione di Alessandria.",
      "Le nozze di Susa.",
      "La lega di Corinto."
    ],
    "correct": 1,
    "why": "A Susa nel 324 il re promosse matrimoni dinastici.",
    "recover": "Associa il nome della città a una politica di corte volta a stringere legami fra élite."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Presso quale fiume i soldati rifiutarono di avanzare ancora?",
    "choices": [
      "L’Idaspe.",
      "Il Granico.",
      "L’Ifasi."
    ],
    "correct": 2,
    "why": "Il limite orientale dell’avanzata fu raggiunto all’Ifasi nel 326.",
    "recover": "All’Idaspe ci fu il confronto con Poro. All’Ifasi ci fu il confronto con i propri uomini."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Dove morì Alessandro nel 323 a.C.?",
    "choices": [
      "A Babilonia.",
      "Ad Alessandria.",
      "A Persepoli."
    ],
    "correct": 0,
    "why": "La morte del re avvenne a Babilonia al ritorno dalla spedizione orientale.",
    "recover": "Distingui la città da lui fondata in Egitto dal centro mesopotamico in cui morì."
  },
  {
    "type": "K",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Chi erano i diadochi?",
    "choices": [
      "I fanti macedoni schierati con le sarisse.",
      "I successori che si disputarono le conquiste.",
      "I governatori scelti da Filippo nelle poleis."
    ],
    "correct": 1,
    "why": "Diadochi è il nome dato ai successori di Alessandro.",
    "recover": "Dopo il 323 segui le vicende dei comandanti che disponevano di truppe e risorse proprie."
  },
  {
    "type": "K",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Che cosa indica il termine koinè?",
    "choices": [
      "Una provincia orientale dell’impero.",
      "Un’alleanza dei successori di Dario.",
      "Una forma comune della lingua greca."
    ],
    "correct": 2,
    "why": "La koinè circolò in molte regioni del mondo ellenistico.",
    "recover": "Collega la parola alla comunicazione fra persone di regioni diverse, anche sotto sovrani differenti."
  },
  {
    "type": "C",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Perché la vittoria di Cheronea aiuta a spiegare la spedizione asiatica?",
    "choices": [
      "Filippo consolidò in Grecia le basi politiche dell’impresa.",
      "Alessandro conquistò in Grecia le prime capitali persiane.",
      "Dario poté consolidare la propria guida sulle città greche."
    ],
    "correct": 0,
    "why": "L’egemonia di Filippo e la lega di Corinto precedettero l’invasione dell’Asia.",
    "recover": "Ricostruisci la sequenza. Prima il nuovo equilibrio in Grecia, poi il progetto di spedizione."
  },
  {
    "type": "C",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Quale situazione è compatibile con la guida macedone sulle poleis?",
    "choices": [
      "Una città delega la politica estera e perde per questo la propria lingua.",
      "Una città conserva magistrati locali e perde libertà in politica estera.",
      "Una città conserva magistrati locali e perciò sceglie liberamente ogni guerra."
    ],
    "correct": 1,
    "why": "I diversi livelli di autonomia possono cambiare in misura diversa.",
    "recover": "Separa le decisioni del consiglio cittadino sulla vita locale dalle decisioni su guerra e alleanze."
  },
  {
    "type": "C",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Perché il destino di Tebe fece riflettere le altre poleis?",
    "choices": [
      "Mostrò che il re aveva già perso il sostegno del suo esercito.",
      "Mostrò che ogni polis avrebbe ottenuto libertà di politica estera.",
      "Mostrò il prezzo che poteva avere una rivolta contro il nuovo re."
    ],
    "correct": 2,
    "why": "La distruzione di Tebe rese visibili i mezzi coercitivi a disposizione di Alessandro.",
    "recover": "Confronta le promesse di difesa dei Greci con gli effetti della repressione su una città greca."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Perché conquistare i porti della costa orientale del Mediterraneo era importante?",
    "choices": [
      "Riduceva i punti d’appoggio disponibili alla flotta avversaria.",
      "Permetteva di raggiungere l’Ifasi senza attraversare l’Asia.",
      "Garantiva l’obbedienza immediata di tutte le satrapie interne."
    ],
    "correct": 0,
    "why": "I porti servivano per uomini, rifornimenti e collegamenti navali.",
    "recover": "Individua Tiro sulla costa. Confronta ciò che controlla un porto con ciò che controlla una capitale interna."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale fatto mostra che una capitale conquistata non conclude tutte le guerre?",
    "choices": [
      "I soldati si fermarono all’Ifasi prima di entrare in Asia.",
      "Le resistenze continuarono in Battriana e Sogdiana.",
      "I Macedoni tornarono a Pella subito dopo Gaugamela."
    ],
    "correct": 1,
    "why": "Anche dopo le vittorie su Dario rimanevano comunità e forze in grado di resistere.",
    "recover": "Confronta la data di Gaugamela, 331, con quella dell’arrivo nel Punjab, 326."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Perché lasciare alcuni funzionari al loro incarico poteva convenire ad Alessandro?",
    "choices": [
      "Potevano cancellare ogni differenza linguistica fra le province.",
      "Avevano il compito di riportare Dario sul trono persiano.",
      "Conoscevano il territorio e sapevano riscuotere i tributi."
    ],
    "correct": 2,
    "why": "L’amministrazione locale rendeva praticabile il governo dei territori conquistati.",
    "recover": "Immagina che il re prosegua verso est. Qualcuno deve conoscere ancora campi, registri e obblighi fiscali."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Che cosa si può dedurre dalle nozze di Susa?",
    "choices": [
      "Il re tentò di legare fra loro gruppi dirigenti differenti.",
      "Ogni famiglia iranica entrò automaticamente nella corte.",
      "Gli eserciti locali rinunciarono da allora a ogni conflitto."
    ],
    "correct": 0,
    "why": "I matrimoni coinvolgevano soprattutto la corte e gli ufficiali.",
    "recover": "Distingui una scelta politica che interessa l’aristocrazia dalle condizioni quotidiane dell’intera popolazione."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale limite del comando appare all’Ifasi?",
    "choices": [
      "L’avanzata dipendeva dal ritorno dell’esercito spartano.",
      "L’avanzata dipendeva dalla disponibilità dei soldati a proseguire.",
      "L’avanzata dipendeva da un ordine impartito da Dario III."
    ],
    "correct": 1,
    "why": "Anche un sovrano vittorioso doveva fare i conti con chi eseguiva i suoi ordini.",
    "recover": "Confronta ciò che desiderava il re con ciò che accadde quando gli uomini chiesero il ritorno."
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Come va letto il racconto dell’Ifasi scritto da Arriano?",
    "choices": [
      "Come un verbale redatto sul posto da un rematore macedone.",
      "Come una dichiarazione emessa da Lisimaco sulle sue monete.",
      "Come una ricostruzione tarda basata anche su testimonianze anteriori."
    ],
    "correct": 2,
    "why": "Arriano scrisse in età romana a distanza di secoli dagli eventi.",
    "recover": "Metti su due righe il 326 a.C. e il II secolo d.C. e chiediti quali passaggi separano autore ed evento."
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Perché Lisimaco poteva scegliere il volto di Alessandro per la propria moneta?",
    "choices": [
      "Il prestigio del predecessore sosteneva l’autorità del nuovo re.",
      "Il volto dimostrava che Alessandro governava ancora di persona.",
      "La moneta attestava l’elezione di Lisimaco da parte delle poleis."
    ],
    "correct": 0,
    "why": "Il ritratto è una scelta politica di chi emette la moneta.",
    "recover": "Confronta la data della morte di Alessandro con quella dell’esemplare. L’immagine continua a circolare dopo la morte."
  },
  {
    "type": "C",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Quale spiegazione collega la morte del re alla divisione dell’impero?",
    "choices": [
      "Ogni città si rese indipendente il giorno stesso della morte del re.",
      "Gli eredi erano deboli e più comandanti controllavano truppe proprie.",
      "I successori avevano già ricevuto un confine definitivo prima di Isso."
    ],
    "correct": 1,
    "why": "La successione aprì una lunga competizione per uomini, risorse e territori.",
    "recover": "Tra morte del re e regni stabili inserisci un passaggio indispensabile, le guerre dei diadochi."
  },
  {
    "type": "C",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Un mercante usa la koinè passando fra due regni. Che cosa illustra l’esempio?",
    "choices": [
      "Le frontiere erano scomparse con la morte di Alessandro.",
      "Le lingue locali erano state abolite in tutte le province.",
      "I legami culturali potevano attraversare frontiere politiche."
    ],
    "correct": 2,
    "why": "La circolazione di una lingua comune era compatibile con più Stati e più lingue.",
    "recover": "Distingui il colore di un regno sulla carta dalla lingua che può essere utile negli scambi."
  }
];
