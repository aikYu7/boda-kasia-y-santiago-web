// Modo vista previa: true desactiva el envÃ­o real a Google Sheets (ideal para revisiÃ³n sin spam)
const RSVP_PREVIEW_MODE = true;
// URL del Web App de Google Apps Script (conectado a la pestaÃ±a RSVP)
const RSVP_ENDPOINT_URL = "";

const TRANSLATIONS = {
  es: {
    "meta.title": "Kasia & Santiago â€” Nuestra Boda Â· 20 Aniversario Â· 26 de junio de 2027",
    "common.yes": "SÃ­",
    "common.no": "No",
    "nav.home": "Inicio",
    "nav.plan": "Plan del dÃ­a",
    "nav.location": "UbicaciÃ³n",
    "nav.dress": "Dress code",
    "nav.travel": "Alojamiento y Albufera",
    "nav.gifts": "Regalos",
    "nav.rsvp": "Asistencia",
    "nav.menu": "MenÃº",
    "nav.close": "Cerrar",
    "hero.eyebrow": "Nuestra boda Â· 20 aniversario Â· 2007 â€“ 2027",
    "hero.subtitle": "26 de junio de 2027 Â· El Palmar, Valencia",
    "hero.meta": "Nos casamos y celebramos veinte aÃ±os juntos en el corazÃ³n de la Albufera.",
    "hero.ctaRsvp": "Confirmar asistencia",
    "hero.ctaPlan": "Ver horario",
    "hero.cardDate": "SÃ¡bado, 26 de junio de 2027",
    "hero.cardVenue": "Barraca Fang i PallÃºs Â· El Palmar, Valencia",
    "hero.cardNote": "CelebraciÃ³n solo para adultos Â· Smart-casual sobre cÃ©sped",
    "hero.seal": "NUESTRA BODA Â· 20 ANIVERSARIO Â· EL PALMAR Â· 26Â·06Â·27 Â· ",
    "countdown.days": "dÃ­as",
    "countdown.hours": "horas",
    "countdown.mins": "min",
    "marquee.line": "NUESTRA BODA Â· 20 ANIVERSARIO Â· VALÃˆNCIA â†” WARSZAWA Â· BARRACA FANG I PALLÃšS Â· ARROCES Â· TARDEO Â· ORXATA Â· 26 JUNIO 2027 Â·\u00A0",
    "welcome.title": "Bienvenidos",
    "welcome.body": "Veinte aÃ±os despuÃ©s de empezar este camino entre Valencia y Varsovia, queremos celebrarlo como se merece: casÃ¡ndonos y brindando con nuestra familia y amigos en la Albufera, sin prisas, entre arrozales, mÃºsica y buena mesa.",
    "welcome.adultsTag": "Nota importante",
    "welcome.adultsTitle": "Evento solo para adultos:",
    "welcome.adultsBody": "Queremos que disfrutÃ©is del dÃ­a al mÃ¡ximo; por logÃ­stica del espacio, esta celebraciÃ³n es sin niÃ±os.",
    "plan.title": "Plan del dÃ­a",
    "plan.intro": "SÃ¡bado, 26 de junio de 2027 Â· Horario de 12:00 h a 22:00 h (vuelta en bus a las 22:15 h).",
    "plan.nowViewing": "Momento destacado",
    "plan.t1200Title": "Llegada",
    "plan.t1200Desc": "RecepciÃ³n de invitados en la Barraca Fang i PallÃºs.",
    "plan.t1230Title": "Bienvenida y unas palabras",
    "plan.t1230Desc": "Nos juntamos todos para celebrarlo: compartirÃ¡n unas palabras algunos amigos y nosotros mismos.",
    "plan.t1330Title": "CÃ³ctel con degustaciÃ³n de arroces",
    "plan.t1330Desc": "Comida en formato cÃ³ctel con degustaciÃ³n de arroces valencianos.",
    "plan.t1500Title": "Tardeo, mÃºsica y baile",
    "plan.t1500Desc": "Comienza el tardeo con buena mÃºsica y baile.",
    "plan.t1900Title": "Â¿Has probado la orxata?",
    "plan.t1900Desc": "Parada refrescante con horchata tradicional.",
    "plan.t2100Title": "ResopÃ³n",
    "plan.t2100Desc": "Algo para recargar energÃ­as antes del cierre.",
    "plan.t2215Title": "Bus de vuelta",
    "plan.t2215Desc": "Salida del autobÃºs de regreso hacia Valencia.",
    "status.soon": "PrÃ³ximamente",
    "status.personalHelp": "Estamos aquÃ­",
    "status.tbd": "Por confirmar",
    "status.confirmed": "Confirmado",
    "status.line24": "LÃ­nea 24",
    "status.rsvpCheck": "Consulta en RSVP",
    "location.title": "UbicaciÃ³n",
    "location.address": "Carretera del Palmar, 11 Â· Poblados del Sur Â· 46012 ValÃ¨ncia",
    "location.btnVenue": "Abrir en Google Maps",
    "location.iframeTitle": "UbicaciÃ³n de Barraca Fang i PallÃºs - Club AlcatÃ­",
    "location.photoCaption": "Barraca Fang i PallÃºs Â· El Palmar",
    "photos.altBoardwalk": "Kasia y Santiago caminando de la mano por una pasarela de madera entre juncos",
    "photos.altSunset": "Kasia y Santiago de espaldas cogidos de la mano al atardecer",
    "photos.altBarraca": "Barraca Fang i PallÃºs rodeada de cÃ©sped, palmeras y agua en El Palmar",
    "photos.altGarden": "JardÃ­n de cÃ©sped bajo pinos y eucaliptos con mesas de madera junto a la Albufera",
    "gettingThere.title": "CÃ³mo llegar",
    "gettingThere.intro": "Tres opciones para llegar cÃ³modamente a la Barraca Fang i PallÃºs.",
    "gettingThere.carTag": "01 Â· COCHE",
    "gettingThere.carTitle": "En tu propio vehÃ­culo",
    "gettingThere.carBody": "Puedes aparcar en el pin del parking situado a escasos metros andando de la Barraca Fang i PallÃºs - Club AlcatÃ­.",
    "gettingThere.carCoords": "Coordenadas del parking: 39.314592, -0.317937",
    "gettingThere.btnParking": "Abrir Parking en Maps â†’",
    "gettingThere.btnWalk": "Ruta a pie hasta la barraca â†’",
    "gettingThere.emtTitle": "AutobÃºs pÃºblico EMT",
    "gettingThere.emtBody": "La lÃ­nea 24 de la EMT de Valencia llega hasta El Palmar y os deja a unos 400 metros andando de la barraca.",
    "gettingThere.emtNote": "OpciÃ³n cÃ³moda si no querÃ©is traer coche desde Valencia.",
    "gettingThere.busTitle": "AutobÃºs organizado",
    "gettingThere.busBody": "Estamos valorando organizar autobÃºs ida y vuelta desde Valencia (regreso a las 22:15 h). IndÃ­canos en el formulario si lo utilizarÃ­as.",
    "gettingThere.busNote": "Punto de recogida y hora de salida: por confirmar.",
    "gettingThere.btnRsvp": "Indicar en el RSVP â†’",
    "dress.title": "Dress code y consejos",
    "dress.photoCaption": "CÃ©sped y sombra junto a la Albufera",
    "dress.styleLabel": "Estilo",
    "dress.styleValue": "Smart-casual y cÃ³modo",
    "dress.body": "El espacio tiene cÃ©sped, asÃ­ que recomendamos zapatos o zapatillas cÃ³modas (evitar tacones finos). A finales de junio en Valencia es muy probable que haga mucho calor, asÃ­ que lo mÃ¡s importante es que vengÃ¡is cÃ³modos y frescos.",
    "dress.tip1": "Tejidos frescos (lino, algodÃ³n)",
    "dress.tip2": "Calzado cÃ³modo para cÃ©sped",
    "dress.tip3": "Sin tacones finos",
    "travel.title": "Alojamiento y Albufera",
    "travel.stayTag": "01 Â· ESTANCIA",
    "travel.stayTitle": "Alojamiento",
    "travel.stayBody": "Para quienes viajÃ¡is desde lejos para acompaÃ±arnos, queremos que vuestra estancia en Valencia sea tan especial como el propio dÃ­a. Escribidnos personalmente y os ayudaremos con mucho cariÃ±o a encontrar el rincÃ³n ideal, con las mejores ubicaciones y opciones.",
    "travel.stayNote": "Contadnos vuestras fechas y preferencias por WhatsApp y os recomendaremos los mejores lugares y precios.",
    "travel.boatTitle": "Paseo en barca por la Albufera",
    "travel.boatBody": "Estamos valorando organizar un paseo en barca por la Albufera ese mismo dÃ­a por la tarde. De momento es una consulta: cuÃ©ntanos en el formulario si te apuntarÃ­as.",
    "travel.boatNote": "Horario exacto: por confirmar segÃºn interÃ©s.",
    "gifts.title": "Regalos",
    "gifts.body": "Vuestra presencia es el mejor regalo. Lo Ãºnico que queremos es celebrar nuestra boda y estos 20 aÃ±os juntos con vosotros.",
    "photos.title": "Fotos del dÃ­a",
    "photos.body": "Crearemos un Ã¡lbum compartido en Google Fotos para que todos podamos subir y guardar los recuerdos del dÃ­a.",
    "photos.note": "Enlace y cÃ³digo QR al Ã¡lbum: lo compartiremos antes del evento.",
    "rsvp.title": "Confirmar asistencia",
    "rsvp.intro": "Por favor, rellena este formulario para ayudarnos con la organizaciÃ³n.",
    "rsvp.sideNote": "Te llevarÃ¡ menos de un minuto. Si cambian tus planes mÃ¡s adelante, escrÃ­benos por WhatsApp sin problema.",
    "rsvp.nameLabel": "Nombre y apellidos *",
    "rsvp.namePlaceholder": "Ej. Ana GarcÃ­a",
    "rsvp.emailLabel": "Correo electrÃ³nico *",
    "rsvp.emailPlaceholder": "nombre@correo.com",
    "rsvp.emailHint": "Solo lo usaremos para enviaros actualizaciones importantes del evento si las hubiera.",
    "rsvp.attendingLegend": "Â¿VendrÃ¡s a celebrarlo con nosotros? *",
    "rsvp.attendingYes": "SÃ­, allÃ­ estarÃ©",
    "rsvp.attendingNo": "No podrÃ© asistir",
    "rsvp.companionLegend": "Â¿Vienes con acompaÃ±ante?",
    "rsvp.companionNameLabel": "Nombre del acompaÃ±ante *",
    "rsvp.companionPlaceholder": "Nombre y apellidos",
    "rsvp.allergiesCheck": "Tengo alguna alergia o intolerancia (o mi acompaÃ±ante)",
    "rsvp.allergiesLabel": "IndÃ­canos cuÃ¡les",
    "rsvp.busLegend": "Â¿UtilizarÃ­as bus para ir desde Valencia al lugar del evento?",
    "rsvp.boatLegend": "Â¿HarÃ­as un paseo en barca por la Albufera esa tarde?",
    "rsvp.submit": "Enviar respuesta",
    "rsvp.errRequired": "Por favor, indica tu nombre y si podrÃ¡s asistir.",
    "rsvp.errEmail": "Por favor, indica un correo electrÃ³nico vÃ¡lido.",
    "rsvp.errCompanion": "Por favor, indica el nombre de tu acompaÃ±ante.",
    "rsvp.sending": "Enviando respuesta...",
    "rsvp.okPreview": "Vista previa del diseÃ±o: el envÃ­o de confirmaciones estÃ¡ desactivado temporalmente hasta la versiÃ³n final.",
    "rsvp.okRemote": "Â¡Gracias! Tu respuesta se ha guardado correctamente.",
    "rsvp.okLocal": "Gracias. Respuesta guardada en modo prueba local (pendiente de enlazar con Google Sheets).",
    "rsvp.errRemote": "No se pudo enviar la respuesta. Por favor, intÃ©ntalo de nuevo o avÃ­sanos por WhatsApp.",
    "contact.title": "Â¿Alguna duda?",
    "contact.body": "Si tenÃ©is cualquier pregunta, escribidnos directamente por WhatsApp.",
    "footer.text": "Kasia & Santiago Â· Nuestra Boda Â· 20 Aniversario Â· 26 de junio de 2027 Â· El Palmar, Valencia"
  },
  va: {
    "meta.title": "Kasia & Santiago â€” La Nostra Boda Â· 20 Aniversari Â· 26 de juny de 2027",
    "common.yes": "SÃ­",
    "common.no": "No",
    "nav.home": "Inici",
    "nav.plan": "Pla del dia",
    "nav.location": "UbicaciÃ³",
    "nav.dress": "Dress code",
    "nav.travel": "Allotjament i Albufera",
    "nav.gifts": "Regals",
    "nav.rsvp": "AssistÃ¨ncia",
    "nav.menu": "MenÃº",
    "nav.close": "Tancar",
    "hero.eyebrow": "La nostra boda Â· 20 aniversari Â· 2007 â€“ 2027",
    "hero.subtitle": "26 de juny de 2027 Â· El Palmar, ValÃ¨ncia",
    "hero.meta": "Ens casem i celebrem vint anys junts al cor de lâ€™Albufera.",
    "hero.ctaRsvp": "Confirmar assistÃ¨ncia",
    "hero.ctaPlan": "Vore horari",
    "hero.cardDate": "Dissabte, 26 de juny de 2027",
    "hero.cardVenue": "Barraca Fang i PallÃºs Â· El Palmar, ValÃ¨ncia",
    "hero.cardNote": "CelebraciÃ³ nomÃ©s per a adults Â· Smart-casual sobre gespa",
    "hero.seal": "LA NOSTRA BODA Â· 20 ANIVERSARI Â· EL PALMAR Â· 26Â·06Â·27 Â· ",
    "countdown.days": "dies",
    "countdown.hours": "hores",
    "countdown.mins": "min",
    "marquee.line": "LA NOSTRA BODA Â· 20 ANIVERSARI Â· VALÃˆNCIA â†” WARSZAWA Â· BARRACA FANG I PALLÃšS Â· ARROSSOS Â· TARDEO Â· ORXATA Â· 26 JUNY 2027 Â·\u00A0",
    "welcome.title": "Benvinguts",
    "welcome.body": "Vint anys desprÃ©s de comenÃ§ar este camÃ­ entre ValÃ¨ncia i VarsÃ²via, volem celebrar-ho com toca: casant-nos i brindant amb la nostra famÃ­lia i amics a lâ€™Albufera, sense presses, entre arrossars, mÃºsica i bona taula.",
    "welcome.adultsTag": "Nota important",
    "welcome.adultsTitle": "Esdeveniment nomÃ©s per a adults:",
    "welcome.adultsBody": "Volem que gaudiu del dia al mÃ xim; per logÃ­stica de l'espai, esta celebraciÃ³ Ã©s sense xiquets.",
    "plan.title": "Pla del dia",
    "plan.intro": "Dissabte, 26 de juny de 2027 Â· Horari de 12:00 h a 22:00 h (tornada en bus a les 22:15 h).",
    "plan.nowViewing": "Moment destacat",
    "plan.t1200Title": "Arribada",
    "plan.t1200Desc": "RecepciÃ³ de convidats a la Barraca Fang i PallÃºs.",
    "plan.t1230Title": "Benvinguda i unes paraules",
    "plan.t1230Desc": "Ens ajuntem tots per a celebrar-ho: compartiran unes paraules alguns amics i nosaltres mateixos.",
    "plan.t1330Title": "CÃ²ctel amb degustaciÃ³ d'arrossos",
    "plan.t1330Desc": "Dinar en format cÃ²ctel amb degustaciÃ³ d'arrossos valencians.",
    "plan.t1500Title": "Tardeo, mÃºsica i ball",
    "plan.t1500Desc": "ComenÃ§a el tardeo amb bona mÃºsica i ball.",
    "plan.t1900Title": "Has provat l'orxata?",
    "plan.t1900Desc": "Parada refrescant amb orxata tradicional.",
    "plan.t2100Title": "RessopÃ³",
    "plan.t2100Desc": "Alguna cosa per a recarregar energies abans d'acabar.",
    "plan.t2215Title": "Bus de tornada",
    "plan.t2215Desc": "Eixida de l'autobÃºs de tornada cap a ValÃ¨ncia.",
    "status.soon": "PrÃ²ximament",
    "status.personalHelp": "Estem acÃ­",
    "status.tbd": "Per confirmar",
    "status.confirmed": "Confirmat",
    "status.line24": "LÃ­nia 24",
    "status.rsvpCheck": "Consulta en RSVP",
    "location.title": "UbicaciÃ³",
    "location.address": "Carretera del Palmar, 11 Â· Poblados del Sur Â· 46012 ValÃ¨ncia",
    "location.btnVenue": "Obrir en Google Maps",
    "location.iframeTitle": "UbicaciÃ³ de Barraca Fang i PallÃºs - Club AlcatÃ­",
    "location.photoCaption": "Barraca Fang i PallÃºs Â· El Palmar",
    "photos.altBoardwalk": "Kasia i Santiago caminant de la mÃ  per una passarelÂ·la de fusta entre joncs",
    "photos.altSunset": "Kasia i Santiago d'esquena agafats de la mÃ  a la posta de sol",
    "photos.altBarraca": "Barraca Fang i PallÃºs envoltada de gespa, palmeres i aigua al Palmar",
    "photos.altGarden": "JardÃ­ de gespa baix pins i eucaliptus amb taules de fusta vora l'Albufera",
    "gettingThere.title": "Com arribar",
    "gettingThere.intro": "Tres opcions per a arribar cÃ²modament a la Barraca Fang i PallÃºs.",
    "gettingThere.carTag": "01 Â· COTXE",
    "gettingThere.carTitle": "Amb el teu vehicle",
    "gettingThere.carBody": "Pots aparcar al pin del pÃ rquing situat a pocs metres caminant de la Barraca Fang i PallÃºs - Club AlcatÃ­.",
    "gettingThere.carCoords": "Coordenades del pÃ rquing: 39.314592, -0.317937",
    "gettingThere.btnParking": "Obrir PÃ rquing en Maps â†’",
    "gettingThere.btnWalk": "Ruta a peu fins a la barraca â†’",
    "gettingThere.emtTitle": "AutobÃºs pÃºblic EMT",
    "gettingThere.emtBody": "La lÃ­nia 24 de lâ€™EMT de ValÃ¨ncia arriba fins al Palmar i us deixa a uns 400 metres caminant de la barraca.",
    "gettingThere.emtNote": "OpciÃ³ cÃ²moda si no voleu portar cotxe des de ValÃ¨ncia.",
    "gettingThere.busTitle": "AutobÃºs organitzat",
    "gettingThere.busBody": "Estem valorant organitzar autobÃºs d'anada i tornada des de ValÃ¨ncia (tornada a les 22:15 h). Indica'ns en el formulari si l'utilitzaries.",
    "gettingThere.busNote": "Punt d'eixida i hora: per confirmar.",
    "gettingThere.btnRsvp": "Indicar en el RSVP â†’",
    "dress.title": "Dress code i consells",
    "dress.photoCaption": "Gespa i ombra vora l'Albufera",
    "dress.styleLabel": "Estil",
    "dress.styleValue": "Smart-casual i cÃ²mode",
    "dress.body": "L'espai tÃ© gespa, aixÃ­ que recomanem sabates o sabatilles cÃ²modes (evitar talons fins). A finals de juny a ValÃ¨ncia Ã©s molt probable que faÃ§a molta calor, aixÃ­ que el mÃ©s important Ã©s que vingueu cÃ²modes i frescos.",
    "dress.tip1": "Teixits frescos (lli, cotÃ³)",
    "dress.tip2": "CalÃ§at cÃ²mode per a gespa",
    "dress.tip3": "Sense talons fins",
    "travel.title": "Allotjament i Albufera",
    "travel.stayTag": "01 Â· ESTADA",
    "travel.stayTitle": "Allotjament",
    "travel.stayBody": "Per als qui viatgeu des de lluny per a acompanyar-nos, volem que la vostra estada a ValÃ¨ncia siga tan especial com el mateix dia. Escriviu-nos personalment i us ajudarem amb molt dâ€™afecte a trobar el racÃ³ ideal, amb les millors ubicacions i opcions.",
    "travel.stayNote": "Compteu-nos les vostres dates i preferÃ¨ncies per WhatsApp i us recomanarem els millors llocs i preus.",
    "travel.boatTitle": "Passeig en barca per l'Albufera",
    "travel.boatBody": "Estem valorant organitzar un passeig en barca per l'Albufera eixe mateix dia de vesprada. De moment Ã©s una consulta: digues-nos en el formulari si t'hi apuntaries.",
    "travel.boatNote": "Horari exacte: per confirmar segons interÃ©s.",
    "gifts.title": "Regals",
    "gifts.body": "La vostra presÃ¨ncia Ã©s el millor regal. L'Ãºnic que volem Ã©s celebrar la nostra boda i estos 20 anys junts amb vosaltres.",
    "photos.title": "Fotos del dia",
    "photos.body": "Crearem un Ã lbum compartit en Google Fotos perquÃ¨ tots puguem pujar i guardar els records del dia.",
    "photos.note": "EnllaÃ§ i codi QR a l'Ã lbum: el compartirem abans de l'esdeveniment.",
    "rsvp.title": "Confirmar assistÃ¨ncia",
    "rsvp.intro": "Per favor, emplena este formulari per a ajudar-nos amb l'organitzaciÃ³.",
    "rsvp.sideNote": "Et costarÃ  menys dâ€™un minut. Si canvien els teus plans mÃ©s avant, escriu-nos per WhatsApp sense problema.",
    "rsvp.nameLabel": "Nom i cognoms *",
    "rsvp.namePlaceholder": "Ex. Anna GarcÃ­a",
    "rsvp.emailLabel": "Correu electrÃ²nic *",
    "rsvp.emailPlaceholder": "nom@correu.com",
    "rsvp.emailHint": "NomÃ©s lâ€™usarem per a enviar-vos actualitzacions importants de lâ€™esdeveniment si nâ€™hi haguera.",
    "rsvp.attendingLegend": "VindrÃ s a celebrar-ho amb nosaltres? *",
    "rsvp.attendingYes": "SÃ­, allÃ­ estarÃ©",
    "rsvp.attendingNo": "No podrÃ© assistir",
    "rsvp.companionLegend": "Vens amb acompanyant?",
    "rsvp.companionNameLabel": "Nom de l'acompanyant *",
    "rsvp.companionPlaceholder": "Nom i cognoms",
    "rsvp.allergiesCheck": "Tinc alguna alÂ·lÃ¨rgia o intolerÃ ncia (o el meu acompanyant)",
    "rsvp.allergiesLabel": "Indica'ns quines",
    "rsvp.busLegend": "Utilitzaries bus per a anar des de ValÃ¨ncia al lloc de l'esdeveniment?",
    "rsvp.boatLegend": "Faries un passeig en barca per l'Albufera eixa vesprada?",
    "rsvp.submit": "Enviar resposta",
    "rsvp.errRequired": "Per favor, indica el teu nom i si podrÃ s assistir.",
    "rsvp.errEmail": "Per favor, indica un correu electrÃ²nic vÃ lid.",
    "rsvp.errCompanion": "Per favor, indica el nom del teu acompanyant.",
    "rsvp.sending": "Enviant resposta...",
    "rsvp.okPreview": "Vista prÃ¨via del disseny: l'enviament de confirmacions estÃ  desactivat temporalment fins a la versiÃ³ final.",
    "rsvp.okRemote": "GrÃ cies! La teua resposta s'ha guardat correctament.",
    "rsvp.okLocal": "GrÃ cies. Resposta guardada en mode prova local (pendent d'enllaÃ§ar amb Google Sheets).",
    "rsvp.errRemote": "No s'ha pogut enviar la resposta. Torna-ho a provar o avisa'ns per WhatsApp.",
    "contact.title": "Algun dubte?",
    "contact.body": "Si teniu qualsevol pregunta, escriviu-nos directament per WhatsApp.",
    "footer.text": "Kasia & Santiago Â· La Nostra Boda Â· 20 Aniversari Â· 26 de juny de 2027 Â· El Palmar, ValÃ¨ncia"
  },
  pl: {
    "meta.title": "Kasia & Santiago â€” Nasz Åšlub Â· 20. Rocznica Â· 26 czerwca 2027",
    "common.yes": "Tak",
    "common.no": "Nie",
    "nav.home": "Start",
    "nav.plan": "Plan dnia",
    "nav.location": "Miejsce",
    "nav.dress": "Dress code",
    "nav.travel": "Nocleg i Albufera",
    "nav.gifts": "Prezenty",
    "nav.rsvp": "Potwierdzenie",
    "nav.menu": "Menu",
    "nav.close": "Zamknij",
    "hero.eyebrow": "Nasz Å›lub Â· 20. rocznica Â· 2007 â€“ 2027",
    "hero.subtitle": "26 czerwca 2027 Â· El Palmar, Walencja",
    "hero.meta": "Bierzemy Å›lub i Å›wiÄ™tujemy dwadzieÅ›cia wspÃ³lnych lat w sercu Albufery.",
    "hero.ctaRsvp": "PotwierdÅº obecnoÅ›Ä‡",
    "hero.ctaPlan": "Zobacz plan dnia",
    "hero.cardDate": "Sobota, 26 czerwca 2027",
    "hero.cardVenue": "Barraca Fang i PallÃºs Â· El Palmar, Walencja",
    "hero.cardNote": "Wydarzenie tylko dla dorosÅ‚ych Â· Lekki smart-casual na trawie",
    "hero.seal": "NASZ ÅšLUB Â· 20. ROCZNICA Â· EL PALMAR Â· 26Â·06Â·27 Â· ",
    "countdown.days": "dni",
    "countdown.hours": "godz",
    "countdown.mins": "min",
    "marquee.line": "NASZ ÅšLUB Â· 20. ROCZNICA Â· VALÃˆNCIA â†” WARSZAWA Â· BARRACA FANG I PALLÃšS Â· RYÅ»E Â· TARDEO Â· HORCHATA Â· 26 CZERWCA 2027 Â·\u00A0",
    "welcome.title": "Witajcie",
    "welcome.body": "DwadzieÅ›cia lat po rozpoczÄ™ciu naszej wspÃ³lnej drogi miÄ™dzy WalencjÄ… a WarszawÄ… chcemy Å›wiÄ™towaÄ‡ tak, jak naleÅ¼y: biorÄ…c Å›lub i wznoszÄ…c toast z rodzinÄ… i przyjaciÃ³Å‚mi nad AlbuferÄ… â€” bez poÅ›piechu, wÅ›rÃ³d pÃ³l ryÅ¼owych, muzyki i pysznego jedzenia.",
    "welcome.adultsTag": "WaÅ¼na informacja",
    "welcome.adultsTitle": "Wydarzenie tylko dla dorosÅ‚ych:",
    "welcome.adultsBody": "Chcemy, abyÅ›cie w peÅ‚ni cieszyli siÄ™ tym dniem; ze wzglÄ™dÃ³w organizacyjnych przyjÄ™cie odbywa siÄ™ bez dzieci.",
    "plan.title": "Plan dnia",
    "plan.intro": "Sobota, 26 czerwca 2027 Â· Godziny 12:00 â€“ 22:00 (powrÃ³t autobusem o 22:15).",
    "plan.nowViewing": "Aktualny punkt",
    "plan.t1200Title": "Przyjazd",
    "plan.t1200Desc": "Powitanie goÅ›ci w Barraca Fang i PallÃºs.",
    "plan.t1230Title": "Powitanie i kilka sÅ‚Ã³w",
    "plan.t1230Desc": "Zbieramy siÄ™ wszyscy razem, by Å›wiÄ™towaÄ‡: kilka sÅ‚Ã³w powiedzÄ… nasi przyjaciele oraz my sami.",
    "plan.t1330Title": "Koktajl i degustacja ryÅ¼Ã³w",
    "plan.t1330Desc": "PoczÄ™stunek w formie koktajlu z degustacjÄ… walenckich daÅ„ z ryÅ¼u.",
    "plan.t1500Title": "Tardeo, muzyka i taÅ„ce",
    "plan.t1500Desc": "Rozpoczynamy popoÅ‚udniowÄ… imprezÄ™ z dobrÄ… muzykÄ… i taÅ„cami.",
    "plan.t1900Title": "Czy prÃ³bowaÅ‚eÅ› orxaty?",
    "plan.t1900Desc": "OrzeÅºwiajÄ…ca przerwa z tradycyjnÄ… walenckÄ… horchatÄ….",
    "plan.t2100Title": "PÃ³Åºna przekÄ…ska (ResopÃ³n)",
    "plan.t2100Desc": "CoÅ› na zÄ…b na uzupeÅ‚nienie siÅ‚ przed zakoÅ„czeniem.",
    "plan.t2215Title": "Autobus powrotny",
    "plan.t2215Desc": "Odjazd autobusu powrotnego do Walencji.",
    "status.soon": "WkrÃ³tce",
    "status.personalHelp": "JesteÅ›my dla Was",
    "status.tbd": "Do potwierdzenia",
    "status.confirmed": "Potwierdzone",
    "status.line24": "Linia 24",
    "status.rsvpCheck": "Pytanie w RSVP",
    "location.title": "Lokalizacja",
    "location.address": "Carretera del Palmar, 11 Â· Poblados del Sur Â· 46012 Walencja",
    "location.btnVenue": "OtwÃ³rz w Google Maps",
    "location.iframeTitle": "Lokalizacja Barraca Fang i PallÃºs - Club AlcatÃ­",
    "location.photoCaption": "Barraca Fang i PallÃºs Â· El Palmar",
    "photos.altBoardwalk": "Kasia i Santiago idÄ…cy za rÄ™kÄ™ po drewnianej kÅ‚adce wÅ›rÃ³d trzcin",
    "photos.altSunset": "Kasia i Santiago odwrÃ³ceni plecami, trzymajÄ…cy siÄ™ za rÄ™ce o zachodzie sÅ‚oÅ„ca",
    "photos.altBarraca": "Barraca Fang i PallÃºs otoczona trawÄ…, palmami i wodÄ… w El Palmar",
    "photos.altGarden": "OgrÃ³d z trawnikiem pod sosnami i eukaliptusami ze stolikami drewnianymi nad AlbuferÄ…",
    "gettingThere.title": "Jak dojechaÄ‡",
    "gettingThere.intro": "Trzy wygodne sposoby dotarcia do Barraca Fang i PallÃºs.",
    "gettingThere.carTag": "01 Â· SAMOCHÃ“D",
    "gettingThere.carTitle": "WÅ‚asnym samochodem",
    "gettingThere.carBody": "MoÅ¼ecie zaparkowaÄ‡ w wyznaczonym punkcie parkingu, zaledwie kilka metrÃ³w pieszo od Barraca Fang i PallÃºs - Club AlcatÃ­.",
    "gettingThere.carCoords": "WspÃ³Å‚rzÄ™dne parkingu: 39.314592, -0.317937",
    "gettingThere.btnParking": "OtwÃ³rz Parking w Maps â†’",
    "gettingThere.btnWalk": "Trasa pieszo do barraki â†’",
    "gettingThere.emtTitle": "Autobus miejski EMT",
    "gettingThere.emtBody": "Linia 24 autobusu miejskiego EMT w Walencji dojeÅ¼dÅ¼a do El Palmar i zatrzymuje siÄ™ okoÅ‚o 400 metrÃ³w pieszo od barraki.",
    "gettingThere.emtNote": "Wygodna opcja, jeÅ›li nie planujecie jechaÄ‡ samochodem z Walencji.",
    "gettingThere.busTitle": "Zorganizowany autobus",
    "gettingThere.busBody": "RozwaÅ¼amy zorganizowanie autobusu z Walencji i z powrotem (powrÃ³t o 22:15). Daj nam znaÄ‡ w formularzu, czy skorzystasz.",
    "gettingThere.busNote": "Miejsce i godzina wyjazdu: do potwierdzenia.",
    "gettingThere.btnRsvp": "Zaznacz w RSVP â†’",
    "dress.title": "Dress code i wskazÃ³wki",
    "dress.photoCaption": "Trawnik i cieÅ„ drzew nad AlbuferÄ…",
    "dress.styleLabel": "Styl",
    "dress.styleValue": "Smart-casual i wygodnie",
    "dress.body": "Na miejscu jest trawa, wiÄ™c polecamy wygodne buty lub sneakersy (lepiej unikaÄ‡ cienkich szpilek). Pod koniec czerwca w Walencji bywa bardzo gorÄ…co â€” najwaÅ¼niejsze, Å¼ebyÅ›cie czuli siÄ™ swobodnie i komfortowo.",
    "dress.tip1": "Przewiewne tkaniny (len, baweÅ‚na)",
    "dress.tip2": "Wygodne buty na trawÄ™",
    "dress.tip3": "Bez cienkich szpilek",
    "travel.title": "Nocleg i Albufera",
    "travel.stayTag": "01 Â· POBYT",
    "travel.stayTitle": "Nocleg",
    "travel.stayBody": "Dla wszystkich, ktÃ³rzy podrÃ³Å¼ujecie z daleka, by Å›wiÄ™towaÄ‡ z nami, chcemy, aby Wasz pobyt w Walencji byÅ‚ rÃ³wnie wyjÄ…tkowy jak sam ten dzieÅ„. Napiszcie do nas osobiÅ›cie â€” z radoÅ›ciÄ… pomoÅ¼emy Wam znaleÅºÄ‡ idealne miejsce, w najlepszej lokalizacji i dobrej cenie.",
    "travel.stayNote": "Dajcie nam znaÄ‡ na WhatsApp o swoich terminach i preferencjach, a polecimy Wam sprawdzone miejsca i najlepsze oferty.",
    "travel.boatTitle": "Rejs Å‚Ã³dkÄ… po Albuferze",
    "travel.boatBody": "RozwaÅ¼amy zorganizowanie rejsu Å‚Ã³dkÄ… po Albuferze tego samego dnia po poÅ‚udniu. Na razie zbieramy wstÄ™pne zainteresowanie â€” zaznacz w formularzu, czy masz ochotÄ™.",
    "travel.boatNote": "DokÅ‚adna godzina: do potwierdzenia w zaleÅ¼noÅ›ci od zainteresowania.",
    "gifts.title": "Prezenty",
    "gifts.body": "Wasza obecnoÅ›Ä‡ jest dla nas najlepszym prezentem. Chcemy po prostu Å›wiÄ™towaÄ‡ nasz Å›lub i te 20 lat razem z Wami.",
    "photos.title": "ZdjÄ™cia z wydarzenia",
    "photos.body": "Utworzymy wspÃ³lny album w ZdjÄ™ciach Google, aby kaÅ¼dy mÃ³gÅ‚ dodaÄ‡ i zachowaÄ‡ wspomnienia z tego dnia.",
    "photos.note": "Link i kod QR do albumu: udostÄ™pnimy przed wydarzeniem.",
    "rsvp.title": "PotwierdÅº obecnoÅ›Ä‡",
    "rsvp.intro": "WypeÅ‚nij proszÄ™ ten formularz, aby pomÃ³c nam w organizacji.",
    "rsvp.sideNote": "Zajmie Ci to mniej niÅ¼ minutÄ™. JeÅ›li Twoje plany siÄ™ zmieniÄ…, napisz do nas na WhatsApp.",
    "rsvp.nameLabel": "ImiÄ™ i nazwisko *",
    "rsvp.namePlaceholder": "Np. Anna Kowalska",
    "rsvp.emailLabel": "Adres e-mail *",
    "rsvp.emailPlaceholder": "imie@poczta.com",
    "rsvp.emailHint": "UÅ¼yjemy go wyÅ‚Ä…cznie do przesyÅ‚ania waÅ¼nych aktualizacji dotyczÄ…cych wydarzenia.",
    "rsvp.attendingLegend": "Czy Å›wiÄ™tujesz z nami? *",
    "rsvp.attendingYes": "Tak, bÄ™dÄ™",
    "rsvp.attendingNo": "Nie mogÄ™ przyjechaÄ‡",
    "rsvp.companionLegend": "Czy przyjdziesz z osobÄ… towarzyszÄ…cÄ…?",
    "rsvp.companionNameLabel": "ImiÄ™ i nazwisko osoby towarzyszÄ…cej *",
    "rsvp.companionPlaceholder": "ImiÄ™ i nazwisko",
    "rsvp.allergiesCheck": "Mam alergiÄ™ lub nietolerancjÄ™ pokarmowÄ… (ja lub osoba towarzyszÄ…ca)",
    "rsvp.allergiesLabel": "Napisz jakie",
    "rsvp.busLegend": "Czy skorzystasz z autobusu z Walencji na miejsce przyjÄ™cia?",
    "rsvp.boatLegend": "Czy masz ochotÄ™ na popoÅ‚udniowy rejs Å‚Ã³dkÄ… po Albuferze?",
    "rsvp.submit": "WyÅ›lij odpowiedÅº",
    "rsvp.errRequired": "Podaj proszÄ™ swoje imiÄ™ i nazwisko oraz informacjÄ™, czy bÄ™dziesz.",
    "rsvp.errEmail": "Podaj proszÄ™ poprawny adres e-mail.",
    "rsvp.errCompanion": "Podaj proszÄ™ imiÄ™ i nazwisko osoby towarzyszÄ…cej.",
    "rsvp.sending": "WysyÅ‚anie odpowiedzi...",
    "rsvp.okPreview": "PodglÄ…d projektu: wysyÅ‚anie potwierdzeÅ„ jest tymczasowo wyÅ‚Ä…czone do czasu finalnej wersji.",
    "rsvp.okRemote": "DziÄ™kujemy! Twoja odpowiedÅº zostaÅ‚a zapisana.",
    "rsvp.okLocal": "DziÄ™kujemy. OdpowiedÅº zapisana w trybie testowym (do podpiÄ™cia pod Google Sheets).",
    "rsvp.errRemote": "Nie udaÅ‚o siÄ™ wysÅ‚aÄ‡ odpowiedzi. SprÃ³buj ponownie lub napisz do nas na WhatsApp.",
    "contact.title": "Masz pytania?",
    "contact.body": "JeÅ›li masz jakiekolwiek pytania, napisz do nas bezpoÅ›rednio na WhatsApp.",
    "footer.text": "Kasia & Santiago Â· Nasz Åšlub Â· 20. Rocznica Â· 26 czerwca 2027 Â· El Palmar, Walencja"
  }
};

let currentLang = "es";
let activeTimelineKey = "plan.t1200Title";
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

// 1. Hero Canvas Interactivo de Hilos de Seda & Hilo Rojo flexible (fÃ­sica de seda)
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

  // Dos hilos rojos con fÃ­sica de cuerda elÃ¡stica (mÃ¡s metros de hilo y gran recorrido vertical)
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
      slack: 72,          // Holgura natural (como mÃ¡s metros de hilo cayendo en curva suave)
      stiffness: 0.022,   // Baja rigidez -> muy flexible
      tension: 0.24,      // PropagaciÃ³n de onda entre nodos vecinos
      damping: 0.915,     // Inercia sedosa
      pullRadius: 0.34,   // Radio amplio de agarre del ratÃ³n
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
    // Catenaria / caÃ­da natural en el centro + brisa vertical amplia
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

      // Fuerza elÃ¡stica hacia posiciÃ³n de reposo con holgura
      let acc = (targetRest - th.y[i]) * th.stiffness;

      // Acoplamiento con nodos vecinos (propagaciÃ³n de onda tipo cinta/hilo largo)
      const neighborAvg = (th.y[i - 1] + th.y[i + 1]) * 0.5;
      acc += (neighborAvg - th.y[i]) * th.tension;

      // InteracciÃ³n amplia y manejable con el ratÃ³n (sigue y se curva en vertical)
      if (pointer.active) {
        const dx = Math.abs(u - px);
        if (dx < th.pullRadius) {
          const influence = Math.pow(1 - dx / th.pullRadius, 1.65);
          const pullTarget = py + Math.sin(u * Math.PI * 3 + t * 2) * 10;
          acc += (pullTarget - th.y[i]) * th.pullStrength * influence;
          // Impulso extra segÃºn la velocidad vertical del ratÃ³n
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
      // LÃ­mites cÃ³modos dentro del Hero para que pueda recorrer gran altura vertical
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

    // 2. Hilos rojos flexibles con fÃ­sica de seda
    for (const th of redThreads) {
      if (!prefersReducedMotion) stepSilkThread(th, t, centerY);
      drawSmoothCurve(th);
    }
  }

  function loop() {
    if (!isVisible) {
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
    loop();
  } else {
    drawFrame(0);
  }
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

// 3. Botones MagnÃ©ticos (reactbits Magnet + cta.gallery)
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

      // Hilo vertical del Plan del dÃ­a + momento activo sticky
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
          const titleKey = currentItem.dataset.titleKey;
          if (activeTimeEl && timeVal) activeTimeEl.textContent = timeVal;
          if (titleKey) {
            activeTimelineKey = titleKey;
            const dict = TRANSLATIONS[currentLang];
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

// 7. NavegaciÃ³n activa y menÃº mÃ³vil editorial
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

  // MenÃº mÃ³vil full-screen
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

// 8. Cuenta atrÃ¡s en vivo hasta el 26 de junio de 2027, 12:00 CEST (Valencia)
function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  if (!daysEl || !hoursEl || !minsEl) return;

  const targetDate = new Date("2027-06-26T12:00:00+02:00").getTime();

  function update() {
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);

    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
  }

  update();
  setInterval(update, 30000);
}

/* ==========================================================================
   INICIALIZACIÃ“N PRINCIPAL Y FORMULARIO RSVP (GOOGLE SHEETS INTACTO)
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
  initRevealAndCounters();
  initScrollOrchestrator();
  initThreadsCanvas();
  initTiltedCards();
  initMagneticButtons();
  initVelocityMarquee();

  // LÃ³gica del formulario RSVP (esquema Google Sheets intacto)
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
