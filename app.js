// Modo vista previa: true desactiva el envío real a Google Sheets (ideal para revisión sin spam)
const RSVP_PREVIEW_MODE = true;
// URL del Web App de Google Apps Script (conectado a la pestaña RSVP)
const RSVP_ENDPOINT_URL = "";

const TRANSLATIONS = {
  es: {
    "meta.title": "Kasia & Santiago — Nuestra Boda · 20 Aniversario · 26 de junio de 2027",
    "common.yes": "Sí",
    "common.no": "No",
    "nav.home": "Inicio",
    "nav.plan": "Plan del día",
    "nav.location": "Ubicación",
    "nav.dress": "Dress code",
    "nav.moreInfo": "Más info",
    "nav.gifts": "Regalos",
    "nav.rsvp": "Asistencia",
    "nav.menu": "Menú",
    "nav.close": "Cerrar",
    "hero.eyebrow": "Nuestra boda · 20 aniversario · 2007 – 2027",
    "hero.eyebrowLabel": "Nuestra boda · 20 aniversario",
    "hero.subtitle": "26 de junio de 2027 · El Palmar, Valencia",
    "hero.meta": "Nos casamos y celebramos veinte años juntos en el corazón de la Albufera.",
    "hero.ctaRsvp": "Confirmar asistencia",
    "hero.ctaPlan": "Ver horario",
    "hero.cardDate": "Sábado, 26 de junio de 2027",
    "hero.cardVenue": "Barraca Fang i Pallús · El Palmar, Valencia",
    "hero.cardNote": "Celebración solo para adultos · Smart-casual sobre césped",
    "hero.seal": "NUESTRA BODA · 20 ANIVERSARIO · EL PALMAR · 26·06·27 · ",
    "countdown.days": "días",
    "countdown.hours": "horas",
    "countdown.mins": "min",
    "countdown.secs": "seg",
    "marquee.line": "NUESTRA BODA · 20 ANIVERSARIO · VALÈNCIA ↔ WARSZAWA · BARRACA FANG I PALLÚS · ARROCES · TARDEO · ORXATA · 26 JUNIO 2027 ·\u00A0",
    "welcome.title": "Bienvenidos",
    "welcome.body": "Veinte años después de empezar este camino entre Valencia y Varsovia, queremos celebrarlo como se merece: casándonos y brindando con nuestra familia y amigos en la Albufera, sin prisas, entre arrozales, música y buena mesa.",
    "welcome.adultsTag": "Nota importante",
    "welcome.adultsTitle": "Evento solo para adultos:",
    "welcome.adultsBody": "Queremos que disfrutéis del día al máximo; por logística del espacio, esta celebración es sin niños.",
    "plan.title": "Plan del día",
    "plan.intro": "Sábado, 26 de junio de 2027 · De 12:00 h a 22:15 h en la Barraca Fang i Pallús.",
    "plan.nowViewing": "Momento destacado",
    "plan.t1200Title": "Llegada",
    "plan.t1200Desc": "Recepción de invitados en la Barraca Fang i Pallús.",
    "plan.t1230Title": "Bienvenida y unas palabras",
    "plan.t1230Desc": "Nos juntamos todos para celebrarlo: compartirán unas palabras algunos amigos y nosotros mismos.",
    "plan.t1330Title": "Cóctel con degustación de arroces",
    "plan.t1330Desc": "Comida en formato cóctel con degustación de arroces valencianos.",
    "plan.t1500Title": "Tardeo, música y baile",
    "plan.t1500Desc": "Comienza el tardeo con buena música y baile.",
    "plan.tBoatTime": "Tarde",
    "plan.tBoatTitle": "Paseo en barca por la Albufera",
    "plan.tBoatDesc": "Estamos valorando organizar un paseo en barca esa misma tarde (no confirmado, según interés en el RSVP).",
    "plan.tBoatCta": "Indicar interés en el RSVP →",
    "plan.t1900Title": "¿Has probado la orxata?",
    "plan.t1900Desc": "Parada refrescante con horchata tradicional.",
    "plan.t2100Title": "Resopón",
    "plan.t2100Desc": "Algo para recargar energías antes del cierre.",
    "plan.t2215Title": "Fin de fiesta y despedida",
    "plan.t2215Desc": "Despedimos un día inolvidable y emprendemos el regreso a Valencia.",
    "status.soon": "Próximamente",
    "status.personalHelp": "Estamos aquí",
    "status.tbd": "Por confirmar",
    "status.confirmed": "Confirmado",
    "status.line24": "Línea 24",
    "status.rsvpCheck": "Consulta en RSVP",
    "location.title": "Ubicación",
    "location.address": "Carretera del Palmar, 11 · Poblados del Sur · 46012 València",
    "location.btnVenue": "Abrir en Google Maps",
    "location.iframeTitle": "Ubicación de Barraca Fang i Pallús - Club Alcatí",
    "location.photoCaption": "Barraca Fang i Pallús · El Palmar",
    "photos.altBoardwalk": "Kasia y Santiago caminando de la mano por una pasarela de madera entre juncos",
    "photos.altSunset": "Kasia y Santiago de espaldas cogidos de la mano al atardecer",
    "photos.altBarraca": "Barraca Fang i Pallús rodeada de césped, palmeras y agua en El Palmar",
    "photos.altGarden": "Jardín de césped bajo pinos y eucaliptos con mesas de madera junto a la Albufera",
    "gettingThere.title": "Cómo llegar",
    "gettingThere.intro": "Tres opciones para llegar cómodamente a la Barraca Fang i Pallús.",
    "gettingThere.expandHint": "Pulsa en cada opción para ver los detalles.",
    "gettingThere.open": "Ver detalles",
    "gettingThere.close": "Ocultar",
    "gettingThere.carTag": "01 · COCHE",
    "gettingThere.carTitle": "En tu propio vehículo",
    "gettingThere.carBody": "Puedes aparcar en el pin del parking situado a escasos metros andando de la Barraca Fang i Pallús - Club Alcatí.",
    "gettingThere.carCoords": "Coordenadas del parking: 39.314592, -0.317937",
    "gettingThere.btnParking": "Abrir Parking en Maps →",
    "gettingThere.btnWalk": "Ruta a pie hasta la barraca →",
    "gettingThere.emtTitle": "Autobús público EMT",
    "gettingThere.emtBody": "La línea 24 de la EMT de Valencia llega hasta El Palmar y os deja a unos 400 metros andando de la barraca.",
    "gettingThere.emtNote": "Y para el regreso, no os preocupéis por el reloj: al final de la noche buscaremos huecos en coches o compartiremos taxis para volver juntos a Valencia sin prisas.",
    "gettingThere.busTitle": "Autobús organizado",
    "gettingThere.busBody": "Estamos valorando organizar autobús ida y vuelta desde Valencia (regreso a las 22:15 h). Indícanos en el formulario si lo utilizarías.",
    "gettingThere.busNote": "Punto de recogida y hora de salida: por confirmar.",
    "gettingThere.btnRsvp": "Indicar en el RSVP →",
    "dress.title": "Dress code y consejos",
    "dress.photoCaption": "Césped y sombra junto a la Albufera",
    "dress.styleLabel": "Estilo",
    "dress.styleValue": "Smart-casual y cómodo",
    "dress.body": "El espacio tiene césped, así que recomendamos zapatos o zapatillas cómodas (evitar tacones finos). A finales de junio en Valencia es muy probable que haga mucho calor, así que lo más importante es que vengáis cómodos y frescos.",
    "dress.tip1": "Tejidos frescos (lino, algodón)",
    "dress.tip2": "Calzado cómodo para césped",
    "dress.tip3": "Sin tacones finos",
    "moreInfo.title": "Más información",
    "moreInfo.giftsTag": "02 · REGALOS",
    "moreInfo.photosTag": "03 · FOTOS",
    "travel.stayTag": "01 · ESTANCIA",
    "travel.stayTitle": "Alojamiento",
    "travel.stayBody": "Para quienes viajáis desde lejos para acompañarnos, queremos que vuestra estancia en Valencia sea tan especial como el propio día. Escribidnos personalmente y os ayudaremos con mucho cariño a encontrar el rincón ideal, con las mejores ubicaciones y opciones.",
    "travel.stayNote": "Contadnos vuestras fechas y preferencias por WhatsApp y os recomendaremos los mejores lugares y precios.",
    "travel.boatTitle": "Paseo en barca por la Albufera",
    "travel.boatBody": "Estamos valorando organizar un paseo en barca por la Albufera ese mismo día por la tarde. De momento es una consulta: cuéntanos en el formulario si te apuntarías.",
    "travel.boatNote": "Horario exacto: por confirmar según interés.",
    "gifts.title": "Regalos",
    "gifts.body": "Vuestra presencia es el mejor regalo. Lo único que queremos es celebrar nuestra boda y estos 20 años juntos con vosotros.",
    "photos.title": "Fotos del día",
    "photos.body": "Crearemos un álbum compartido en Google Fotos para que todos podamos subir y guardar los recuerdos del día.",
    "photos.note": "Enlace y código QR al álbum: lo compartiremos antes del evento.",
    "rsvp.title": "Confirmar asistencia",
    "rsvp.intro": "Por favor, rellena este formulario para ayudarnos con la organización.",
    "rsvp.sideNote": "Te llevará menos de un minuto. Si cambian tus planes más adelante, escríbenos por WhatsApp sin problema.",
    "rsvp.nameLabel": "Nombre y apellidos *",
    "rsvp.namePlaceholder": "Ej. Ana García",
    "rsvp.emailLabel": "Correo electrónico *",
    "rsvp.emailPlaceholder": "nombre@correo.com",
    "rsvp.emailHint": "Solo lo usaremos para enviaros actualizaciones importantes del evento si las hubiera.",
    "rsvp.attendingLegend": "¿Vendrás a celebrarlo con nosotros? *",
    "rsvp.attendingYes": "Sí, allí estaré",
    "rsvp.attendingNo": "No podré asistir",
    "rsvp.adultsNote": "Celebración solo para adultos (sin niños).",
    "rsvp.companionLegend": "¿Vienes con acompañante?",
    "rsvp.companionNameLabel": "Nombre del acompañante *",
    "rsvp.companionPlaceholder": "Nombre y apellidos",
    "rsvp.allergiesCheck": "Tengo alguna alergia o intolerancia (o mi acompañante)",
    "rsvp.allergiesLabel": "Indícanos cuáles",
    "rsvp.busLegend": "¿Utilizarías bus para ir desde Valencia al lugar del evento?",
    "rsvp.boatLegend": "¿Harías un paseo en barca por la Albufera esa tarde?",
    "rsvp.submit": "Enviar respuesta",
    "rsvp.errRequired": "Por favor, indica tu nombre y si podrás asistir.",
    "rsvp.errEmail": "Por favor, indica un correo electrónico válido.",
    "rsvp.errCompanion": "Por favor, indica el nombre de tu acompañante.",
    "rsvp.sending": "Enviando respuesta...",
    "rsvp.okPreview": "Vista previa del diseño: el envío de confirmaciones está desactivado temporalmente hasta la versión final.",
    "rsvp.okRemote": "¡Gracias! Tu respuesta se ha guardado correctamente.",
    "rsvp.okLocal": "Gracias. Respuesta guardada en modo prueba local (pendiente de enlazar con Google Sheets).",
    "rsvp.errRemote": "No se pudo enviar la respuesta. Por favor, inténtalo de nuevo o avísanos por WhatsApp.",
    "contact.title": "¿Alguna duda?",
    "contact.body": "Si tenéis cualquier pregunta, escribidnos directamente por WhatsApp.",
    "footer.text": "Kasia & Santiago · Nuestra Boda · 20 Aniversario · 26 de junio de 2027 · El Palmar, Valencia"
  },
  va: {
    "meta.title": "Kasia & Santiago — La Nostra Boda · 20 Aniversari · 26 de juny de 2027",
    "common.yes": "Sí",
    "common.no": "No",
    "nav.home": "Inici",
    "nav.plan": "Pla del dia",
    "nav.location": "Ubicació",
    "nav.dress": "Dress code",
    "nav.moreInfo": "Més info",
    "nav.gifts": "Regals",
    "nav.rsvp": "Assistència",
    "nav.menu": "Menú",
    "nav.close": "Tancar",
    "hero.eyebrow": "La nostra boda · 20 aniversari · 2007 – 2027",
    "hero.eyebrowLabel": "La nostra boda · 20 aniversari",
    "hero.subtitle": "26 de juny de 2027 · El Palmar, València",
    "hero.meta": "Ens casem i celebrem vint anys junts al cor de l’Albufera.",
    "hero.ctaRsvp": "Confirmar assistència",
    "hero.ctaPlan": "Vore horari",
    "hero.cardDate": "Dissabte, 26 de juny de 2027",
    "hero.cardVenue": "Barraca Fang i Pallús · El Palmar, València",
    "hero.cardNote": "Celebració només per a adults · Smart-casual sobre gespa",
    "hero.seal": "LA NOSTRA BODA · 20 ANIVERSARI · EL PALMAR · 26·06·27 · ",
    "countdown.days": "dies",
    "countdown.hours": "hores",
    "countdown.mins": "min",
    "countdown.secs": "seg",
    "marquee.line": "LA NOSTRA BODA · 20 ANIVERSARI · VALÈNCIA ↔ WARSZAWA · BARRACA FANG I PALLÚS · ARROSSOS · TARDEO · ORXATA · 26 JUNY 2027 ·\u00A0",
    "welcome.title": "Benvinguts",
    "welcome.body": "Vint anys després de començar este camí entre València i Varsòvia, volem celebrar-ho com toca: casant-nos i brindant amb la nostra família i amics a l’Albufera, sense presses, entre arrossars, música i bona taula.",
    "welcome.adultsTag": "Nota important",
    "welcome.adultsTitle": "Esdeveniment només per a adults:",
    "welcome.adultsBody": "Volem que gaudiu del dia al màxim; per logística de l'espai, esta celebració és sense xiquets.",
    "plan.title": "Pla del dia",
    "plan.intro": "Dissabte, 26 de juny de 2027 · De 12:00 h a 22:15 h a la Barraca Fang i Pallús.",
    "plan.nowViewing": "Moment destacat",
    "plan.t1200Title": "Arribada",
    "plan.t1200Desc": "Recepció de convidats a la Barraca Fang i Pallús.",
    "plan.t1230Title": "Benvinguda i unes paraules",
    "plan.t1230Desc": "Ens ajuntem tots per a celebrar-ho: compartiran unes paraules alguns amics i nosaltres mateixos.",
    "plan.t1330Title": "Còctel amb degustació d'arrossos",
    "plan.t1330Desc": "Dinar en format còctel amb degustació d'arrossos valencians.",
    "plan.t1500Title": "Tardeo, música i ball",
    "plan.t1500Desc": "Comença el tardeo amb bona música i ball.",
    "plan.tBoatTime": "Vesprada",
    "plan.tBoatTitle": "Passeig en barca per l'Albufera",
    "plan.tBoatDesc": "Estem valorant organitzar un passeig en barca eixa mateixa vesprada (no confirmat, segons interés en el RSVP).",
    "plan.tBoatCta": "Indicar interés en el RSVP →",
    "plan.t1900Title": "Has provat l'orxata?",
    "plan.t1900Desc": "Parada refrescant amb orxata tradicional.",
    "plan.t2100Title": "Ressopó",
    "plan.t2100Desc": "Alguna cosa per a recarregar energies abans d'acabar.",
    "plan.t2215Title": "Fi de festa i comiat",
    "plan.t2215Desc": "Acomiadem un dia inoblidable i emprenem la tornada cap a València.",
    "status.soon": "Pròximament",
    "status.personalHelp": "Estem ací",
    "status.tbd": "Per confirmar",
    "status.confirmed": "Confirmat",
    "status.line24": "Línia 24",
    "status.rsvpCheck": "Consulta en RSVP",
    "location.title": "Ubicació",
    "location.address": "Carretera del Palmar, 11 · Poblados del Sur · 46012 València",
    "location.btnVenue": "Obrir en Google Maps",
    "location.iframeTitle": "Ubicació de Barraca Fang i Pallús - Club Alcatí",
    "location.photoCaption": "Barraca Fang i Pallús · El Palmar",
    "photos.altBoardwalk": "Kasia i Santiago caminant de la mà per una passarel·la de fusta entre joncs",
    "photos.altSunset": "Kasia i Santiago d'esquena agafats de la mà a la posta de sol",
    "photos.altBarraca": "Barraca Fang i Pallús envoltada de gespa, palmeres i aigua al Palmar",
    "photos.altGarden": "Jardí de gespa baix pins i eucaliptus amb taules de fusta vora l'Albufera",
    "gettingThere.title": "Com arribar",
    "gettingThere.intro": "Tres opcions per a arribar còmodament a la Barraca Fang i Pallús.",
    "gettingThere.expandHint": "Polsa en cada opció per a vore els detalls.",
    "gettingThere.open": "Vore detalls",
    "gettingThere.close": "Ocultar",
    "gettingThere.carTag": "01 · COTXE",
    "gettingThere.carTitle": "Amb el teu vehicle",
    "gettingThere.carBody": "Pots aparcar al pin del pàrquing situat a pocs metres caminant de la Barraca Fang i Pallús - Club Alcatí.",
    "gettingThere.carCoords": "Coordenades del pàrquing: 39.314592, -0.317937",
    "gettingThere.btnParking": "Obrir Pàrquing en Maps →",
    "gettingThere.btnWalk": "Ruta a peu fins a la barraca →",
    "gettingThere.emtTitle": "Autobús públic EMT",
    "gettingThere.emtBody": "La línia 24 de l’EMT de València arriba fins al Palmar i us deixa a uns 400 metres caminant de la barraca.",
    "gettingThere.emtNote": "I per a la tornada, no vos preocupeu pel rellotge: al final de la nit buscarem llocs en cotxes o compartirem taxis per a tornar junts a València sense presses.",
    "gettingThere.busTitle": "Autobús organitzat",
    "gettingThere.busBody": "Estem valorant organitzar autobús d'anada i tornada des de València (tornada a les 22:15 h). Indica'ns en el formulari si l'utilitzaries.",
    "gettingThere.busNote": "Punt d'eixida i hora: per confirmar.",
    "gettingThere.btnRsvp": "Indicar en el RSVP →",
    "dress.title": "Dress code i consells",
    "dress.photoCaption": "Gespa i ombra vora l'Albufera",
    "dress.styleLabel": "Estil",
    "dress.styleValue": "Smart-casual i còmode",
    "dress.body": "L'espai té gespa, així que recomanem sabates o sabatilles còmodes (evitar talons fins). A finals de juny a València és molt probable que faça molta calor, així que el més important és que vingueu còmodes i frescos.",
    "dress.tip1": "Teixits frescos (lli, cotó)",
    "dress.tip2": "Calçat còmode per a gespa",
    "dress.tip3": "Sense talons fins",
    "moreInfo.title": "Més informació",
    "moreInfo.giftsTag": "02 · REGALS",
    "moreInfo.photosTag": "03 · FOTOS",
    "travel.stayTag": "01 · ESTADA",
    "travel.stayTitle": "Allotjament",
    "travel.stayBody": "Per als qui viatgeu des de lluny per a acompanyar-nos, volem que la vostra estada a València siga tan especial com el mateix dia. Escriviu-nos personalment i us ajudarem amb molt d’afecte a trobar el racó ideal, amb les millors ubicacions i opcions.",
    "travel.stayNote": "Compteu-nos les vostres dates i preferències per WhatsApp i us recomanarem els millors llocs i preus.",
    "travel.boatTitle": "Passeig en barca per l'Albufera",
    "travel.boatBody": "Estem valorant organitzar un passeig en barca per l'Albufera eixe mateix dia de vesprada. De moment és una consulta: digues-nos en el formulari si t'hi apuntaries.",
    "travel.boatNote": "Horari exacte: per confirmar segons interés.",
    "gifts.title": "Regals",
    "gifts.body": "La vostra presència és el millor regal. L'únic que volem és celebrar la nostra boda i estos 20 anys junts amb vosaltres.",
    "photos.title": "Fotos del dia",
    "photos.body": "Crearem un àlbum compartit en Google Fotos perquè tots puguem pujar i guardar els records del dia.",
    "photos.note": "Enllaç i codi QR a l'àlbum: el compartirem abans de l'esdeveniment.",
    "rsvp.title": "Confirmar assistència",
    "rsvp.intro": "Per favor, emplena este formulari per a ajudar-nos amb l'organització.",
    "rsvp.sideNote": "Et costarà menys d’un minut. Si canvien els teus plans més avant, escriu-nos per WhatsApp sense problema.",
    "rsvp.nameLabel": "Nom i cognoms *",
    "rsvp.namePlaceholder": "Ex. Anna García",
    "rsvp.emailLabel": "Correu electrònic *",
    "rsvp.emailPlaceholder": "nom@correu.com",
    "rsvp.emailHint": "Només l’usarem per a enviar-vos actualitzacions importants de l’esdeveniment si n’hi haguera.",
    "rsvp.attendingLegend": "Vindràs a celebrar-ho amb nosaltres? *",
    "rsvp.attendingYes": "Sí, allí estaré",
    "rsvp.attendingNo": "No podré assistir",
    "rsvp.adultsNote": "Celebració només per a adults (sense xiquets).",
    "rsvp.companionLegend": "Vens amb acompanyant?",
    "rsvp.companionNameLabel": "Nom de l'acompanyant *",
    "rsvp.companionPlaceholder": "Nom i cognoms",
    "rsvp.allergiesCheck": "Tinc alguna al·lèrgia o intolerància (o el meu acompanyant)",
    "rsvp.allergiesLabel": "Indica'ns quines",
    "rsvp.busLegend": "Utilitzaries bus per a anar des de València al lloc de l'esdeveniment?",
    "rsvp.boatLegend": "Faries un passeig en barca per l'Albufera eixa vesprada?",
    "rsvp.submit": "Enviar resposta",
    "rsvp.errRequired": "Per favor, indica el teu nom i si podràs assistir.",
    "rsvp.errEmail": "Per favor, indica un correu electrònic vàlid.",
    "rsvp.errCompanion": "Per favor, indica el nom del teu acompanyant.",
    "rsvp.sending": "Enviant resposta...",
    "rsvp.okPreview": "Vista prèvia del disseny: l'enviament de confirmacions està desactivat temporalment fins a la versió final.",
    "rsvp.okRemote": "Gràcies! La teua resposta s'ha guardat correctament.",
    "rsvp.okLocal": "Gràcies. Resposta guardada en mode prova local (pendent d'enllaçar amb Google Sheets).",
    "rsvp.errRemote": "No s'ha pogut enviar la resposta. Torna-ho a provar o avisa'ns per WhatsApp.",
    "contact.title": "Algun dubte?",
    "contact.body": "Si teniu qualsevol pregunta, escriviu-nos directament per WhatsApp.",
    "footer.text": "Kasia & Santiago · La Nostra Boda · 20 Aniversari · 26 de juny de 2027 · El Palmar, València"
  },
  pl: {
    "meta.title": "Kasia & Santiago — Nasz Ślub · 20. Rocznica · 26 czerwca 2027",
    "common.yes": "Tak",
    "common.no": "Nie",
    "nav.home": "Start",
    "nav.plan": "Plan dnia",
    "nav.location": "Miejsce",
    "nav.dress": "Dress code",
    "nav.moreInfo": "Więcej",
    "nav.gifts": "Prezenty",
    "nav.rsvp": "Potwierdzenie",
    "nav.menu": "Menu",
    "nav.close": "Zamknij",
    "hero.eyebrow": "Nasz ślub · 20. rocznica · 2007 – 2027",
    "hero.eyebrowLabel": "Nasz ślub · 20. rocznica",
    "hero.subtitle": "26 czerwca 2027 · El Palmar, Walencja",
    "hero.meta": "Bierzemy ślub i świętujemy dwadzieścia wspólnych lat w sercu Albufery.",
    "hero.ctaRsvp": "Potwierdź obecność",
    "hero.ctaPlan": "Zobacz plan dnia",
    "hero.cardDate": "Sobota, 26 czerwca 2027",
    "hero.cardVenue": "Barraca Fang i Pallús · El Palmar, Walencja",
    "hero.cardNote": "Wydarzenie tylko dla dorosłych · Lekki smart-casual na trawie",
    "hero.seal": "NASZ ŚLUB · 20. ROCZNICA · EL PALMAR · 26·06·27 · ",
    "countdown.days": "dni",
    "countdown.hours": "godz",
    "countdown.mins": "min",
    "countdown.secs": "sek",
    "marquee.line": "NASZ ŚLUB · 20. ROCZNICA · VALÈNCIA ↔ WARSZAWA · BARRACA FANG I PALLÚS · RYŻE · TARDEO · HORCHATA · 26 CZERWCA 2027 ·\u00A0",
    "welcome.title": "Witajcie",
    "welcome.body": "Dwadzieścia lat po rozpoczęciu naszej wspólnej drogi między Walencją a Warszawą chcemy świętować tak, jak należy: biorąc ślub i wznosząc toast z rodziną i przyjaciółmi nad Albuferą — bez pośpiechu, wśród pól ryżowych, muzyki i pysznego jedzenia.",
    "welcome.adultsTag": "Ważna informacja",
    "welcome.adultsTitle": "Wydarzenie tylko dla dorosłych:",
    "welcome.adultsBody": "Chcemy, abyście w pełni cieszyli się tym dniem; ze względów organizacyjnych przyjęcie odbywa się bez dzieci.",
    "plan.title": "Plan dnia",
    "plan.intro": "Sobota, 26 czerwca 2027 · Od 12:00 do 22:15 w Barraca Fang i Pallús.",
    "plan.nowViewing": "Aktualny punkt",
    "plan.t1200Title": "Przyjazd",
    "plan.t1200Desc": "Powitanie gości w Barraca Fang i Pallús.",
    "plan.t1230Title": "Powitanie i kilka słów",
    "plan.t1230Desc": "Zbieramy się wszyscy razem, by świętować: kilka słów powiedzą nasi przyjaciele oraz my sami.",
    "plan.t1330Title": "Koktajl i degustacja ryżów",
    "plan.t1330Desc": "Poczęstunek w formie koktajlu z degustacją walenckich dań z ryżu.",
    "plan.t1500Title": "Tardeo, muzyka i tańce",
    "plan.t1500Desc": "Rozpoczynamy popołudniową imprezę z dobrą muzyką i tańcami.",
    "plan.tBoatTime": "Popołudnie",
    "plan.tBoatTitle": "Rejs łódką po Albuferze",
    "plan.tBoatDesc": "Rozważamy zorganizowanie rejsu łódką tego samego popołudnia (niepotwierdzone, w zależności od odpowiedzi w RSVP).",
    "plan.tBoatCta": "Zaznacz zainteresowanie w RSVP →",
    "plan.t1900Title": "Czy próbowałeś orxaty?",
    "plan.t1900Desc": "Orzeźwiająca przerwa z tradycyjną walencką horchatą.",
    "plan.t2100Title": "Późna przekąska (Resopón)",
    "plan.t2100Desc": "Coś na ząb na uzupełnienie sił przed zakończeniem.",
    "plan.t2215Title": "Zakończenie i pożegnanie",
    "plan.t2215Desc": "Żegnamy niezapomniany dzień i wracamy do Walencji.",
    "status.soon": "Wkrótce",
    "status.personalHelp": "Jesteśmy dla Was",
    "status.tbd": "Do potwierdzenia",
    "status.confirmed": "Potwierdzone",
    "status.line24": "Linia 24",
    "status.rsvpCheck": "Pytanie w RSVP",
    "location.title": "Lokalizacja",
    "location.address": "Carretera del Palmar, 11 · Poblados del Sur · 46012 Walencja",
    "location.btnVenue": "Otwórz w Google Maps",
    "location.iframeTitle": "Lokalizacja Barraca Fang i Pallús - Club Alcatí",
    "location.photoCaption": "Barraca Fang i Pallús · El Palmar",
    "photos.altBoardwalk": "Kasia i Santiago idący za rękę po drewnianej kładce wśród trzcin",
    "photos.altSunset": "Kasia i Santiago odwróceni plecami, trzymający się za ręce o zachodzie słońca",
    "photos.altBarraca": "Barraca Fang i Pallús otoczona trawą, palmami i wodą w El Palmar",
    "photos.altGarden": "Ogród z trawnikiem pod sosnami i eukaliptusami ze stolikami drewnianymi nad Albuferą",
    "gettingThere.title": "Jak dojechać",
    "gettingThere.intro": "Trzy wygodne sposoby dotarcia do Barraca Fang i Pallús.",
    "gettingThere.expandHint": "Kliknij wybraną opcję, aby rozwinąć szczegóły.",
    "gettingThere.open": "Szczegóły",
    "gettingThere.close": "Zwiń",
    "gettingThere.carTag": "01 · SAMOCHÓD",
    "gettingThere.carTitle": "Własnym samochodem",
    "gettingThere.carBody": "Możecie zaparkować w wyznaczonym punkcie parkingu, zaledwie kilka metrów pieszo od Barraca Fang i Pallús - Club Alcatí.",
    "gettingThere.carCoords": "Współrzędne parkingu: 39.314592, -0.317937",
    "gettingThere.btnParking": "Otwórz Parking w Maps →",
    "gettingThere.btnWalk": "Trasa pieszo do barraki →",
    "gettingThere.emtTitle": "Autobus miejski EMT",
    "gettingThere.emtBody": "Linia 24 autobusu miejskiego EMT w Walencji dojeżdża do El Palmar i zatrzymuje się około 400 metrów pieszo od barraki.",
    "gettingThere.emtNote": "A o powrót nie martwcie się — gdy przyjdzie pora, wspólnie poszukamy wolnych miejsc w autach lub podzielimy się taksówkami, by spokojnie wrócić do Walencji.",
    "gettingThere.busTitle": "Zorganizowany autobus",
    "gettingThere.busBody": "Rozważamy zorganizowanie autobusu z Walencji i z powrotem (powrót o 22:15). Daj nam znać w formularzu, czy skorzystasz.",
    "gettingThere.busNote": "Miejsce i godzina wyjazdu: do potwierdzenia.",
    "gettingThere.btnRsvp": "Zaznacz w RSVP →",
    "dress.title": "Dress code i wskazówki",
    "dress.photoCaption": "Trawnik i cień drzew nad Albuferą",
    "dress.styleLabel": "Styl",
    "dress.styleValue": "Smart-casual i wygodnie",
    "dress.body": "Na miejscu jest trawa, więc polecamy wygodne buty lub sneakersy (lepiej unikać cienkich szpilek). Pod koniec czerwca w Walencji bywa bardzo gorąco — najważniejsze, żebyście czuli się swobodnie i komfortowo.",
    "dress.tip1": "Przewiewne tkaniny (len, bawełna)",
    "dress.tip2": "Wygodne buty na trawę",
    "dress.tip3": "Bez cienkich szpilek",
    "moreInfo.title": "Więcej informacji",
    "moreInfo.giftsTag": "02 · PREZENTY",
    "moreInfo.photosTag": "03 · ZDJĘCIA",
    "travel.stayTag": "01 · POBYT",
    "travel.stayTitle": "Nocleg",
    "travel.stayBody": "Dla wszystkich, którzy podróżujecie z daleka, by świętować z nami, chcemy, aby Wasz pobyt w Walencji był równie wyjątkowy jak sam ten dzień. Napiszcie do nas osobiście — z radością pomożemy Wam znaleźć idealne miejsce, w najlepszej lokalizacji i dobrej cenie.",
    "travel.stayNote": "Dajcie nam znać na WhatsApp o swoich terminach i preferencjach, a polecimy Wam sprawdzone miejsca i najlepsze oferty.",
    "travel.boatTitle": "Rejs łódką po Albuferze",
    "travel.boatBody": "Rozważamy zorganizowanie rejsu łódką po Albuferze tego samego dnia po południu. Na razie zbieramy wstępne zainteresowanie — zaznacz w formularzu, czy masz ochotę.",
    "travel.boatNote": "Dokładna godzina: do potwierdzenia w zależności od zainteresowania.",
    "gifts.title": "Prezenty",
    "gifts.body": "Wasza obecność jest dla nas najlepszym prezentem. Chcemy po prostu świętować nasz ślub i te 20 lat razem z Wami.",
    "photos.title": "Zdjęcia z wydarzenia",
    "photos.body": "Utworzymy wspólny album w Zdjęciach Google, aby każdy mógł dodać i zachować wspomnienia z tego dnia.",
    "photos.note": "Link i kod QR do albumu: udostępnimy przed wydarzeniem.",
    "rsvp.title": "Potwierdź obecność",
    "rsvp.intro": "Wypełnij proszę ten formularz, aby pomóc nam w organizacji.",
    "rsvp.sideNote": "Zajmie Ci to mniej niż minutę. Jeśli Twoje plany się zmienią, napisz do nas na WhatsApp.",
    "rsvp.nameLabel": "Imię i nazwisko *",
    "rsvp.namePlaceholder": "Np. Anna Kowalska",
    "rsvp.emailLabel": "Adres e-mail *",
    "rsvp.emailPlaceholder": "imie@poczta.com",
    "rsvp.emailHint": "Użyjemy go wyłącznie do przesyłania ważnych aktualizacji dotyczących wydarzenia.",
    "rsvp.attendingLegend": "Czy świętujesz z nami? *",
    "rsvp.attendingYes": "Tak, będę",
    "rsvp.attendingNo": "Nie mogę przyjechać",
    "rsvp.adultsNote": "Wydarzenie tylko dla dorosłych (bez dzieci).",
    "rsvp.companionLegend": "Czy przyjdziesz z osobą towarzyszącą?",
    "rsvp.companionNameLabel": "Imię i nazwisko osoby towarzyszącej *",
    "rsvp.companionPlaceholder": "Imię i nazwisko",
    "rsvp.allergiesCheck": "Mam alergię lub nietolerancję pokarmową (ja lub osoba towarzysząca)",
    "rsvp.allergiesLabel": "Napisz jakie",
    "rsvp.busLegend": "Czy skorzystasz z autobusu z Walencji na miejsce przyjęcia?",
    "rsvp.boatLegend": "Czy masz ochotę na popołudniowy rejs łódką po Albuferze?",
    "rsvp.submit": "Wyślij odpowiedź",
    "rsvp.errRequired": "Podaj proszę swoje imię i nazwisko oraz informację, czy będziesz.",
    "rsvp.errEmail": "Podaj proszę poprawny adres e-mail.",
    "rsvp.errCompanion": "Podaj proszę imię i nazwisko osoby towarzyszącej.",
    "rsvp.sending": "Wysyłanie odpowiedzi...",
    "rsvp.okPreview": "Podgląd projektu: wysyłanie potwierdzeń jest tymczasowo wyłączone do czasu finalnej wersji.",
    "rsvp.okRemote": "Dziękujemy! Twoja odpowiedź została zapisana.",
    "rsvp.okLocal": "Dziękujemy. Odpowiedź zapisana w trybie testowym (do podpięcia pod Google Sheets).",
    "rsvp.errRemote": "Nie udało się wysłać odpowiedzi. Spróbuj ponownie lub napisz do nas na WhatsApp.",
    "contact.title": "Masz pytania?",
    "contact.body": "Jeśli masz jakiekolwiek pytania, napisz do nas bezpośrednio na WhatsApp.",
    "footer.text": "Kasia & Santiago · Nasz Ślub · 20. Rocznica · 26 czerwca 2027 · El Palmar, Walencja"
  }
};

let currentLang = "es";
let activeTimelineKey = "plan.t1200Title";
let activeTimelineTimeKey = null;
let updateScrollRevealWords = () => {};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

function prepareScrollRevealText(el) {
  if (!el) return;
  const text = (el.textContent || "").trim();
  if (!text) return;
  if (prefersReducedMotion) {
    el.textContent = text;
    return;
  }
  const words = text.split(/\s+/);
  el.innerHTML = words
    .map((word) => `<span class="sr-word">${word}</span>`)
    .join(" ");
  updateScrollRevealWords();
}

function safeStorageGet(key) {
  try {
    return window.localStorage ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    if (window.localStorage) window.localStorage.setItem(key, value);
  } catch {
    // Entornos sandboxed (p. ej. vista previa) pueden bloquear localStorage
  }
}

function detectBrowserLanguage() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || ""];

  for (const raw of candidates) {
    const code = String(raw).toLowerCase();
    if (code.startsWith("pl")) return "pl";
    if (code.startsWith("ca") || code.startsWith("va")) return "va";
    if (code.startsWith("es")) return "es";
  }
  return "es";
}

function applyLanguage(lang, persist = true) {
  currentLang = TRANSLATIONS[lang] ? lang : "es";
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang === "va" ? "ca" : currentLang;
  if (dict["meta.title"]) {
    document.title = dict["meta.title"];
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key]) el.setAttribute("title", dict[key]);
  });

  const sealPath = document.getElementById("seal-textpath");
  if (sealPath && dict["hero.seal"]) {
    sealPath.textContent = dict["hero.seal"];
  }

  const activeTitleEl = document.getElementById("active-moment-title");
  if (activeTitleEl && dict[activeTimelineKey]) {
    activeTitleEl.textContent = dict[activeTimelineKey];
  }

  const activeTimeEl = document.getElementById("active-moment-time");
  if (activeTimeEl && activeTimelineTimeKey && dict[activeTimelineTimeKey]) {
    activeTimeEl.textContent = dict[activeTimelineTimeKey];
  }

  document.querySelectorAll("[data-accordion-item]").forEach((card) => {
    const label = card.querySelector("[data-accordion-label]");
    if (label) {
      const isOpen = card.classList.contains("is-open");
      label.textContent = isOpen ? dict["gettingThere.close"] : dict["gettingThere.open"];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const welcomeStatement = document.getElementById("welcome-statement");
  prepareScrollRevealText(welcomeStatement);

  if (persist) {
    safeStorageSet("boda_public_lang", currentLang);
  }
}

/* ==========================================================================
   MOTOR DE ANIMACIONES DE VANGUARDIA (ReactBits + Scrolltide, Vanilla GPU)
   ========================================================================== */

// 1. Hero Canvas Interactivo de Hilos de Seda & Hilo Rojo flexible (física de seda)
function initThreadsCanvas() {
  const canvas = document.getElementById("threads-canvas");
  const hero = document.getElementById("inicio");
  if (!canvas || !hero) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let isVisible = true;
  let rafId = null;
  let time = 0;
  let clickPulse = 0;

  const pointer = { x: 0.55, y: 0.34, tx: 0.55, ty: 0.34, vy: 0, lastY: 0.34, active: false };

  // Hilos de seda de fondo (suaves y discretos)
  const BG_COUNT = 9;
  const bgThreads = Array.from({ length: BG_COUNT }, (_, i) => ({
    index: i,
    freq: 0.0015 + i * 0.00018,
    amp: 14 + (i % 4) * 8,
    speed: 0.0055 + (i % 3) * 0.0016,
    phase: i * 0.65,
    offsetY: (i - BG_COUNT / 2) * 16
  }));

  // Dos hilos rojos con física de cuerda elástica (más metros de hilo y gran recorrido vertical)
  const NODES = 44;
  function createSilkThread(opts) {
    return {
      ...opts,
      y: new Float32Array(NODES),
      vy: new Float32Array(NODES),
      initialized: false
    };
  }

  const redThreads = [
    createSilkThread({
      stroke: "rgba(160, 58, 43, 0.52)",
      lineWidth: 1.85,
      slack: 72,          // Holgura natural (como más metros de hilo cayendo en curva suave)
      stiffness: 0.022,   // Baja rigidez -> muy flexible
      tension: 0.24,      // Propagación de onda entre nodos vecinos
      damping: 0.915,     // Inercia sedosa
      pullRadius: 0.34,   // Radio amplio de agarre del ratón
      pullStrength: 0.145,
      waveAmp: 22,
      phase: 0.4
    }),
    createSilkThread({
      stroke: "rgba(200, 123, 73, 0.34)",
      lineWidth: 1.15,
      slack: 92,
      stiffness: 0.016,
      tension: 0.2,
      damping: 0.925,
      pullRadius: 0.38,
      pullStrength: 0.11,
      waveAmp: 28,
      phase: 2.1
    })
  ];

  function restYFor(th, u, t, baseCenterY) {
    const x = u * width;
    // Catenaria / caída natural en el centro + brisa vertical amplia
    const arch = Math.sin(u * Math.PI) * th.slack * 0.55;
    const breeze =
      Math.sin(u * Math.PI * 2.2 + t * 0.85 + th.phase) * th.waveAmp +
      Math.cos(x * 0.0022 - t * 0.55 + th.phase) * (th.waveAmp * 0.55);
    return baseCenterY + arch + breeze;
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 420);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const baseCenterY = height * 0.3;
    for (const th of redThreads) {
      for (let i = 0; i < NODES; i++) {
        th.y[i] = restYFor(th, i / (NODES - 1), time, baseCenterY);
        th.vy[i] = 0;
      }
      th.initialized = true;
    }

    if (prefersReducedMotion) drawFrame(0);
  }

  function stepSilkThread(th, t, baseCenterY) {
    const px = pointer.x;
    const py = pointer.y * height;

    for (let i = 0; i < NODES; i++) {
      const u = i / (NODES - 1);
      const targetRest = restYFor(th, u, t, baseCenterY);

      // Extremos anclados suavemente fuera de pantalla
      if (i === 0 || i === NODES - 1) {
        th.y[i] = targetRest;
        th.vy[i] = 0;
        continue;
      }

      // Fuerza elástica hacia posición de reposo con holgura
      let acc = (targetRest - th.y[i]) * th.stiffness;

      // Acoplamiento con nodos vecinos (propagación de onda tipo cinta/hilo largo)
      const neighborAvg = (th.y[i - 1] + th.y[i + 1]) * 0.5;
      acc += (neighborAvg - th.y[i]) * th.tension;

      // Interacción amplia y manejable con el ratón (sigue y se curva en vertical)
      if (pointer.active) {
        const dx = Math.abs(u - px);
        if (dx < th.pullRadius) {
          const influence = Math.pow(1 - dx / th.pullRadius, 1.65);
          const pullTarget = py + Math.sin(u * Math.PI * 3 + t * 2) * 10;
          acc += (pullTarget - th.y[i]) * th.pullStrength * influence;
          // Impulso extra según la velocidad vertical del ratón
          acc += pointer.vy * height * 0.12 * influence;
        }
      }

      // Onda suave al hacer clic
      if (clickPulse > 0.01) {
        const dx = Math.abs(u - px);
        if (dx < 0.45) {
          const wave = Math.sin(dx * 22 - t * 9) * clickPulse * 4.2 * (1 - dx / 0.45);
          acc += wave;
        }
      }

      th.vy[i] = (th.vy[i] + acc) * th.damping;
    }

    for (let i = 1; i < NODES - 1; i++) {
      th.y[i] += th.vy[i];
      // Límites cómodos dentro del Hero para que pueda recorrer gran altura vertical
      const minY = 24;
      const maxY = height - 24;
      if (th.y[i] < minY) { th.y[i] = minY; th.vy[i] *= -0.3; }
      if (th.y[i] > maxY) { th.y[i] = maxY; th.vy[i] *= -0.3; }
    }
  }

  function drawSmoothCurve(th) {
    ctx.beginPath();
    const stepX = width / (NODES - 1);
    ctx.moveTo(0, th.y[0]);
    for (let i = 1; i < NODES - 1; i++) {
      const xc = i * stepX;
      const yc = th.y[i];
      const nextX = (i + 1) * stepX;
      const nextY = th.y[i + 1];
      ctx.quadraticCurveTo(xc, yc, (xc + nextX) * 0.5, (yc + nextY) * 0.5);
    }
    ctx.lineTo(width, th.y[NODES - 1]);
    ctx.strokeStyle = th.stroke;
    ctx.lineWidth = th.lineWidth;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    pointer.lastY = pointer.y;
    pointer.x += (pointer.tx - pointer.x) * 0.14;
    pointer.y += (pointer.ty - pointer.y) * 0.14;
    pointer.vy = pointer.y - pointer.lastY;
    clickPulse *= 0.93;

    const scrollShift = Math.min(window.scrollY * 0.12, 80);
    const centerY = height * 0.3 - scrollShift * 0.25;
    const pinchX = width * 0.64;
    const px = pointer.x * width;
    const py = pointer.y * height;

    // 1. Hilos neutros sutiles de fondo
    const steps = width < 700 ? 40 : 68;
    for (const th of bgThreads) {
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = u * width;
        const distPinch = Math.abs(x - pinchX) / width;
        const spreadFactor = 0.28 + Math.min(distPinch * 1.6, 1.12);

        let y =
          centerY +
          th.offsetY * spreadFactor +
          Math.sin(x * th.freq + t * th.speed * 60 + th.phase) * th.amp * spreadFactor +
          Math.cos(x * th.freq * 0.65 - t * 0.45 + th.phase) * 8;

        const dist = Math.hypot(x - px, y - py);
        if (dist < 220) {
          const force = Math.pow(1 - dist / 220, 2);
          y += (py - y) * 0.18 * force * (pointer.active ? 1 : 0.3);
        }

        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(42, 35, 29, 0.055)";
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }

    // 2. Hilos rojos flexibles con física de seda
    for (const th of redThreads) {
      if (!prefersReducedMotion) stepSilkThread(th, t, centerY);
      drawSmoothCurve(th);
    }
  }

  function loop() {
    if (!isVisible || flowMQ.matches) {
      rafId = null;
      return;
    }
    time += 0.015;
    drawFrame(time);
    rafId = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  if (!prefersReducedMotion) {
    if (hasFinePointer) {
      hero.addEventListener("pointermove", (e) => {
        const rect = hero.getBoundingClientRect();
        pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        pointer.ty = Math.max(0.04, Math.min(0.96, (e.clientY - rect.top) / rect.height));
        pointer.active = true;
      }, { passive: true });

      hero.addEventListener("pointerleave", () => {
        pointer.active = false;
        pointer.tx = 0.56;
        pointer.ty = 0.34;
      }, { passive: true });

      hero.addEventListener("click", () => {
        clickPulse = 1;
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId) loop();
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(hero);
    flowMQ.addEventListener("change", () => {
      if (!flowMQ.matches && isVisible && !rafId) loop();
    });
    loop();
  } else {
    drawFrame(0);
  }
}

// 1b. Hilo rojo continuo que fluye por toda la página y se moldea con el scroll (móvil/tablet)
const flowMQ = window.matchMedia("(max-width: 980px), (pointer: coarse)");

function initFlowThread() {
  const canvas = document.getElementById("flow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const NODES = 42;
  let w = 0;
  let h = 0;
  let lastW = 0;
  let rafId = null;
  let time = 0;
  let lastScrollY = window.scrollY;
  let scrollVel = 0;

  const threads = [
    { stroke: "rgba(160, 58, 43, 0.5)", lineWidth: 1.7, amp: 0.3, freq: 0.0042, speed: 0.5, phase: 0, drag: 1, x: new Float32Array(NODES), vx: new Float32Array(NODES) },
    { stroke: "rgba(200, 123, 73, 0.3)", lineWidth: 1.1, amp: 0.36, freq: 0.0031, speed: 0.38, phase: 2.3, drag: 0.7, x: new Float32Array(NODES), vx: new Float32Array(NODES) }
  ];

  function nodeY(i) {
    return (i / (NODES - 1)) * (h + 120) - 60;
  }

  // Forma de reposo: el hilo serpentea de lado a lado y su dibujo avanza con el scroll
  function restX(th, i, t) {
    const wy = nodeY(i) + window.scrollY * 0.6;
    return (
      w * 0.5 +
      w * th.amp * Math.sin(wy * th.freq + th.phase + t * th.speed * 0.35) +
      w * 0.07 * Math.sin(wy * th.freq * 2.4 - t * th.speed + th.phase)
    );
  }

  function resetNodes() {
    for (const th of threads) {
      for (let i = 0; i < NODES; i++) {
        th.x[i] = restX(th, i, time);
        th.vx[i] = 0;
      }
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Solo reiniciamos si cambia el ancho (evita saltos al ocultarse la barra del navegador móvil)
    if (w !== lastW) {
      lastW = w;
      resetNodes();
    }
    draw();
  }

  function step() {
    const delta = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    scrollVel += (Math.max(-90, Math.min(90, delta)) - scrollVel) * 0.25;

    for (const th of threads) {
      for (let i = 0; i < NODES; i++) {
        const target = restX(th, i, time);
        if (i === 0 || i === NODES - 1) {
          th.x[i] += (target - th.x[i]) * 0.2;
          th.vx[i] = 0;
          continue;
        }
        const u = i / (NODES - 1);
        let acc = (target - th.x[i]) * 0.028;
        acc += ((th.x[i - 1] + th.x[i + 1]) * 0.5 - th.x[i]) * 0.26;
        // El scroll empuja el hilo de lado, como si lo arrastrara el aire (onda que recorre el hilo)
        acc += scrollVel * th.drag * 0.05 * Math.sin(u * Math.PI) * (1 + 0.6 * Math.sin(u * 9 - time * 3.2));
        th.vx[i] = (th.vx[i] + acc) * 0.9;
      }
      for (let i = 1; i < NODES - 1; i++) th.x[i] += th.vx[i];
    }
  }

  // Tarjetas virtuales invisibles: el hilo se oculta al pasar por detrás de cada bloque de texto
  // pero asoma en los huecos entre horas del Plan del día como hilo conductor.
  const maskTargets = Array.from(
    document.querySelectorAll("#welcome-statement, #plan .timeline-sticky, #plan .timeline-item .time, #plan .timeline-item .event-detail")
  );

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const th of threads) {
      ctx.beginPath();
      ctx.moveTo(th.x[0], nodeY(0));
      for (let i = 1; i < NODES - 1; i++) {
        const y = nodeY(i);
        ctx.quadraticCurveTo(th.x[i], y, (th.x[i] + th.x[i + 1]) * 0.5, (y + nodeY(i + 1)) * 0.5);
      }
      ctx.lineTo(th.x[NODES - 1], nodeY(NODES - 1));
      ctx.strokeStyle = th.stroke;
      ctx.lineWidth = th.lineWidth;
      ctx.lineCap = "round";
      ctx.stroke();
    }

    if (maskTargets.length) {
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      for (const el of maskTargets) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -20 || r.top > h + 20 || r.width === 0 || r.height === 0) continue;
        // Borde suavemente difuminado para que el hilo entre y salga de cada bloque con naturalidad
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.fillRect(r.left - 10, r.top - 8, r.width + 20, r.height + 16);
        ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
        ctx.fillRect(r.left - 6, r.top - 5, r.width + 12, r.height + 10);
        ctx.fillStyle = "rgba(0, 0, 0, 1)";
        ctx.fillRect(r.left - 2, r.top - 2, r.width + 4, r.height + 4);
      }
      ctx.restore();
    }
  }

  function loop() {
    if (!flowMQ.matches || document.hidden) {
      rafId = null;
      return;
    }
    time += 0.016;
    step();
    draw();
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (!flowMQ.matches) return;
    resize();
    if (prefersReducedMotion) return;
    if (!rafId) loop();
  }

  window.addEventListener("resize", () => {
    if (flowMQ.matches) resize();
  }, { passive: true });

  if (prefersReducedMotion) {
    window.addEventListener("scroll", () => {
      if (flowMQ.matches) {
        resetNodes();
        draw();
      }
    }, { passive: true });
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) start();
  });
  flowMQ.addEventListener("change", start);
  start();
}

// 2. Tarjetas 3D Tilted Card con reflejo especular (reactbits Tilted Card)
function initTiltedCards() {
  if (prefersReducedMotion || !hasFinePointer) return;

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      const rotX = (0.5 - relY) * 7.5;
      const rotY = (relX - 0.5) * 7.5;

      card.style.setProperty("--gx", `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(relY * 100).toFixed(1)}%`);
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// 3. Botones Magnéticos (reactbits Magnet + cta.gallery)
function initMagneticButtons() {
  if (prefersReducedMotion || !hasFinePointer) return;

  document.querySelectorAll(".magnet-target").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });

    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

// 4. Cinta Editorial con velocidad ligada al scroll (reactbits Scroll Velocity)
function initVelocityMarquee() {
  const track = document.getElementById("velocity-track");
  if (!track || prefersReducedMotion) return;

  let offset = 0;
  let velocityBoost = 0;
  let lastScrollY = window.scrollY;
  let visible = true;
  let rafId = null;

  function step() {
    if (!visible) {
      rafId = null;
      return;
    }

    const nowY = window.scrollY;
    const delta = Math.abs(nowY - lastScrollY);
    lastScrollY = nowY;

    velocityBoost = Math.min(velocityBoost + delta * 0.08, 6.5);
    velocityBoost *= 0.92;

    const firstChunk = track.firstElementChild;
    const loopWidth = firstChunk ? firstChunk.getBoundingClientRect().width : 800;

    offset -= 0.55 + velocityBoost;
    if (Math.abs(offset) >= loopWidth) {
      offset += loopWidth;
    }

    track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
    rafId = requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !rafId) step();
    },
    { rootMargin: "160px 0px" }
  );
  observer.observe(track.parentElement);
  step();
}

// 5. Orquestador de Scroll (progreso hilo rojo, timeline sticky, scroll reveal palabras)
function initScrollOrchestrator() {
  const progressBar = document.getElementById("reading-progress");
  const header = document.getElementById("site-header");
  const timeline = document.getElementById("schedule-timeline");
  const railFill = document.getElementById("timeline-rail-fill");
  const timelineItems = Array.from(document.querySelectorAll(".timeline-item"));
  const activeTimeEl = document.getElementById("active-moment-time");
  const activeTitleEl = document.getElementById("active-moment-title");
  const welcomeStatement = document.getElementById("welcome-statement");

  updateScrollRevealWords = () => {
    if (!welcomeStatement || prefersReducedMotion) return;
    const words = welcomeStatement.querySelectorAll(".sr-word");
    if (!words.length) return;

    const rect = welcomeStatement.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (rect.height + vh * 0.34)));

    words.forEach((word, i) => {
      const threshold = i / words.length;
      const local = Math.max(0, Math.min(1, (progress - threshold * 0.72) / 0.24));
      word.style.opacity = (0.5 + local * 0.5).toFixed(3);
    });
  };

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const ratio = Math.max(0, Math.min(1, scrollY / docHeight));

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 18);
      }

      if (scrollY < 180) {
        document.querySelectorAll(".nav-link.is-current").forEach((link) => {
          link.classList.remove("is-current");
        });
      }

      // Palabras de bienvenida (reactbits Scroll Reveal)
      updateScrollRevealWords();

      // Hilo vertical del Plan del día + momento activo sticky
      if (timeline && railFill && timelineItems.length) {
        const tlRect = timeline.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const anchor = vh * 0.45;
        const fillProgress = Math.max(0, Math.min(1, (anchor - tlRect.top) / Math.max(tlRect.height, 1)));
        railFill.style.transform = `scaleY(${fillProgress.toFixed(4)})`;

        let currentIdx = 0;
        timelineItems.forEach((item, idx) => {
          const itemTop = item.getBoundingClientRect().top;
          const passed = itemTop <= anchor;
          item.classList.toggle("is-passed", passed);
          if (passed) currentIdx = idx;
        });

        timelineItems.forEach((item, idx) => {
          item.classList.toggle("is-active", idx === currentIdx);
        });

        const currentItem = timelineItems[currentIdx];
        if (currentItem) {
          const timeVal = currentItem.dataset.time;
          const timeKey = currentItem.dataset.timeKey || null;
          const titleKey = currentItem.dataset.titleKey;
          const dict = TRANSLATIONS[currentLang];
          activeTimelineTimeKey = timeKey;
          if (activeTimeEl) {
            if (timeKey && dict && dict[timeKey]) activeTimeEl.textContent = dict[timeKey];
            else if (timeVal) activeTimeEl.textContent = timeVal;
          }
          if (titleKey) {
            activeTimelineKey = titleKey;
            if (activeTitleEl && dict && dict[titleKey]) {
              activeTitleEl.textContent = dict[titleKey];
            }
          }
        }
      }

      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
}

// 6. Revelado de bloques al entrar + Count Up (reactbits Count Up + scrolltide)
function initRevealAndCounters() {
  document.documentElement.classList.add("js-ready");

  const revealEls = document.querySelectorAll(".reveal-up");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

// 7. Navegación activa y menú móvil editorial
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-current", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Menú móvil full-screen
  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  function setDrawer(open) {
    toggleBtn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("is-open", open);
    document.body.classList.toggle("drawer-open", open);

    const label = toggleBtn.querySelector(".menu-toggle-label");
    if (label) {
      const dict = TRANSLATIONS[currentLang];
      label.textContent = open ? dict["nav.close"] : dict["nav.menu"];
    }
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setDrawer(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setDrawer(false);
    }
  });
}

// 8. Cuenta atrás en vivo hasta el 26 de junio de 2027, 12:00 CEST (Valencia)
function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetDate = new Date("2027-06-26T12:00:00+02:00").getTime();

  function update() {
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

// 8b. Acordeón animado en Cómo llegar
function initAccordions() {
  document.querySelectorAll("[data-accordion-item]").forEach((card) => {
    const trigger = card.querySelector(".accordion-trigger");
    const panel = card.querySelector(".accordion-panel");
    const label = card.querySelector("[data-accordion-label]");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");
      card.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      panel.hidden = !willOpen;
      if (label) {
        const dict = TRANSLATIONS[currentLang];
        label.textContent = willOpen ? dict["gettingThere.close"] : dict["gettingThere.open"];
      }
    });
  });
}

/* ==========================================================================
   INICIALIZACIÓN PRINCIPAL Y FORMULARIO RSVP (GOOGLE SHEETS INTACTO)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = safeStorageGet("boda_public_lang");
  const initialLang = savedLang && TRANSLATIONS[savedLang] ? savedLang : detectBrowserLanguage();
  applyLanguage(initialLang, false);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
  });

  // Inicializar capa visual, interacciones y scroll
  initNavigation();
  initCountdown();
  initAccordions();
  initRevealAndCounters();
  initScrollOrchestrator();
  initThreadsCanvas();
  initFlowThread();
  initTiltedCards();
  initMagneticButtons();
  initVelocityMarquee();

  // Lógica del formulario RSVP (esquema Google Sheets intacto)
  const form = document.getElementById("rsvp-form");
  const submitBtn = document.getElementById("rsvp-submit");
  const attendingRadios = document.querySelectorAll('input[name="attending"]');
  const attendingDetails = document.getElementById("attending-details");

  const companionRadios = document.querySelectorAll('input[name="hasCompanion"]');
  const companionGroup = document.getElementById("companion-name-group");
  const companionInput = document.getElementById("companion-name");

  const allergiesCheckbox = document.getElementById("has-allergies");
  const allergiesGroup = document.getElementById("allergies-details-group");
  const allergiesText = document.getElementById("allergies-text");

  const feedback = document.getElementById("rsvp-feedback");

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.remove("hidden", "is-success", "is-error");
    if (type) feedback.classList.add(`is-${type}`);
  }

  attendingRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      const isAttending = radio.value === "si" && radio.checked;
      attendingDetails.classList.toggle("hidden", !isAttending);
    });
  });

  companionRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      const hasCompanion = radio.value === "si" && radio.checked;
      companionGroup.classList.toggle("hidden", !hasCompanion);
      companionInput.required = hasCompanion;
      if (!hasCompanion) companionInput.value = "";
    });
  });

  allergiesCheckbox.addEventListener("change", () => {
    allergiesGroup.classList.toggle("hidden", !allergiesCheckbox.checked);
    if (!allergiesCheckbox.checked) allergiesText.value = "";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const data = new FormData(form);
    const name = (data.get("guestName") || "").trim();
    const email = (data.get("guestEmail") || "").trim();
    const attending = data.get("attending");

    if (!name || !attending) {
      showFeedback(dict["rsvp.errRequired"], "error");
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback(dict["rsvp.errEmail"], "error");
      return;
    }

    if (attending === "si" && data.get("hasCompanion") === "si" && !(data.get("companionName") || "").trim()) {
      showFeedback(dict["rsvp.errCompanion"], "error");
      return;
    }

    const payload = {
      fecha: new Date().toISOString(),
      idioma: currentLang.toUpperCase(),
      nombre: name,
      asiste: attending,
      acompanante: attending === "si" ? data.get("hasCompanion") : "no",
      nombreAcompanante: attending === "si" ? (data.get("companionName") || "").trim() : "",
      alergias: attending === "si" ? (allergiesCheckbox.checked ? "si" : "no") : "no",
      detalleAlergias: attending === "si" ? (data.get("allergiesText") || "").trim() : "",
      bus: attending === "si" ? (data.get("useBus") || "") : "",
      barca: attending === "si" ? (data.get("boatTrip") || "") : "",
      email
    };

    if (RSVP_PREVIEW_MODE) {
      showFeedback(dict["rsvp.okPreview"], "success");
      return;
    }

    if (RSVP_ENDPOINT_URL) {
      submitBtn.disabled = true;
      showFeedback(dict["rsvp.sending"]);
      try {
        await fetch(RSVP_ENDPOINT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        showFeedback(dict["rsvp.okRemote"], "success");
        form.reset();
        companionGroup.classList.add("hidden");
        allergiesGroup.classList.add("hidden");
        attendingDetails.classList.add("hidden");
      } catch {
        showFeedback(dict["rsvp.errRemote"], "error");
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    // Modo prueba local mientras no se configure RSVP_ENDPOINT_URL
    try {
      const saved = JSON.parse(safeStorageGet("boda_rsvp_demo") || "[]");
      saved.push(payload);
      safeStorageSet("boda_rsvp_demo", JSON.stringify(saved));
    } catch {
      // Ignorar errores de almacenamiento en vista previa sandboxed
    }

    showFeedback(dict["rsvp.okLocal"], "success");
    form.reset();
    companionGroup.classList.add("hidden");
    allergiesGroup.classList.add("hidden");
    attendingDetails.classList.add("hidden");
  });
});
