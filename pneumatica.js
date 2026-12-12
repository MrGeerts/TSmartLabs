/* TSmartLabs · Module 20 · opgebouwd volgens Pneumatiek-Basis */
'use strict';
(()=>{
  const KEY='tsm-ep20-progress-v1';
  const MAIN_KEY='tsm-voltlab-v2-modules';
  const $=selector=>document.querySelector(selector);
  let progress={};
  try{progress=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(_){progress={}}
  const PROGRESS_REVISION='m20-festo-exercises-08';
  let current=0;
  if(progress.revision!==PROGRESS_REVISION){
    const savedCurrent=Number.isInteger(progress.current)?progress.current:0;
    delete progress['7'];delete progress['8'];delete progress['9'];
    progress.current=savedCurrent;
    progress.revision=PROGRESS_REVISION;
  }
  let toastTimer;

  const figure=(file,alt,caption,classes='')=>`<figure class="m20-source-figure ${classes}"><img src="assets/m20/course/${file}" alt="${alt}" loading="lazy" decoding="async"><figcaption><span>${caption}</span></figcaption></figure>`;
  const addedFigure=(file,alt,caption,classes='wide')=>`<figure class="m20-source-figure ${classes} m20-added-figure"><img src="assets/m20/course/${file}" alt="${alt}" loading="lazy" decoding="async"><figcaption><span>${caption}</span></figcaption></figure>`;
  const linkedFigure=(file,alt,caption,href,pdfTab,linkLabel,classes='')=>`<a class="m20-figure-link" href="${href}" target="_blank" rel="noopener noreferrer" data-pdf-tab="${pdfTab}" aria-label="${linkLabel}" title="${linkLabel}">${figure(file,alt,caption,classes)}</a>`;
  const figures=(...items)=>`<div class="m20-source-figures">${items.join('')}</div>`;
  const PDF_READER_DOCS={
    of:{filename:'OF.pdf',file:'assets/m20/course/of-wisselventiel.pdf?v=m20-compressed-v1',label:'OF.pdf · pagina’s 25–27',description:'Aanvullende uitleg, schakeling en waarheidstabel over de OF-functie.',tabId:'m20ReaderTabOf',pages:[
      {src:'assets/m20/course/pdf-pages/of-page-25.png',page:'PDF p. 25',alt:'Uitleg en pneumatisch schema van de OF-schakeling met twee bedieningsventielen.'},
      {src:'assets/m20/course/pdf-pages/of-page-26.png',page:'PDF p. 26',alt:'Wisselventiel met symbool en correcte OF-schakeling.'},
      {src:'assets/m20/course/pdf-pages/of-page-27.png',page:'PDF p. 27',alt:'Testopdrachten en waarheidstabel voor de OF-functie.'}
    ]},
    en:{filename:'EN-2.pdf',file:'assets/m20/course/en-aanvulling.pdf?v=m20-compressed-v1',label:'EN-2.pdf · pagina’s 22, 23 en 28',description:'Uitleg over het tweedrukventiel en de EN-functie, met een waarheidstabel en een gecombineerd EN/OF-schema.',tabId:'m20ReaderTabEn',pages:[
      {src:'assets/m20/course/pdf-pages/en-page-22.png',page:'PDF p. 22',alt:'Uitleg over het tweedrukventiel (EN-functie), met symbool en een schakeling met twee 3/2-ventielen.'},
      {src:'assets/m20/course/pdf-pages/en-page-23.png',page:'PDF p. 23',alt:'Waarheidstabel voor de EN-schakeling met twee bedieningsventielen en een enkelwerkende cilinder.'},
      {src:'assets/m20/course/pdf-pages/en-page-28.png',page:'PDF p. 28',alt:'Schema en waarheidstabel waarin een EN-schakeling met een OF-schakeling wordt gecombineerd.'}
    ]},
    festo:{filename:'Festo Oefeningen Schema en uitleg.pdf',file:'assets/m20/course/festo-oefeningen-schema-en-uitleg.pdf?v=m20-compressed-v1',label:'Festo-oefenbundel · 66 pagina’s',description:'De volledige bundel verschijnt hier als paginaoverzicht. Download de PDF voor de originele bundel.',tabId:'m20ReaderTabFesto',pages:Array.from({length:66},(_,index)=>({src:`assets/m20/course/festo-pages/festo-page-${String(index+1).padStart(3,'0')}.webp`,page:`PDF p. ${index+1}`,alt:`Pagina ${index+1} van de Festo-oefenbundel.`}))}
  };
  const answer=(question,body)=>`<details class="m20-answer"><summary>${question}</summary><div class="m20-answer-body">${body}</div></details>`;
  const callout=(title,text,kind='')=>`<div class="m20-callout ${kind}"><span class="m20-callout-mark">${kind==='warning'?'!':'i'}</span><div><b>${title}</b><br>${text}</div></div>`;
  const source=(text)=>`<div class="m20-source-note"><b>Bron en afbakening:</b> ${text}</div>`;
  const FESTO_QUIZ=[
    {question:'Welk ventiel past bij een enkelwerkende cilinder die je met een drukknop bedient?',options:['Een 2/2-ventiel','Een monostabiel 3/2-ventiel, normaal gesloten','Een bistabiel 5/2-ventiel'],answer:1,explanation:'Een 3/2-ventiel heeft toevoer, werkpoort en ontluchting. De monostabiele uitvoering keert na loslaten terug naar rust.'},
    {question:'Welke poorten verbinden een 5/2-ventiel met een dubbelwerkende cilinder?',options:['Poorten 2 en 4','Poorten 1 en 3','Stuurpoorten 12 en 14'],answer:0,explanation:'Poorten 2 en 4 zijn de werkpoorten voor de twee cilinderkamers.'},
    {question:'Wat gebeurt er in het cursusvoorbeeld wanneer stuurpoort 14 wordt bediend?',options:['Poort 1 verbindt met 4; poort 2 ontlucht via 3','Poort 1 verbindt met 2; poort 4 ontlucht via 5','Poort 1 wordt afgesloten en beide cilinderpoorten ontluchten'],answer:0,explanation:'Bij stuurpoort 14 ontstaat verbinding 1 → 4 en ontlucht poort 2 via poort 3.'},
    {question:'Welke lucht wordt bij meter-out geregeld?',options:['De lucht die de cilinder binnenstroomt','De lucht die de cilinder verlaat','De elektrische stroom naar de ventielspoel'],answer:1,explanation:'Meter-out smoort de uitstromende lucht uit de cilinder.'},
    {question:'Wat betekent het signaal b1?',options:['Cilinder B is ingeschoven','Cilinder B is uitgeschoven','Ventiel B is spanningsloos'],answer:1,explanation:'b1 meldt dat cilinder B de uitgeschoven eindstand heeft bereikt.'},
    {question:'Wat doe je vóór je het afsluitventiel van de perslucht opent?',options:['Controleren of alle leidingen correct zijn aangesloten','De druk verhogen tot 6 bar','De cilinder met de hand naar buiten trekken'],answer:0,explanation:'De Festo-bundel vraagt om de aansluitingen te controleren voordat het systeem onder druk wordt gezet.'}
  ];
  const festoQuiz=()=>`<div class="m20-quiz" data-m20-quiz><div class="m20-quiz-head"><div><span class="m20-card-label">KENNISTEST · PNEUMATICA</span><h4>Kies het beste antwoord</h4></div><b data-m20-quiz-score aria-live="polite">0 / ${FESTO_QUIZ.length} juist</b></div>${FESTO_QUIZ.map((question,index)=>`<article class="m20-quiz-question" data-m20-question data-m20-question-index="${index}"><h4>${index+1}. ${question.question}</h4><div class="m20-quiz-answers" role="group" aria-label="Antwoordopties voor vraag ${index+1}">${question.options.map((option,choice)=>`<button type="button" data-m20-choice="${choice}">${option}</button>`).join('')}</div><p class="m20-quiz-feedback" data-m20-feedback aria-live="polite"></p></article>`).join('')}<button type="button" class="m20-quiz-reset" data-m20-quiz-reset>Opnieuw oefenen</button></div>`;

  const PARTS=[
    {title:'1 · Inleiding pneumatiek',range:'PDF pp. 3–10',chapters:[0]},
    {title:'2 · Componenten',range:'PDF pp. 11–52',chapters:[1,2,3,4]},
    {title:'3 · Elektro-pneumatiek',range:'PDF pp. 54–67',chapters:[5,6]},
    {title:'4 · Het schema',range:'Festo-oefenbundel · 66 pp.',chapters:[7]}
  ];

  const CHAPTERS=[
    {
      title:'Inleiding pneumatiek',topic:'DEEL 1 · BASIS',lead:'Pneumatiek gebruikt samengeperste lucht om energie over te dragen en arbeid te leveren. De cursus start bij de compressor, de energieomzetting en herkenbare toepassingen.',
      html:`
        <h3>1.1 Wat betekent pneumatiek?</h3>
        <div class="m20-copy"><p><strong>Pneumatiek</strong> is de techniek van samengeperste gassen. In deze cursus gebruiken we vooral de term <strong>persluchttechniek</strong>: lucht wordt samengeperst, vervoerd en op het juiste moment naar een aandrijving geleid. De druk bevat energie; wanneer perslucht die energie afgeeft, kan ze arbeid leveren.</p><p><strong>Mechaniseren</strong> betekent menselijke arbeid laten uitvoeren door een machine. <strong>Automatiseren</strong> voegt daar een besturing aan toe: de machine voert stappen automatisch uit.</p></div>
        ${figures(
          figure('intro-compressor.jpg','Compressor met persluchttank.','Compressor: de start van de persluchtketen.'),
          figure('intro-energy-conversion.jpg','Energieomzetting van elektromotor via compressor en luchttank naar een pneumatische cilinder.','Omzetting van elektrische naar mechanische, pneumatische en opnieuw mechanische energie.','wide')
        )}
        <h3>1.2 Voordelen en aandachtspunten</h3>
        <div class="m20-cards">
          <article class="m20-card good"><span class="m20-card-label">VOORDEEL</span><h4>Compact en robuust</h4><p>Cilinders en ventielen kunnen eenvoudige, herhaalbare bewegingen uitvoeren en zijn vaak compact in te bouwen.</p></article>
          <article class="m20-card good"><span class="m20-card-label">VOORDEEL</span><h4>Lucht is beschikbaar</h4><p>Na gebruik kan de lucht naar de omgeving worden afgevoerd; een retourleiding is meestal niet nodig.</p></article>
          <article class="m20-card good"><span class="m20-card-label">VOORDEEL</span><h4>Energie kan worden opgeslagen</h4><p>Een persluchtreservoir helpt om vraagpieken op te vangen. Het vervangt geen veilige afsluit- en ontluchtprocedure.</p></article>
          <article class="m20-card caution"><span class="m20-card-label">AANDACHTSPUNT</span><h4>Perslucht maken kost energie</h4><p>Comprimeren en verdelen kost energie. Lekkages verhogen het verbruik.</p></article>
          <article class="m20-card caution"><span class="m20-card-label">AANDACHTSPUNT</span><h4>Lucht is samendrukbaar</h4><p>Daardoor is heel nauwkeurig positioneren met een eenvoudige cilinder moeilijker.</p></article>
          <article class="m20-card caution"><span class="m20-card-label">AANDACHTSPUNT</span><h4>Geluid en vocht</h4><p>Uitblaaslucht kan lawaai maken; vocht en vuil vragen om geschikte luchtverzorging.</p></article>
        </div>
        <h3>1.3 Drukklassen en toepassingen</h3>
        <div class="m20-copy"><p>De cursus geeft een grove indeling in lage, middelhoge en hoge druk. De genoemde waarden zijn voorbeelden uit het lesmateriaal, <strong>geen insteladvies</strong> voor een werkbank of toestel. Gebruik uitsluitend de druk die op het materiaal en in de instructies staat.</p></div>
        ${figures(
          figure('intro-pressure-ranges.jpg','Drie voorbeelden van persluchttoepassingen bij lage, middelhoge en hoge druk.','Lage druk bij besturingen, middeldruk bij vrachtwagenbanden en hoge druk bij het blazen van PET-flessen.'),
          figure('intro-applications.jpg','Pneumatisch gereedschap en roterende aandrijvingen.','Voorbeelden: slagmoersleutel, draaicilinder en schuurmachine.')
        )}
        <div class="m20-feature-grid">
          <div class="m20-feature"><span class="m20-feature-index">A</span><div><b>Vasthouden en klemmen</b><p>Een cilinder kan een werkstuk positioneren of klemmen.</p></div></div>
          <div class="m20-feature"><span class="m20-feature-index">B</span><div><b>Transport en bewerking</b><p>De cursus toont onder meer pneumatisch transport, blazen, sproeien en stralen.</p></div></div>
          <div class="m20-feature"><span class="m20-feature-index">C</span><div><b>Lineaire of roterende beweging</b><p>Cilinders en persluchtgereedschap zetten perslucht om in beweging.</p></div></div>
          <div class="m20-feature"><span class="m20-feature-index">D</span><div><b>Meet- en regeltechniek</b><p>Ook in industriële meet- en regeltoepassingen komt pneumatiek voor.</p></div></div>
        </div>
        ${callout('Veiligheidsnuance','De cursus noemt toepassingen in vochtige en explosiegevaarlijke omgevingen. Dat betekent niet dat elk pneumatisch of elektro-pneumatisch toestel daar veilig is: componentkeuze, certificering en risicoanalyse blijven noodzakelijk.','warning')}
        ${answer('Controleer jezelf: welke energie levert uiteindelijk de kracht op de zuiger?','<p><strong>Perslucht.</strong> De compressor maakt de perslucht; een ventiel leidt die naar de cilinder. De elektrische installatie kan de besturing verzorgen, maar is niet de werkkracht van deze aandrijving.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 1, PDF pp. 3–10. De drukklassen zijn overgenomen als cursusvoorbeelden; gebruik voor praktijkinstellingen altijd de machinegegevens.'
    },
    {
      title:'Cilinders: bouw en werking',topic:'DEEL 2 · COMPONENTEN',lead:'Een cilinder zet perslucht om in een rechte beweging. Begin met het verschil tussen enkelwerkend en dubbelwerkend; daarna bekijk je de constructie en de eindstandbuffering.',
      html:`
        <h3>2.1 Persluchtcilinders</h3>
        <h4>Enkelwerkende cilinder</h4>
        <div class="m20-copy"><p>Een enkelwerkende cilinder wordt aan <strong>één zijde</strong> met perslucht aangedreven en heeft gewoonlijk één luchtaansluiting. De perslucht veroorzaakt de werkslag; een ingebouwde veer of een uitwendige kracht brengt de zuiger terug. Bij een <strong>drukcilinder</strong> duwt de perslucht de stang uit; bij een <strong>trekcilinder</strong> veroorzaakt ze de ingaande slag.</p></div>
        ${figures(
          figure('cylinder-single-acting-types.jpg','Twee voorbeelden van enkelwerkende cilinders.','Voorbeelden van enkelwerkende cilinders.'),
          figure('cylinder-return-options.png','Drie cilindersymbolen die tonen hoe een enkelwerkende cilinder terugkeert: door een uitwendige kracht of een veer.','Terugkeer door een uitwendige kracht of door een veer.'),
          figure('cylinder-single-acting-cutaway.jpg','Doorsnede van een enkelwerkende drukcilinder met retourveer en bijbehorend symbool.','In de doorsnede zie je de persluchtzijde, zuiger, stang en retourveer.','wide'),
          addedFigure('cylinder-single-acting-states.png','Twee standen van de cilinder: 1A1 = 0 wanneer niet bediend en 1A1 = 1 wanneer bediend.','1A1 = 0 (niet bediend) en 1A1 = 1 (bediend).')
        )}
        <h4>Dubbelwerkende cilinder</h4>
        <div class="m20-copy"><p>Een dubbelwerkende cilinder heeft <strong>twee luchtaansluitingen</strong>. Perslucht op de bodem-/zuigerzijde duwt de stang uit; voor de ingaande slag wordt de stangzijde belucht en de andere zijde ontlucht. Zo levert perslucht in beide richtingen kracht. De kracht hangt in eerste benadering samen met <strong>druk × werkzaam zuigeroppervlak</strong>; aan de stangzijde is het oppervlak kleiner.</p></div>
        ${figure('cylinder-double-acting-symbol.png','Dubbelwerkende cilinder naast het bijbehorende pneumatische symbool.','Dubbelwerkende cilinder met bijbehorend symbool.','wide')}
        ${figure('cylinder-double-acting-working.jpg','Beluchting en ontluchting aan beide zijden van een dubbelwerkende cilinder tijdens de uitgaande en ingaande slag.','Twee kamers, twee slangen: het ventiel wisselt welke kamer wordt belucht en welke ontlucht.','wide')}
        <h3>2.2 Constructie en eindstand</h3>
        <div class="m20-copy"><p>In de constructietekening herken je onder meer de cilinderbuis, bodem- en lagerdeksel, zuiger met afdichting, zuigerstang, lagerbus en schraapring. De afdichtingen beperken luchtverlies; de lagerbus ondersteunt de bewegende stang.</p><p>Bij grote bewegende massa’s kan <strong>instelbare pneumatische buffering</strong> de zuiger vóór het einde van de slag afremmen. De resterende lucht ontsnapt via een instelbare smoring; een terugslagklep laat de tegengestelde richting vrijer door.</p></div>
        ${figure('cylinder-construction.jpg','Gelabelde doorsnede en productweergave van de onderdelen van een dubbelwerkende cilinder.','Opbouw van een dubbelwerkende cilinder.','wide')}
        ${callout('Let op bij een cilinder','Een cilinder kan ook na het uitschakelen van de elektrische besturing nog onder druk staan of door een last bewegen. Ontlucht en borg de last volgens de machineprocedure voordat je eraan werkt.','warning')}
        ${answer('Controleer jezelf: wat is het belangrijkste verschil tussen enkelwerkend en dubbelwerkend?','<p>Bij een <strong>enkelwerkende cilinder</strong> drijft perslucht één slag aan en gebeurt de terugslag door een veer of uitwendige kracht. Bij een <strong>dubbelwerkende cilinder</strong> wordt perslucht afwisselend aan beide zijden gebruikt om beide slagen aan te drijven.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 2, PDF pp. 11–17.'
    },
    {
      title:'Ventielen en symbolen lezen',topic:'DEEL 2 · COMPONENTEN',lead:'Leer een ventielsymbool in losse delen lezen: standvakken, rustpositie, luchtwegen en poorten. Daarna volgen de typecode, bediening en poortcodering.',
      html:`
        <h3>2.3 Functiegroepen van ventielen</h3>
        <div class="m20-copy"><p>De cursus verdeelt ventielen volgens hun functie in <strong>wegventielen</strong>, <strong>regelventielen</strong> en <strong>terugslagventielen</strong>. Een wegventiel leidt perslucht naar een aansluiting of sluit die af. Een ventielsymbool geeft de <strong>functie</strong> weer, niet de interne constructie van het echte onderdeel.</p></div>
        <h3>2.4 De opbouw van een wegventielsymbool</h3>
        <div class="m20-copy"><p>Lees het symbool meestal horizontaal en bouw je uitleg op in vaste stappen. Behandel elk vakje afzonderlijk: elk vakje toont de luchtwegen in één schakelstand.</p></div>
        <div class="m20-number-list">
          <div class="m20-number-item"><div><b>1 · Eén vakje per stand.</b><p>Teken voor elke bereikbare schakelstand één vierkant. Twee schakelstanden geven dus twee vakjes; drie standen geven er drie.</p></div></div>
          <div class="m20-number-item"><div><b>2 · Zoek de ruststand.</b><p>Dat is de stand wanneer het ventiel niet bediend wordt. De cursus tekent die meestal rechts; bij een veerretour is het vakje naast de veer de ruststand.</p></div></div>
          <div class="m20-number-item"><div><b>3 · Volg de luchtweg in elk vakje.</b><p>Een verbinding toont waar lucht kan stromen. De pijlpunt geeft de stroomrichting aan. Lees de pijlen binnen één vakje, vóór je naar het volgende kijkt.</p></div></div>
          <div class="m20-number-item"><div><b>4 · Herken afgesloten poorten.</b><p>Een T-vormig afsluitteken betekent dat die poort in die schakelstand dicht is.</p></div></div>
          <div class="m20-number-item"><div><b>5 · Plaats de aansluitingen.</b><p>Lees de aansluitingen bij het rustvak. Volgens de cursus staan voeding en ontluchting onderaan en de werkuitgangen bovenaan het symbool.</p></div></div>
        </div>
        ${figures(
          figure('valve-symbol-positions-p20.png','Twee lege aangrenzende vakjes als basis voor een ventielsymbool met twee standen.','Eén vierkant per schakelstand.','symbol'),
          figure('valve-symbol-rest-position-p20.png','Een tweestandssymbool met bediening links en retourveer rechts.','De veer markeert hier het rustvak aan de rechterkant.','symbol'),
          figure('valve-symbol-flow-arrows-p20.png','Ventielsymbool met twee pijlen die de luchtwegen en hun richtingen tonen.','Pijlen tonen open luchtwegen en de stroomrichting.','symbol'),
          figure('valve-symbol-closed-ports-p20.png','Ventielsymbool met T-vormige afsluittekens bij de poorten.','Een T-vormig teken betekent: deze poort is afgesloten.','symbol')
        )}
        <h3>Voorbeeld p. 21: lees een 3/2-ventiel</h3>
        <div class="m20-copy"><p>In het cursusvoorbeeld heeft het symbool <strong>twee vakjes</strong> (twee standen) en de poorten <strong>1, 2 en 3</strong>. De veer staat rechts, dus het rechter vakje is de ruststand: daarin is poort 1 afgesloten en verbindt poort 2 met ontluchting 3. Bij bediening toont het linker vakje de verbinding 1 → 2.</p><p>De poorten staan volgens de cursusconventie boven en onder het symbool: werkpoort 2 bovenaan; voeding 1 en ontluchting 3 onderaan.</p></div>
        ${figure('valve-symbol-3-2-example-p21.png','Monostabiel 3/2-ventielsymbool met poortnummers 1, 2 en 3, bediening links en retourveer rechts.','Voorbeeld 3/2: twee vakjes, drie poorten en een herkenbare ruststand.','wide symbol')}
        <figure class="m20-source-figure wide m20-added-figure"><img src="assets/m20/course/valve-3-2-states.png" alt="Vergelijking van twee toestanden van een 3/2-ventiel: 1S1 is 0 en niet bediend, of 1S1 is 1 en bediend." loading="lazy" decoding="async"><figcaption><span>3/2-ventiel: niet bediend en bediend.</span></figcaption></figure>
        <h3>Van poorten en standvakken naar de typecode</h3>
        <div class="m20-copy"><p>De naam bestaat uit twee getallen. Het <strong>eerste getal</strong> telt de aansluitpoorten; stuurpoorten tellen niet mee. Het <strong>tweede getal</strong> telt de schakelstanden. Daarom betekent <strong>5/2</strong>: vijf aansluitpoorten en twee standen.</p></div>
        <div class="m20-map"><div class="m20-map-item"><span>EERSTE GETAL · POORTEN</span><b>5 = poorten 1, 2, 3, 4 en 5</b><small>Stuurpoorten zoals 12 en 14 tel je niet mee.</small></div><div class="m20-map-item"><span>TWEEDE GETAL · STANDEN</span><b>2 = twee vierkanten</b><small>Elk vakje beschrijft één schakelstand.</small></div></div>
        ${figure('valve-symbol-5-2-example-p21.png','Een luchtbediend 5/2-ventiel: het functiesymbool boven de fysieke component.','Het vereenvoudigde symbool en het echte 5/2-ventiel.','wide portrait symbol')}
        <h3>Voorbeelden van poorten en schakelstanden</h3>
        ${figure('valve-types-norm-full.png','Overzicht van 2/2-, 3/2-, 4/3- en 5/2-wegventielen met symbolen en verklaringen.','Vergelijk de poortenaantallen en standvakken van verschillende ventieltypes.','wide fit-figure')}
        ${callout('Controle bij figuur 2.4b','Een 4/3-ventiel betekent vier poorten en <strong>drie</strong> schakelstanden. De getekende symbolen tellen drie vakken; de parenthetische tekst in de tabelafbeelding noemt op die regel per vergissing twee vakken. Volg de definitie en tel de vakken.','warning')}
        <h3>Bediening van ventielen</h3>
        <div class="m20-copy"><p>De bediening kan manueel, mechanisch, pneumatisch of elektrisch zijn. Een drukknop, hendel, rol, veer, stuurlucht of elektromagneet wordt met een eigen bedieningssymbool naast het ventielsymbool aangeduid.</p></div>
        ${figure('valve-control-methods.png','Tabel met symbolen voor handmatige, mechanische, pneumatische en elektrische bediening van ventielen.','Bedieningssymbolen: van handknop tot rol, stuurlucht en spoel.','wide portrait')}
        <h3>Poortnummering: vaste aansluitingen</h3>
        <div class="m20-table-wrap"><table class="m20-table"><thead><tr><th>Nummer</th><th>Functie</th><th>Oudere letteraanduiding</th></tr></thead><tbody>
          <tr><td>1</td><td>Persluchttoevoer</td><td>P</td></tr><tr><td>2 en 4</td><td>Arbeids-/cilinderpoorten</td><td>A en B</td></tr><tr><td>3 en 5</td><td>Ontluchtingspoorten</td><td>R en S</td></tr><tr><td>12 en 14</td><td>Stuurpoorten</td><td>Y en Z</td></tr>
        </tbody></table></div>
        ${figure('valve-port-coding-full.png','Diagram van de huidige cijfercodering en oudere lettercodering op een bistabiel 5/2-ventiel.','Cijfercodering van voeding, werkpoorten, ontluchting en stuurpoorten.','wide fit-figure')}
        <div class="m20-state-grid">
          <div class="m20-state"><strong>Monostabiel</strong><span class="m20-state-term">VEER OF TERUGSTELLING</span><p>De bediening moet blijven werken zolang de stand nodig is. Na loslaten keert het ventiel terug naar de ruststand.</p></div>
          <div class="m20-state"><strong>Bistabiel</strong><span class="m20-state-term">GEHEUGEN</span><p>Een korte bediening kiest één van twee standen. Het ventiel blijft in de gekozen stand tot de andere bediening schakelt.</p></div>
        </div>
        ${answer('Controleer jezelf: wat betekent de aanduiding 5/2?','<p>Vijf pneumatische poorten en twee schakelstanden. Stuurpoorten zoals 12 en 14 tellen niet mee in het eerste getal.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 2, PDF pp. 18–26.'
    },
    {
      title:'Wegventielen: types en werking',topic:'DEEL 2 · COMPONENTEN',lead:'Van een eenvoudige afsluiter tot het 5/2-ventiel: de ventielkeuze volgt de cilinder en de gewenste beweging. Lees bij elke stand welke poorten verbonden zijn.',
      html:`
        <h3>2.8 De verschillende wegventieltypes</h3>
        <div class="m20-table-wrap"><table class="m20-table"><thead><tr><th>Type</th><th>Wat zegt de code?</th><th>Typisch gebruik</th></tr></thead><tbody>
          <tr><td>2/2</td><td>2 poorten · 2 standen</td><td>Lucht doorlaten of afsluiten.</td></tr>
          <tr><td>3/2</td><td>3 poorten · 2 standen</td><td>Enkelwerkende cilinder: toevoer, werkpoort en ontluchting.</td></tr>
          <tr><td>4/2</td><td>4 poorten · 2 standen</td><td>Dubbelwerkende cilinder met één gemeenschappelijke ontluchting.</td></tr>
          <tr><td>5/2</td><td>5 poorten · 2 standen</td><td>Dubbelwerkende cilinder met twee aparte ontluchtingen.</td></tr>
          <tr><td>4/3 of 5/3</td><td>4 of 5 poorten · 3 standen</td><td>De middenstand bepaalt wat met de werkpoorten gebeurt.</td></tr>
        </tbody></table></div>
        <h3>3/2-ventiel voor een enkelwerkende cilinder</h3>
        <div class="m20-copy"><p>Een enkelwerkende cilinder moet niet alleen belucht maar ook ontlucht kunnen worden. Daarom heeft een veelgebruikte 3/2-uitvoering poort 1 als toevoer, poort 2 als werkpoort en poort 3 als ontluchting.</p><p>Bij een <strong>normaal gesloten (N.C./N.G.)</strong> voorbeeld is in rust poort 1 afgesloten en is 2 met 3 verbonden. Bij bediening verbindt het ventiel 1 met 2 en sluit 3 af. Een normaal open uitvoering heeft in rust een andere verbinding; controleer dus altijd het getekende rustvak.</p></div>
        ${figures(
          figure('valve-3-2-operation.png','Beluchting en ontluchting van een cilinder via een 3/2-ventiel in twee schakelstanden.','Beluchten en ontluchten van een cilinder met een 3/2-ventiel.','wide'),
          figure('valve-3-2-stability.png','Symbolen voor monostabiele en bistabiele 3/2-ventielen.','Een 3/2-ventiel kan monostabiel of bistabiel worden uitgevoerd.','centered-half')
        )}
        <h3>5/2-ventiel voor een dubbelwerkende cilinder</h3>
        <div class="m20-copy"><p>Een 5/2-ventiel wisselt de persluchttoevoer tussen werkpoorten 2 en 4. De andere cilinderkamer ontlucht via poort 3 of 5. In een veerretouruitvoering bepaalt de veer de ruststand; een bistabiele uitvoering blijft na een puls in de gekozen stand.</p></div>
        ${figure('valve-5-2-operation.png','Twee schakelstanden van een 5/2-ventiel dat een dubbelwerkende cilinder aanstuurt.','De 5/2-ventielstand wisselt toevoer en ontluchting tussen de cilinderkamers.','wide')}
        <h3>Wat doet de middenstand?</h3>
        <div class="m20-copy"><p>Bij een 4/3- of 5/3-ventiel is de middenstand een derde, afzonderlijke stand. Die kan bijvoorbeeld gesloten, ontlucht of belucht zijn. Een gesloten middenstand betekent niet automatisch dat een cilinder onder elke belasting veilig op zijn plaats blijft; kijk naar het volledige ontwerp en de toepassing.</p></div>
        ${callout('Lees het schema, niet alleen de naam','De code vertelt hoeveel poorten en standen er zijn. De pijlen, afsluitingen, bediening en ruststand vertellen pas hoe de lucht stroomt. Controleer op echte onderdelen altijd de poortmarkering en de documentatie.')}
        ${answer('Controleer jezelf: welk type is een logisch startpunt voor een dubbelwerkende cilinder?','<p>Vaak een <strong>5/2-ventiel</strong>: voeding 1, cilinderpoorten 2 en 4, en aparte ontluchtingen 3 en 5. De definitieve keuze hangt af van de gewenste rust- en geheugenfunctie.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 2, PDF pp. 27–38.'
    },
    {
      title:'Terugslag- en stroomregelventielen',topic:'DEEL 2 · COMPONENTEN',lead:'Terugslagventielen bepalen in welke richting lucht mag stromen. Stroomregelventielen beperken het debiet en daarmee de cilindersnelheid.',
      html:`
        <h3>2.10 Terugslagventielen</h3>
        <div class="m20-copy"><p>Een gewone <strong>terugslagklep</strong> laat lucht in één richting door en blokkeert de andere richting. Er bestaan uitvoeringen met en zonder veer. Een gestuurde terugslagklep kan de geblokkeerde richting openen wanneer er druk op stuurpoort 21 komt; gebruik zo’n component niet op zichzelf als veiligheidsborging van een last.</p></div>
        ${figure('check-valve-classification.png','Tabel met de indeling van terugslagventielen in terugslagkleppen, wisselventielen, tweedrukventielen en snelontluchtingsventielen.','Vier hoofdgroepen terugslagventielen: terugslagkleppen, wisselventielen, tweedrukventielen en snelontluchtingsventielen.','wide')}
        ${figures(
          figure('check-valve-basic.png','Fysiek terugslagventiel naast het pneumatische symbool met poorten 1 en 2.','Terugslagklep: vrij in de ene richting, geblokkeerd in de andere.'),
          linkedFigure('logic-or-valve.png','Illustratie van de werking van een wisselventiel met twee ingangen en één uitgang.','Wisselventiel: OF-functie · klik om de aanvullende uitleg te openen.','assets/m20/course/of-wisselventiel.pdf','of','Open de aanvullende OF-uitleg'),
          linkedFigure('logic-and-valve.png','Illustratie van de werking van een tweedrukventiel met twee ingangen en één uitgang.','Tweedrukventiel: EN-functie · klik om de aanvullende uitleg te openen.','assets/m20/course/en-aanvulling.pdf','en','Open de aanvullende EN-uitleg'),
          figure('quick-exhaust.png','Twee doorsneden van een snelontluchtingsventiel in verschillende stromingstoestanden.','Werking van een snelontluchtingsventiel.','compact')
        )}
        <div class="m20-table-wrap"><table class="m20-table"><thead><tr><th>Ventiel</th><th>Logica / functie</th><th>Herkenningszin</th></tr></thead><tbody>
          <tr><td>Wisselventiel</td><td>OF</td><td>Een signaal op één van de twee ingangen kan de uitgang voeden.</td></tr>
          <tr><td>Tweedrukventiel</td><td>EN</td><td>De uitgang krijgt alleen druk als beide ingangen druk hebben.</td></tr>
          <tr><td>Snelontluchtingsventiel</td><td>Lokale ontluchting</td><td>De cilinderlucht verlaat via een aparte poort het ventiel dicht bij de cilinder.</td></tr>
        </tbody></table></div>
        <h3>2.11 Stroomregelventielen</h3>
        <div class="m20-copy"><p>Een <strong>smoorventiel</strong> beperkt de luchtstroom in beide richtingen. Een <strong>snelheidsregelventiel</strong> combineert een instelbare smoring met een terugslagklep: één richting stroomt vrijer door, de andere wordt gesmoord.</p></div>
        ${figures(
          figure('speed-regulator.png','Een snelheidsregelventiel met instelschroef naast het pneumatische symbool.','Een terugslagklep parallel aan de smoring maakt eenrichtingsregeling mogelijk.'),
          figure('speed-meter-in.png','Pneumatisch schema waarin de toevoerlucht naar een cilinder wordt gesmoord.','Meter-in: de ingaande lucht wordt beperkt.'),
          figure('speed-meter-out.png','Pneumatisch schema waarin de uitstromende lucht van een cilinder wordt gesmoord.','Meter-out: de uitstromende lucht wordt beperkt.'),
          figure('speed-valve-mounted.png','Twee snelheidsregelventielen voor montage aan een ventiel.','Voorbeeld van snelheidsregelaars bij de ventielpoorten.')
        )}
        <div class="m20-state-grid">
          <div class="m20-state"><strong>Meter-in · toevoer smoren</strong><span class="m20-state-term">INGAANDE LUCHT</span><p>De lucht die de cilinder binnenkomt wordt beperkt. Volgens de cursus is deze regeling vooral geschikt wanneer de belasting constant of weinig veranderlijk is, en bij enkelwerkende cilinders.</p></div>
          <div class="m20-state"><strong>Meter-out · uitlaat smoren</strong><span class="m20-state-term">UITGAANDE LUCHT</span><p>De toevoer stroomt vrijer binnen; de lucht die de cilinder verlaat wordt beperkt. Dat geeft bij veel cilinderopstellingen een gelijkmatiger beweging wanneer de belasting verandert.</p></div>
        </div>
        ${callout('Richting controleren','De pijl op de snelheidsregelaar geeft de regelrichting aan. Monteer het onderdeel volgens het schema en de markering op de behuizing; pas de instelling niet willekeurig aan.')}
        <h3>2.12 Symbolen</h3>
        <div class="m20-copy"><p>Overzicht van de componenten en hun bijbehorende schema-symbolen. Gebruik de tabellen om een onderdeel, de benaming en het pneumatische of elektrische symbool met elkaar te verbinden.</p></div>
        ${figures(
          figure('component-symbols-1.png','Tabel met afbeeldingen, benamingen en symbolen voor enkelwerkende en dubbelwerkende cilinders, snelheidsregelventiel, elektro-pneumatische 3/2- en 5/2-ventielen en tweedrukventiel.','Componenten en symbolen: cilinders, snelheidsregelventiel, elektroventielen en tweedrukventiel.','wide symbol-overview'),
          figure('component-symbols-2.png','Tabel met afbeeldingen, benamingen en symbolen voor een wisselventiel, rolbediende schakelaar en inductieve en capacitieve naderingsschakelaars.','Componenten en symbolen: wisselventiel en naderingsschakelaars.','wide symbol-overview')
        )}
        ${answer('Controleer jezelf: wat is het verschil tussen meter-in en meter-out?','<p><strong>Meter-in</strong> smoort de lucht die de cilinder binnenstroomt. <strong>Meter-out</strong> smoort de lucht die de cilinder verlaat. Bij veel toepassingen helpt meter-out om de beweging stabieler te maken.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 2, PDF pp. 39–52.'
    },
    {
      title:'Elektro-pneumatische ventielen',topic:'DEEL 3 · ELEKTRO-PNEUMATIEK',lead:'Elektrische signalen sturen een ventielspoel; het ventiel schakelt de luchtweg. De cursus onderscheidt directe en indirecte elektromagnetische bediening.',
      html:`
        <h3>3.1 Elektrisch bediende ventielen</h3>
        <div class="m20-copy"><p>Elektrische signalen zijn praktisch om op afstand te sturen en kunnen met relais, PLC’s of bussystemen worden verwerkt. Een <strong>ventielspoel</strong> maakt een magnetisch veld; daardoor verandert de ventielstand.</p></div>
        ${figures(
          figure('electrovalve-assembly.jpg','Elektrisch bediende pneumatische ventielen als component.','Elektrisch bediende ventielen als fysieke component.'),
          figure('electrovalve-island.jpg','Een ventieleiland met meerdere elektrisch bediende ventielen en luchtaansluitingen.','Ventielen kunnen samen op een ventieleiland worden gemonteerd.')
        )}
        <div class="m20-state-grid">
          <div class="m20-state"><strong>Directe besturing</strong><span class="m20-state-term">SPOEL → VENTIEL</span><p>De elektromagneet beweegt rechtstreeks het anker of klepdeel. De cursus toont een direct bediend 3/2-ventiel: bekrachtigd 1→2; in rust 1 dicht en 2→3.</p></div>
          <div class="m20-state"><strong>Indirecte besturing</strong><span class="m20-state-term">SPOEL → HULPKLEP → HOOFDVENTIEL</span><p>Een klein elektrisch bediend hulpventiel schakelt stuurlucht; die verplaatst het grotere hoofdventiel. Zo kan een kleine spoel een grotere hoofdtrap besturen.</p></div>
        </div>
        ${figures(
          figure('electrovalve-direct-action.png','Twee doorsneden van een direct bediend 3/2-elektroventiel in niet-bekrachtigde en bekrachtigde toestand.','Direct 3/2-elektroventiel, in rust en bekrachtigd.','wide'),
          figure('electrovalve-indirect-schematic.png','Twee pneumatische schema’s van een indirect 3/2- en een indirect 5/2-ventiel.','Indirecte bediening: een elektrisch hulpventiel stuurt de hoofdtrap.','wide')
        )}
        <div class="m20-copy"><p>Voor indirect bestuurde ventielen noemt de cursus een mogelijke minimale stuur-/voedingsdruk van ongeveer <strong>0,15–0,3 MPa (1,5–3 bar)</strong>, afhankelijk van het ventieltype. Bij lage druk of vacuüm kan een aparte stuurvoeding nodig zijn. De datasheet van het gebruikte ventiel is altijd leidend.</p></div>
        ${callout('Direct of indirect?','Direct = de spoel werkt meteen op het schakeldeel. Indirect = de spoel schakelt eerst een hulpklep en de stuurlucht bedient daarna het hoofdventiel. De symbolen tonen welke bediening is toegepast.')}
        ${answer('Controleer jezelf: waarom wordt een hoofdventiel soms indirect bediend?','<p>Een grotere doorlaat vraagt meer schakelkracht. Met indirecte besturing bedient een kleine elektromagneet een hulpklep; perslucht levert vervolgens de kracht om het hoofdventiel om te schakelen.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 3.1, PDF pp. 54–60. De genoemde stuurdruk is een cursusindicatie; controleer altijd de specificaties van het echte ventiel.'
    },
    {
      title:'Geheugen en cilindersensoren',topic:'DEEL 3 · ELEKTRO-PNEUMATIEK',lead:'Een bistabiel ventiel onthoudt de laatst gekozen stand. Eindstandmelders geven de elektrische besturing informatie over de cilinderpositie.',
      html:`
        <h3>3.2 Bistabiel gedrag: SET en RESET</h3>
        <div class="m20-copy"><p>Een bistabiel 5/2-ventiel heeft twee blijvende standen. Een korte puls op de ene spoel schakelt het ventiel; na het wegvallen van de puls blijft het in die stand staan. De andere spoel schakelt terug. De cursus vergelijkt dat gedrag met een schakelaar met geheugen en met een relaiskring met overnamecontact.</p></div>
        ${figures(
          figure('bistable-relay-memory.png','Twee relaisschakelingen die SET en RESET met geheugen tonen.','Een relaiskring kan een toestand vasthouden na het startpulsje.'),
          figure('bistable-set-reset.png','SET- en RESET-spoelen op een bistabiel 5/2-ventiel.','SET en RESET bedienen elk één richting van het bistabiele 5/2-ventiel.')
        )}
        <div class="m20-table-wrap"><table class="m20-table"><thead><tr><th>Spoelcode in dit voorbeeld</th><th>Luchtverbinding</th><th>Andere werkpoort</th></tr></thead><tbody>
          <tr><td>14</td><td>1 → 4</td><td>2 ontlucht via 3</td></tr><tr><td>12</td><td>1 → 2</td><td>4 ontlucht via 5</td></tr>
        </tbody></table></div>
        <div class="m20-copy"><p>In de cursus worden de ventielspoelen in het stroomkringschema met een <strong>M</strong> aangeduid, bijvoorbeeld 1M1 en 1M2. Een bistabiel ventiel houdt zijn pneumatische stand vast; dat is niet hetzelfde als een veilige mechanische vergrendeling van een last.</p></div>
        ${figure('electropneumatic-schema.png','Een elektro-pneumatisch schema met cilinder, bistabiel 5/2-ventiel, spoelen, relaiscontacten en drukknoppen.','Een voorbeeld waarin pneumatische componenten en elektrische aansturing samen worden getekend.','wide')}
        <h3>3.3 Eindstandmelders en magneetsensoren</h3>
        <div class="m20-copy"><p>Een eindstandmelder meldt of een cilinder ingeschoven of uitgeschoven is. De cursus toont mechanische eindschakelaars naast de cilinder en magneetsensoren die op de cilinder worden gemonteerd. Een magneetsensor reageert op de magneet in de zuiger wanneer die langs de sensor beweegt.</p></div>
        ${figures(
          figure('limit-switch-sensors.png','Cilinder met mechanische eindschakelaars en de bijbehorende schakelsymbolen.','Mechanische eindschakelaars als eindstandmelders.'),
          figure('cylinder-magnetic-sensors.png','Dubbelwerkende cilinder met twee gemonteerde magneetsensoren voor beide eindposities.','Magneetsensoren op de cilinder melden de posities a0 en a1 of b0 en b1.')
        )}
        <div class="m20-copy"><p>In het driedraadsvoorbeeld krijgt de sensor een vaste voeding en nul: <strong>bruin = +24 V</strong>, <strong>blauw = 0 V</strong> en <strong>zwart = schakeldraad</strong>. Wanneer de zuigermagneet wordt gedetecteerd, schakelt het getoonde voorbeeld 24 V door naar zwart. Er bestaan verschillende sensoruitvoeringen; controleer de aansluiting en compatibiliteit met de relais- of PLC-ingang.</p></div>
        ${figure('three-wire-sensor.png','Driedraads cilindersensor met bruine voedingsdraad, blauwe 0 V en zwarte schakeldraad.','Driedraads sensor: voeding, 0 V en schakelsignaal.','wide portrait')}
        ${callout('Veilig aansluiten','Controleer spanning, polariteit, sensoruitgang en ingangstype in de documentatie. Schakel de voeding uit voordat je bedrading wijzigt.','warning')}
        ${answer('Controleer jezelf: blijft een bistabiel ventiel na een korte puls in zijn stand staan?','<p><strong>Ja.</strong> Het ventiel blijft in de laatst gekozen positie tot de andere bediening het omschakelt. Een monostabiel veerretourventiel keert daarentegen terug wanneer de bediening wegvalt.</p>')}`,
      source:'<em>Pneumatiek-Basis</em>, hoofdstuk 3.2–3.3, PDF pp. 61–67.'
    },
    {
      title:'Oefeningen Festo schema en uitleg',topic:'DEEL 4 · FESTO-OEFENINGEN',lead:'Oefen met pneumatische en elektropneumatische schema’s uit de Festo-bundel: lees de opgave, herken de componenten en verklaar hoe de schakeling werkt.',
      html:`
        <h3>De Festo-oefenbundel</h3>
        <div class="m20-copy"><p>De bundel bevat 66 pagina’s met basis- en uitbreidingsopgaven voor pneumatiek en elektropneumatiek. Je vindt er situatieschetsen, schema’s, aansluitopdrachten en vragen om de werking van de schakeling uit te leggen.</p></div>
        <div class="m20-festo-resource">
          <div><span class="m20-card-label">FESTO DIDACTIC · 66 PAGINA’S</span><h4>Oefenbundel pneumatica</h4><p>Bekijk alle pagina’s hier in M20. De downloadknop bewaart de originele PDF.</p></div>
          <div class="m20-festo-actions"><button class="btn primary" type="button" data-pdf-tab="festo" aria-haspopup="dialog" aria-controls="m20PdfReader">Open in M20</button><a class="btn secondary" href="assets/m20/course/festo-oefeningen-schema-en-uitleg.pdf?v=m20-compressed-v1" download="Festo Oefeningen Schema en uitleg.pdf">Download PDF</a></div>
        </div>
        <h3>Oefenen</h3>
        <div class="m20-copy"><p>Maak de opdrachten eerst zelf. Open daarna het voorbeeldantwoord en sluit af met de kennistest; je krijgt bij iedere keuze meteen uitleg.</p></div>
        <div class="m20-exercise-grid">
          <article class="m20-exercise-card"><span class="m20-card-label">OPDRACHT 1 · PERSEN VAN WERKSTUKKEN</span><h4>Kies de componenten</h4><p>Een enkelwerkende cilinder moet met een drukknop een werkstuk persen. Noteer het benodigde ventieltype, de bediening en of het ventiel normaal open of normaal gesloten is.</p><details class="m20-answer"><summary>Toon voorbeeldantwoord</summary><div class="m20-answer-body"><p>Gebruik een enkelwerkende cilinder met een <strong>monostabiel 3/2-ventiel</strong>, drukknopbediening en normaal gesloten ruststand. Een 3/2-ventiel heeft ook een ontluchtingspoort, zodat de cilinder kan terugkeren wanneer de bediening wordt losgelaten.</p></div></details></article>
          <article class="m20-exercise-card"><span class="m20-card-label">OPDRACHT 2 · LEES EEN 5/2-SCHEMA</span><h4>Vul de poortfuncties aan</h4><p>Een bistabiel 5/2-ventiel stuurt een dubbelwerkende cilinder. Noteer de functie van poorten 1, 2, 3, 4 en 5 en voorspel welke verbinding ontstaat bij een signaal op poort 14.</p><details class="m20-answer"><summary>Toon voorbeeldantwoord</summary><div class="m20-answer-body"><p><strong>1</strong> is de persluchttoevoer; <strong>2 en 4</strong> zijn de cilinderpoorten; <strong>3 en 5</strong> zijn de ontluchtingen. Bij bediening van poort <strong>14</strong> verbindt 1 met 4 en ontlucht 2 via 3.</p></div></details></article>
        </div>
        <h4 class="m20-quiz-section-title">Kennistest</h4>
        <p class="m20-copy">Kies per vraag één antwoord. Je score en uitleg verschijnen direct.</p>
        ${festoQuiz()}
        ${callout('Veilig aansluiten','Volg de Festo-instructies en de aanwijzingen van de leerkracht. Sluit de perslucht af tijdens het aansluiten en controleer alle leidingen vóór je het systeem weer onder druk zet.','warning')}`,
      source:'Festo Didactic, <em>Oefenbundel pneumatica</em>, 66 pagina’s.'
    }
  ];
  current=Math.max(0,Math.min(CHAPTERS.length-1,Number.isInteger(progress.current)?progress.current:0));

  function isDone(index){return progress[String(index)]===true;}
  function completedCount(){return CHAPTERS.reduce((sum,_,i)=>sum+(isDone(i)?1:0),0);}
  function showToast(message){
    const el=$('#m20Toast');if(!el)return;
    el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>el.classList.remove('show'),2300);
  }
  let readerReturnFocus=null;
  function selectPdfReaderTab(tab){
    const doc=PDF_READER_DOCS[tab];if(!doc)return;
    $('#m20ReaderDocLabel').textContent=doc.label;
    $('#m20ReaderDescription').textContent=doc.description;
    const original=$('#m20ReaderDownload');
    original.href=doc.file;original.download=doc.filename;original.setAttribute('aria-label',`Download originele ${doc.filename}`);
    $('#m20ReaderPages').setAttribute('aria-labelledby',doc.tabId);
    $('#m20ReaderPages').innerHTML=doc.pages.map(page=>`<figure class="m20-reader-page"><img src="${page.src}" alt="${page.alt}" loading="lazy" decoding="async"><figcaption><span>${page.page}</span><small>${doc.filename}</small></figcaption></figure>`).join('');
    $('#m20ReaderPages').scrollTop=0;
    $('#m20ReaderTabs').querySelectorAll('[data-reader-tab]').forEach(button=>{
      const active=button.dataset.readerTab===tab;
      button.setAttribute('aria-selected',active?'true':'false');button.tabIndex=active?0:-1;
    });
  }
  function openPdfReader(tab,trigger){
    const reader=$('#m20PdfReader');if(!PDF_READER_DOCS[tab])return;
    if(reader.hidden){reader.hidden=false;reader.setAttribute('aria-hidden','false');document.body.classList.add('m20-reader-open');}
    if(trigger)readerReturnFocus=trigger;
    selectPdfReaderTab(tab);
    requestAnimationFrame(()=>$('#m20ReaderClose').focus());
  }
  function closePdfReader(){
    const reader=$('#m20PdfReader');if(reader.hidden)return;
    reader.hidden=true;reader.setAttribute('aria-hidden','true');document.body.classList.remove('m20-reader-open');
    const trigger=readerReturnFocus;readerReturnFocus=null;
    if(trigger&&trigger.isConnected)trigger.focus();
  }
  function trapPdfReaderFocus(event){
    if(event.key!=='Tab')return;
    const reader=$('#m20PdfReader');if(reader.hidden)return;
    const focusable=Array.from(reader.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]')).filter(el=>el.getAttribute('aria-hidden')!=='true');
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
  function saveProgress(){
    progress.current=current;
    let saved=true;
    try{localStorage.setItem(KEY,JSON.stringify(progress));}catch(_){saved=false;}
    try{
      const main=JSON.parse(localStorage.getItem(MAIN_KEY)||'{}')||{};
      main.done=main.done||{};
      main.done.M20=CHAPTERS.every((_,i)=>isDone(i));
      localStorage.setItem(MAIN_KEY,JSON.stringify(main));
    }catch(_){saved=false;}
    if(!saved)showToast('De voortgang kon niet op dit toestel bewaard worden.');
    return saved;
  }
  function renderNav(){
    $('#lessonNav').innerHTML=PARTS.map((part,partIndex)=>`<div class="m20-nav-section"><div class="m20-nav-section-heading"><span>${part.title}</span><small>${part.range}</small></div>${part.chapters.map(index=>{const chapter=CHAPTERS[index];return `<button type="button" class="m20-chapter-nav ${index===current?'active':''} ${isDone(index)?'is-done':''}" data-chapter="${index}" aria-current="${index===current?'step':'false'}"><span class="number">${String(index+1).padStart(2,'0')}</span><span>${chapter.title}</span><span class="navcheck" aria-label="afgerond">✓</span></button>`}).join('')}</div>`).join('');
  }
  function renderProgress(){
    const done=completedCount(),pct=Math.round(done/CHAPTERS.length*100);
    $('#sideCount').textContent=`${done} / ${CHAPTERS.length}`;
    $('#sideBar').style.width=`${pct}%`;
    $('#rightCount').textContent=`${pct}%`;
    $('#rightBar').style.width=`${pct}%`;
    $('#chapterCount').textContent=`STAP ${current+1} / ${CHAPTERS.length}`;
  }
  function renderChapter(){
    const chapter=CHAPTERS[current];
    const partIndex=PARTS.findIndex(part=>part.chapters.includes(current));
    $('#lessonContent').innerHTML=`<article class="panel m20-panel">
      <div class="m20-chapter-head"><span class="m20-chapter-kicker">LEERSTAP ${String(current+1).padStart(2,'0')} · DEEL ${partIndex+1}</span><span class="m20-topic-chip">${chapter.topic}</span></div>
      <h2 id="m20ChapterTitle">${chapter.title}</h2><p class="lead">${chapter.lead}</p>
      <div class="m20-chapter-body m20-copy">${chapter.html}</div>
      ${source(chapter.source)}
      <div class="m20-complete-box"><p><b>${isDone(current)?'Deze stap is afgerond.':'Klaar met deze uitleg?'}</b><br>${isDone(current)?'Je kan verdergaan of de stap later opnieuw bekijken.':'Vink de stap af als je de kern begrijpt.'}</p><button class="m20-mark-button ${isDone(current)?'done':''}" type="button" data-m20-complete aria-pressed="${isDone(current)}">${isDone(current)?'✓ Afgerond':'Markeer als afgerond'}</button></div>
    </article>`;
    $('#prev').disabled=current===0;
    $('#next').disabled=current===CHAPTERS.length-1;
    $('#next').textContent=current===CHAPTERS.length-1?'Laatste stap':'Volgende stap →';
    renderNav();renderProgress();
    $('#menuBtn').setAttribute('aria-expanded',$('#sidebar').classList.contains('open')?'true':'false');
  }
  function goTo(index){
    if(index<0||index>=CHAPTERS.length)return;
    current=index;saveProgress();renderChapter();
    $('#sidebar').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  $('#lessonNav').addEventListener('click',event=>{
    const button=event.target.closest('[data-chapter]');if(button)goTo(Number(button.dataset.chapter));
  });
  $('#lessonContent').addEventListener('click',event=>{
    const pdfTrigger=event.target.closest('[data-pdf-tab]');
    if(pdfTrigger){event.preventDefault();openPdfReader(pdfTrigger.dataset.pdfTab,pdfTrigger);return;}
    const quizReset=event.target.closest('[data-m20-quiz-reset]');
    if(quizReset){
      const quiz=quizReset.closest('[data-m20-quiz]');
      if(quiz){
        quiz.querySelectorAll('[data-m20-question]').forEach(question=>{
          delete question.dataset.answered;delete question.dataset.correct;
          question.querySelectorAll('[data-m20-choice]').forEach(button=>{button.disabled=false;button.classList.remove('is-correct','is-wrong');});
          const feedback=question.querySelector('[data-m20-feedback]');feedback.textContent='';feedback.className='m20-quiz-feedback';
        });
        quiz.querySelector('[data-m20-quiz-score]').textContent=`0 / ${FESTO_QUIZ.length} juist`;
      }
      return;
    }
    const quizChoice=event.target.closest('[data-m20-choice]');
    if(quizChoice){
      const questionElement=quizChoice.closest('[data-m20-question]');
      if(!questionElement||questionElement.dataset.answered==='true')return;
      const question=FESTO_QUIZ[Number(questionElement.dataset.m20QuestionIndex)];
      if(!question)return;
      const choice=Number(quizChoice.dataset.m20Choice),correct=choice===question.answer;
      questionElement.dataset.answered='true';questionElement.dataset.correct=correct?'true':'false';
      questionElement.querySelectorAll('[data-m20-choice]').forEach(button=>{
        const index=Number(button.dataset.m20Choice);button.disabled=true;
        if(index===question.answer)button.classList.add('is-correct');else if(index===choice)button.classList.add('is-wrong');
      });
      const feedback=questionElement.querySelector('[data-m20-feedback]');
      feedback.classList.add(correct?'is-correct':'is-wrong');
      feedback.textContent=`${correct?'Juist! ':'Nog niet. '}${question.explanation}`;
      const quiz=questionElement.closest('[data-m20-quiz]');
      quiz.querySelector('[data-m20-quiz-score]').textContent=`${quiz.querySelectorAll('[data-m20-question][data-correct="true"]').length} / ${FESTO_QUIZ.length} juist`;
      return;
    }
    if(!event.target.closest('[data-m20-complete]'))return;
    progress[String(current)]=!isDone(current);saveProgress();renderChapter();
    showToast(isDone(current)?'Stap afgerond — goed bezig!':'Stap opnieuw geopend.');
  });
  $('#m20ReaderTabs').addEventListener('click',event=>{
    const button=event.target.closest('[data-reader-tab]');if(!button)return;
    selectPdfReaderTab(button.dataset.readerTab);button.focus();
  });
  $('#m20ReaderTabs').addEventListener('keydown',event=>{
    const buttons=Array.from($('#m20ReaderTabs').querySelectorAll('[data-reader-tab]'));
    let index=buttons.indexOf(document.activeElement);
    if(event.key==='ArrowRight')index=(index+1)%buttons.length;
    else if(event.key==='ArrowLeft')index=(index-1+buttons.length)%buttons.length;
    else if(event.key==='Home')index=0;
    else if(event.key==='End')index=buttons.length-1;
    else return;
    event.preventDefault();
    const button=buttons[index];selectPdfReaderTab(button.dataset.readerTab);button.focus();
  });
  $('#m20PdfReader').addEventListener('click',event=>{
    if(event.target.closest('[data-reader-close]'))closePdfReader();
  });
  $('#prev').addEventListener('click',()=>goTo(current-1));
  $('#next').addEventListener('click',()=>goTo(current+1));
  $('#menuBtn').addEventListener('click',()=>{
    const sidebar=$('#sidebar'),opened=sidebar.classList.toggle('open');
    $('#menuBtn').setAttribute('aria-expanded',opened?'true':'false');
  });
  document.addEventListener('keydown',event=>{
    const reader=$('#m20PdfReader');
    if(!reader.hidden){
      if(event.key==='Escape'){event.preventDefault();closePdfReader();return;}
      trapPdfReaderFocus(event);return;
    }
    if(event.key==='Escape'){$('#sidebar').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');}
  });
  saveProgress();
  renderChapter();
})();
