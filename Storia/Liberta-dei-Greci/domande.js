const glossary = [
  [
    "Eleuthería",
    "Libertà. Può indicare la condizione personale di chi è libero o quella politica di una comunità che si governa."
  ],
  [
    "Polis",
    "Comunità politica greca con un territorio, istituzioni e culti condivisi."
  ],
  [
    "Nómos",
    "Legge o norma riconosciuta dalla comunità."
  ],
  [
    "Ekklesía",
    "Assemblea nella quale i cittadini ateniesi aventi diritto discutevano e votavano."
  ],
  [
    "Meteco",
    "Straniero libero residente in una polis come Atene, escluso dalla sua assemblea."
  ],
  [
    "Ilota",
    "Persona appartenente a una popolazione dipendente costretta a lavorare la terra sotto il dominio spartano."
  ],
  [
    "Oracolo",
    "Il responso attribuito a una divinità. Il termine indica anche il santuario cui ci si rivolgeva per ottenerlo."
  ],
  [
    "Pizia",
    "Sacerdotessa tramite la quale Apollo dava responsi nel santuario di Delfi."
  ],
  [
    "Tragedia",
    "Forma di teatro greco che attraverso azioni, dialoghi e canto del coro rappresenta conflitti e conseguenze delle scelte."
  ],
  [
    "Destino",
    "Nella vicenda di Achille, le sorti annunciate che fissano le conseguenze delle alternative disponibili."
  ]
];
const QUESTIONS = [
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale parola greca significa «libertà»?",
    "choices": [
      "Eleuthería.",
      "Ekklesía.",
      "Nómos."
    ],
    "correct": 0,
    "why": "Eleuthería è il termine con cui si può indicare la condizione di chi è libero.",
    "recover": "Ricorda un esempio per parola: libertà della polis, assemblea dei cittadini, legge comune."
  },
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "mondo",
    "text": "Chi rivela ad Achille le due sorti possibili?",
    "choices": [
      "La regina Ecuba.",
      "Sua madre Teti.",
      "La Pizia di Delfi."
    ],
    "correct": 1,
    "why": "Nel libro IX Achille riferisce la rivelazione della madre divina.",
    "recover": "Rileggi che cosa accadrebbe restando a Troia e che cosa tornando in patria."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Chi spiega a Serse il rapporto degli Spartani con la legge?",
    "choices": [
      "Adimanto.",
      "Temistocle.",
      "Demarato."
    ],
    "correct": 2,
    "why": "Demarato è l’esule spartano al quale Erodoto attribuisce questa spiegazione.",
    "recover": "Collega ciascuna voce alla situazione: Demarato parla con Serse, Temistocle discute con gli alleati."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Chi poteva votare nell’assemblea di Atene?",
    "choices": [
      "I cittadini maschi adulti.",
      "Tutti gli abitanti liberi adulti.",
      "Tutti gli uomini residenti adulti."
    ],
    "correct": 0,
    "why": "Il voto dipendeva dallo status di cittadino, oltre che dal sesso e dall’età.",
    "recover": "Confronta un cittadino con un meteco: potevano entrambi essere uomini adulti liberi e avere diritti politici diversi."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Come si chiamava uno straniero libero residente ad Atene?",
    "choices": [
      "Ilota.",
      "Meteco.",
      "Satrapo."
    ],
    "correct": 1,
    "why": "Il meteco viveva nella polis senza possedere i diritti politici del cittadino.",
    "recover": "Nascita, residenza e cittadinanza indicavano condizioni differenti. L’ilota apparteneva invece al mondo spartano."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Qual era il santuario del responso sul muro di legno?",
    "choices": [
      "Il santuario di Atena sull’Acropoli.",
      "Il santuario di Zeus a Olimpia.",
      "Il santuario di Apollo a Delfi."
    ],
    "correct": 2,
    "why": "I delegati ateniesi interrogarono Apollo a Delfi.",
    "recover": "Segui il viaggio sulla carta: la consultazione avvenne a Delfi e il confronto sulla risposta si svolse ad Atene."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Chi pronunciava il responso di Apollo a Delfi?",
    "choices": [
      "La Pizia.",
      "Il coro tragico.",
      "Lo stratego."
    ],
    "correct": 0,
    "why": "Pizia era il nome della sacerdotessa che dava voce all’oracolo.",
    "recover": "Distingui chi pronuncia le parole sacre da chi le riporta in città e da chi le interpreta."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Che cosa fecero i delegati dopo il primo responso?",
    "choices": [
      "Rientrarono per chiedere subito la resa.",
      "Tornarono come supplici a interrogare il dio.",
      "Chiesero a Serse di interpretare le parole."
    ],
    "correct": 1,
    "why": "Gli inviati si presentarono di nuovo, portando rami da supplici.",
    "recover": "Il muro di legno compare nella seconda risposta. Ricostruisci il passaggio tra le due consultazioni."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Quale aggettivo riferito a Salamina pesò nell’argomento di Temistocle?",
    "choices": [
      "Deserta.",
      "Inviolata.",
      "Divina."
    ],
    "correct": 2,
    "why": "Temistocle si chiese perché il dio scegliesse un appellativo favorevole.",
    "recover": "Il verso annuncia dei morti senza identificarli. Considera come l’aggettivo orienti la lettura del resto del verso."
  },
  {
    "type": "K",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "In quale tragedia Atossa interroga il coro sugli Ateniesi?",
    "choices": [
      "Nei Persiani di Eschilo.",
      "Nell’Ecuba di Euripide.",
      "Nell’Antigone di Sofocle."
    ],
    "correct": 0,
    "why": "Eschilo ambienta il dramma nella corte persiana.",
    "recover": "Abbina la regina persiana al 472 a.C. ed Ecuba alla vicenda dei prigionieri troiani."
  },
  {
    "type": "K",
    "topic": "Conseguenze e nuovo assetto",
    "link": "filosofia",
    "text": "In quale opera Platone presenta la difesa di Socrate?",
    "choices": [
      "Nella Politica.",
      "Nell’Apologia di Socrate.",
      "Nelle Storie."
    ],
    "correct": 1,
    "why": "L’Apologia ricostruisce la difesa di Socrate davanti ai giudici.",
    "recover": "Assegna una voce a ogni opera: Platone per la difesa, Aristotele per la Politica, Erodoto per le Storie."
  },
  {
    "type": "K",
    "topic": "Conseguenze e nuovo assetto",
    "link": "filosofia",
    "text": "Quale autore distingue due aspirazioni democratiche alla libertà?",
    "choices": [
      "Eschilo.",
      "Erodoto.",
      "Aristotele."
    ],
    "correct": 2,
    "why": "Aristotele le esamina nella Politica.",
    "recover": "Scrivi una frase per ciascuna: ricoprire il governo a turno e scegliere come vivere."
  },
  {
    "type": "C",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Un Greco della Ionia serve sulle navi persiane. Come lo spieghi?",
    "choices": [
      "Lingua greca e dipendenza politica potevano coesistere.",
      "Servire il re attribuiva automaticamente la cittadinanza ateniese.",
      "Vivere sulla costa asiatica impediva di conoscere la lingua greca."
    ],
    "correct": 0,
    "why": "Una comunità greca poteva rientrare nei territori del re.",
    "recover": "Colloca la Ionia sulla sponda asiatica e distingui appartenenza culturale e autorità politica."
  },
  {
    "type": "C",
    "topic": "Il mondo precedente",
    "link": "mondo",
    "text": "Perché la rivelazione di Teti lascia spazio a una scelta?",
    "choices": [
      "Teti promette lunga vita e gloria qualunque cosa egli faccia.",
      "Achille conosce il prezzo delle due vite possibili.",
      "Achille può cambiare a piacere le condizioni poste dalla dea."
    ],
    "correct": 1,
    "why": "Le conseguenze annunciate danno peso alla sua decisione.",
    "recover": "Metti in due colonne ciò che Achille desidera e ciò che perderebbe in ciascuna scelta."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Come può uno spartiate dirsi libero mentre obbedisce?",
    "choices": [
      "Considera ogni ordine spartano una scelta personale facoltativa.",
      "Ritiene che la legge garantisca a tutti gli abitanti il voto.",
      "Riconosce l’autorità della legge comune della città."
    ],
    "correct": 2,
    "why": "Demarato individua nel nómos l’autorità che vincola gli Spartiati.",
    "recover": "Riprendi il paragone con Serse e chiediti chi abbia titolo a chiedere obbedienza."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Una donna ateniese libera deve lasciare la casa per un voto al quale non partecipa. Che cosa emerge?",
    "choices": [
      "La libertà personale poteva coesistere con l’esclusione politica.",
      "L’assenza di voto rendeva identica la sua condizione a quella di una schiava.",
      "La decisione dell’assemblea valeva solo per le famiglie dei votanti."
    ],
    "correct": 0,
    "why": "Gli effetti di una scelta collettiva raggiungevano anche chi era escluso dal voto.",
    "recover": "Distingui tre domande: chi decide, chi è soggetto a un padrone e chi sopporta le conseguenze."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Due ascoltatori identificano il legno con le navi. Su che cosa possono ancora dissentire?",
    "choices": [
      "Sul luogo in cui gli Ateniesi avevano ascoltato la Pizia.",
      "Sul partire per stabilirsi altrove oppure combattere per tornare.",
      "Sul materiale impiegato per costruire gli scafi ateniesi."
    ],
    "correct": 1,
    "why": "Comprendere il riferimento alle navi lascia aperto il loro uso.",
    "recover": "Passa dal significato di una parola alle conseguenze di una proposta per le famiglie e per la polis."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Come valuteresti la proposta di Temistocle prima della battaglia?",
    "choices": [
      "Userei la successiva vittoria come prova già nota agli ascoltatori.",
      "Darei per dimostrata l’interpretazione perché sostenuta da uno stratego.",
      "Confronterei il verso su Salamina, la flotta disponibile e i rischi."
    ],
    "correct": 2,
    "why": "Gli Ateniesi dovevano ragionare con gli indizi accessibili in quel momento.",
    "recover": "Separa in due elenchi ciò che si sapeva prima e ciò che Erodoto conosceva quando scriveva."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "Creso sente che cadrà «un grande impero». Quale passaggio dipende da lui?",
    "choices": [
      "Attribuisce al nemico l’impero che il responso lascia indeterminato.",
      "Riconosce nel responso il nome esplicito della propria capitale.",
      "Deduce dal responso che entrambi gli imperi si ritireranno."
    ],
    "correct": 0,
    "why": "Il desiderio di vincere orienta il significato che Creso attribuisce alla previsione.",
    "recover": "Aggiungi prima «mio», poi «suo» alla parola impero: osserva come cambia il consiglio che ne trarresti."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "oracolo",
    "text": "In quale senso Salamina poté contribuire a «salvare Atene»?",
    "choices": [
      "Impedì che i Persiani entrassero nell’abitato per la prima volta.",
      "Consentì di difendere la comunità anche dopo la presa dell’abitato.",
      "Restituì le case intatte alle famiglie nel momento della battaglia."
    ],
    "correct": 1,
    "why": "Gli edifici avevano già subito distruzioni mentre continuava a esistere una comunità capace di decidere.",
    "recover": "Apri l’esito del confronto e rimetti in ordine evacuazione, incendio dei santuari e battaglia navale."
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Perché Ecuba può cogliere un limite del potere di Agamennone?",
    "choices": [
      "Possiede per legge il diritto di revocare gli ordini del re.",
      "Condivide con Agamennone il comando dell’esercito vincitore.",
      "Osserva che il re teme il giudizio di chi lo segue."
    ],
    "correct": 2,
    "why": "Il potere militare del re convive con una dipendenza dall’opinione altrui.",
    "recover": "Racconta per una volta la scena dal posto della prigioniera. Quale esitazione rende visibile questa dipendenza?"
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Che cosa documenta direttamente la scena di Atossa nei Persiani?",
    "choices": [
      "Una rappresentazione ateniese della corte persiana per il teatro.",
      "Una trascrizione delle parole pronunciate dalla regina in Persia.",
      "Una dichiarazione votata insieme dall’assemblea di tutte le poleis."
    ],
    "correct": 0,
    "why": "A scrivere le parole della regina è un autore ateniese.",
    "recover": "Per interpretare una battuta distingui chi parla sulla scena, chi ha scritto il testo e chi lo ascolta."
  },
  {
    "type": "C",
    "topic": "Conseguenze e nuovo assetto",
    "link": "filosofia",
    "text": "Perché Socrate immagina di rifiutare un’assoluzione condizionata?",
    "choices": [
      "Ritiene che i giudici gli abbiano già riconosciuto una carica sacra.",
      "Vede nella ricerca filosofica un dovere verso il dio.",
      "Si aspetta che il voto dei giudici venga annullato dall’assemblea."
    ],
    "correct": 1,
    "why": "Per Socrate tacere per salvarsi significherebbe abbandonare il suo compito.",
    "recover": "Rileggi l’offerta ipotetica nell’Apologia. Individua il bene che Socrate perderebbe accettandola."
  },
  {
    "type": "C",
    "topic": "Conseguenze e nuovo assetto",
    "link": "filosofia",
    "text": "Un cittadino vota regolarmente ma vive sotto una decisione che ha avversato. Quale distinzione aiuta?",
    "choices": [
      "Essere in minoranza e perdere ogni diritto di cittadinanza coincidono.",
      "Obbedire alla maggioranza e aver condiviso il suo giudizio sono la stessa cosa.",
      "Partecipare al governo e vivere come si desidera possono entrare in tensione."
    ],
    "correct": 2,
    "why": "Aristotele distingue la partecipazione al potere dal modo in cui si desidera vivere.",
    "recover": "Immagina lo stesso cittadino prima del voto e il giorno dopo. Quale libertà ha potuto esercitare in ciascun momento?"
  }
];
