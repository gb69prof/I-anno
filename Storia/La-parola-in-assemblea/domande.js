const glossary = [
  [
    "Agorà",
    "Piazza della città greca, luogo di incontro e scambio."
  ],
  [
    "Boulé",
    "Ad Atene il Consiglio dei Cinquecento, che preparava i lavori dell’assemblea."
  ],
  [
    "Decreto",
    "Decisione pubblica approvata dall’organo competente."
  ],
  [
    "Ekklesía",
    "Assemblea dei cittadini aventi diritto, che ad Atene discutevano e votavano le proposte."
  ],
  [
    "Isegoría",
    "Eguale diritto di prendere la parola riconosciuto ai cittadini ammessi."
  ],
  [
    "Meteco",
    "Straniero libero residente ad Atene, escluso dal voto in assemblea."
  ],
  [
    "Pnice",
    "Collina di Atene dove si riuniva l’assemblea dei cittadini."
  ],
  [
    "Retorica",
    "Arte di comporre e pronunciare discorsi adatti a persuadere un uditorio."
  ],
  [
    "Sofista",
    "Maestro che nella Grecia del V secolo a.C. poteva offrire una formazione alla parola e alla vita pubblica."
  ],
  [
    "Trireme",
    "Nave a remi su tre ordini, impiegata dalle flotte greche."
  ],
  [
    "Opinione pubblica",
    "Espressione moderna usata qui per studiare come giudizi e reputazioni circolano e si formano in una comunità."
  ]
];
const QUESTIONS = [
  {
    "type": "K",
    "topic": "Achille può dirlo. E Tersite?",
    "link": "tersite",
    "text": "Chi impone a Tersite di tacere nell’Iliade?",
    "choices": [
      "Odisseo, che lo colpisce con lo scettro.",
      "Achille, che chiama a voto i capi.",
      "Agamennone, che gli risponde sulle ricchezze."
    ],
    "correct": 0,
    "why": "Odisseo usa lo scettro e gli Achei ridono.",
    "recover": "Rileggi il gesto di Odisseo e la reazione degli ascoltatori."
  },
  {
    "type": "K",
    "topic": "Sulla Pnice, prima che si alzino le mani",
    "link": "democrazia",
    "text": "Quale compito aveva la boulé dei Cinquecento?",
    "choices": [
      "Rappresentava in assemblea gli stranieri residenti.",
      "Preparava i lavori dell’assemblea.",
      "Giudicava le dispute fra i maestri di retorica."
    ],
    "correct": 1,
    "why": "Il consiglio preparava i lavori sui quali i cittadini avrebbero deliberato.",
    "recover": "Distingui il Consiglio dall’assemblea."
  },
  {
    "type": "K",
    "topic": "Sulla Pnice, prima che si alzino le mani",
    "link": "democrazia",
    "text": "Che cosa indicava l’isegoría?",
    "choices": [
      "L’identico tempo libero a disposizione dei cittadini.",
      "L’obbligo di ascoltare solo esperti in assemblea.",
      "L’eguale diritto di intervenire dei cittadini ammessi."
    ],
    "correct": 2,
    "why": "L’uguaglianza riguardava il diritto di prendere la parola.",
    "recover": "Riprendi l’esempio dei due cittadini che parlano sulla Pnice."
  },
  {
    "type": "K",
    "topic": "Sulla Pnice, prima che si alzino le mani",
    "link": "democrazia",
    "text": "Chi poteva votare nell’ekklesía ateniese del V secolo a.C.?",
    "choices": [
      "I cittadini maschi adulti aventi diritto.",
      "Tutti i residenti liberi di genitori greci.",
      "Coloro che avevano ricevuto un’educazione retorica."
    ],
    "correct": 0,
    "why": "La partecipazione dipendeva dallo status civico.",
    "recover": "Individua chi restava escluso anche vivendo ad Atene."
  },
  {
    "type": "K",
    "topic": "Perché ascoltare un calzolaio?",
    "link": "sofisti",
    "text": "Quale insegnamento offrivano alcuni sofisti a pagamento?",
    "choices": [
      "Un addestramento obbligatorio per accedere alla Pnice.",
      "Una formazione per argomentare e intervenire nella vita pubblica.",
      "Il diritto di votare a nome di un altro cittadino."
    ],
    "correct": 1,
    "why": "La formazione alla parola preparava a partecipare alla vita politica.",
    "recover": "Riprendi il primo capoverso sui sofisti."
  },
  {
    "type": "K",
    "topic": "Perché ascoltare un calzolaio?",
    "link": "sofisti",
    "text": "Nel mito narrato da Protagora, che cosa Zeus vuole condiviso fra tutti?",
    "choices": [
      "L’arte di costruire ponti e fortificazioni.",
      "La capacità di prevedere l’esito di ogni decisione.",
      "Il rispetto reciproco e il senso della giustizia."
    ],
    "correct": 2,
    "why": "Per il Protagora del dialogo queste disposizioni rendono possibile la città.",
    "recover": "Rileggi la risposta mitica alla domanda di Socrate."
  },
  {
    "type": "K",
    "topic": "Mitilene, 427 a.C. Una nave è già partita",
    "link": "mitilene",
    "text": "Dove si trovava Mitilene?",
    "choices": [
      "Sull’isola di Lesbo.",
      "Sull’isola di Chio.",
      "Sulla costa dell’Attica."
    ],
    "correct": 0,
    "why": "La prima carta colloca Mitilene a Lesbo e Chio più a sud.",
    "recover": "Rintraccia i luoghi numerati sulle due carte."
  },
  {
    "type": "K",
    "topic": "Mitilene, 427 a.C. Una nave è già partita",
    "link": "mitilene",
    "text": "Quale decisione era già stata presa prima del secondo dibattito?",
    "choices": [
      "Sottoporre il decreto al voto degli abitanti di Lesbo.",
      "Uccidere gli uomini adulti di Mitilene e ridurre in schiavitù donne e bambini.",
      "Risparmiare tutti in attesa che arrivasse una delegazione spartana."
    ],
    "correct": 1,
    "why": "Il primo decreto prevedeva una punizione collettiva e una nave era già partita.",
    "recover": "Rileggi la situazione iniziale prima di aprire i discorsi."
  },
  {
    "type": "K",
    "topic": "Mitilene, 427 a.C. Una nave è già partita",
    "link": "mitilene",
    "text": "Che cosa propose Diodoto?",
    "choices": [
      "Confermare la condanna collettiva per scoraggiare le rivolte.",
      "Lasciare la scelta sul decreto all’assemblea di Mitilene.",
      "Revocare la condanna collettiva nell’interesse di Atene."
    ],
    "correct": 2,
    "why": "Diodoto contestò l’efficacia della punizione come deterrente.",
    "recover": "Confronta la previsione dei due oratori sulle rivolte future."
  },
  {
    "type": "K",
    "topic": "Dopo l’applauso, la domanda di Socrate",
    "link": "socrate",
    "text": "Quale distinzione sviluppa il Socrate del Gorgia?",
    "choices": [
      "Essere convinti e conoscere ciò di cui si è convinti.",
      "Parlare sulla Pnice e parlare al mercato come due mestieri.",
      "Votare per alzata di mano e votare con un oggetto."
    ],
    "correct": 0,
    "why": "Una persona può credere fermamente anche qualcosa di falso.",
    "recover": "Riprendi la domanda sulle prove che si potrebbero addurre il giorno dopo."
  },
  {
    "type": "K",
    "topic": "Il processo comincia prima che il giudice ascolti",
    "link": "opinione",
    "text": "Quale autore mise in scena un Socrate comico nelle Nuvole?",
    "choices": [
      "Tucidide.",
      "Aristofane.",
      "Platone."
    ],
    "correct": 1,
    "why": "La commedia fu rappresentata per la prima volta nel 423 a.C.",
    "recover": "Cerca il nome dell’autore nella scena della cesta."
  },
  {
    "type": "K",
    "topic": "Il processo comincia prima che il giudice ascolti",
    "link": "opinione",
    "text": "Chi giudicò Socrate nel 399 a.C.?",
    "choices": [
      "L’assemblea riunita sulla Pnice per un decreto.",
      "I membri della scuola di Protagora.",
      "I cittadini che sedevano in un tribunale popolare."
    ],
    "correct": 2,
    "why": "Il processo si svolse davanti a giudici cittadini.",
    "recover": "Distingui il luogo di una deliberazione dal luogo di un giudizio."
  },
  {
    "type": "C",
    "topic": "Achille può dirlo. E Tersite?",
    "link": "tersite",
    "text": "Due uomini muovono un’accusa simile al capo. Uno viene deriso e colpito. Che cosa suggerisce il confronto?",
    "choices": [
      "Il rango dell’oratore pesa sul modo in cui l’accusa viene ricevuta.",
      "Le risate dimostrano che l’accusa è falsa.",
      "Uno dei due aveva già vinto una votazione democratica."
    ],
    "correct": 0,
    "why": "La scena fa osservare il ruolo del prestigio prima della verifica delle ragioni.",
    "recover": "Confronta il prestigio di Achille con la sorte di Tersite."
  },
  {
    "type": "C",
    "topic": "Sulla Pnice, prima che si alzino le mani",
    "link": "democrazia",
    "text": "Un esordiente e un oratore famoso possono parlare. Solo il famoso ottiene subito silenzio. Come lo spieghi?",
    "choices": [
      "L’isegoría impone uguale fiducia in ogni oratore.",
      "Il diritto è eguale, il credito presso gli ascoltatori può essere diverso.",
      "L’esordiente ha perso il diritto di voto."
    ],
    "correct": 1,
    "why": "Il pubblico porta con sé conoscenze e aspettative anteriori al discorso.",
    "recover": "Rileggi il confronto fra i due cittadini sulla Pnice."
  },
  {
    "type": "C",
    "topic": "Perché ascoltare un calzolaio?",
    "link": "sofisti",
    "text": "Sul progetto di un ponte, quale domanda può legittimamente porre anche un calzolaio secondo il ragionamento di Protagora?",
    "choices": [
      "Quale materiale sostiene un dato peso, senza bisogno di alcun calcolo?",
      "Quale mestiere deve avere il monopolio del voto?",
      "Quali abitanti potranno raggiungere il mercato e con quale spesa comune?"
    ],
    "correct": 2,
    "why": "La competenza tecnica e la decisione sugli scopi comuni richiedono valutazioni distinte.",
    "recover": "Riapri l’esercizio sul ponte e individua gli scopi della città."
  },
  {
    "type": "C",
    "topic": "Perché ascoltare un calzolaio?",
    "link": "sofisti",
    "text": "Perché il costo della formazione retorica riguarda la democrazia?",
    "choices": [
      "Cittadini ugualmente autorizzati a parlare hanno mezzi diversi per prepararsi.",
      "Il pagamento trasferisce al maestro il voto del cittadino.",
      "Il denaro garantisce che una proposta sia fondata."
    ],
    "correct": 0,
    "why": "Le risorse per imparare a farsi ascoltare sono distribuite in modo diseguale.",
    "recover": "Collega la formazione a pagamento al principio di isegoría."
  },
  {
    "type": "C",
    "topic": "Mitilene, 427 a.C. Una nave è già partita",
    "link": "mitilene",
    "text": "Quale ragionamento potrebbe convincere un cittadino favorevole alla severità a votare con Diodoto?",
    "choices": [
      "Le altre città non verranno mai a sapere della punizione.",
      "Chi sa che morirà comunque può decidere di resistere più a lungo.",
      "L’assemblea non ha mai emesso il primo decreto."
    ],
    "correct": 1,
    "why": "Diodoto fa leva sul costo di una resistenza prolungata per la stessa Atene.",
    "recover": "Confronta le conseguenze attese da Cleone e Diodoto."
  },
  {
    "type": "C",
    "topic": "Mitilene, 427 a.C. Una nave è già partita",
    "link": "mitilene",
    "text": "Che cosa mostra il ripensamento degli Ateniesi prima dei nuovi discorsi?",
    "choices": [
      "L’esito della seconda votazione è già stato stabilito.",
      "La prima nave è tornata senza avere raggiunto Lesbo.",
      "Un oratore può dare forma a un dubbio che già circola."
    ],
    "correct": 2,
    "why": "Il dubbio precede la riapertura del dibattito, ma la decisione è ancora da prendere.",
    "recover": "Rileggi il capoverso che introduce il secondo dibattito."
  },
  {
    "type": "C",
    "topic": "Come si convince, dunque, un’assemblea?",
    "link": "conclusione",
    "text": "Due cittadini votano per revocare la condanna. Quale divergenza può restare?",
    "choices": [
      "Uno valuta la giustizia della pena e l’altro la sua utilità per Atene.",
      "Hanno necessariamente dato lo stesso valore alla vita dei vinti.",
      "Hanno entrambi rifiutato l’autorità dell’assemblea."
    ],
    "correct": 0,
    "why": "Un voto identico può esprimere criteri di giudizio diversi.",
    "recover": "Ricostruisci due ragioni diverse per il medesimo voto."
  },
  {
    "type": "C",
    "topic": "Dopo l’applauso, la domanda di Socrate",
    "link": "socrate",
    "text": "Una proposta riceve molti voti. Quale domanda metterebbe alla prova la previsione su cui si fonda?",
    "choices": [
      "Quante persone hanno applaudito l’oratore?",
      "Quali esperienze la sostengono e che cosa potrebbe smentirla?",
      "Chi ha parlato subito prima del voto?"
    ],
    "correct": 1,
    "why": "La verifica richiede ragioni pertinenti alla previsione.",
    "recover": "Applica la domanda socratica alle future rivolte immaginate dai due oratori."
  },
  {
    "type": "C",
    "topic": "Dopo l’applauso, la domanda di Socrate",
    "link": "socrate",
    "text": "Uno studente attribuisce a Tucidide le parole esatte pronunciate sulla Pnice. Come correggeresti la sua lettura?",
    "choices": [
      "Lo storico dichiara di avere registrato e trascritto tutti i dibattiti.",
      "I discorsi riguardano un dibattito immaginario inventato da Platone.",
      "Lo storico ricostruisce il senso degli interventi tenendo conto della situazione."
    ],
    "correct": 2,
    "why": "Tucidide esplicita la difficoltà di riportare le parole esatte.",
    "recover": "Rileggi la nota sul metodo di Tucidide nel libro I."
  },
  {
    "type": "C",
    "topic": "Il processo comincia prima che il giudice ascolti",
    "link": "opinione",
    "text": "Perché Socrate trova difficile rispondere ai vecchi accusatori?",
    "choices": [
      "Le voci diffuse da anni hanno plasmato il giudizio e spesso manca un interlocutore identificabile.",
      "Le commedie avevano già emesso una sentenza vincolante.",
      "I vecchi accusatori sono tutti presenti e si contraddicono a vicenda."
    ],
    "correct": 0,
    "why": "Una reputazione si forma anche attraverso racconti che non si possono interrogare.",
    "recover": "Confronta Meleto con chi aveva parlato ai giudici quando erano ragazzi."
  },
  {
    "type": "C",
    "topic": "Il processo comincia prima che il giudice ascolti",
    "link": "opinione",
    "text": "Che cosa può documentare la statuetta del giovane con maschera?",
    "choices": [
      "La maschera effettivamente usata per interpretare Socrate nel 423 a.C.",
      "La presenza della maschera nella cultura teatrale greca anche in epoca successiva.",
      "Il volto di uno dei cittadini che votarono su Mitilene."
    ],
    "correct": 1,
    "why": "La data e la provenienza limitano le conclusioni possibili.",
    "recover": "Leggi data, luogo e soggetto nella didascalia."
  },
  {
    "type": "C",
    "topic": "Sulla Pnice, prima che si alzino le mani",
    "link": "democrazia",
    "text": "Per capire il decreto su Mitilene, perché confrontare chi vota e chi ne subisce gli effetti?",
    "choices": [
      "Gli abitanti di ogni città alleata partecipano al voto sulla Pnice.",
      "Chi vota e chi esegue il decreto sono sempre la stessa persona.",
      "La decisione dei cittadini ateniesi ricade anche su persone senza voce in quella votazione."
    ],
    "correct": 2,
    "why": "Un diritto politico locale può produrre conseguenze fuori dalla polis.",
    "recover": "Segui sulle carte la distanza fra l’assemblea e la popolazione colpita."
  }
];
