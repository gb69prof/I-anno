const glossary = [
  [
    "Lega",
    "Insieme di città legate da accordi politici e militari."
  ],
  [
    "Egemonia",
    "Capacità di una città di guidarne e condizionarne altre."
  ],
  [
    "Lunghe Mura",
    "Fortificazioni che garantivano il collegamento fra Atene e il Pireo."
  ],
  [
    "Stratego",
    "Magistrato ateniese con compiti di comando militare."
  ],
  [
    "Oligarchia",
    "Governo nelle mani di un gruppo ristretto."
  ],
  [
    "Ellesponto",
    "Stretto oggi chiamato Dardanelli, lungo la via marittima verso il Mar Nero."
  ],
  [
    "Iloti",
    "Popolazioni dipendenti che lavoravano la terra sotto il dominio spartano."
  ]
];
const QUESTIONS = [
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "Quale lega guidava Atene prima del 431 a.C.?",
    "choices": [
      "La lega di Delo.",
      "La lega peloponnesiaca.",
      "La lega di Corinto."
    ],
    "correct": 0,
    "why": "Atene controllava la principale alleanza navale dell’Egeo.",
    "recover": "Abbina Atene ai contributi della lega di Delo e Sparta ai contingenti della lega peloponnesiaca."
  },
  {
    "type": "K",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "A quale alleanza apparteneva Corinto?",
    "choices": [
      "Alla coalizione dei diadochi.",
      "Alla lega peloponnesiaca.",
      "Alla lega di Delo."
    ],
    "correct": 1,
    "why": "Corinto era alleata di Sparta e aveva forti interessi marittimi.",
    "recover": "Ritrova Corinto sull’istmo. Un porto importante poteva appartenere anche al blocco guidato da Sparta."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale città ricevette l’appoggio di Atene contro Corinto?",
    "choices": [
      "Megara.",
      "Decelea.",
      "Corcira."
    ],
    "correct": 2,
    "why": "Atene intervenne a sostegno di Corcira nella crisi precedente alla guerra.",
    "recover": "Tieni distinti Corinto, città della lega spartana, e Corcira, isola che ottenne l’appoggio ateniese."
  },
  {
    "type": "K",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale anno segna l’apertura della guerra?",
    "choices": [
      "431 a.C.",
      "421 a.C.",
      "413 a.C."
    ],
    "correct": 0,
    "why": "L’attacco a Platea e l’invasione dell’Attica risalgono al 431.",
    "recover": "Metti in fila tre passaggi. Apertura nel 431, tregua nel 421, disastro siciliano nel 413."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Quale porto era collegato ad Atene dalle Lunghe Mura?",
    "choices": [
      "Egospotami.",
      "Il Pireo.",
      "Siracusa."
    ],
    "correct": 1,
    "why": "Le fortificazioni proteggevano il collegamento con il Pireo.",
    "recover": "Pensa al viaggio di un sacco di grano, dalla nave nel porto fino alle case ateniesi."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Chi sostenne la strategia di riparare gli abitanti entro le mura?",
    "choices": [
      "Lisandro.",
      "Archidamo.",
      "Pericle."
    ],
    "correct": 2,
    "why": "Pericle puntava sulla flotta e sulla protezione delle fortificazioni.",
    "recover": "Collega Pericle all’assemblea ateniese e Archidamo alle prime invasioni spartane."
  },
  {
    "type": "K",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Quale evento colpì Atene a partire dal 430 a.C.?",
    "choices": [
      "Una grave epidemia.",
      "L’occupazione di Decelea.",
      "La caduta di Siracusa."
    ],
    "correct": 0,
    "why": "L’epidemia si diffuse nella città dove si erano raccolti anche gli sfollati.",
    "recover": "Distingui la prima fase della guerra dalla spedizione in Sicilia, che iniziò più tardi."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Che cosa si stipulò nel 421 a.C.?",
    "choices": [
      "L’accordo fra Atene e Segesta per la grande spedizione.",
      "La pace di Nicia.",
      "La resa di Atene."
    ],
    "correct": 1,
    "why": "La pace di Nicia introdusse una tregua nel conflitto.",
    "recover": "Il 421 cade tra l’inizio del 431 e la partenza per la Sicilia nel 415."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale città fu il principale obiettivo ateniese in Sicilia?",
    "choices": [
      "Segesta.",
      "Corcira.",
      "Siracusa."
    ],
    "correct": 2,
    "why": "Siracusa resistette alla spedizione ateniese.",
    "recover": "Segesta chiese aiuto. Siracusa divenne il principale obiettivo dell’intervento."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale potenza fornì finanziamenti decisivi a Sparta nell’ultima fase?",
    "choices": [
      "L’impero persiano.",
      "Il regno macedone.",
      "La lega di Delo."
    ],
    "correct": 0,
    "why": "Il denaro persiano aiutò Sparta a pagare gli equipaggi.",
    "recover": "Per comprendere la fine della guerra segui le paghe dei rematori oltre ai movimenti degli eserciti."
  },
  {
    "type": "K",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Chi comandò la flotta spartana vincitrice a Egospotami?",
    "choices": [
      "Nicia.",
      "Lisandro.",
      "Pericle."
    ],
    "correct": 1,
    "why": "Lisandro sconfisse la flotta ateniese nel 405 a.C.",
    "recover": "Collega Lisandro all’Ellesponto e all’ultima fase navale della guerra."
  },
  {
    "type": "K",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Quale governo fu imposto ad Atene dopo la resa del 404?",
    "choices": [
      "Una monarchia affidata a Lisandro.",
      "La diarchia ereditaria degli Spartiati.",
      "Il regime oligarchico dei Trenta."
    ],
    "correct": 2,
    "why": "Con sostegno spartano i Trenta presero il potere ad Atene.",
    "recover": "Distingui il governo sostenuto da Sparta dalle istituzioni proprie della città di Sparta."
  },
  {
    "type": "C",
    "topic": "Il mondo precedente",
    "link": "prima",
    "text": "In che modo un contributo per la difesa diventava una leva di dominio?",
    "choices": [
      "Atene usava la flotta comune per impedire le defezioni.",
      "Gli alleati eleggevano i comandanti dell’esercito spartano.",
      "Le città trasferivano ogni anno la propria sede politica."
    ],
    "correct": 0,
    "why": "L’alleanza diventava coercitiva quando una polis non poteva più lasciarla.",
    "recover": "Prova a raccontare l’uscita dalla lega dal punto di vista della città che deve chiedere il permesso."
  },
  {
    "type": "C",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Quale formulazione esprime la causa profonda indicata da Tucidide?",
    "choices": [
      "Atene sostenne Corcira nella disputa con Corinto.",
      "La crescita di Atene alimentava il timore di Sparta.",
      "L’attacco tebano a Platea aprì le ostilità nel 431."
    ],
    "correct": 1,
    "why": "Tucidide separa il mutamento dei rapporti di forza dagli episodi che aprono la crisi.",
    "recover": "Le altre due affermazioni descrivono eventi. Chiediti che cosa rese così difficile risolverli localmente."
  },
  {
    "type": "C",
    "topic": "Le fratture",
    "link": "fratture",
    "text": "Perché Potidea poteva coinvolgere entrambe le alleanze?",
    "choices": [
      "Dipendeva dal Pireo ma sorgeva sull’isola di Sicilia.",
      "Era governata da Sparta ma ospitava il tesoro di Delo.",
      "Era legata a Corinto ma apparteneva alla lega ateniese."
    ],
    "correct": 2,
    "why": "La sovrapposizione di legami diversi poteva ampliare il conflitto.",
    "recover": "Scrivi Potidea al centro e traccia due collegamenti, uno per l’appartenenza politica e uno per i rapporti con Corinto."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Perché la devastazione dei campi non bastò a ottenere la resa ateniese?",
    "choices": [
      "Il grano poteva ancora arrivare attraverso il Pireo.",
      "Gli Ateniesi coltivavano soltanto all’interno delle mura.",
      "Sparta aveva rinunciato a invadere la campagna attica."
    ],
    "correct": 0,
    "why": "Mura e flotta consentivano di rifornire la città anche durante le invasioni.",
    "recover": "Disegna due percorsi per il cibo, campagna e porto. Quando il primo si interrompe, il secondo resta aperto."
  },
  {
    "type": "C",
    "topic": "Attori, gruppi e conflitti",
    "link": "attori",
    "text": "Che cosa mostrano le vicende delle famiglie contadine sfollate?",
    "choices": [
      "La sicurezza delle mura proteggeva anche i campi lontani.",
      "Una difesa efficace poteva imporre pesanti costi sociali.",
      "La perdita dei raccolti colpiva soltanto i comandanti."
    ],
    "correct": 1,
    "why": "Chi si rifugiava in città poteva perdere casa, raccolto e condizioni dignitose.",
    "recover": "Metti a confronto il bilancio della città, che resiste, e quello di una famiglia, che perde il proprio podere."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Come si spiega la fragilità della pace di Nicia?",
    "choices": [
      "Le due flotte erano state interamente distrutte in Sicilia.",
      "Il regime dei Trenta aveva già assunto il potere ad Atene.",
      "Interessi e richieste degli alleati restavano in conflitto."
    ],
    "correct": 2,
    "why": "La tregua del 421 lasciava aperti numerosi contrasti.",
    "recover": "Controlla la cronologia. Sicilia e Trenta vengono dopo la pace e non possono spiegarne la nascita."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Quale conseguenza ebbe la distanza fra il Pireo e Siracusa?",
    "choices": [
      "Rinforzare e rifornire la spedizione fu più impegnativo.",
      "Difendere la Sicilia divenne più facile per la flotta ateniese.",
      "Le Lunghe Mura protessero la traversata dei rifornimenti."
    ],
    "correct": 0,
    "why": "La flotta operava lontano dalle basi e i rinforzi dovevano attraversare il mare.",
    "recover": "Segui con il dito il tragitto fino alla Sicilia e confrontalo con quello breve tra Atene e il Pireo."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Che cosa cambiava per gli Ateniesi con un presidio spartano stabile a Decelea?",
    "choices": [
      "La flotta spartana perdeva il collegamento con la Persia.",
      "La pressione nemica sul territorio continuava nel tempo.",
      "Le navi ateniesi ottenevano un nuovo porto in Attica."
    ],
    "correct": 1,
    "why": "Un presidio permanente rendeva più difficile riprendere le attività in campagna.",
    "recover": "Distingui il passaggio stagionale di un esercito dall’occupazione prolungata di una posizione."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Perché il sostegno persiano modificò la guerra sul mare?",
    "choices": [
      "Sparta poté liberare automaticamente tutti gli alleati di Atene.",
      "Sparta poté sostituire le navi con contingenti di terra.",
      "Sparta poté sostenere nel tempo i costi degli equipaggi."
    ],
    "correct": 2,
    "why": "Una flotta doveva essere mantenuta e i suoi rematori pagati.",
    "recover": "Conta, oltre agli scafi, le persone che devono vivere e lavorare su ciascuna nave."
  },
  {
    "type": "C",
    "topic": "Il processo storico",
    "link": "processo",
    "text": "Perché Egospotami pesò tanto sulla sopravvivenza di Atene?",
    "choices": [
      "Senza la flotta divenne vulnerabile la via del grano.",
      "Senza la città di Siracusa nessun porto poteva aprire.",
      "Senza le miniere di Sparta Atene perse le proprie mura."
    ],
    "correct": 0,
    "why": "La perdita della flotta presso l’Ellesponto espose le rotte di rifornimento e rese possibile il blocco.",
    "recover": "Ripercorri il viaggio dal Mar Nero al Pireo. Individua il punto in cui la protezione navale venne meno."
  },
  {
    "type": "C",
    "topic": "Le fonti in dialogo",
    "link": "fonti",
    "text": "Quale conclusione permette la stele della giovane beota?",
    "choices": [
      "La famiglia della giovane appoggiava la politica di Pericle.",
      "Una comunità rappresentò e ricordò la perdita di una giovane.",
      "La giovane morì sicuramente nell’epidemia di Atene."
    ],
    "correct": 1,
    "why": "Una stele documenta una pratica funeraria. Qui non specifica la causa della morte.",
    "recover": "Controlla provenienza, datazione e informazione visibile prima di collegare un oggetto a un evento preciso."
  },
  {
    "type": "C",
    "topic": "Conseguenze e nuovo assetto",
    "link": "conseguenze",
    "text": "Che cosa dimostra il ritorno della democrazia nel 403?",
    "choices": [
      "La sconfitta militare ateniese nel 404 fu solo apparente.",
      "L’impero navale di Atene era già stato ricostituito.",
      "Gli effetti politici immediati della resa potevano cambiare."
    ],
    "correct": 2,
    "why": "Dopo i Trenta le istituzioni democratiche furono restaurate.",
    "recover": "Tieni distinti il governo interno di Atene e la sua posizione nei rapporti di forza fra le città."
  }
];
