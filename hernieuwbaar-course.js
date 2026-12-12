/*
 * TSmartLabs · Module 19 · hoofdstukken 2–9
 * Praktijkgerichte lesinhoud en interactieve modellen voor 5 Elektrische Installaties.
 * Schema's zijn functioneel/didactisch; geen uitvoerbare ontwerp- of aansluitplannen.
 */
(function (global) {
  'use strict';

  const STEP_NAMES = ['Ontdek','Begrijp','Onderzoek','Lees het schema','Simuleer','Oefen','Controleer jezelf','Toon wat je kunt'];
  const SOURCE = {
    go: {name:'GO! · Leerplan Elektrische installaties', url:'https://pro.g-o.be/download/GOPRO-1830562155-27746/GO%20SO%203de%20graad%20arbeidsmarktgerichte%20finaliteit%20-%20leerplan%20Elektrische%20installaties%20wijzigingen'},
    arei: {name:'FOD Economie · AREI en actuele boeken', url:'https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de'},
    areiHome: {name:'FOD Economie · veiligheid huishoudelijke installaties', url:'https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/veiligheid-van-huishoudelijke'},
    synergrid: {name:'Synergrid · technische voorschriften elektriciteit', url:'https://www.synergrid.be/nl/documentencentrum/technische-voorschriften/elektriciteit'},
    homologation: {name:'Synergrid · homologatie decentrale productie', url:'https://www.synergrid.be/nl/homologatie/elektriciteit/decentrale-productie-eenheden'},
    pv: {name:'Fluvius · zonnepanelen: verplichtingen', url:'https://www.fluvius.be/nl/groene-energie/zonnepanelen/verplichtingen'},
    battery: {name:'Fluvius · thuisbatterij en opslagsystemen', url:'https://www.fluvius.be/nl/groene-energie/thuisbatterij'},
    ev: {name:'Fluvius · private laadpaal melden', url:'https://www.fluvius.be/nl/elektrisch-rijden/wat-doet-fluvius/laadpaal-melden'},
    evTypes: {name:'Fluvius · soorten laadpalen', url:'https://www.fluvius.be/nl/elektrisch-rijden/elektrisch-laden/soorten-laadpalen'},
    heat: {name:'Vlaanderen · COP en warmtepomp (actuele EPB-pedia)', url:'https://www.vlaanderen.be/epb-pedia/technieken/verwarming-koeling-en-sanitair-warm-water/opwekking/types-van-warmtepompen/elektrische-warmtepomp/rekenmethode-ruimteverwarming-huidig'}
  };

  const COURSES = [
    {
      id:'pv', title:'Zonnepanelen en PV-omvormers', description:'Volg de omzetting van zonlicht naar elektrische energie en leer wat een PV-omvormer wel — en niet — vertelt.',
      tag:'OPWEKKEN · GELIJKSTROOM · OMVORMEN', lead:'Van invallend licht tot een energiestroom die in de woning kan worden gebruikt. Onderzoek de rol van PV-modules, DC-zijde en omvormer.',
      outcomes:['Leg uit dat PV-modules elektrische energie als gelijkstroom leveren aan de PV-zijde.','Onderscheid modulepiekvermogen in Wp/kWp van momentaan vermogen in kW en energie in kWh.','Beschrijf de functie van een omvormer en benoem welke gegevens voor een echte aansluiting nog ontbreken.'],
      concepts:[
        {term:'Wp en kWp',title:'Piekvermogen van modules',text:'Wattpiek beschrijft het opgegeven piekvermogen onder vastgelegde testomstandigheden. Het is geen belofte dat een dak op elk moment dat vermogen levert.'},
        {term:'DC',title:'Gelijkstroom aan de PV-zijde',text:'PV-cellen leveren gelijkstroom. De precieze stringopbouw en elektrische grenzen hangen af van modulegegevens, ontwerp, omvormer en omstandigheden.'},
        {term:'MPPT',title:'Werken rond een vermogenspunt',text:'Een MPPT-regeling zoekt een geschikt werkpunt voor de aangesloten PV-generator wanneer omstandigheden veranderen. De uitvoering verschilt per omvormer.'},
        {term:'DC → AC',title:'Omvormer',text:'Een netgekoppelde PV-omvormer zet elektrische energie om naar de voor het systeem vereiste vorm en heeft productspecifieke besturings- en beveiligingsfuncties.'}
      ],
      safety:'PV-modules kunnen bij licht spanning leveren. Een uitgeschakelde omvormer betekent dus niet automatisch dat elk deel aan de DC-zijde spanningsloos is. Open geen toestel en raak geen bedrading aan; volg de werkplaatsprocedure en begeleiding.',
      scenario:{title:'Een wolk schuift voor de zon',context:'De woningvraag blijft ongeveer gelijk, maar de instraling op de PV-modules neemt af. Je ziet dat de gemeten PV-opwekking daalt.',question:'Welke verklaring is het meest zorgvuldig?',choices:[
        {text:'Minder instraling kan de beschikbare PV-opwekking verminderen; de echte waarde hangt ook af van temperatuur, oriëntatie, schaduw en systeem.',correct:true,feedback:'Juist. Instraling beïnvloedt de opbrengst, maar één omgevingsfactor bepaalt niet alleen de volledige systeemuitkomst.'},
        {text:'De digitale meter heeft de zonnepanelen uitgeschakeld omdat de woning weinig verbruikt.',correct:false,feedback:'Niet juist. Een digitale meter meet energiestromen; hij is niet automatisch de regelaar van de PV-modules.'},
        {text:'Het opgegeven Wp-vermogen moet op elk moment gelijk zijn aan het AC-vermogen.',correct:false,feedback:'Niet juist. Wp is een piekwaarde onder testomstandigheden. Werkelijke DC-opwekking en AC-uitgang veranderen met omstandigheden en omzetting.'}
      ]},
      diagram:{title:'Functionele energieroute van een PV-systeem',caption:'De blokken tonen functies. De werkelijke beveiligingen, scheiders, kabels, omvormertypes en netvoorwaarden volgen uit het ontwerp, de actuele voorschriften en de documentatie van de gekozen toestellen.',nodes:[['Zonlicht','energiebron'],['PV-modules','DC-opwekking'],['PV-zijde','ontwerpafhankelijk'],['Omvormer','DC → AC'],['Woning / net','gebruik of uitwisseling']]},
      sequence:{question:'Zet de hoofdfuncties in de volgorde van bron naar woning.',items:[['sun','Zonlicht levert energie aan de PV-modules'],['dc','PV-modules leveren gelijkstroom aan de PV-zijde'],['inv','De omvormer verzorgt omzetting en systeemfuncties'],['home','Energie komt beschikbaar voor woning en systeemuitwisseling']],answer:['sun','dc','inv','home'],success:'Correct. Je volgt de functionele keten van bron via omzetting naar de woning.',retry:'Begin bij de energiebron. De omvormer komt na de PV-zijde, niet vóór de modules.'},
      sim:{type:'pv', title:'Schat de PV-uitgang in een eenvoudig model',intro:'Pas instraling en een globale schaduwfactor aan. Dit is een rekenmodel, geen opbrengstvoorspelling of dimensioneringsinstrument.',controls:[
        {key:'pvKw',label:'Opgegeven PV-piekvermogen',unit:'kWp',min:1,max:10,step:.5,value:4},
        {key:'irradiance',label:'Instraling op het vlak',unit:'W/m²',min:0,max:1000,step:50,value:650},
        {key:'shadeLoss',label:'Aangenomen verlies door schaduw',unit:'%',min:0,max:80,step:5,value:10},
        {key:'inverterLimit',label:'Voorbeeldgrens AC-uitgang omvormer',unit:'kW',min:1,max:10,step:.2,value:3.6}
      ]},
      practices:[
        {question:'Een PV-generator heeft in dit oefenvoorbeeld 4 kWp. De instraling is 500 W/m². Schaduw, temperatuur en verliezen negeren we. Wat is de geschatte DC-opwekking volgens de eenvoudige verhouding?',choices:[['0,5 kW','0,5 kW'],['2,0 kW','2,0 kW'],['4,0 kW','4,0 kW']],correct:1,feedback:'Juist. 4 kWp × 500/1000 ≈ 2,0 kW DC in dit sterk vereenvoudigde voorbeeld.'},
        {question:'De meter toont op dit moment 1,8 kW teruglevering. Welke grootheid is dat?',choices:[['Momentaan vermogen','Momentaan vermogen'],['Opgeslagen energie in kWh','Opgeslagen energie in kWh'],['Het gegarandeerde piekvermogen van elk paneel','Het gegarandeerde piekvermogen van elk paneel']],correct:0,feedback:'Juist. kW is vermogen op een moment; kWh is energie over een tijdsduur.'},
        {question:'Een paneelgroep is deels beschaduwd. Wat is de beste eerste digitale stap?',choices:[['Installatiegegevens en omvormerstatus/documentatie controleren; niet zelf een onder spanning staande kast openen.','Installatiegegevens en omvormerstatus/documentatie controleren; niet zelf een onder spanning staande kast openen.'],['Een willekeurige parameter in de omvormer wijzigen.','Een willekeurige parameter in de omvormer wijzigen.'],['Een grotere beveiliging plaatsen zonder berekening.','Een grotere beveiliging plaatsen zonder berekening.']],correct:0,feedback:'Juist. Begin met waarneming en documentatie. Een wijziging aan instellingen of beveiliging is geen proefondervindelijke leerlinghandeling.'}
      ],
      quiz:[
        {q:'Welke stroom leveren PV-modules aan hun PV-zijde?',a:['Gelijkstroom (DC)','Wisselstroom (AC)','Altijd warmte zonder elektrische energie'],c:0,why:'PV-modules leveren gelijkstroom aan de PV-zijde.'},
        {q:'Waarvoor staat Wp bij een PV-module?',a:['Een piekvermogen onder vastgelegde testomstandigheden','Een jaarlijkse energieopbrengst','De maximale stroom van het openbare net'],c:0,why:'Wp is een vermogensgrootheid, geen jaaropbrengst.'},
        {q:'Wat doet een PV-omvormer in grote lijnen?',a:['Zet energie om en verzorgt systeemfuncties volgens het gekozen toestel','Slaat alle energie op in de digitale meter','Maakt de PV-modules spanningsloos zodra er licht is'],c:0,why:'Omvormers zetten energie om en voeren toestelafhankelijke functies uit.'},
        {q:'Welke eenheid hoort bij energie over een periode?',a:['kWh','kW','Wp'],c:0,why:'kWh is energie; kW en Wp zijn vermogens.'},
        {q:'Wat moet je gebruiken om een echt PV-systeem aan te sluiten?',a:['Het actuele installatiedossier, de documentatie van de exacte toestellen en geldende regels','Alleen een generiek blokschema','Een waarde die je van een andere woning overneemt'],c:0,why:'Een functioneel schema bevat geen product- of installatiegegevens.'}
      ],
      final:{title:'Casus · lagere opwekking na een dakwijziging',context:'Na een renovatie valt er op bepaalde uren schaduw op een deel van de PV-modules. De bewoner vraagt of de omvormer “stuk” is. Je hebt geen meetgegevens of toesteltype.',question:'Welke eerste reactie is technisch én veilig?',choices:[
        {text:'Zeg dat de omvormer zeker defect is en vervang hem.',correct:false},
        {text:'Leg uit dat schaduw een mogelijke factor is; verzamel tijdstip, status en documentatie en laat de installatie volgens de juiste bevoegdheid controleren.',correct:true},
        {text:'Open de omvormer terwijl de zon schijnt om de DC-aansluitingen te bekijken.',correct:false}
      ],rubric:['Ik onderscheid opwekking, omzetting en energiemeting.','Ik benoem dat instraling, schaduw, temperatuur en configuratie de uitkomst beïnvloeden.','Ik kies eerst voor gegevens en documentatie; ik raak geen mogelijk actieve PV-bedrading aan.']},
      sources:['go','arei','synergrid','homologation','pv']
    },
    {
      id:'battery', title:'Thuisbatterijen en energieopslag', description:'Onderzoek capaciteit, vermogen, laadtoestand en de rol van omvormer en batterijbeheer.',
      tag:'OPSLAAN · LADEN · ONTLADEN', lead:'Een batterij verplaatst energie in de tijd. Ontdek waarom kWh, kW en laadstatus verschillende vragen beantwoorden.',
      outcomes:['Onderscheid opslagcapaciteit in kWh van laad- en ontlaadvermogen in kW.','Leg uit hoe de laadtoestand de beschikbare modelenergie beïnvloedt.','Beschrijf waarom batterij, vermogenselektronica, batterijbeheer en netvoorwaarden als systeem bekeken worden.'],
      concepts:[
        {term:'Capaciteit · kWh',title:'Hoeveel energie kan worden opgeslagen?',text:'De opgegeven capaciteit beschrijft een hoeveelheid energie. De bruikbare energie hangt onder meer af van het gekozen product, de ingestelde grenzen en de systeemtoestand.'},
        {term:'Vermogen · kW',title:'Hoe snel wordt energie geleverd?',text:'Het laad- en ontlaadvermogen begrenst de snelheid waarmee de batterij energie kan opnemen of afgeven. Een grote capaciteit garandeert dus geen hoog vermogen.'},
        {term:'SOC',title:'State of charge',text:'De laadtoestand is een indicatie van de hoeveelheid opgeslagen energie ten opzichte van een referentie. Een weergegeven percentage is niet automatisch gelijk aan alle bruikbare energie.'},
        {term:'BMS en omvormer',title:'Bewaken en omzetten',text:'Een batterijbeheersysteem bewaakt batterijparameters volgens de productopbouw. Een geschikte vermogenselektronische interface regelt laden en ontladen.'}
      ],
      safety:'Batterijen kunnen ook wanneer de netvoeding is uitgeschakeld energie leveren. Chemie, opslag, ventilatie, beveiliging, communicatie en noodprocedure verschillen per systeem. Volg de fabrikantdocumentatie en werkplaatsinstructies; open nooit batterijmodules.',
      scenario:{title:'Een avond met weinig zon',context:'De woning vraagt 2 kW. De batterij staat op een lage laadtoestand en heeft een begrensd ontlaadvermogen. De netverbinding is beschikbaar.',question:'Welke conclusie is correct?',choices:[
        {text:'De batterij kan een deel van de vraag leveren als energie en vermogen beschikbaar zijn; een resterend tekort kan via het net komen.',correct:true,feedback:'Juist. Zowel opgeslagen energie als het toegelaten vermogen begrenst de bijdrage.'},
        {text:'Een batterij van 10 kWh levert automatisch 10 kW gedurende één uur.',correct:false,feedback:'Niet juist. kWh is energie en kW is vermogen. Capaciteit legt het vermogen niet vast.'},
        {text:'De digitale meter maakt van het netvermogen batterijvermogen.',correct:false,feedback:'Niet juist. De meter registreert uitwisseling; een geschikt opslagsysteem en regeling bepalen de batterijwerking.'}
      ]},
      diagram:{title:'Opslag als onderdeel van een energiesysteem',caption:'De interface kan AC- of DC-gekoppeld zijn en verschilt per systeem. De pijl toont een functionele relatie, geen vaste richting voor laden en ontladen. Dit schema legt geen batterijtype, klemmenplan, beveiliging of toelaatbare netuitwisseling vast.',nodes:[['PV / net','beschikbare energie'],['Omvormer','systeeminterface'],['Batterij + BMS','opslag en bewaking'],['Regeling','toestelafhankelijk'],['Woning','vraag op ander moment']]},
      sequence:{question:'Zet deze redenering in de juiste volgorde voor een modelontlading.',items:[['soc','Lees de laadtoestand en modelcapaciteit'],['energy','Schat de beschikbare energie in kWh'],['power','Controleer het gevraagde en toegelaten vermogen in kW'],['balance','Vergelijk de batterijbijdrage met resterende vraag en netuitwisseling']],answer:['soc','energy','power','balance'],success:'Goed. Je controleert eerst energie en daarna de vermogensgrens.',retry:'Denk aan de volgorde: laadtoestand → beschikbare energie → vermogen → resterende energiebalans.'},
      sim:{type:'battery', title:'Ontladen binnen energie- en vermogensgrenzen',intro:'Het model laat een batterij gedurende één ingestelde tijdstap een deel van de woningvraag opvangen. Een vaste voorbeeldrendementwaarde is alleen voor deze oefening.',controls:[
        {key:'capacity',label:'Voorbeeldcapaciteit',unit:'kWh',min:2,max:20,step:1,value:10},
        {key:'soc',label:'Laadtoestand',unit:'%',min:0,max:100,step:5,value:35},
        {key:'request',label:'Gevraagde batterijbijdrage',unit:'kW',min:0,max:6,step:.2,value:2.4},
        {key:'maxPower',label:'Voorbeeldgrens ontlaadvermogen',unit:'kW',min:.5,max:6,step:.5,value:2.5},
        {key:'minutes',label:'Tijdstap',unit:'min',min:15,max:180,step:15,value:60}
      ]},
      practices:[
        {question:'Een modelbatterij heeft 8 kWh capaciteit en staat op 50%. Hoeveel nominale energie volgt uit die eenvoudige verhouding vóór reserves en verliezen?',choices:[['4 kWh','4 kWh'],['8 kW','8 kW'],['16 kWh','16 kWh']],correct:0,feedback:'Juist. 8 kWh × 0,50 = 4 kWh nominale modelenergie; bruikbare energie kan anders zijn.'},
        {question:'Welke combinatie beschrijft de batterij het best?',choices:[['Capaciteit in kWh en laad/ontlaadvermogen in kW','Alleen spanning in volt','Alleen het percentage op het scherm']],correct:0,feedback:'Juist. Je hebt zowel de energie-inhoud als het vermogen nodig.'},
        {question:'Wat is de veiligste reactie als de batterij een storingsmelding toont?',choices:[['Foutcode en toestelhandleiding raadplegen volgens de afgesproken procedure; niet zelf de module openen.','De behuizing openen om te kijken of er een losse cel is.','Een willekeurige instelling resetten tot de melding verdwijnt.']],correct:0,feedback:'Juist. Werk met het exacte toestel en binnen de bevoegdheid; batterijmodules zijn geen oefenobject om open te maken.'}
      ],
      quiz:[
        {q:'Welke eenheid past bij batterijcapaciteit?',a:['kWh','kW','W/m²'],c:0,why:'Capaciteit is een hoeveelheid energie.'},
        {q:'Welke eenheid past bij een maximaal laadvermogen?',a:['kW','kWh','Wp'],c:0,why:'Vermogen wordt in W of kW uitgedrukt.'},
        {q:'Wat betekent SOC?',a:['Indicatie van de laadtoestand','Type netaansluiting','Nominale wisselspanning'],c:0,why:'SOC staat voor state of charge.'},
        {q:'Welke onderdelen beïnvloeden de batterijwerking?',a:['Batterij, passende interface, regeling en systeemgrenzen','Alleen de digitale meter','Alleen de capaciteit in kWh'],c:0,why:'Opslag werkt als onderdeel van een samengesteld systeem.'},
        {q:'Mag je aannemen dat elke batterij uit het net mag terugleveren?',a:['Nee; controleer configuratie, homologatie en actuele netvoorwaarden','Ja, elke batterij doet dat automatisch','Ja, zolang ze een display heeft'],c:0,why:'Netparallelle werking is afhankelijk van goedgekeurde systeemopbouw en voorwaarden.'}
      ],
      final:{title:'Casus · energie voor de avond',context:'Een klant heeft een batterij met een displaypercentage, maar je kent de bruikbare capaciteit, vermogensgrens en ingestelde reserve niet. De avondvraag is hoger dan PV-opwekking.',question:'Wat kun je verantwoord uitleggen?',choices:[
        {text:'Het percentage is voldoende om exact te berekenen hoeveel minuten de woning blijft werken.',correct:false},
        {text:'Opslag kan een deel van de vraag verschuiven, maar voor een berekening zijn bruikbare energie, ontlaadvermogen, rendement, regeling en systeemgegevens nodig.',correct:true},
        {text:'De batterij kan zonder omvormer alle toestellen rechtstreeks voeden.',correct:false}
      ],rubric:['Ik gebruik kWh voor energie en kW voor vermogen.','Ik benoem laadtoestand, toegelaten grenzen en rendement als modelvoorwaarden.','Ik controleer voor echte werkzaamheden de exacte documentatie en systeemconfiguratie.']},
      sources:['go','arei','synergrid','homologation','battery']
    },
    {
      id:'ev', title:'Laadpalen en elektrische voertuigen', description:'Volg de laadketen, onderscheid AC-laden van DC-laden en onderzoek slim vermogensbeheer.',
      tag:'LADEN · BEVEILIGEN · VERMOGEN BEHEREN', lead:'Een laadpunt is meer dan een stopcontact. Ontdek hoe laadpunt, wagen en woning met elkaar afstemmen.',
      outcomes:['Benoem de basisfunctie van een laadpunt en de onboard charger in een EV.','Leg uit hoe dynamisch vermogensbeheer de laadstroom kan aanpassen aan de overige woningvraag.','Onderscheid unidirectioneel laden van bidirectioneel laden en benoem waarom de netvoorwaarden verschillen.'],
      concepts:[
        {term:'EVSE',title:'Laadpunt en laadcontrole',text:'De EVSE verzorgt een gecontroleerde laadverbinding en wisselt informatie uit met het voertuig. De concrete functies en beschermingen zijn productafhankelijk.'},
        {term:'AC-laden',title:'Onboard charger in de wagen',text:'Bij AC-laden verzorgt de boordlader van het voertuig de omzetting naar de vorm waarmee de tractiebatterij wordt geladen. Toegelaten vermogen hangt af van laadpunt, wagen en aansluiting.'},
        {term:'DC-laden',title:'Omzetting buiten de wagen',text:'Bij DC-laden staat de vermogenselektronica voor de DC-laadstroom doorgaans in de laadinstallatie. Het laadstation en voertuig moeten compatibel zijn.'},
        {term:'Load balancing',title:'Vermogen delen',text:'Een regeling kan het laadvermogen verlagen wanneer andere woninglasten stijgen. Dat kan alleen binnen de mogelijkheden en juiste configuratie van de volledige installatie.'}
      ],
      safety:'Laadpunt, voertuiglader en aansluiting moeten als compatibel systeem worden bekeken. Beveiliging, meetmethode, fasen en instellingen zijn niet universeel. Voor een echte installatie: exacte handleiding, actuele AREI-regels en netbeheerder raadplegen.',
      scenario:{title:'Koken en laden tegelijk',context:'De woning gebruikt veel vermogen wanneer een laadbeurt bezig is. Het laadpunt ondersteunt dynamisch vermogensbeheer en verlaagt tijdelijk het gevraagde laadvermogen.',question:'Welke uitspraak past bij die werking?',choices:[
        {text:'Een compatibele regeling kan het laadvermogen tijdelijk aanpassen aan de overige belasting en ingestelde grenzen.',correct:true,feedback:'Juist. Load balancing kan het vermogen aanpassen wanneer de volledige meet- en regelketen daarvoor geschikt is.'},
        {text:'De laadpaal verhoogt altijd haar vermogen zodat de auto sneller klaar is.',correct:false,feedback:'Niet juist. Een vermogensbeheersysteem kan juist begrenzen; het kan de aansluiting niet onbeperkt vergroten.'},
        {text:'Een laadpunt zet automatisch elke woningkring om naar gelijkstroom.',correct:false,feedback:'Niet juist. De laadfunctie is beperkt tot de laadketen en de daarvoor ontworpen apparatuur.'}
      ]},
      diagram:{title:'Functionele laadketen',caption:'Eenrichtings- en tweerichtingssystemen hebben verschillende functies en netvoorwaarden. Dit schema toont geen beveiligingswaarden, fasen, kabels of klemmen.',nodes:[['Woninginstallatie','voedingsbron'],['Beveiligde kring','ontwerp per situatie'],['Laadpunt EVSE','controle en communicatie'],['Boordlader','bij AC-laden'],['Tractiebatterij','energieopslag in voertuig']]},
      sequence:{question:'Volg de route bij gewoon AC-laden van woning naar voertuig.',items:[['supply','Woninginstallatie levert elektrische energie'],['evse','Laadpunt controleert de laadverbinding'],['vehicle','De boordlader in de wagen verzorgt de AC/DC-omzetting'],['battery','De tractiebatterij slaat energie op']],answer:['supply','evse','vehicle','battery'],success:'Correct. Bij gewoon AC-laden zit de boordlader in het voertuig.',retry:'Volg de energieroute van woning naar EVSE, vervolgens via de boordlader naar de tractiebatterij.'},
      sim:{type:'ev', title:'Laadvermogen aanpassen aan de woningvraag',intro:'Een denkmodel toont hoe een regelbaar laadpunt minder vermogen kan vragen wanneer andere lasten stijgen. Werkelijke limieten worden niet berekend.',controls:[
        {key:'requestKw',label:'Gevraagd laadvermogen',unit:'kW',min:0,max:11,step:.5,value:7},
        {key:'houseKw',label:'Overige woningbelasting',unit:'kW',min:0,max:14,step:.5,value:5},
        {key:'siteLimitKw',label:'Voorbeeldgrens voor totale woningvraag',unit:'kW',min:3,max:20,step:1,value:12},
        {key:'hours',label:'Duur van de laadsessie',unit:'uur',min:.5,max:10,step:.5,value:3}
      ]},
      practices:[
        {question:'Een compatibele load-balancingregeling merkt dat andere woninglasten toenemen. Wat kan ze doen?',choices:[['Het laadvermogen begrenzen binnen de ingestelde systeemlimiet','Het laadvermogen begrenzen binnen de ingestelde systeemlimiet'],['De aansluitcapaciteit van de straat automatisch vergroten','De aansluitcapaciteit van de straat automatisch vergroten'],['De digitale meter gebruiken als laadkabel','De digitale meter gebruiken als laadkabel']],correct:0,feedback:'Juist. De regelaar kan de laadbehoefte aanpassen; hij vergroot de netaansluiting niet.'},
        {question:'Wie verzorgt bij gewoon AC-laden de omzetting voor de tractiebatterij?',choices:[['De boordlader in de wagen','De digitale meter','De hoofdschakelaar']],correct:0,feedback:'Juist. Bij AC-laden gebruikt de wagen haar onboard charger.'},
        {question:'Wat maakt bidirectioneel laden bijzonder?',choices:[['Energie kan onder bepaalde systeem- en netvoorwaarden ook terugstromen.','Het voertuig laadt altijd met het dubbele vermogen.','Het werkt zonder compatibele omvormer of regeling.']],correct:0,feedback:'Juist. Teruglevering vraagt geschikte apparatuur en naleving van actuele voorwaarden.'}
      ],
      quiz:[
        {q:'Wat is een kernfunctie van een EVSE?',a:['Een gecontroleerde laadverbinding met het voertuig beheren','De volledige woninginstallatie meten en keuren','De tractiebatterij demonteren'],c:0,why:'De EVSE beheert de laadverbinding en communiceert met het voertuig.'},
        {q:'Waar zit bij gewoon AC-laden de boordlader?',a:['In het voertuig','In de digitale meter','Altijd in de PV-omvormer'],c:0,why:'De boordlader van de wagen verzorgt de omzetting bij AC-laden.'},
        {q:'Wat doet dynamisch vermogensbeheer in dit model?',a:['Laadvermogen aanpassen aan de gemeten belasting en ingestelde grens','De aansluitwaarde onbeperkt verhogen','De woningvraag uitschakelen'],c:0,why:'Load balancing kan de laadstroom aanpassen binnen een compatibele configuratie.'},
        {q:'Wat is nodig voor bidirectioneel laden?',a:['Geschikte compatibele apparatuur en naleving van relevante netvoorwaarden','Alleen een langere laadkabel','Een digitale meter zonder andere apparatuur'],c:0,why:'Bidirectionele werking is een systeemfunctie, geen standaardgevolg van elke laadpaal.'},
        {q:'Welke informatie hoort bij de voorbereiding van een echte laadpuntinstallatie?',a:['Toestelgegevens, installatiegegevens, actuele AREI- en netbeheerdervoorwaarden','Alleen de kleur van de laadkabel','Een waarde uit een willekeurige simulatie'],c:0,why:'De echte keuze is afhankelijk van het toestel en de installatie.'}
      ],
      final:{title:'Casus · laadpunt bij een woning met warmtepomp',context:'Een woning heeft een warmtepomp en een laadpunt. De bewoner merkt dat laden soms trager gaat wanneer andere grote verbruikers actief zijn.',question:'Welke uitleg is het meest waarschijnlijk als het laadpunt dynamisch stuurt?',choices:[
        {text:'Het laadpunt kan tijdelijk worden begrensd om binnen een ingestelde totale belasting te blijven.',correct:true},
        {text:'De warmtepomp zet de EV-batterij automatisch om naar netstroom.',correct:false},
        {text:'Een lagere laadsnelheid bewijst altijd dat de kabel defect is.',correct:false}
      ],rubric:['Ik benoem dat het laadvermogen kan variëren.','Ik controleer of meet- en regelapparatuur compatibel is en welke limieten gelden.','Ik verwijs voor een echte aansluiting naar documentatie, AREI en netbeheerder.']},
      sources:['go','arei','synergrid','ev','evTypes']
    },
    {
      id:'heatpump', title:'Warmtepompen', description:'Volg warmte uit de omgeving naar een woning en onderscheid elektrisch opgenomen vermogen van geleverde warmte.',
      tag:'WARMTE VERPLAATSEN · ELEKTRISCHE AANDRIJVING', lead:'Een warmtepomp gebruikt elektrische energie om warmte te verplaatsen. Onderzoek hoe COP en bedrijfsomstandigheden samenhangen.',
      outcomes:['Beschrijf in grote lijnen hoe een warmtepomp warmte van een bron naar een afgiftesysteem verplaatst.','Bereken een eenvoudige COP-verhouding met thermisch vermogen en elektrisch opgenomen vermogen.','Leg uit waarom elektrische voeding, beveiliging en aansturing toestelafhankelijk zijn.'],
      concepts:[
        {term:'Warmtebron',title:'Lucht, bodem of water',text:'Een warmtepomp neemt warmte op uit een bron. Het type bron en de installatie bepalen mee de werking en het beschikbare temperatuurtraject.'},
        {term:'Compressor',title:'Elektrisch aangedreven kringproces',text:'De compressor vraagt elektrische energie. Samen met warmtewisselaars en regeling maakt hij deel uit van het warmtepompprincipe.'},
        {term:'COP',title:'Verhouding op een meetpunt',text:'COP = afgegeven thermisch vermogen / opgenomen elektrisch vermogen. De waarde verandert met bedrijfsomstandigheden en is geen vaste garantie voor een seizoen.'},
        {term:'Systeemdelen',title:'Meer dan een buitenunit',text:'Een installatie kan buiten- en binnenunit, circulatiepomp, regeling, elektrisch bijverwarmingselement en andere delen bevatten. De gekozen handleiding bepaalt wat aanwezig is.'}
      ],
      safety:'Het thermische vermogen is niet hetzelfde als het elektrische aansluitvermogen. Gebruik bij elektrische voorbereiding de kenplaat en documentatie van het exacte toestel, inclusief eventuele bijkomende verwarming. Beveiligingen, fasen en kringen zijn niet universeel.',
      scenario:{title:'Warmte en elektriciteit vergelijken',context:'Een voorbeeldwarmtepomp levert op een bepaald meetpunt 6 kW thermisch vermogen en neemt 2 kW elektrisch vermogen op. Verliezen en hulpverbruik zijn in dit eenvoudige voorbeeld niet apart uitgewerkt.',question:'Wat is de berekende COP op dit meetpunt?',choices:[
        {text:'3, want 6 kW thermisch / 2 kW elektrisch = 3.',correct:true,feedback:'Juist. Dit is een verhouding op een bepaald meetpunt; ze voorspelt niet op zichzelf het seizoensrendement.'},
        {text:'0,33, want je deelt het elektrisch vermogen door het thermische vermogen.',correct:false,feedback:'Niet juist. In deze definitie deel je het afgegeven thermische vermogen door het opgenomen elektrische vermogen.'},
        {text:'6 kWh, want warmte is altijd energie per uur.',correct:false,feedback:'Niet juist. Hier vergelijken we twee vermogens en berekenen we een verhouding zonder eenheid.'}
      ]},
      diagram:{title:'Warmtepomp: energie- en warmtestroom',caption:'Vereenvoudigd principe van een gangbaar elektrisch dampcompressiesysteem; toestelvarianten en regeling kunnen verschillen. Dit is geen koeltechnisch schema, aansluitschema of aanwijzing voor een specifieke elektrische kring.',nodes:[['Warmtebron','lucht / bodem / water'],['Verdamper','warmte opnemen'],['Compressor','elektrisch aangedreven'],['Condensor','warmte afgeven'],['Expansieorgaan','kringloop hervatten']]},
      sequence:{question:'Zet de hoofdfasen van een eenvoudig dampcompressiesysteem in volgorde.',items:[['source','De verdamper neemt warmte op uit de bron'],['compressor','De compressor comprimeert het koelmiddel met elektrische aandrijving'],['condenser','De condensor geeft warmte af aan het afgiftesysteem'],['expansion','Het expansieorgaan verlaagt de druk voor de volgende cyclus']],answer:['source','compressor','condenser','expansion'],success:'Correct. Dit is de vereenvoudigde kringloop van een gangbaar dampcompressiesysteem; niet elk toestel is identiek opgebouwd.',retry:'Volg: warmte opnemen in de verdamper → comprimeren → warmte afgeven in de condensor → expansie en terug naar de verdamper.'},
      sim:{type:'heatpump', title:'COP en vermogen op één voorbeeldpunt',intro:'Kies elektrisch opgenomen vermogen, een voorbeeld-COP en bedrijfsduur. De COP is hier een opgegeven scenario-invoer, geen vaste toestelwaarde.',controls:[
        {key:'electricKw',label:'Elektrisch opgenomen vermogen',unit:'kW',min:.5,max:8,step:.1,value:2},
        {key:'cop',label:'COP voor dit voorbeeldpunt',unit:'',min:1.5,max:5,step:.1,value:3},
        {key:'hours',label:'Bedrijfsduur',unit:'uur',min:1,max:24,step:1,value:4}
      ]},
      practices:[
        {question:'Een voorbeeldwarmtepomp levert 9 kW warmte bij 3 kW elektrisch vermogen. Wat is COP op dit punt?',choices:[['3','3'],['6','6'],['27','27']],correct:0,feedback:'Juist. 9 / 3 = 3. COP is hier een dimensieloze verhouding.'},
        {question:'Welke waarde gebruik je voor de elektrische voeding?',choices:[['Elektrische gegevens van de exacte toestelhandleiding en kenplaat','Het thermische vermogen uit een brochure alleen','Een vaste regel die voor elke warmtepomp geldt']],correct:0,feedback:'Juist. Elektrische aansluiting en beveiliging hangen af van het exacte product en de installatie.'},
        {question:'Waarom kan COP in de praktijk veranderen?',choices:[['Warmtebron, gewenste afgiftetemperatuur, regeling en bedrijfsomstandigheden veranderen.','Omdat kWh en kW hetzelfde betekenen.','Omdat de digitale meter de COP vast instelt.']],correct:0,feedback:'Juist. COP is afhankelijk van bedrijfsomstandigheden; een gekozen meetpunt is geen seizoensgarantie.'}
      ],
      quiz:[
        {q:'Wat doet een warmtepomp in grote lijnen?',a:['Warmte verplaatsen met elektrische aandrijving','Alle elektrische energie zonder kringproces in warmte omzetten','Elektriciteit rechtstreeks opslaan in water'],c:0,why:'Een warmtepomp verplaatst warmte vanuit een bron naar een afgiftesysteem.'},
        {q:'Hoe bereken je COP op een meetpunt?',a:['Thermisch afgegeven vermogen / elektrisch opgenomen vermogen','Elektrisch vermogen / kabellengte','Capaciteit in kWh / spanning'],c:0,why:'COP is de verhouding tussen thermisch afgegeven en elektrisch opgenomen vermogen.'},
        {q:'Is COP het hele jaar constant?',a:['Nee, bedrijfsomstandigheden beïnvloeden de waarde','Ja, elk toestel heeft exact COP 3','Ja, zolang de digitale meter actief is'],c:0,why:'De COP verandert met onder meer bron- en afgiftetemperaturen en bedrijfscondities.'},
        {q:'Welke gegevens zijn nodig voor een echte elektrische aansluiting?',a:['Gegevens van het exacte toestel, ontwerp en actuele voorschriften','Alleen de warmtelevering in kW','Een generiek schema van een andere woning'],c:0,why:'Thermische en elektrische vermogens zijn verschillende grootheden.'},
        {q:'Wat is een juiste benadering van een storing?',a:['Status en foutcode volgens fabrikantdocumentatie onderzoeken binnen de bevoegdheid','De behuizing onder spanning openen','Een zwaardere beveiliging plaatsen zonder berekening'],c:0,why:'Veilig storingsonderzoek begint bij documentatie en procedure.'}
      ],
      final:{title:'Casus · “8 kW warmtepomp”',context:'Op een offerte staat dat een warmtepomp 8 kW warmte kan leveren. Een leerling denkt daarom dat het toestel altijd 8 kW elektrische energie opneemt.',question:'Welke uitleg corrigeert dat misverstand?',choices:[
        {text:'Thermische output en elektrisch opgenomen vermogen zijn verschillende grootheden; controleer het elektrische verbruik en toestelgegevens.',correct:true},
        {text:'Dat klopt altijd, want warmtevermogen en elektrisch vermogen zijn hetzelfde.',correct:false},
        {text:'De digitale meter zet thermisch vermogen om in elektrisch vermogen.',correct:false}
      ],rubric:['Ik benoem het verschil tussen kW thermisch en kW elektrisch.','Ik gebruik COP alleen voor de omstandigheden waarop die betrekking heeft.','Ik raadpleeg de kenplaat, handleiding en geldende installatievoorschriften.']},
      sources:['go','arei','heat']
    },
    {
      id:'protection', title:'Elektrische beveiligingen', description:'Onderscheid de functies van schakelen, overstroombeveiliging, differentieelbeveiliging en overspanningsbeveiliging.',
      tag:'BESCHERMEN · HERKENNEN · JUIST INTERPRETEREN', lead:'Een veilig systeem gebruikt verschillende componenten met verschillende functies. Geen enkel onderdeel vervangt automatisch de rest.',
      outcomes:['Leg het functieverschil uit tussen hoofdschakelaar, overstroombeveiliging, differentieelbeveiliging en SPD.','Koppel een eenvoudig storingsscenario aan de gepaste beveiligingsfunctie.','Leg uit waarom waarden en componentkeuze niet uit een generieke 3D-vorm kunnen worden afgeleid.'],
      concepts:[
        {term:'Hoofdschakelaar',title:'Installatie kunnen scheiden',text:'Een hoofdschakelaar dient voor bediening en scheiding volgens de installatieopbouw. De vorm alleen bepaalt niet welke beveiliging aanwezig is.'},
        {term:'Automaat of smeltveiligheid',title:'Overstroom',text:'Overstroombeveiliging beschermt tegen overstroom volgens de eigenschappen van het gekozen toestel en het ontwerp. Een automaat is geen differentieelbeveiliging.'},
        {term:'Differentieelbeveiliging',title:'Reststroom detecteren',text:'Een differentieelbeveiliging reageert op een stroomverschil volgens de eigenschappen van het toestel en de omstandigheden. Ze is niet automatisch een bescherming tegen overbelasting.'},
        {term:'SPD',title:'Transiënte overspanning',text:'Een overspanningsbeveiliging beperkt effecten van bepaalde transiënte overspanningen. Keuze, plaatsing en coördinatie zijn onderdeel van een echt ontwerp.'}
      ],
      safety:'Een component selecteren op basis van alleen kleur, breedte of een afbeelding is onveilig. Nominale waarden, type, netstelsel, kabels, foutstromen, fabrikantgegevens en actuele AREI-bepalingen horen bij de ontwerp- en controleopdracht.',
      scenario:{title:'Drie verschillende meldingen',context:'Je ziet drie situaties in een digitaal oefenbord: een automaat schakelt uit bij overbelasting, een differentieelbeveiliging reageert bij een reststroomscenario en er was een transiënte overspanning.',question:'Welke gedachte is juist?',choices:[
        {text:'De situaties vragen om onderscheid tussen overstroom-, differentieel- en overspanningsbeveiliging; componenten zijn niet onderling uitwisselbaar.',correct:true,feedback:'Juist. Elke beveiligingsfunctie reageert op een ander soort elektrisch verschijnsel.'},
        {text:'Een grotere automaat is altijd de oplossing voor elke uitschakeling.',correct:false,feedback:'Niet juist. De oorzaak moet worden vastgesteld; zomaar een zwaardere beveiliging plaatsen kan de bescherming tenietdoen.'},
        {text:'Een SPD vervangt de differentieelbeveiliging en de automaat.',correct:false,feedback:'Niet juist. De functies zijn verschillend en kunnen elkaar niet zomaar vervangen.'}
      ]},
      diagram:{title:'Beveiligingsfuncties herkennen',caption:'Dit is een functiematrix, geen intern bordbedradingsschema. De componenten, volgorde en waarden in een echt verdeelbord volgen uit het elektrische ontwerp en de actuele voorschriften.',nodes:[['Bedienen','scheiden'],['Overstroom','automaat / smeltveiligheid'],['Reststroom','differentieelbeveiliging'],['Overspanning','SPD'],['Controle','ontwerp en dossier']]},
      sequence:{question:'Zet de eerste stappen van een veilige analyse in volgorde.',items:[['observe','Noteer welk beveiligingstoestel en welke kring betrokken zijn'],['identify','Onderscheid mogelijke overstroom-, reststroom- of overspanningsverschijnselen'],['docs','Raadpleeg schema, toestelgegevens en opdracht'],['supervision','Stem een veilige vervolgstap af met de bevoegde leerkracht']],answer:['observe','identify','docs','supervision'],success:'Correct. Je vertrekt van de waarneming, onderscheidt de mogelijke functie, raadpleegt het dossier en stemt veilig af.',retry:'Begin met waarnemen en identificeren. Raadpleeg daarna het dossier en bespreek de veilige vervolgstap.'},
      sim:{type:'protection', title:'Welke functie past bij het scenario?',intro:'Koppel elk scenario aan een beschermingsfunctie. De simulatie kiest geen toestel, nominale waarde of plaatsing voor een echte installatie.',faults:[
        {question:'Een kring trekt door een foutieve belasting te veel stroom. Welke functie hoort bij overstroom?',choices:[['Overstroombeveiliging','over'],['Differentieelbeveiliging','rcd'],['SPD','spd']],correct:'over',feedback:'Overstroombeveiliging is de functie die je hierbij onderzoekt. De werkelijke diagnose en keuze vereisen gegevens.'},
        {question:'Het model registreert een stroomverschil dat bij een reststroomscenario hoort. Welke functie onderzoek je?',choices:[['SPD','spd'],['Differentieelbeveiliging','rcd'],['Hoofdschakelaar','switch']],correct:'rcd',feedback:'Een differentieelbeveiliging reageert op een reststroom volgens de eigenschappen van het toestel.'},
        {question:'Na een transiënte spanningspiek onderzoek je de bedoelde functie. Welke componentcategorie hoort erbij?',choices:[['Installatieautomaat','over'],['Hoofdschakelaar','switch'],['Overspanningsbeveiliging (SPD)','spd']],correct:'spd',feedback:'Een SPD is de categorie die bij bescherming tegen bepaalde transiënte overspanningen hoort.'}
      ]},
      practices:[
        {question:'Een automaat schakelt uit. Wat doe je in een echte werkplaats eerst?',choices:[['Volg de veilige werkprocedure, identificeer de oorzaak en raadpleeg het schema; plaats niet zomaar een grotere automaat.','Volg de veilige werkprocedure, identificeer de oorzaak en raadpleeg het schema; plaats niet zomaar een grotere automaat.'],['Vervang hem door de grootste automaat die past.','Vervang hem door de grootste automaat die past.'],['Overbrug hem zodat de kring blijft werken.','Overbrug hem zodat de kring blijft werken.']],correct:0,feedback:'Juist. De oorzaak en bescherming moeten samen worden onderzocht; nooit willekeurig een beveiliging verzwaren of overbruggen.'},
        {question:'Welke uitspraak over een differentieelbeveiliging klopt?',choices:[['Ze heeft een andere functie dan een automaat tegen overstroom.','Ze heeft een andere functie dan een automaat tegen overstroom.'],['Ze is altijd hetzelfde toestel als een hoofdschakelaar.','Ze is altijd hetzelfde toestel als een hoofdschakelaar.'],['Ze bepaalt de COP van een warmtepomp.','Ze bepaalt de COP van een warmtepomp.']],correct:0,feedback:'Juist. Differentieel- en overstroombeveiliging behandelen verschillende foutsoorten.'},
        {question:'Waarop baseer je componentkeuze in een echte installatie?',choices:[['Ontwerpgegevens, kenmerken van de installatie en actuele voorschriften','Op de kleur van een modelonderdeel','Op een generiek voorbeeld zonder berekening']],correct:0,feedback:'Juist. De 3D-weergave helpt herkennen, niet dimensioneren.'}
      ],
      quiz:[
        {q:'Welke functie hoort bij een installatieautomaat?',a:['Overstroombeveiliging volgens toestel en ontwerp','Reststroommeting als enige functie','Meting van kWh aan het net'],c:0,why:'Een installatieautomaat is een vorm van overstroombeveiliging.'},
        {q:'Welke functie hoort bij een differentieelbeveiliging?',a:['Reageren op reststroom volgens toestelkarakteristieken','Altijd beschermen tegen elke overbelasting','PV-spanning omzetten naar AC'],c:0,why:'De functie is onderscheiden van overstroombeveiliging.'},
        {q:'Waarvoor dient een SPD in grote lijnen?',a:['Effecten van bepaalde transiënte overspanningen beperken','De PV-generator opslaan','De hoofdschakelaar vervangen'],c:0,why:'SPD staat voor overspanningsbeveiliging.'},
        {q:'Mag je een beveiliging zomaar vervangen door een zwaarder exemplaar?',a:['Nee, eerst oorzaak en ontwerpgegevens onderzoeken','Ja, als de oude uitschakelt','Ja, als het toestel dezelfde kleur heeft'],c:0,why:'Een willekeurige wijziging kan de bescherming van de installatie aantasten.'},
        {q:'Wat vertelt een 3D-model over de nominale waarde van een beveiliging?',a:['Niet genoeg om die waarde vast te stellen','De exacte waarde, altijd','De kabeldoorsnede van elke kring'],c:0,why:'De modelvorm is generiek en geen technisch ontwerp.'}
      ],
      final:{title:'Casus · herhaald uitschakelen',context:'Een leerling meldt dat een kring regelmatig uitschakelt. Er zijn geen schema, meetresultaten of toestelgegevens beschikbaar.',question:'Wat is de juiste eerste aanpak?',choices:[
        {text:'Volg de werkplaatsveiligheid, identificeer het betrokken toestel en raadpleeg schema en bevoegde begeleiding voordat een oorzaak wordt vastgesteld.',correct:true},
        {text:'Overbrug de beveiliging om de les af te werken.',correct:false},
        {text:'Plaats een willekeurige zwaardere automaat.',correct:false}
      ],rubric:['Ik onderscheid overstroom, reststroom en overspanning.','Ik behandel uitschakelen als signaal om oorzaak en documentatie te onderzoeken.','Ik wijzig geen componentwaarde en overbrug geen beveiliging.']},
      sources:['go','arei','areiHome','synergrid']
    },
    {
      id:'ems', title:'Slim energiebeheer', description:'Ontdek hoe metingen, regels en flexibele verbruikers samenwerken zonder de meter of simulatie als magisch systeem te zien.',
      tag:'METEN · BESLISSEN · FLEXIBEL GEBRUIKEN', lead:'Een energiemanagementsysteem kan productie en vraag vergelijken en flexibele toestellen sturen binnen hun mogelijkheden.',
      outcomes:['Leg het verschil uit tussen meten en regelen.','Beschrijf hoe een EMS flexibele verbruikers kan sturen voor meer lokaal gebruik.','Leg uit waarom communicatie, instellingen en toestelcompatibiliteit nodig zijn.'],
      concepts:[
        {term:'Meting',title:'Waarnemen aan een punt',text:'Een meter of sensor levert meetinformatie volgens zijn meetprincipe en positie. Meting alleen start of stopt geen toestel.'},
        {term:'Regeling',title:'Een beslissing uitvoeren',text:'Een EMS gebruikt gegevens en ingestelde regels om een opdracht aan compatibele toestellen te geven. Welke signalen beschikbaar zijn hangt af van de opbouw.'},
        {term:'Flexibele last',title:'Verschuiven of begrenzen',text:'Een laadpunt, boiler of ander toestel kan soms op een geschikt moment of met een begrensd vermogen werken. Comfort, proces en toestelgrenzen blijven belangrijk.'},
        {term:'Zelfconsumptie',title:'Gelijktijdig lokaal gebruik',text:'Meer gelijktijdig gebruik van eigen PV kan de energiestromen veranderen. Het is niet automatisch de goedkoopste keuze: tarieven, opslagverliezen en gebruiksprofiel spelen mee.'}
      ],
      safety:'Een EMS mag nooit beveiligingen omzeilen of toestellen buiten hun toegelaten grenzen sturen. Gebruik compatibele apparatuur en documenteer ingestelde limieten; verander geen configuratie van een echte installatie zonder opdracht en bevoegdheid.',
      scenario:{title:'PV-overschot rond de middag',context:'De woning heeft tijdelijk meer PV-opwekking dan vaste vraag. Een laadpunt is beschikbaar, maar de wagen hoeft niet op volle snelheid te laden.',question:'Welke regel past bij een eenvoudig zelfconsumptiemodel?',choices:[
        {text:'Gebruik een compatibel EMS om een flexibele laadtaak binnen grenzen te verhogen; houd rekening met comfort en systeeminstellingen.',correct:true,feedback:'Juist. Flexibel verbruik kan worden afgestemd op beschikbare energie als de toestellen en regeling dat ondersteunen.'},
        {text:'Schakel de hoofdbeveiliging uit zodat er geen energie naar het net kan stromen.',correct:false,feedback:'Niet juist. Beveiligingen zijn geen energiemanagementschakelaars.'},
        {text:'De digitale meter bepaalt automatisch de laadtoestand van elk toestel.',correct:false,feedback:'Niet juist. De meter levert meetgegevens; een compatibele regeling en toestelinterface zijn nodig voor sturing.'}
      ]},
      diagram:{title:'Van meetwaarde naar regelactie',caption:'De communicatieroute verschilt per merk en configuratie. Dit is geen netwerk-, bus- of klemmenplan; het schema toont alleen de logische rolverdeling.',nodes:[['Meter / sensor','gegevens'],['EMS','regels en prioriteiten'],['Communicatie','compatibele interface'],['Flexibele last','vermogen aanpassen'],['Terugkoppeling','opnieuw meten']]},
      sequence:{question:'Zet de logica van een eenvoudige energieregeling in volgorde.',items:[['measure','Meet productie en vraag'],['compare','Vergelijk met ingestelde prioriteiten en grenzen'],['command','Stuur een opdracht naar een compatibel toestel'],['verify','Meet opnieuw en controleer de uitkomst']],answer:['measure','compare','command','verify'],success:'Correct. Een gesloten regeling meet, vergelijkt, stuurt en controleert opnieuw.',retry:'Een regelaar moet eerst informatie hebben en na de opdracht de uitkomst opnieuw controleren.'},
      sim:{type:'ems', title:'PV eerst naar vaste vraag, opslag en flexibel laden',intro:'Dit voorbeeld geeft voorrang aan vaste woningvraag, dan aan batterij-laden en daarna aan flexibel EV-laden. Batterijontlading, rendement en tarieven zijn niet gemodelleerd.',controls:[
        {key:'pvKw',label:'Actuele PV-opwekking',unit:'kW',min:0,max:8,step:.2,value:5.2},
        {key:'homeKw',label:'Vaste woningvraag',unit:'kW',min:0,max:6,step:.2,value:1.8},
        {key:'batteryChargeKw',label:'Voorbeeldgrens batterij laden',unit:'kW',min:0,max:5,step:.2,value:2.5},
        {key:'evSolarKw',label:'Maximaal flexibel EV-laden uit overschot',unit:'kW',min:0,max:8,step:.2,value:3}
      ]},
      practices:[
        {question:'De meter registreert een PV-overschot. Wat is het verschil tussen meter en EMS?',choices:[['De meter meet; een compatibele EMS-regeling kan op basis van gegevens een toestel sturen.','De meter meet; een compatibele EMS-regeling kan op basis van gegevens een toestel sturen.'],['De meter start altijd de laadpaal.','De meter start altijd de laadpaal.'],['De EMS is zelf een beveiligingsautomaat.','De EMS is zelf een beveiligingsautomaat.']],correct:0,feedback:'Juist. Meten en regelen zijn twee verschillende functies.'},
        {question:'Waarom moet een flexibel toestel compatibel zijn met de regelaar?',choices:[['Voor meetgegevens, communicatie en toegelaten stuurmogelijkheden.','Voor meetgegevens, communicatie en toegelaten stuurmogelijkheden.'],['Omdat een willekeurige software-update spanning kan veranderen.','Omdat een willekeurige software-update spanning kan veranderen.'],['Omdat elke meter alle producten automatisch aanstuurt.','Omdat elke meter alle producten automatisch aanstuurt.']],correct:0,feedback:'Juist. De meet- en stuurketen moet technisch compatibel zijn.'},
        {question:'Wat mag een energiebeheerregelaar nooit doen?',choices:[['Beveiligingen omzeilen of een toestel buiten de toegelaten grenzen sturen.','Beveiligingen omzeilen of een toestel buiten de toegelaten grenzen sturen.'],['Een compatibele laadopdracht begrenzen.','Een compatibele laadopdracht begrenzen.'],['Een meetwaarde registreren.','Een meetwaarde registreren.']],correct:0,feedback:'Juist. Beveiliging en toestelgrenzen blijven leidend.'}
      ],
      quiz:[
        {q:'Wat doet een digitale meter in grote lijnen?',a:['Energiestromen meten en registreren volgens de meetinrichting','Alle verbruikers automatisch regelen','De omvormer vervangen'],c:0,why:'Meten en regelen zijn aparte functies.'},
        {q:'Wat is een EMS?',a:['Een regeling die informatie en regels kan gebruiken om compatibele toestellen te sturen','Een algemene benaming voor elke differentieelbeveiliging','Een energiemeter die geen communicatie nodig heeft'],c:0,why:'Een EMS heeft meetgegevens, regels en geschikte toestelinterfaces nodig.'},
        {q:'Wat betekent flexibel verbruik?',a:['Een toestelvraag kan binnen grenzen in tijd of vermogen worden aangepast','Een beveiliging kan worden overbrugd','Elk toestel werkt altijd op vol vermogen'],c:0,why:'Flexibiliteit is aanpassen binnen proces- en toestelgrenzen.'},
        {q:'Waarom meet een regeling opnieuw na een opdracht?',a:['Om de uitkomst te controleren en de regeling bij te sturen','Omdat alle meters energie opslaan','Omdat de opdracht altijd fout is'],c:0,why:'Terugkoppeling helpt een regelproces controleren.'},
        {q:'Mag EMS-software beveiligingsgrenzen wijzigen zonder ontwerp?',a:['Nee, beveiligingen en toestelgrenzen zijn leidend','Ja, dat is de hoofdtaak van elk EMS','Ja, zolang er PV aanwezig is'],c:0,why:'Energiemanagement is geen vervanging van beveiliging of ontwerp.'}
      ],
      final:{title:'Casus · slim laden op zonnige uren',context:'Een gezin wil een elektrische wagen vaker met lokale PV laden. Het laadpunt en de EMS zijn nog niet op compatibiliteit gecontroleerd.',question:'Wat is een verstandige ontwerpvraag?',choices:[
        {text:'Welke meetgegevens zijn beschikbaar, welke toestellen kunnen sturen en welke limieten en prioriteiten gelden?',correct:true},
        {text:'Hoe kan de automaat worden overbrugd zodat de laadpaal altijd maximaal vermogen krijgt?',correct:false},
        {text:'Waarom heeft de meter de warmtepomp nog niet uitgezet?',correct:false}
      ],rubric:['Ik scheid meten, beslissen en uitvoeren.','Ik benoem compatibiliteit en prioriteiten.','Ik respecteer comfort, toestelgrenzen en elektrische beveiligingen.']},
      sources:['go','arei','synergrid','pv','battery','ev']
    },
    {
      id:'workshop', title:'Virtuele technische werkplaats', description:'Oefen een veilige denk- en diagnosevolgorde met dossier, toestelstatus en gesimuleerde meetgegevens.',
      tag:'VOORBEREIDEN · VEILIGHEID · DIAGNOSE', lead:'Werk zoals in een echte werkplaats: analyseer de opdracht, raadpleeg documentatie, ken de energiebronnen en volg de procedure van de leerkracht.',
      outcomes:['Benoem welke documenten en toestelgegevens je vóór onderzoek nodig hebt.','Herken dat net, PV en batterij verschillende energiebronnen kunnen vormen.','Kies een veilige vervolgstap zonder onder spanning te werken of beveiligingen te overbruggen.'],
      concepts:[
        {term:'Werkopdracht',title:'Begin met het dossier',text:'Lees de opdracht en bepaal wat wel en niet onderzocht moet worden. Zoek het actuele schema, typeplaatje, handleiding en eventuele foutmelding.'},
        {term:'Energiebronnen',title:'Niet één schakelaar voor alles',text:'Een woning met PV en batterij kan meerdere bronnen hebben. Het uitschakelen van één voedingsbron maakt niet vanzelf elk deel spanningsloos.'},
        {term:'Veiligstellen',title:'Volg de goedgekeurde procedure',text:'Werk alleen volgens de veiligheidsprocedure, bevoegdheid, PBM’s en aanwijzingen van de leerkracht. In deze digitale oefening voer je geen echte meting of aansluiting uit.'},
        {term:'Rapporteren',title:'Feit, meting en conclusie scheiden',text:'Noteer eerst waarnemingen en gecontroleerde gegevens. Trek geen conclusie uit alleen een displaykleur of generieke 3D-weergave.'}
      ],
      safety:'Deze werkplaats is uitsluitend virtueel. Voer geen metingen, handelingen of wijzigingen uit op een echte installatie op basis van de simulatie. In de praktijk volg je de lokale procedure en de instructies van de bevoegde leerkracht.',
      scenario:{title:'De omvormer toont geen actieve productie',context:'Het is middag, maar de monitor toont geen PV-vermogen. Je kent het toesteltype, de lichtsituatie en de installatiegeschiedenis nog niet.',question:'Wat is de beste eerste digitale diagnoseactie?',choices:[
        {text:'Noteer tijdstip en status, raadpleeg de handleiding van het exacte toestel en vraag de leerkracht welke veilige controles zijn toegestaan.',correct:true,feedback:'Juist. Je verzamelt feiten en werkt met de juiste documentatie en bevoegdheid.'},
        {text:'Open de omvormer terwijl er licht op de PV-modules valt.',correct:false,feedback:'Onveilig. De PV-zijde kan energie leveren; open geen toestel.'},
        {text:'Verhoog de netspanninginstelling tot de melding verdwijnt.',correct:false,feedback:'Niet veilig of verantwoord. Wijzig geen systeeminstellingen zonder opdracht en bevoegdheid.'}
      ]},
      diagram:{title:'Diagnose zonder aannames',caption:'Dit is een werkwijze voor een virtuele diagnose. Veiligstellen, meten en opnieuw inschakelen gebeuren in het echt uitsluitend volgens goedgekeurde procedures en onder de juiste bevoegdheid.',nodes:[['Opdracht','vraag en scope'],['Dossier','schema en handleiding'],['Veiligheid','bronnen en procedure'],['Waarnemen','status / meetgegevens'],['Rapport','feit en vervolgstap']]},
      sequence:{question:'Zet de veilige digitale werkvoorbereiding in volgorde.',items:[['task','Lees opdracht en afbakening'],['docs','Verzamel schema, typeplaat en handleiding'],['sources','Benoem alle mogelijke energiebronnen'],['supervisor','Vraag de leerkracht welke praktijkstap is toegestaan']],answer:['task','docs','sources','supervisor'],success:'Goed. De digitale voorbereiding eindigt bij een afgestemde, begeleide praktijkstap.',retry:'Begin bij de opdracht, zoek documentatie, benoem energiebronnen en stem af met de leerkracht.'},
      sim:{type:'workshop', title:'Virtuele storingskaart',intro:'Kies voor elk geval de veilige eerste vervolgstap. De oefening simuleert geen meting en levert geen diagnose van een echte installatie.',faults:[
        {question:'De digitale meter toont import, terwijl de PV-app productie meldt. Wat controleer je eerst?',choices:[['Tijdstip en het meetpunt vergelijken; productie en netuitwisseling zijn niet dezelfde meting.','measure'],['De meter openmaken om de klemmen te zien.','unsafe'],['Een beveiliging verwijderen.','unsafe']],correct:'measure',feedback:'Juist. Vergelijk meetpunt, tijdstip en grootheid. Een deel van de woningvraag kan groter zijn dan PV-opwekking.'},
        {question:'Een laadpunt verlaagt het vermogen wanneer een andere belasting stijgt. Wat is een veilige eerste uitleg?',choices:[['Mogelijk werkt een ingestelde load-balancingfunctie; controleer status en handleiding.','load'],['De kabel moet onmiddellijk worden vervangen.','replace'],['Overbrug de laadpuntbeveiliging.','unsafe']],correct:'load',feedback:'Juist. Controleer eerst of een compatibele regeling het vermogen begrenst.'},
        {question:'Een display meldt een batterij- of omvormerstoring. Wat is de juiste eerste stap?',choices:[['Foutcode noteren en de exacte handleiding en werkplaatsprocedure raadplegen.','docs'],['De behuizing openen en modules losnemen.','unsafe'],['De storing wissen zonder ze te noteren.','erase']],correct:'docs',feedback:'Juist. Leg de melding vast en volg fabrikantdocumentatie en bevoegdheid.'}
      ]},
      practices:[
        {question:'Welke informatie noteer je in een diagnoseverslag?',choices:[['Waarneming, tijdstip, toesteltype en geraadpleegde bron; interpretatie apart benoemen.','Waarneming, tijdstip, toesteltype en geraadpleegde bron; interpretatie apart benoemen.'],['Alleen “defect” zonder gegevens.','Alleen “defect” zonder gegevens.'],['Een meetwaarde die je niet hebt gemeten.','Een meetwaarde die je niet hebt gemeten.']],correct:0,feedback:'Juist. Feiten, meetgegevens en conclusies moeten traceerbaar zijn.'},
        {question:'Welke bronnen kunnen aanwezig blijven in een woning met PV en opslag?',choices:[['Net, PV-zijde en batterij-/omvormersysteem kunnen afzonderlijke bronnen vormen.','Net, PV-zijde en batterij-/omvormersysteem kunnen afzonderlijke bronnen vormen.'],['Alleen de digitale meter.','Alleen de digitale meter.'],['Geen enkele bron zodra één schakelaar uit staat.','Geen enkele bron zodra één schakelaar uit staat.']],correct:0,feedback:'Juist. Meerdere bronnen betekenen dat één schakelaar niet automatisch alles spanningsloos maakt.'},
        {question:'Wat doe je als de documentatie of opdracht onduidelijk is?',choices:[['Stop en vraag de leerkracht of bevoegde begeleider om verduidelijking.','Stop en vraag de leerkracht of bevoegde begeleider om verduidelijking.'],['Gok op basis van de kleur van de draad.','Gok op basis van de kleur van de draad.'],['Verander instellingen tot de melding verdwijnt.','Verander instellingen tot de melding verdwijnt.']],correct:0,feedback:'Juist. Bij onduidelijkheid stop je en vraag je begeleiding.'}
      ],
      quiz:[
        {q:'Wat is een goed begin van technisch onderzoek?',a:['De opdracht analyseren en documentatie verzamelen','Direct een behuizing openen','Een beveiliging omzeilen'],c:0,why:'Een diagnose begint met scope, dossier en veilig werken.'},
        {q:'Wat betekent “één bron uitschakelen” in een PV-batterijsysteem?',a:['Niet automatisch dat elk deel spanningsloos is','Dat alle bronnen gegarandeerd uit zijn','Dat de digitale meter de batterij kortsluit'],c:0,why:'Meerdere bronnen en toestelopbouw moeten volgens procedure worden bekeken.'},
        {q:'Wat noteer je bij een storing?',a:['Waarnemingen, tijdstip, type toestel en bron van informatie','Alleen je vermoeden','Een waarde die je niet hebt vastgesteld'],c:0,why:'Feiten en interpretatie moeten gescheiden blijven.'},
        {q:'Mag de virtuele oefening een echte werkhandeling vervangen?',a:['Nee, echte handelingen volgen de werkplaatsprocedure en begeleiding','Ja, als de quizscore hoog is','Ja, want het schema toont de kleur van draden'],c:0,why:'Een browsermodel toont geen werkelijke installatie of elektrische toestand.'},
        {q:'Wat is een juiste reactie wanneer een veilige vervolgstap niet duidelijk is?',a:['Stop en vraag de bevoegde leerkracht of begeleider','Probeer willekeurig een aansluiting','Verhoog een beveiligingswaarde'],c:0,why:'Bij twijfel stop je en vraag je begeleiding.'}
      ],
      final:{title:'Praktijkvoorbereiding · statusmelding onderzoeken',context:'Je krijgt de opdracht een afwijkende status bij een PV-batterijsysteem te onderzoeken. De oefenopstelling staat in het lokaal, maar de installatie bevat meerdere bronnen.',question:'Wat beschrijft de juiste voorbereiding?',choices:[
        {text:'Ik lees opdracht en dossier, identificeer alle bronnen en bespreek veilige stappen met de leerkracht voordat ik praktijkwerk uitvoer.',correct:true},
        {text:'Ik schakel één toestel uit en neem aan dat de rest spanningsloos is.',correct:false},
        {text:'Ik open de kast en zoek eerst een losse draad.',correct:false}
      ],rubric:['Ik begin bij opdracht, schema en handleiding.','Ik benoem PV, batterij en net als mogelijke energiebronnen.','Ik voer geen echte handeling uit zonder procedure, bevoegdheid en begeleiding.']},
      sources:['go','arei','areiHome','synergrid','homologation']
    },
    {
      id:'project', title:'Eindproject: de slimme energiewoning', description:'Combineer PV, batterij, EV, warmtepomp, verdeelbord, meter en EMS in één onderbouwde systeemuitleg.',
      tag:'INTEGREREN · REDENEREN · VERANTWOORDEN', lead:'Gebruik de kennis uit Module 19 om de energieroute van een woning te analyseren en de grenzen van een digitaal ontwerp te benoemen.',
      outcomes:['Teken of beschrijf de hoofdfuncties van bron, omzetting, verdeling, opslag en verbruik.','Interpreteer een vereenvoudigde energiebalans met kW, kWh, laadtoestand en tijdstap.','Benoem welke technische, veiligheids- en dossiergegevens ontbreken voor een echte installatie.'],
      concepts:[
        {term:'Vraag vóór keuze',title:'Begin bij de situatie',text:'Breng eerst de woningvraag, verbruikstijden, aanwezige installatie, beschikbare ruimte en gewenste functies in kaart.'},
        {term:'Systeemgrenzen',title:'Wat valt binnen de opdracht?',text:'PV, batterij, laadpunt en warmtepomp werken samen met verdeelbord, meting, netaansluiting en regeling. Een wijziging kan invloed hebben op meer dan één deel.'},
        {term:'Energiebalans',title:'Bron, opslag, net en vraag',text:'Vergelijk energiestromen binnen dezelfde tijdstap. Noteer of je kW (vermogen) of kWh (energie) gebruikt en welke verliezen of grenzen je buiten beschouwing laat.'},
        {term:'Dossier',title:'Schema en actuele voorschriften',text:'Een echt project vraagt onder meer toesteldocumentatie, elektrische schema’s en plannen, bescherming en controle volgens de toepasselijke voorschriften.'}
      ],
      safety:'Een model kan geen AREI-conform ontwerp, dimensionering, netstudie of keuring vervangen. Je digitale eindproject toont je redenering; montage- en aansluitvaardigheid worden apart beoordeeld in de begeleide werkplaats.',
      scenario:{title:'PV, opslag en nieuwe verbruikers',context:'Een woning heeft PV, een thuisbatterij, een laadpunt en een warmtepomp. Je weet de typegegevens, beschikbare netcapaciteit en toestelcompatibiliteit nog niet.',question:'Welke eerste ontwerpaanpak is het best?',choices:[
        {text:'Breng vraag en bestaande installatie in kaart, verzamel toestelgegevens en werk daarna een functioneel schema en controlelijst uit.',correct:true,feedback:'Juist. Eerst analyseer je de opdracht en de bestaande situatie; daarna kun je de juiste ontwerpgegevens verzamelen.'},
        {text:'Kies eerst de grootste batterij en sluit de andere toestellen daarop aan.',correct:false,feedback:'Niet juist. Capaciteit alleen bepaalt geen systeemcompatibiliteit of elektrische aansluiting.'},
        {text:'Gebruik het getekende 3D-bord als volledig AREI-eendraadschema.',correct:false,feedback:'Niet juist. Een generiek 3D-model is geen installatiedossier.'}
      ]},
      diagram:{title:'De slimme energiewoning als systeem',caption:'Systeemoverzicht met mogelijke energieroutes. AC/DC-koppeling, beveiligingen, kabels, waarden, netvoorwaarden en uitvoeringsvolgorde moeten voor een echte woning afzonderlijk worden bepaald.',nodes:[['PV','opwekking'],['Omvormer','omzetting'],['Verdeelbord','verdeling'],['Batterij / EV / WP','opslag en vraag'],['Meter / net','uitwisseling en meting']]},
      sequence:{question:'Zet de stappen van een technisch project in een logische volgorde.',items:[['analyse','Analyseer opdracht, gebruiker en bestaande toestand'],['docs','Verzamel schema’s, typegegevens en voorschriften'],['design','Maak een functioneel concept en controleer ontbrekende gegevens'],['review','Bespreek veilig ontwerp en praktijkstappen met begeleider']],answer:['analyse','docs','design','review'],success:'Correct. Het ontwerp volgt na de analyse en het verzamelen van gegevens.',retry:'Begin bij opdracht en bestaande situatie. Ontwerp pas nadat de benodigde documentatie verzameld is.'},
      sim:{type:'project', title:'Energiebalans van één uur',intro:'Stel een momentane PV-opwekking en woningvraag in. De simulator rekent één uur en toont een vereenvoudigde modelbalans met opslag en net.',controls:[
        {key:'pvKw',label:'PV-opwekking',unit:'kW',min:0,max:8,step:.2,value:4.5},
        {key:'homeKw',label:'Overige woningvraag',unit:'kW',min:0,max:6,step:.2,value:1.4},
        {key:'evKw',label:'Laadvraag EV',unit:'kW',min:0,max:7,step:.2,value:2},
        {key:'soc',label:'Batterij-laadtoestand',unit:'%',min:0,max:100,step:5,value:55}
      ],batteryCapacity:8,batteryPower:3,efficiency:.92},
      practices:[
        {question:'PV levert gemiddeld 2 kW gedurende één uur. Hoeveel energie hoort daarbij in het eenvoudige model?',choices:[['2 kWh','2 kWh'],['2 kW','2 kW'],['2 Wp','2 Wp']],correct:0,feedback:'Juist. Energie = gemiddeld vermogen × tijd: 2 kW × 1 h = 2 kWh.'},
        {question:'Waarom noteer je bij een schema of berekening de tijdstap?',choices:[['Om kW en kWh correct met elkaar te verbinden.','Om de kleur van de component te bepalen.','Omdat een meter geen tijd registreert.']],correct:0,feedback:'Juist. kW is vermogen, kWh is energie over tijd.'},
        {question:'Wat mag je niet afleiden uit een geslaagde digitale simulatie?',choices:[['Dat een echte installatie veilig, conform en correct gedimensioneerd is.','Dat de ingevoerde modelwaarden een scenario beschrijven.','Dat je energiestromen kwalitatief kunt vergelijken.']],correct:0,feedback:'Juist. Een simulator controleert geen echte bedrading, beveiliging, productcompatibiliteit of AREI-conformiteit.'}
      ],
      quiz:[
        {q:'Wat betekent kW?',a:['Vermogen op een moment','Energie over een tijdsduur','Piekvermogen van één PV-module onder testomstandigheden'],c:0,why:'kW is vermogen.'},
        {q:'Wat betekent kWh?',a:['Energie over een tijdsduur','Een type beveiliging','Een laadprotocol'],c:0,why:'kWh is energie.'},
        {q:'Wie bepaalt de exacte aansluitgegevens van een toestel?',a:['De documentatie van het exacte toestel samen met ontwerp en geldende voorschriften','De afbeelding in een generiek model','De gemiddelde waarde van een ander huis'],c:0,why:'Echte aansluitgegevens zijn toestelspecifiek en installatieafhankelijk.'},
        {q:'Wat doet de digitale meter?',a:['Meet en registreert energiestromen volgens de meetinrichting','Vervangt elke beveiliging','Stuurt altijd elke batterij en laadpaal'],c:0,why:'Meten is niet hetzelfde als regelen of beveiligen.'},
        {q:'Wat bewijst een correcte virtuele energiebalans?',a:['Dat de modelrekening sluit met de gekozen aannames','Dat de echte installatie AREI-conform is','Dat de gekozen bekabeling veilig is'],c:0,why:'Een simulatie controleert alleen haar model en aannames.'}
      ],
      final:{title:'Eindopdracht · leg de woning uit',context:'Maak een korte systeemuitleg voor een woning met zonnepanelen, omvormer, verdeelbord, digitale meter, batterij, warmtepomp, laadpunt en EMS. Gebruik de simulatie als één scenario, niet als ontwerp.',question:'Welke aanpak toont het beste technisch redeneren?',choices:[
        {text:'Ik beschrijf de functies en energieroutes, vermeld mijn modelaannames en noteer welke documenten en controles nodig zijn voor een echte installatie.',correct:true},
        {text:'Ik gebruik alleen het simulatiegetal en verklaar de woning daarmee volledig AREI-conform.',correct:false},
        {text:'Ik neem aan dat elk toestel op dezelfde manier wordt aangesloten.',correct:false}
      ],rubric:['Ik leg bron, omzetting, verdeling, meting, opslag en verbruik uit.','Ik gebruik kW en kWh correct en benoem een tijdstap en modelaannames.','Ik verwijs naar actuele AREI-, Synergrid-, Fluvius- en fabrikantdocumentatie.','Ik scheid digitale kennis van echte praktijkvaardigheid en keuring.']},
      sources:['go','arei','synergrid','homologation','pv','battery','ev','heat']
    }
  ];

  const STEP_INDEX = {discover:0,understand:1,investigate:2,connect:3,simulate:4,practice:5,quiz:6,final:7};
  function esc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function pad(n){return String(n).padStart(2,'0');}
  function chapterFor(index){return COURSES[index-1]||null;}
  function heading(index,step,title,lead,chip='LPD 36 · PRAKTIJK'){
    return `<section class="m19-panel m19-step-header"><div class="m19-chapter-head"><div><span class="m19-eyebrow">HOOFDSTUK ${pad(index+1)} · ${pad(step+1)} / 08 · ${esc(STEP_NAMES[step].toUpperCase())}</span><h2>${esc(title)}</h2><p>${esc(lead)}</p></div><span class="m19-chip"><i class="m19-chip-dot"></i>${esc(chip)}</span></div></section>`;
  }
  function sourceList(chapter){
    const links=[...new Set(chapter.sources)].map(key=>SOURCE[key]).filter(Boolean);
    return `<aside class="m19-course-sources"><div><b>Bronnen en actuele documentatie</b><span>Geraadpleegd op 11 december 2026 · voorschriften en webpagina’s kunnen wijzigen.</span></div><nav aria-label="Bronnen">${links.map(link=>`<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.name)} <span aria-hidden="true">↗</span></a>`).join('')}</nav><p>Gebruik voor een echte installatie altijd de actuele uitgave, documentatie van het exacte toestel en instructies van de bevoegde begeleider.</p></aside>`;
  }
  function artwork(id){
    const body={
      pv:'<circle cx="54" cy="43" r="17"/><path d="M54 12v8M54 66v8M23 43h8M77 43h8M32 21l6 6M70 59l6 6M76 21l-6 6M38 59l-6 6"/><path d="m18 81 39-17 30 13-40 17z"/><path d="m31 76 30 13M43 70l30 13M37 73l-2 19M54 67l-2 19M70 73l-2 19"/>',
      battery:'<rect x="26" y="18" width="50" height="70" rx="7"/><path d="M42 13h18M34 38h34M34 54h34M34 70h34"/><path d="m57 36-12 19h11l-5 18 15-23H55z"/>',
      ev:'<path d="m17 69 5-24a10 10 0 0 1 9-8h39a10 10 0 0 1 9 8l5 24v9H17z"/><path d="m28 45 4-10h42l5 10M24 58h12M66 58h12"/><circle cx="31" cy="76" r="6"/><circle cx="70" cy="76" r="6"/><path d="M55 15v13M49 21h12M86 41v20M86 61h-7"/>',
      heatpump:'<path d="m13 49 41-34 41 34M22 44v42h64V44M37 86V62h23v24"/><path d="M70 60a12 12 0 1 1 0 23 12 12 0 0 1 0-23zM70 64v15M63 71h14M49 54h11"/>',
      protection:'<path d="M54 13 83 24v22c0 20-13 32-29 42-16-10-29-22-29-42V24z"/><path d="m59 31-17 25h13l-5 17 20-28H56z"/>',
      ems:'<circle cx="54" cy="49" r="14"/><circle cx="22" cy="24" r="7"/><circle cx="85" cy="24" r="7"/><circle cx="22" cy="77" r="7"/><circle cx="85" cy="77" r="7"/><path d="m43 40-16-12M65 40l14-12M43 58 28 72M65 58l14 14M22 31v39M85 31v39"/>',
      workshop:'<path d="M16 79h76M23 73V37h62v36M31 37V26h46v11M31 46h46M31 55h46M31 64h46"/><path d="m45 23 9-11 9 11M54 12v9M76 86h13"/>',
      project:'<path d="m13 48 41-34 41 34M22 43v44h64V43M42 87V61h21v26"/><path d="M36 37h10v10H36zM62 37h10v10H62zM55 21V9M55 9l-5 6M55 9l5 6M13 63H6M6 63l5-5M6 63l5 5M95 63h-7M95 63l-5-5M95 63l-5 5"/>'
    }[id]||'';
    return `<svg viewBox="0 0 108 108" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  }
  function renderDiscover(chapter,index){
    const goals=chapter.outcomes.map((item,i)=>`<article><span>${pad(i+1)}</span><p>${esc(item)}</p></article>`).join('');
    return `${heading(index,0,'Ontdek: '+chapter.title,chapter.lead,chapter.tag)}<section class="m19-course-hero"><div><span class="m19-course-label">VIRTUEEL ONDERZOEK · MODULE 19</span><h3>${esc(chapter.title)}</h3><p>${esc(chapter.description)}</p><div class="m19-course-meta"><span>5 Elektrische Installaties</span><span>Arbeidsmarktfinaliteit</span><span>8 leerstappen</span></div></div><div class="m19-course-art" aria-hidden="true">${artwork(chapter.id)}</div></section><section class="m19-panel"><h3 class="m19-card-title">Na dit hoofdstuk kun je …</h3><div class="m19-course-outcomes">${goals}</div></section><section class="m19-panel"><div class="m19-course-callout"><b>Zo werk je</b><p>Ontdek de installatie, begrijp de functies, onderzoek een praktijksituatie, lees een principeschema, simuleer, oefen en controleer jezelf. De digitale route toetst kennis; praktijkvaardigheid wordt afzonderlijk en begeleid beoordeeld.</p></div><div class="m19-course-safety"><span>VEILIGHEIDSGRENS</span><p>${esc(chapter.safety)}</p></div></section>`;
  }
  function renderUnderstand(chapter,index){
    const cards=chapter.concepts.map((item,i)=>`<article class="m19-course-concept"><span>${pad(i+1)} · ${esc(item.term)}</span><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></article>`).join('');
    return `${heading(index,1,'Begrijp de kernbegrippen',chapter.lead)}<section class="m19-panel"><div class="m19-course-concept-grid">${cards}</div></section><section class="m19-panel"><div class="m19-course-callout"><b>Praktijkregel</b><p>Gebruik een generiek leerobject om functies te herkennen, niet om productwaarden of aansluitingen te raden.</p></div><div class="m19-course-safety"><span>VEILIGHEID EN SCOPE</span><p>${esc(chapter.safety)}</p></div>${sourceList(chapter)}</section>`;
  }
  function renderInvestigate(chapter,index){
    const s=chapter.scenario;
    const choices=s.choices.map((choice,i)=>`<button type="button" data-m19-course-scenario-choice="${i}" aria-pressed="false">${esc(choice.text)}</button>`).join('');
    return `${heading(index,2,'Onderzoek: '+s.title,s.context)}<section class="m19-panel"><article class="m19-course-scenario" data-correct="${s.choices.findIndex(c=>c.correct)}"><span class="m19-course-label">PRAKTIJKSITUATIE · ${pad(index+1)}</span><h3>${esc(s.title)}</h3><p>${esc(s.context)}</p><h4>${esc(s.question)}</h4><div class="m19-course-options">${choices}</div><p class="m19-answer-note" data-m19-course-scenario-feedback aria-live="polite"></p></article><div class="m19-course-reflection"><b>Onderzoeksvraag</b><p>Welke informatie of toestelgegevens heb je nog nodig voordat je een echte installatie kunt beoordelen?</p></div></section><section class="m19-panel"><div class="m19-course-safety"><span>LET OP</span><p>${esc(chapter.safety)}</p></div></section>`;
  }
  function renderDiagram(chapter,index){
    const nodes=chapter.diagram.nodes;
    const width=Math.max(760,nodes.length*164+48), nodeW=Math.min(142,(width-48-(nodes.length-1)*24)/nodes.length), nodeH=86, y=60, gap=(width-48-nodeW*nodes.length)/(nodes.length-1||1);
    const blocks=nodes.map((node,i)=>{
      const x=24+i*(nodeW+gap), fill=i===0?'#f7f3e9':i===nodes.length-1?'#edf4eb':'#ffffff';
      return `<g class="m19-course-diagram-node"><rect x="${x}" y="${y}" width="${nodeW}" height="${nodeH}" rx="11" fill="${fill}"/><text x="${x+nodeW/2}" y="${y+35}" class="title">${esc(node[0])}</text><text x="${x+nodeW/2}" y="${y+59}" class="sub">${esc(node[1])}</text></g>${i<nodes.length-1?`<path d="M${x+nodeW+5} ${y+nodeH/2} H${x+nodeW+gap-7}" class="m19-course-arrow" marker-end="url(#m19CourseArrow)"/>`:''}`;
    }).join('');
    const slots=chapter.sequence.items.map((_,i)=>{
      const items=chapter.sequence.items,offset=(i+1)%items.length;
      const rotated=[...items.slice(offset),...items.slice(0,offset)];
      const options=rotated.map(([id,label])=>`<option value="${esc(id)}">${esc(label)}</option>`).join('');
      return `<label class="m19-sequence-slot"><span>${pad(i+1)}</span><select data-m19-course-sequence="${i}" aria-label="Volgordestap ${i+1}"><option value="">Kies een stap …</option>${options}</select></label>`;
    }).join('');
    return `${heading(index,3,'Leer het principeschema lezen',chapter.diagram.caption)}<section class="m19-panel"><h3 class="m19-card-title">${esc(chapter.diagram.title)}</h3><div class="m19-course-diagram-scroll"><svg class="m19-course-diagram" viewBox="0 0 ${width} 205" role="img" aria-label="${esc(chapter.diagram.title)}"><title>${esc(chapter.diagram.title)}</title><desc>${esc(chapter.diagram.caption)}</desc><defs><marker id="m19CourseArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#7c967f"/></marker></defs><text class="m19-course-diagram-heading" x="24" y="28">FUNCTIONELE HOOFDLIJN · MODULE ${pad(index+1)}</text>${blocks}<text class="m19-course-diagram-foot" x="24" y="181">PRINCIPESCHEMA · geen klemnummers, beveiligingswaarden of kabelkeuze</text></svg></div><p class="m19-course-diagram-caption">${esc(chapter.diagram.caption)}</p><div class="m19-course-safety"><span>GEEN UITVOERINGSPLAN</span><p>Een echt eendraadschema en situatieschema bevatten installatiegegevens die hier ontbreken. Gebruik actuele regelgeving, het dossier en de documentatie van de exacte toestellen.</p></div></section><section class="m19-panel"><h3 class="m19-card-title">${esc(chapter.sequence.question)}</h3><p class="m19-body">Kies elke stap één keer en plaats de stappen in een logische volgorde.</p><div class="m19-sequence-grid">${slots}</div><button type="button" class="m19-btn m19-check-sequence" data-m19-course-action="check-sequence">Controleer de volgorde</button><p class="m19-answer-note" data-m19-course-sequence-feedback aria-live="polite"></p></section>`;
  }
  function rangeControl(control){
    return `<label class="m19-course-control"><span>${esc(control.label)} <b><output data-m19-sim-output="${esc(control.key)}">${esc(control.value)}</output> ${esc(control.unit||'')}</b></span><input type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" data-m19-sim-input="${esc(control.key)}" aria-label="${esc(control.label)}"><small>${esc(control.hint||'Modelwaarde voor deze oefening')}</small></label>`;
  }
  function simMetrics(type){
    const metrics={
      pv:[['dc','PV-zijde · model','kW DC'],['ac','Omvormer-uitgang · model','kW AC'],['clip','Boven voorbeeldgrens','kW']],
      battery:[['power','Batterijbijdrage','kW'],['energy','Geleverd in tijdstap','kWh'],['remaining','Resterende modelvraag','kW'],['nextSoc','Laadtoestand na modelstap','%']],
      ev:[['actual','Geregeld laadvermogen','kW'],['energy','Energie aan laadpunt in sessie','kWh'],['headroom','Beschikbaar binnen modelgrens','kW']],
      heatpump:[['thermalKw','Thermisch vermogen model','kW'],['electricKwh','Elektrische energie in tijdstap','kWh'],['heatKwh','Thermische energie in tijdstap','kWh']],
      ems:[['direct','PV naar vaste vraag','kW'],['charge','PV naar batterij laden','kW'],['ev','PV naar flexibel EV-laden','kW'],['export','Resterend modeloverschot','kW'],['import','Modelnetafname','kW']],
      project:[['direct','PV direct naar vraag','kW'],['charge','Batterij laden','kW'],['discharge','Batterij ontladen','kW'],['import','Netafname','kW'],['export','Teruglevering / overschot','kW'],['nextSoc','Batterij-SOC na één uur','%']]
    }[type]||[];
    return `<div class="m19-course-metrics">${metrics.map(([key,label,unit])=>`<div><span>${esc(label)}</span><b><output data-m19-sim-result="${key}">—</output> <small>${esc(unit)}</small></b></div>`).join('')}</div>`;
  }
  function renderFaults(chapter,sim){
    return `<div class="m19-course-fault-list">${sim.faults.map((fault,i)=>`<article class="m19-course-fault" data-correct="${esc(fault.correct)}"><span class="m19-course-label">SITUATIE ${pad(i+1)}</span><h4>${esc(fault.question)}</h4><div class="m19-course-options">${fault.choices.map(([text,value])=>`<button type="button" data-m19-course-sim-choice="${esc(value)}" aria-pressed="false">${esc(text)}</button>`).join('')}</div><p class="m19-answer-note" data-m19-course-sim-feedback aria-live="polite"></p></article>`).join('')}</div>`;
  }
  function renderSimulation(chapter,index){
    const sim=chapter.sim;
    let controls='';
    if(sim.type==='protection'||sim.type==='workshop')controls=renderFaults(chapter,sim);
    else controls=sim.controls.map(rangeControl).join('');
    if(sim.type==='project')controls+=`<div class="m19-course-sim-actions"><button type="button" data-m19-course-action="toggle-battery" aria-pressed="true">Batterij: aan</button><button type="button" data-m19-course-action="toggle-grid" aria-pressed="true">Netverbinding: aan</button><button type="button" data-m19-course-action="reset-sim">Herstel scenario</button></div>`;
    return `${heading(index,4,'Simuleer: '+sim.title,sim.intro,'INTERACTIEF MODEL')}<section class="m19-panel"><div class="m19-course-sim" data-m19-course-sim="${esc(sim.type)}"><div class="m19-course-sim-heading"><span class="m19-course-label">INTERACTIEVE MODELPROEF</span><h3>${esc(sim.title)}</h3><p>${esc(sim.intro)}</p></div>${sim.type==='protection'||sim.type==='workshop'?'':`<div class="m19-course-controls">${controls}</div>${simMetrics(sim.type)}<p class="m19-course-sim-result" data-m19-sim-summary aria-live="polite"></p>`}${sim.type==='protection'||sim.type==='workshop'?controls:''}<p class="m19-course-model-note">Modelgrens: de waarden zijn didactisch gekozen en toetsen geen echte productprestatie, AREI-conformiteit, dimensionering of nettoelating. De tijdstap en vereenvoudigingen staan bij het model.</p></div></section><section class="m19-panel"><div class="m19-course-reflection"><b>Denk na</b><p>Welke invoer veranderde de uitkomst het meest? Welke echte toestelgegevens zou je nodig hebben om de berekening te verfijnen?</p></div></section>`;
  }
  function renderPractice(chapter,index){
    const cards=chapter.practices.map((item,i)=>`<article class="m19-course-practice" data-correct="${item.correct}"><span class="m19-course-label">OEFENING ${pad(i+1)}</span><h3>${esc(item.question)}</h3><div class="m19-course-options">${item.choices.map((choice,j)=>`<button type="button" data-m19-course-practice-choice="${j}" aria-pressed="false">${esc(choice[0])}</button>`).join('')}</div><p class="m19-answer-note" data-m19-course-practice-feedback aria-live="polite"></p></article>`).join('');
    return `${heading(index,5,'Oefen: pas de kennis toe','Kies een antwoord en lees de feedback. Probeer eerst zelf te redeneren; daarna kun je de uitleg gebruiken.')}<section class="m19-panel"><div class="m19-course-practice-grid">${cards}</div></section><section class="m19-panel"><div class="m19-course-safety"><span>KENNIS IS GEEN PRAKTIJKBEWIJS</span><p>Een digitale oefening beoordeelt geen fysieke montage-, meet- of aansluitvaardigheid. Die toont de leerkracht afzonderlijk aan in een geschikte werkplaats.</p></div></section>`;
  }
  function renderQuiz(chapter,index){
    const questions=chapter.quiz.map((item,i)=>`<fieldset class="m19-course-quiz-question" data-m19-course-question="${i}"><legend><span>${pad(i+1)}</span>${esc(item.q)}</legend><div>${item.a.map((answer,j)=>`<label><input type="radio" name="m19-course-${chapter.id}-q-${i}" value="${j}"><span>${esc(answer)}</span></label>`).join('')}</div><p class="m19-course-quiz-feedback" aria-live="polite"></p></fieldset>`).join('');
    return `${heading(index,6,'Controleer jezelf','Beantwoord de vragen en controleer je digitale kennis. De score zegt niets over een echte aansluiting of praktijkhandeling.','ZELFTEST · 5 VRAGEN')}<section class="m19-panel"><div class="m19-course-quiz">${questions}</div><div class="m19-course-quiz-bottom"><button type="button" class="m19-btn" data-m19-course-action="submit-quiz">Controleer mijn antwoorden</button><div class="m19-course-score" data-m19-course-score aria-live="polite">Nog niet gecontroleerd</div></div></section><section class="m19-panel"><div class="m19-course-callout"><b>Interpretatie</b><p>Gebruik feedback om je begrip bij te sturen. Een correcte digitale score is geen bewijs van praktische bevoegdheid of conformiteit.</p></div>${sourceList(chapter)}</section>`;
  }
  function renderFinal(chapter,index){
    const f=chapter.final;
    const choices=f.choices.map((choice,i)=>`<button type="button" data-m19-course-final-choice="${i}" aria-pressed="false"><b>${String.fromCharCode(65+i)}</b><span>${esc(choice.text)}</span></button>`).join('');
    const rubric=f.rubric.map(item=>`<li>${esc(item)}</li>`).join('');
    return `${heading(index,7,'Toon wat je kunt: '+f.title,f.context,'DIGITALE REFLECTIE')}<section class="m19-panel"><div class="m19-course-final"><span class="m19-course-label">EINDCASUS · MODULE 19</span><h3>${esc(f.title)}</h3><p>${esc(f.context)}</p><h4>${esc(f.question)}</h4><div class="m19-course-final-choices">${choices}</div><p class="m19-answer-note" data-m19-course-final-feedback aria-live="polite"></p><label class="m19-course-explain-label" for="m19CourseExplain">Leg je redenering uit in twee à drie zinnen. Noteer ook welke informatie voor de echte installatie nog nodig is.</label><textarea id="m19CourseExplain" rows="4" placeholder="Ik redeneer vanuit … Voor een echte installatie controleer ik …"></textarea><p class="m19-course-save-note">Je reflectie wordt alleen in deze browser op dit toestel opgeslagen; ze wordt niet verzonden.</p><button type="button" class="m19-btn secondary" data-m19-course-action="toggle-rubric" aria-expanded="false" aria-controls="m19CourseRubric">Toon de zelfcontrolepunten</button><div id="m19CourseRubric" class="m19-course-rubric" hidden><b>Zelfcontrole — geen praktijkcijfer</b><ul>${rubric}</ul></div></div></section><section class="m19-panel"><div class="m19-course-assessment"><span class="m19-course-assessment-icon">P</span><div><span class="m19-course-label">APARTE PRAKTIJKBEOORDELING</span><h3>Echte praktijkvaardigheid wordt begeleid beoordeeld</h3><p>Werkelijke montage, schema-uitvoering, metingen, veiligstellen en indienststelling worden alleen in de geschikte werkplaats uitgevoerd, volgens actuele procedure, bevoegdheid en instructies van de leerkracht.</p></div></div><div class="m19-course-safety"><span>BRONNEN</span><p>Raadpleeg voor elke echte installatie actuele AREI-documentatie, relevante Synergrid- en netbeheerdervoorwaarden en de handleiding van de exacte toestellen.</p></div>${sourceList(chapter)}</section>`;
  }
  function renderStep(chapterIndex,stepIndex){
    const chapter=chapterFor(chapterIndex);if(!chapter)return '<section class="m19-panel"><p>De lesinhoud wordt geladen.</p></section>';
    if(stepIndex===STEP_INDEX.discover)return renderDiscover(chapter,chapterIndex);
    if(stepIndex===STEP_INDEX.understand)return renderUnderstand(chapter,chapterIndex);
    if(stepIndex===STEP_INDEX.investigate)return renderInvestigate(chapter,chapterIndex);
    if(stepIndex===STEP_INDEX.connect)return renderDiagram(chapter,chapterIndex);
    if(stepIndex===STEP_INDEX.simulate)return renderSimulation(chapter,chapterIndex);
    if(stepIndex===STEP_INDEX.practice)return renderPractice(chapter,chapterIndex);
    if(stepIndex===STEP_INDEX.quiz)return renderQuiz(chapter,chapterIndex);
    return renderFinal(chapter,chapterIndex);
  }
  function setFeedback(el,message,kind){if(!el)return;el.className=`m19-answer-note${kind?' '+kind:''}`;el.textContent=message;}
  function handleClick(event,chapterIndex){
    const target=event.target&&event.target.closest('button,[data-m19-course-action]');if(!target)return false;
    const chapter=chapterFor(chapterIndex);if(!chapter)return false;
    const scenarioChoice=target.closest('[data-m19-course-scenario-choice]');
    if(scenarioChoice){
      const card=scenarioChoice.closest('.m19-course-scenario');const choiceIndex=Number(scenarioChoice.dataset.m19CourseScenarioChoice);const chosen=chapter.scenario.choices[choiceIndex];
      card.querySelectorAll('[data-m19-course-scenario-choice]').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn===scenarioChoice));btn.classList.toggle('selected',btn===scenarioChoice);});
      setFeedback(card.querySelector('[data-m19-course-scenario-feedback]'),chosen?chosen.feedback:'Kies een antwoord.',chosen&&chosen.correct?'correct':'incorrect');return true;
    }
    const practiceChoice=target.closest('[data-m19-course-practice-choice]');
    if(practiceChoice){
      const card=practiceChoice.closest('.m19-course-practice');const choice=Number(practiceChoice.dataset.m19CoursePracticeChoice);const correct=choice===Number(card.dataset.correct);const item=chapter.practices[[...card.parentElement.children].indexOf(card)];
      card.querySelectorAll('[data-m19-course-practice-choice]').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn===practiceChoice));btn.classList.toggle('selected',btn===practiceChoice);});
      setFeedback(card.querySelector('[data-m19-course-practice-feedback]'),item.feedback,correct?'correct':'incorrect');return true;
    }
    const simChoice=target.closest('[data-m19-course-sim-choice]');
    if(simChoice){
      const card=simChoice.closest('.m19-course-fault');const value=simChoice.dataset.m19CourseSimChoice;const correct=value===card.dataset.correct;const item=chapter.sim.faults[[...card.parentElement.children].indexOf(card)];
      card.querySelectorAll('[data-m19-course-sim-choice]').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn===simChoice));btn.classList.toggle('selected',btn===simChoice);});
      setFeedback(card.querySelector('[data-m19-course-sim-feedback]'),item.feedback,correct?'correct':'incorrect');return true;
    }
    const finalChoice=target.closest('[data-m19-course-final-choice]');
    if(finalChoice){const index=Number(finalChoice.dataset.m19CourseFinalChoice),item=chapter.final.choices[index];target.closest('.m19-course-final-choices').querySelectorAll('button').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn===finalChoice));btn.classList.toggle('selected',btn===finalChoice);});setFeedback(target.closest('.m19-course-final').querySelector('[data-m19-course-final-feedback]'),item.correct?'Goed onderbouwd. Je benoemt systeemgrenzen en ontbrekende gegevens.':'Herbekijk de functies en benoem eerst welke gegevens ontbreken.',item.correct?'correct':'incorrect');return true;}
    if(target.closest('[data-m19-course-action="check-sequence"]')){
      const values=[...document.querySelectorAll('#lessonContent [data-m19-course-sequence]')].map(el=>el.value);const correct=chapter.sequence.answer;
      const feedback=document.querySelector('#lessonContent [data-m19-course-sequence-feedback]');
      if(values.some(v=>!v)){setFeedback(feedback,'Vul eerst alle plaatsen in.','incorrect');return true;}
      const noDuplicates=new Set(values).size===values.length,good=noDuplicates&&values.every((v,i)=>v===correct[i]);
      setFeedback(feedback,good?chapter.sequence.success:chapter.sequence.retry,good?'correct':'incorrect');return true;
    }
    if(target.closest('[data-m19-course-action="submit-quiz"]')){checkQuiz(document.querySelector('#lessonContent'),chapter);return true;}
    if(target.closest('[data-m19-course-action="toggle-rubric"]')){
      const button=target.closest('[data-m19-course-action="toggle-rubric"]');const rubric=document.getElementById('m19CourseRubric');rubric.hidden=!rubric.hidden;button.setAttribute('aria-expanded',String(!rubric.hidden));button.textContent=rubric.hidden?'Toon de zelfcontrolepunten':'Verberg de zelfcontrolepunten';return true;
    }
    if(target.closest('[data-m19-course-action="toggle-battery"]')){const button=target.closest('[data-m19-course-action="toggle-battery"]');button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));button.textContent=`Batterij: ${button.getAttribute('aria-pressed')==='true'?'aan':'uit'}`;updateSimulation(document.querySelector('#lessonContent'),chapterIndex);return true;}
    if(target.closest('[data-m19-course-action="toggle-grid"]')){const button=target.closest('[data-m19-course-action="toggle-grid"]');button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));button.textContent=`Netverbinding: ${button.getAttribute('aria-pressed')==='true'?'aan':'uit'}`;updateSimulation(document.querySelector('#lessonContent'),chapterIndex);return true;}
    if(target.closest('[data-m19-course-action="reset-sim"]')){const root=document.querySelector('#lessonContent');root.querySelectorAll('[data-m19-sim-input]').forEach(input=>input.value=input.defaultValue);const battery=root.querySelector('[data-m19-course-action="toggle-battery"]'),grid=root.querySelector('[data-m19-course-action="toggle-grid"]');if(battery){battery.setAttribute('aria-pressed','true');battery.textContent='Batterij: aan';}if(grid){grid.setAttribute('aria-pressed','true');grid.textContent='Netverbinding: aan';}updateSimulation(root,chapterIndex);return true;}
    return false;
  }
  function checkQuiz(root,chapter){
    let score=0,answered=0;
    chapter.quiz.forEach((item,i)=>{
      const field=root.querySelector(`[data-m19-course-question="${i}"]`);const choice=field.querySelector('input[type="radio"]:checked');const feedback=field.querySelector('.m19-course-quiz-feedback');
      if(!choice){feedback.className='m19-course-quiz-feedback unanswered';feedback.textContent='Kies eerst een antwoord.';return;}
      answered++;const correct=Number(choice.value)===item.c;if(correct)score++;feedback.className=`m19-course-quiz-feedback ${correct?'correct':'incorrect'}`;feedback.textContent=`${correct?'Juist.':'Nog niet.'} ${item.why}`;
    });
    const output=root.querySelector('[data-m19-course-score]');output.textContent=answered<chapter.quiz.length?`Beantwoord alle vragen · ${answered}/${chapter.quiz.length} ingevuld`:`Zelftest: ${score}/${chapter.quiz.length} juist · geen praktijkcijfer`;
  }
  function value(root,key){const input=root.querySelector(`[data-m19-sim-input="${key}"]`);return input?Number(input.value):0;}
  function print(root,key,val,decimals=1){const out=root.querySelector(`[data-m19-sim-output="${key}"]`);if(out)out.textContent=Number(val).toFixed(decimals).replace('.',',');}
  function result(root,key,val,decimals=2){const out=root.querySelector(`[data-m19-sim-result="${key}"]`);if(out)out.textContent=Number(val).toFixed(decimals).replace('.',',');}
  function updateSimulation(root,chapterIndex){
    if(!root)return;const chapter=chapterFor(chapterIndex);if(!chapter)return;const type=chapter.sim.type;if(['protection','workshop'].includes(type))return;
    chapter.sim.controls.forEach(control=>print(root,control.key,value(root,control.key),control.step<1?1:0));
    const summary=root.querySelector('[data-m19-sim-summary]');let message='';
    if(type==='pv'){
      const dc=value(root,'pvKw')*value(root,'irradiance')/1000*(1-value(root,'shadeLoss')/100);const idealAc=dc*.96;const limit=value(root,'inverterLimit');const ac=Math.min(idealAc,limit);const clipped=Math.max(0,idealAc-limit);
      result(root,'dc',dc);result(root,'ac',ac);result(root,'clip',clipped);message=`Geschat: ${dc.toFixed(2).replace('.',',')} kW DC → ${ac.toFixed(2).replace('.',',')} kW AC vóór overige systeemverliezen. Het model neemt 96% omzetting aan en negeert onder meer moduletemperatuur, oriëntatie, bedrading en productspecifieke MPPT-werking.${clipped>0?` De aangenomen AC-grens beperkt in dit model ${clipped.toFixed(2).replace('.',',')} kW.`:''}`;
    }else if(type==='battery'){
      const capacity=value(root,'capacity'),soc=value(root,'soc'),request=value(root,'request'),powerLimit=value(root,'maxPower'),hours=value(root,'minutes')/60,eff=.92,stored=capacity*soc/100;
      const outputKw=hours>0?Math.min(request,powerLimit,stored*eff/hours):0;const energy=outputKw*hours;const remaining=Math.max(0,request-outputKw);const nextStored=Math.max(0,stored-energy/eff);const nextSoc=capacity>0?nextStored/capacity*100:0;
      result(root,'power',outputKw);result(root,'energy',energy);result(root,'remaining',remaining);result(root,'nextSoc',nextSoc,1);message=`De batterij levert in deze stap ${energy.toFixed(2).replace('.',',')} kWh modelenergie. Zowel de gekozen 92% ontlaadefficiëntie als de vermogensgrens zijn aannames; bruikbare energie en productgrenzen verschillen.`;
    }else if(type==='ev'){
      const requested=value(root,'requestKw'),house=value(root,'houseKw'),limit=value(root,'siteLimitKw'),hours=value(root,'hours');const headroom=Math.max(0,limit-house);const actual=Math.min(requested,headroom);const energy=actual*hours;
      result(root,'actual',actual);result(root,'energy',energy);result(root,'headroom',headroom);message=house>limit?`De overige modelvraag overschrijdt de ingestelde totale grens met ${(house-limit).toFixed(1).replace('.',',')} kW. Dit model begrenst het EV-laden tot 0 kW; het is geen netstudie.`:`Bij deze modelgrens kan ${actual.toFixed(1).replace('.',',')} kW naar het laadpunt gaan. Over ${hours.toFixed(1).replace('.',',')} uur is dat ${energy.toFixed(1).replace('.',',')} kWh aan het laadpunt, zonder laadverliezen.`;
    }else if(type==='heatpump'){
      const electric=value(root,'electricKw'),cop=value(root,'cop'),hours=value(root,'hours'),thermal=electric*cop;
      result(root,'thermalKw',thermal);result(root,'electricKwh',electric*hours);result(root,'heatKwh',thermal*hours);message=`Op dit voorbeeldpunt levert ${electric.toFixed(1).replace('.',',')} kW elektrisch vermogen bij COP ${cop.toFixed(1).replace('.',',')} ongeveer ${thermal.toFixed(1).replace('.',',')} kW thermisch vermogen. De COP is geen constante seizoenswaarde.`;
    }else if(type==='ems'){
      const pv=value(root,'pvKw'),home=value(root,'homeKw'),batteryLimit=value(root,'batteryChargeKw'),evLimit=value(root,'evSolarKw');const direct=Math.min(pv,home),surplus=Math.max(0,pv-direct),deficit=Math.max(0,home-direct);const charge=Math.min(surplus,batteryLimit),ev=Math.min(Math.max(0,surplus-charge),evLimit),exportKw=Math.max(0,surplus-charge-ev);
      result(root,'direct',direct);result(root,'charge',charge);result(root,'ev',ev);result(root,'export',exportKw);result(root,'import',deficit);message=`Prioriteit in dit scenario: vaste vraag (${direct.toFixed(1).replace('.',',')} kW direct), dan batterij (${charge.toFixed(1).replace('.',',')} kW), dan flexibel EV-laden (${ev.toFixed(1).replace('.',',')} kW). Resterend overschot: ${exportKw.toFixed(1).replace('.',',')} kW; modelnetafname: ${deficit.toFixed(1).replace('.',',')} kW.`;
    }else if(type==='project'){
      const pv=value(root,'pvKw'),home=value(root,'homeKw')+value(root,'evKw'),capacity=chapter.sim.batteryCapacity,soc=value(root,'soc'),maxP=chapter.sim.batteryPower,eff=chapter.sim.efficiency,dt=1;
      const direct=Math.min(pv,home),surplus=Math.max(0,pv-direct),deficit=Math.max(0,home-direct),stored=capacity*soc/100;const batteryButton=root.querySelector('[data-m19-course-action="toggle-battery"]');const gridButton=root.querySelector('[data-m19-course-action="toggle-grid"]');const batteryOn=!batteryButton||batteryButton.getAttribute('aria-pressed')==='true';const gridOn=!gridButton||gridButton.getAttribute('aria-pressed')==='true';let charge=0,discharge=0;if(batteryOn&&surplus>0)charge=Math.min(surplus,maxP,Math.max(0,capacity-stored)/(eff*dt));else if(batteryOn&&deficit>0)discharge=Math.min(deficit,maxP,stored*eff/dt);
      const remainingSurplus=Math.max(0,surplus-charge),remainingDeficit=Math.max(0,deficit-discharge),importKw=gridOn?remainingDeficit:0,exportKw=gridOn?remainingSurplus:0,unserved=gridOn?0:remainingDeficit,curtailed=gridOn?0:remainingSurplus;const nextStored=Math.max(0,Math.min(capacity,stored+charge*dt*eff-discharge*dt/eff));const nextSoc=capacity?nextStored/capacity*100:0;const balance=(pv+discharge+importKw+unserved)-(home+charge+exportKw+curtailed);
      result(root,'direct',direct);result(root,'charge',charge);result(root,'discharge',discharge);result(root,'import',importKw);result(root,'export',exportKw);result(root,'nextSoc',nextSoc,1);message=`Energiebalans over één uur: PV ${pv.toFixed(1)} kW, woning + EV ${home.toFixed(1)} kW, batterij in ${charge.toFixed(2)} kW, batterij uit ${discharge.toFixed(2)} kW, netafname ${importKw.toFixed(2)} kW, teruglevering ${exportKw.toFixed(2)} kW${unserved>0?`, niet-gedekte vraag ${unserved.toFixed(2)} kW`:''}${curtailed>0?`, PV-afregeling ${curtailed.toFixed(2)} kW`:''}. Balansresidu ${Math.abs(balance).toFixed(5)} kW.`;
    }
    if(summary)summary.textContent=message;
  }
  function handleInput(event,chapterIndex){
    const input=event.target&&event.target.closest('[data-m19-sim-input]');if(!input)return false;
    updateSimulation(document.querySelector('#lessonContent'),chapterIndex);return true;
  }
  function simulateForTest(chapterIndex,params={}){
    const chapter=chapterFor(chapterIndex);if(!chapter)return null;
    if(chapter.sim.type==='project'){
      const pv=Number(params.pvKw??4.5),home=Number(params.homeKw??1.4)+Number(params.evKw??2),capacity=chapter.sim.batteryCapacity,soc=Number(params.soc??55),maxP=chapter.sim.batteryPower,eff=chapter.sim.efficiency,stored=capacity*soc/100,direct=Math.min(pv,home),surplus=Math.max(0,pv-direct),deficit=Math.max(0,home-direct),batteryOn=params.batteryOn!==false,gridOn=params.gridOn!==false;let charge=0,discharge=0;if(batteryOn&&surplus>0)charge=Math.min(surplus,maxP,Math.max(0,capacity-stored)/eff);else if(batteryOn&&deficit>0)discharge=Math.min(deficit,maxP,stored*eff);const rs=Math.max(0,surplus-charge),rd=Math.max(0,deficit-discharge),importKw=gridOn?rd:0,exportKw=gridOn?rs:0,unserved=gridOn?0:rd,curtailed=gridOn?0:rs,nextStored=Math.max(0,Math.min(capacity,stored+charge*eff-discharge/eff));const balance=(pv+discharge+importKw+unserved)-(home+charge+exportKw+curtailed);return{pvKw:pv,loadKw:home,directPvKw:direct,chargeKw:charge,dischargeKw:discharge,importKw,exportKw,unservedKw:unserved,curtailedKw:curtailed,nextSocPct:nextStored/capacity*100,balanceErrorKw:balance};
    }
    if(chapter.sim.type==='pv'){const dc=Number(params.pvKw??4)*Number(params.irradiance??650)/1000*(1-Number(params.shadeLoss??10)/100),ideal=dc*.96,limit=Number(params.inverterLimit??3.6);return{dcKw:dc,acKw:Math.min(ideal,limit),clippedKw:Math.max(0,ideal-limit)};}
    if(chapter.sim.type==='heatpump'){const electric=Number(params.electricKw??2),cop=Number(params.cop??3),hours=Number(params.hours??4);return{thermalKw:electric*cop,electricKwh:electric*hours,heatKwh:electric*cop*hours};}
    return null;
  }

  global.M19Course={chapters:COURSES.map(({title,description,id})=>({title,description,id})),stepNames:STEP_NAMES,renderStep,handleClick,handleInput,refreshSimulation:updateSimulation,simulateForTest};
})(window);
