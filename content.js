/* =========================================================
   BEQUE QUEST — CONTENT
   Alle teksten, personen, keuzes en beques staan hier.
   De motor (kaart, tekenen, besturing, live) staat in index.html.
   ========================================================= */
const CONFIG = {
  title: 'BEQUE QUEST',
  hero: 'Martijn',        // naam van je broertje (zoals hij in tekst heet)
  question: 'Wie is de beste Martijn?', // grote tekst op het startscherm
  giftAt: 12,             // TIJDELIJK laag: zet op 20 als alle scènes erin zitten
  groupVote: true,        // na elke keuze: wat had de zaal gekozen?
  lokiColor: '#3b3542',   // vachtkleur Loki
  giftText: 'In de kist ligt een briefje met een code:',
  giftCode: '2909',       // groot in beeld als de kist opengaat (alleen bij Martijn)
};

/* Personen. map: in welke kamer (zonder map = buiten in het dorp). look: shirt/haar/broek. size: adult | kid | baby. kind: cat | sign | gift. photo: 'portraits/naam.png' = portret uit een foto (32x32)
   talk: regels van boven naar onder; de eerste waarvan 'if' klopt wordt gespeeld.
   Tekstregels: gewone tekst = persoon praat, '* ' = verteller, '> ' = de held praat.
   {choice:{...}} = keuze met 2 of 3 opties (A/B/C) met verborgen beques. {set:'vlag'} = onthoud dat iets gebeurd is.
   if:['vlag','!andere'] = alleen als vlag gezet is en andere niet.
   {quest:'tekst', type:'new'|'update'|'done'} = quest-melding + huidige quest bovenin.
   {beques:8, label:'...'} = beques als beloning (met onthulling).
   {input:{q:'vraag', key:'ullie'}} = vrij invoerveld; daarna is {ullie} in elke tekst het antwoord.
   {rename:{id:'zeger', key:'ullie'}} = persoon heet vanaf nu zoals het antwoord.
   kind:'wallet' = voorwerp (portemonnee). when:['vlag','!vlag'] = alleen zichtbaar als die vlaggen kloppen.
   kind:'door' + room = dichte deur van dat gebouw zolang 'when' klopt; lopen tegen de deur start zijn praat-regels.
   {follow:'myrthe'} = persoon loopt met je mee ({follow:null} stopt). {as:'myrthe', say:[...]} = die persoon zegt de regels.
   {goal:'min'} = cadeau gaat open bij de slechtste route als je iedereen hebt gesproken; {goal:'laag'} = dat getal min 3 (engine rekent beide uit de scènes). {doel} in tekst = dat aantal.
   kind:'wang' / kind:'buik' = Wangetje / Poik (wang of buik op pootjes). Namen staan onder elk poppetje.
   {scene:'mexico'|'skien'|'wielrennen'} = schermvullend filmpje.
   kind:'poster' = ophangplek aan de muur (map + x,y op een muurtegel). */
const PEOPLE = [
  {id:'loki', name:'Loki', kind:'cat', map:'thuis', x:5, y:3, dir:'down', talk:[
    {if:['loki_klaar'], do:['* Prrrrr... Loki ligt tevreden te spinnen.']},
    {if:['snoepjes'], do:['* Je schudt met de zak snoepjes.','MIAUW!','* Loki eet alles op in vier seconden.','* Hij kijkt je aan alsof je nog meer verstopt.','* De diva is tevreden. Voor nu.',
      {set:'loki_klaar'},{quest:'De diva is gevoerd!', type:'done', q:'loki'},{beques:5, label:'Diva Loki gevoerd'}]},
    {if:['loki_start'], do:['Mrrauw.','* Loki wijst met zijn hele lijf richting de winkel.']},
    {do:['Miauw.','* De diva heeft honger en wil snoepjes.',{set:'loki_start'},{quest:'Ga naar de winkel en haal snoepjes voor Loki', type:'new', q:'loki'}]},
  ]},
  {id:'urinoir', name:'', examine:true, kind:'urinoir', map:'thuis', x:0, y:6, talk:[{do:['* Eindelijk een urinoir thuis. Testosterongehalte van huis: +3']}]},
  /* Loki-quest: portemonnee vergeten, deur dicht, reservesleutel bij Myrthe. */
  {id:'portemonnee', name:'', kind:'wallet', map:'thuis', x:4, y:4, when:['loki_geen_geld','!portemonnee'], talk:[
    {do:['* Daar ligt je portemonnee. Gewoon op tafel.','> Natuurlijk.',{set:'portemonnee'},{quest:'Ga terug naar de winkel en koop snoepjes voor Loki', type:'update', q:'loki'}]},
  ]},
  {id:'voordeur', name:'', kind:'door', map:'dorp', room:'thuis', x:4, y:4, when:['loki_geen_geld','!loki_deur_open','!portemonnee'], talk:[
    {if:['myrthe_mee'], do:[{as:'myrthe', say:['Kijk eens. Reservesleutel.','* Myrthe doet de deur open.','Volgende keer gewoon je sleutels meenemen, hè.','> Ja ja.']},
      {follow:null},{set:'loki_deur_open'},{quest:'Pak je portemonnee van tafel', type:'update', q:'loki'}]},
    {if:['loki_buiten'], do:['* De deur zit nog steeds dicht.','> Myrthe heeft een reservesleutel.']},
    {do:['* Je duwt tegen de deur. Dicht.','* Je voelt in je zakken. Geen sleutels.','> ...mijn sleutels liggen binnen. Naast mijn portemonnee.','> Myrthe heeft een reservesleutel!',
      {set:'loki_buiten'},{quest:'Haal de reservesleutel bij Myrthe', type:'update', q:'loki'}]},
  ]},
  {id:'iris', name:'Iris', map:'thuis', x:2, y:5, dir:'down', look:{style:'lang',schouder:true,grin:true,smile:true,shirt:'#3d6aa8',hair:'#a37a52',brows:'#7a5636',skin:'#f0c4a4',pants:'#3a4a6a'}, talk:[
    {if:['iris_klaar','loki_klaar'], do:['Loki is eindelijk stil. Held van de dag!']},
    {if:['iris_klaar'], do:['Heb jij Loki al eten gegeven? Hij zit al een uur te zeuren.']},
    {do:['> Hoi Iris! Ik ga vanavond een niche bordspel met vrienden spelen.',
      'Ik heb je al gezegd dat ik vanavond moet werken.',
      '> Oepsie',
      {choice:{id:'iris', q:'* Iris moet vanavond werken en jij hebt al afgesproken. Wat doe je?', opt:[
        {label:'Lieve oogjes', beques:1, then:[
          {scene:'oogjes'},
          '* Iris kent je al lang genoeg dat lieve oogjes niet meer werken, maar je regelt een oppas. Slim!']},
        {label:'Troostknuffel', beques:3, then:[
          '* Troostknuffel werkt en je nodigt je vrienden bij jou thuis uit.']},
      ]}},
      {set:'iris_klaar'}]},
  ]},
  {id:'nathan', name:'Nathan', size:'kid', x:20, y:9, dir:'right', look:{face:'peuter',cheeks:'#e0484a',smile:true,shirt:'#3fae8a',hair:'#2b2018',pants:'#4a3a2a'}, talk:[
    {if:['poster_hung'], do:['Kijk ons eens snob zijn. Het Gooi is trots op ons.']},
    {if:['snob_quest'], do:['En? Zijn we al snob genoeg?']},
    {do:['Ik woon nu in het Gooi, maar we zijn nog niet snob genoeg.','Mag ik een Vespa?','> Ik verzin wel iets.',
      {set:'snob_quest'},{quest:'Koop art deco snob-items zodat je beter in het Gooi past', type:'new', q:'snob'}]},
  ]},
  /* Huisdieren van Bart & Myrthe (zonder quest) */
  {id:'kat_bm', name:'kieuueechqly', kind:'cat', color:'#1e1a22', map:'bart', x:1, y:7, dir:'down', talk:[{do:['Miauw.']}]},
  {id:'hond_bm', name:'Pi', kind:'dog', map:'bart', x:9, y:4, dir:'right', talk:[{do:['π']}]},
  {id:'bart', name:'Bart', map:'bart', x:5, y:5, dir:'down', look:{shirt:'#7f93a8',hair:'#6a4630',pants:'#334055',hoog:true,beard:'#9a4a2e',grin:true,eyes:'open',brows:'#5a3a26',skin:'#eab49a'}, talk:[
    {if:['bart_klaar'], do:['Alles prima hier. Echt prima.']},
    {do:['Ik ben heel makkelijk en ik vind alles prima.',
      '> Ik ook.',
      {choice:{id:'bart', q:'* Jullie hebben een competitie wie alles het meest prima vindt.', opt:[
        {label:'Je vindt A prima', beques:2, then:[
          '* Je past je aan en het is een goede poging...',
          '* ...maar Bart vond A meer prima dan jij.']},
        {label:'Je vindt B prima', beques:4, then:[
          '* Het maakt je niet veel uit welke je pakte.',
          '* Nog minder dan Bart.',
          '* Je wint!']},
      ]}},
      {set:'bart_klaar'}]},
  ]},
  {id:'myrthe', name:'Myrthe', map:'bart', x:11, y:4, dir:'down', look:{style:'lang',schouder:true,golf:true,muts:'#4a4a52',sjaal:'#cdb08c',knoop:true,lach:true,eyes:'open',eyecol:'#5a6a5e',shirt:'#a5643a',hair:'#b07a4c',brows:'#8a5a3a',skin:'#f6d2c0',pants:'#2f3b52'}, talk:[
    {if:['loki_buiten','!myrthe_mee','!loki_deur_open'], do:['> Myrthe, ik sta buitengesloten. Mijn sleutels liggen binnen.','Alweer?','> ...ja.','Kom maar. Ik heb nog een reservesleutel.',
      {follow:'myrthe'},{set:'myrthe_mee'},{quest:'Loop met Myrthe naar je huis', type:'update', q:'loki'}]},
    {if:['myrthe_klaar'], do:['Sst, Zeger slaapt bijna.']},
    {do:['* Je begint een discussie met Myrthe over merken gereedschap maar het escaleert in kennis etaleren hoe je het beste poeren kunt storten.',
      {choice:{id:'myrthe', q:'* Hoe de-escaleer je dit klus-kennis-etaleer-debat?', opt:[
        {label:'Myrthe foto van Nathan laten zien', beques:3, then:[
          '* Het is een foto van Nathan met een kerstmuts en rode wangetjes.',
          '* Zeger doet een kuchje, maar zelfs dat leidt Myrthe niet af van de liefheid.']},
        {label:'Myrthe foto van Loki laten zien', beques:1, then:[
          '* Net als je Loki wilt laten zien, hoest Zeger.',
          '* De volle aandacht is er niet bij, helaas.']},
      ]}},
      {set:'myrthe_klaar'}]},
  ]},
  {id:'zeger', name:'Zeger', size:'baby', map:'bart', x:12, y:4, dir:'down', look:{shirt:'#ffe08a',hair:'#e8c77a',pants:'#ffe08a'}, talk:[
    {if:['ullie_naam_bedacht','!ullie_nathan'], do:['> Zeger, ik heb een echte ullie naam voor je.','> Vanaf nu heet je {ullie}!',
      {rename:{id:'zeger',key:'ullie'}},'* Zeger heet vanaf nu {ullie}.',{set:'ullie_nathan'},
      {quest:'Ga terug naar Wangetje', type:'update', q:'ullie'}]},
    {if:['zeger_klaar'], do:['* Zeger zegt: "Brrr-bah!"','* Je weet niet zeker wat het betekent, maar het klinkt wijs.']},
    {do:['* Zeger heeft honger en begint te brullen.','BWAAAAAAH!',
      {choice:{id:'zeger', q:'* Zeger brult van de honger. Wat doe je?', opt:[
        {label:'Nathan-expertise: een goede fles melk', beques:2, then:[
          '* Je Nathan-expertise komt van pas en je geeft hem een goede fles melk.',
          '* Hij wil nog meer.',
          '* Myrthe vindt het zielig en geeft hem nog meer.']},
        {label:'Fluisteren: later krijg je appelmoes', beques:4, then:[
          '> (fluistert) Later krijg je appelmoes van mij.',
          '* Je ziet z\'n ogen glimmen.',
          '* Zeger fluistert terug: "Ook bij de chili?"']},
      ]}},
      {set:'zeger_klaar'}]},
  ]},
  {id:'nadesh', name:'Nadesh', map:'nadesh', x:2, y:5, dir:'down', look:{style:'lang',shirt:'#efe4cc',hair:'#dcbc82',pants:'#33354a',skin:'#f2c8a8',grin:true,schouder:true,eyes:'open',brows:'#a88a5a'}, talk:[
    {if:['!nadesh_intro'], do:['> ... Is het weer zover?','...','Hij vindt het zelf helemaal geweldig.','Hij is in zijn Duistere Plan Kelder, succes daar',
      {set:'nadesh_intro'},{quest:'Ga naar beneden, naar Joris', type:'update', q:'intro'}]},
    {if:['!joris_intro'], do:['Hij is in zijn Duistere Plan Kelder, succes daar']},
    {if:['nadesh_klaar'], do:['Succes met de rest van Hilversum!']},
    {do:['Viel het mee?',
      '> Mwa',
      '* Nadesh maakt het je niet moeilijk en geeft je gewoon 1 beque.',
      {set:'nadesh_klaar'},{beques:1, label:'Nadesh maakt het makkelijk'}]},
  ]},
  {id:'joris', name:'Joris', map:'kelder', x:8, y:5, dir:'down', look:{shirt:'#2f5fa8',hair:'#3a2a1e',pants:'#2a2a2a'}, talk:[
    {if:['!joris_intro'], do:['> Mijn ergste nachtmerrie. Jij hebt mij.',{scene:'duivel'},
      'Je hebt je lot zelf in de hand.',
      {choice:{id:'lucifer', q:'Geef je deze drie dingen toe?', lijst:['Joris is beter in alle spellen (waaronder Smash)','De pokemonkaarten zijn van Joris','Macchiatolepels zijn heel handig'], opt:[
        {label:'Je geeft dit eerlijk toe', beques:0, reveal:false, then:[
          {goal:'laag'},
          'Deze erkenning heeft lang geduurd, maar je eerlijkheid wordt beloond.',
          'Je hoeft maar {doel} beques te halen.']},
        {label:'Je blijft dit ontkennen tegen beter weten in', beques:0, reveal:false, then:[
          {goal:'min'},
          "Boontje komt om z'n loontje.",
          'Je moet {doel} beques halen.']},
      ]}},
      {set:'joris_intro'},{quest:'Je hebt Joris overleefd. Ga Hilversum verkennen!', type:'done', q:'intro'}]},
    {if:['snob_nodig','!snob_vergunning'], do:['> Hey lullo, hoe haal ik een snobvergunning?','Als snobexpert: waarom heb je die nodig?','> Ik wil art deco kunst kopen.','Oef. Hier is je snobvergunning.',
      {set:'snob_vergunning'},{quest:'Je hebt een snobvergunning ontvangen! Ga terug naar de Snobwinkel en koop een art deco poster.', type:'update', q:'snob'}]},
    {do:['Hé! Ik heb dit hele spel gemaakt.','Dus doe een beetje lief tegen me.']},
  ]},
  {id:'sofie', name:'Sofie', size:'kid', x:21, y:8, dir:'down', sway:true, look:{face:'peuter',lok:true,eyecol:'#5a6e82',cheeks:'#f08a8a',mondje:true,skin:'#f8d8c0',style:'lang',shirt:'#f29bc0',hair:'#d9b47a',pants:'#7a5ab0'}, talk:[
    {if:['sofie_klaar'], do:['mij. mij.','* Sofie wil alweer geschommeld worden.']},
    {do:['mij. mij.',
      {choice:{id:'sofie', q:'* Sofie zegt "mij" en wil duidelijk geschommeld worden. Wat doe je?', opt:[
        {label:'Je gaat de kleine diva braaf duwen', beques:0, then:[
          {choice:{id:'sofie_meah', q:'* Na drie kwartier wil je stoppen, maar diva Sofie zegt "meah". Wat doe je?', opt:[
            {label:'Je duwt haar nog drie kwartier', beques:4, then:[
              {scene:'funkel'},
              '* ACHIEVEMENT UNLOCKED: JE BENT SOFIES FUNKEL']},
            {label:'Je geeft haar verslagen alsnog het doosje rozijntjes', beques:1, then:[
              '* Zij wint.']},
          ]}}]},
        {label:'Je probeert haar af te kopen met een doosje rozijntjes', beques:2, then:[
          '* Sofie pakt het aan en eet ze allemaal op...',
          'mij. mij.',
          '* ...en wil daarna alsnog geschommeld worden.']},
      ]}},
      {set:'sofie_klaar'}]},
  ]},
  {id:'laure', name:'Laure', size:'kid', x:23, y:7, dir:'down', lift:4, look:{face:'peuter',krul:true,eyecol:'#4a3a32',cheeks:'#f09090',mondje:true,collar:true,skin:'#f6d6c0',style:'lang',shirt:'#7a6e62',hair:'#d8b47a',pants:'#4a8ad0'}, talk:[
    {if:['laure_klaar'], do:['* Laure geeft je een plakkerig handje.','* Je durft niet te vragen waarvan.']},
    {do:[
      {choice:{id:'laure', q:'* Laure zit op de glijbaan. Wat doe je?', opt:[
        {label:'Ondersteboven glijden, hoofd eerst', beques:3, then:[
          '* Je leert haar hoe ze ondersteboven kan glijden met hoofd eerst.',
          '* Gevaarlijk, maar daar ben je oom voor.']},
        {label:'Haar elke keer meteen naar boven tillen', beques:5, then:[
          '* Je tilt haar elke keer meteen naar boven als ze beneden is.',
          '* De shortcut wordt gewaardeerd door de luibeer.',
          '* Je voelt het vanavond in je rug.']},
      ]}},
      {set:'laure_klaar'}]},
  ]},
  {id:'papa', name:'Papa', x:7, y:10, dir:'left', look:{shirt:'#7fa89a',hair:'#d8d4cc',brows:'#e8e4dc',skin:'#f0bfa4',style:'kaal',age:true,smile:true,pants:'#3a3a4a'}, talk:[
    {if:['papa_klaar'], do:['Wanneer mag ik weer langskomen?']},
    {do:['* Je vader wil graag langskomen in Hilversum.',
      {choice:{id:'papa', q:'* Je vader wil langskomen in Hilversum. Wat ga je met hem doen?', opt:[
        {label:'Help mij in de tuin', beques:1, then:[
          '* Je hebt de werkzaamheden niet goed afgekaderd.',
          '* Bij de start moeten jullie eerst nog naar de Gamma.']},
        {label:'Iets leuks doen', beques:0, then:[
          {choice:{id:'papa_leuk', q:'* Iets leuks dus. Wat ga je met je vader doen?', opt:[
            {label:'Skiën', beques:2, then:[
              {scene:'skien'},
              '* The Cube hou je niet zomaar bij, je moet risico\'s nemen om hem bij te houden.',
              '* Gelukkig skiet hij tegen een kindje aan.']},
            {label:'Wielrennen', beques:1, then:[
              {scene:'wielrennen'},
              '* De aanschaf van een pedelec weegt niet op tegen de extra tijd tijdens zijn pensioen.',
              '* Je plakt wieltjes, maar je eet samen wel een grote punt appeltaart op een terras.']},
          ]}}]},
      ]}},
      {set:'papa_klaar'}]},
  ]},
  {id:'mama', name:'Mama', x:10, y:15, dir:'up', look:{style:'lang',shirt:'#c94f8a',hair:'#6a3a2a',pants:'#3a3a5a'}, talk:[
    {if:['mama_klaar'], do:['Pas goed op jezelf, hè.']},
    {do:[CONFIG.hero+', hoe gaat het nou écht met jou?',
      {choice:{id:'mama', q:'* Paniek. Hoe ga je haar afleiden?', opt:[
        {label:'Ga met mama op vakantie', beques:3, then:[
          {scene:'mexico'},
          '* Twee weken Mexico later is mama de vraag helemaal vergeten.',
          'Wat was het daar mooi hè!']},
        {label:'"Goed" en subtiel het gesprek omdraaien', beques:1, then:[
          '> Goed hoor! En hoe gaat het met jou, mam?',
          '* Je luistert aandachtig en stelt precies de juiste vragen.',
          '* Je bent ontsnapt. Maar ze heeft het heus wel door.']},
      ]}},
      {set:'mama_klaar'}]},
  ]},
  {id:'winkel', name:'Winkelier', map:'winkel', x:7, y:3, dir:'down', look:{shirt:'#3f7fd0',hair:'#6b4a2b',pants:'#2f3b52'}, talk:[
    {if:['snoepjes'], do:['Doe Loki de groeten!']},
    {if:['portemonnee'], do:['Daar ben je weer!','> Nu mét portemonnee.','* Je betaalt 2 euro 50 voor premium diva-snoepjes.',{set:'snoepjes'},{quest:'Geef de snoepjes aan Loki', type:'update', q:'loki'}]},
    {if:['loki_geen_geld'], do:['Ik leg de snoepjes wel even apart, hoor.']},
    {if:['loki_start'], do:['Welkom in de Soete Inval, wat kan ik voor je doen?','> Kattensnoepjes voor Loki, graag.','Dat is dan 2 euro 50.','* Je voelt in je zakken...','* Links: niks. Rechts: een oud bonnetje.','> ...mijn portemonnee ligt nog thuis.',
      {set:'loki_geen_geld'},{quest:'Haal je portemonnee thuis', type:'update', q:'loki'}]},
    {do:['Welkom in de Soete Inval, wat kan ik voor je doen?','* Je kijkt rond. Ze hebben alles. Behalve korting.']},
  ]},
  /* --- Snob-quest --- */
  {id:'snobverkoper', name:'Verkoper', map:'snob', x:7, y:3, dir:'down', look:{shirt:'#1f2a2a',hair:'#1e1612',pants:'#2a2a2a',brows:'#1e1612'}, talk:[
    {if:['poster_gekocht'], do:['Veel snobplezier ermee. Niet aan de muur prikken met punaises, alstublieft.']},
    {if:['snob_vergunning'], do:['> Ik heb nu een snobvergunning!','* De verkoper bestudeert de vergunning met een vergrootglas.','Uitstekend. Eén art deco poster, alstublieft.','* Je hebt een art deco poster gekocht!',{scene:'poster'},
      {set:'poster_gekocht'},{quest:'Hang de art deco poster op bij je thuis voor ultiem snobplezier', type:'update', q:'snob'}]},
    {if:['snob_nodig'], do:['Zonder snobvergunning geen art deco. Regels zijn regels.']},
    {if:['snob_quest'], do:['> Hallo, ik heb hier eerder macchiatolepels gekocht. Kan ik nu art deco items kopen?','Art deco is wel héél erg snob.','Macchiatolepels zijn juist voor niet-snobs.','Heb je een snobvergunning?','> Nee.',
      {set:'snob_nodig'},{quest:'Haal eerst je snobvergunning (praat met Joris)', type:'update', q:'snob'}]},
    {do:['Welkom in de Snobwinkel. Alleen voor kenners.']},
  ]},
  {id:'poster', name:'', kind:'poster', map:'thuis', x:14, y:1, talk:[
    {if:['poster_hung'], do:['* Ultiem snobplezier.']},
    {if:['poster_gekocht'], do:['* Je hangt de art deco poster op.','* Het huis is meteen 40% chiquer.',{set:'poster_hung'},
      {quest:'Ultiem snobplezier bereikt!', type:'done', q:'snob'},{beques:8, label:'Art deco poster opgehangen'}]},
    {do:['* Een lege plek aan de muur. Hier zou iets moois kunnen hangen.']},
  ]},
  {id:'bord', name:'', kind:'sign', x:7, y:5, talk:[{do:['* Hier wonen '+CONFIG.hero+', Iris en Nathan. En Loki. Vooral Loki.']}]},
  {id:'cadeau', kind:'gift', x:12, y:10, talk:[]},   // de kist met kettingen op het dorpsplein
  // Wangetje: een wang op pootjes. Poik: een buik op pootjes.
  {id:'wangetje', name:'Wangetje', kind:'wang', x:11, y:3, dir:'down', talk:[
    {if:['wang_lief'], do:['Wel lief.']},
    {if:['ullie_nathan'], do:['> Hoi Wangetje.','Wel lief.',{set:'wang_lief'},
      {quest:'Wangetje vindt je weer lief!', type:'done', q:'ullie'},{beques:6, label:'Wangetje is weer blij'}]},
    {if:['ullie_quest'], do:['Je bent nog steeds niet lief!']},
    {do:['> Hallo Wangetje.','Je bent niet lief!',{set:'ullie_quest'},
      {quest:'Ga naar Poik om uit te vogelen waarom je niet lief bent', type:'new', q:'ullie'}]},
  ]},
  {id:'poik', name:'Poik', kind:'buik', x:3, y:12, dir:'down', talk:[
    {if:['ullie_nathan'], do:['Pommetje poik! Ga maar gauw terug naar Wangetje.']},
    {if:['ullie_naam_bedacht'], do:['Pommetje poik! Ga het {ullie}... eh, Zeger vertellen!']},
    {if:['ullie_quest'], do:['Pommetje poik!','Wangetje is boos op je omdat Zeger nog geen echte ullie naam heeft.',
      {quest:'Bedenk een ullie naam voor Zeger', type:'update', q:'ullie'},
      {input:{q:'Welke ullie naam geef je Zeger?', key:'ullie'}},{set:'ullie_naam_bedacht'},
      {quest:'Ga naar Zeger bij Bart & Myrthe om hem zijn ullie naam te vertellen', type:'update', q:'ullie'}]},
    {do:['Pommetje poik!']},
  ]},
  /* Gigahamster: achtervolging. {chase:{secs, win, lose}} = je moet {secs} seconden wegblijven. */
  {id:'knaag', name:'Knaag', kind:'hamster', x:6, y:16, dir:'down', talk:[
    {if:['knaag_klaar'], do:['* Knaag knabbelt tevreden op een wortel.']},
    {do:['* Knaag kijkt je hongerig aan.','* EEN KNAAG ZIT ACHTER JE AAN. ONTWIJK HEM.',
      {chase:{secs:20,
        win:[{set:'knaag_klaar'},'* Je hebt de knaag succesvol ontweken als knaagmaster.',{beques:3, label:'Knaag ontweken'}],
        lose:[{set:'knaag_klaar'},'* Helaas, al is de Martijn nog zo snel, de knaag achterhaalt hem wel.',{beques:0, label:'Gepakt door de knaag'}]}}]},
  ]},
  /* Lielie: arm op pootjes. Quest: vind alle examines (alles met examine:true telt mee; engine houdt de teller bij). */
  {id:'lielie', name:'Lielie', kind:'arm', x:21, y:17, dir:'down', talk:[
    {if:['lielie_klaar'], do:['Joris is trots op je. Je hebt echt alles gelezen.']},
    {if:['lielie_alles'], do:['> Ik heb alles gevonden!','Echt alles? Ook de kleine tekstjes?','> Ja, alles.','Joris zal blij zijn.',
      {set:'lielie_klaar'},{quest:'Alle beschrijvingen gevonden!', type:'done', q:'lielie'},{beques:6, label:'Alle beschrijvingen gevonden'}]},
    {if:['lielie_quest'], do:['Je bent nog niet klaar. Joris heeft hier veel moeite in gestopt.']},
    {do:['Joris heeft hier veel moeite in gestopt.','Je moet wel alle tekstjes lezen.','* Vind alle dingen die je kunt bekijken.',
      {set:'lielie_quest'},{quest:'Vind alle beschrijvingen', type:'new', q:'lielie'}]},
  ]},
  {id:'stolie', name:'Stolie', kind:'arm', dir:'left', examine:true, x:20, y:17, talk:[{do:['* Is Stolie nou links of rechts?']}]},   // gespiegelde Lielie
  {id:'auto', name:'', examine:true, kind:'spot', at:[[5,5],[6,5]], talk:[{do:['> Wat een ambachtelijke oprit.']}]},   // rode auto op de oprit bij Martijns huis
  // Kelder van Joris: dingen die je kunt bekijken (kind:'spot' = onzichtbaar, at = tegels)
  {id:'wb_jeugd', name:'', examine:true, kind:'spot', map:'kelder', at:[[1,4],[2,4],[3,4]], talk:[
    {do:["* Hier hangen al je jeugdfoto's. Weird."]}]},
  {id:'wb_collage', name:'', examine:true, kind:'spot', map:'kelder', at:[[10,4],[11,4],[12,4]], talk:[
    {do:['* Alles wat je vroeger leuk vond is hier amateuristisch in een collage geplakt.','* Zelfs je Runescape account.']}]},
  {id:'pc_data', name:'', examine:true, kind:'spot', map:'kelder', at:[[1,2],[2,2],[12,6],[13,6],[1,7],[2,7]], talk:[
    {do:['* Iemand is hier aan het barrowen met een Halloween Mask op.','* Het mask komt je bekend voor...']}]},
  {id:'doc_dagboek', name:'', examine:true, kind:'spot', map:'kelder', at:[[8,2],[6,4],[1,6],[2,8]], talk:[
    {do:['* Hier liggen oude genante dagboekaantekeningen. Je slaat een pagina open.','* "Joris alleen beuken en kinnen."','* Wat zou dit betekenen?']}]},
  {id:'doc_pokemon', name:'', examine:true, kind:'spot', map:'kelder', at:[[9,8],[12,8],[13,8],[13,7]], talk:[
    {do:['* Hier liggen je pokemonkaarten. Je herkent ze meteen.','* Zie je wel!']}]},
];


const INTRO = [
  '* Het is een gewone dag in Hilversum.',
  '* Maar op het dorpsplein staat een kist... vol ijzeren kettingen.',
  '* Verzamel genoeg beques om het te openen.',
  '* Praat met iedereen. Sommige keuzes leveren beques op.',
  '* Hoeveel? Dat zie je pas achteraf.',
];
