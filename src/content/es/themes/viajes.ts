/**
 * Tema: Viajes y turismo (español de América Latina). Una pregunta por línea.
 * Gramática: patrón|frase con ___|correcta|incorrecta1|incorrecta2[|nota en español]
 * Lectura:   R1..R5|texto y pregunta|correcta|incorrecta1|incorrecta2|por qué la correcta|por qué incorrecta1|por qué incorrecta2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_ser_estar|El hotel ___ cerca de la playa.|está|es|están
a1_ser_estar|Cartagena ___ una ciudad muy bonita.|es|está|son
a1_ser_estar|Nosotros ___ turistas.|somos|estamos|son
a1_ser_estar|Las maletas ___ en el carro.|están|son|está
a1_ser_estar|Hoy la playa ___ llena de gente.|está|es|están
a1_ser_estar|¿De dónde ___ ustedes? — De Brasil.|son|están|es
a1_ser_estar|Yo ___ en Cusco de vacaciones.|estoy|soy|está
a1_ser_estar|El museo ___ cerrado los lunes.|está|es|están
a1_ser_estar|La guía ___ muy simpática.|es|está|son
a1_presente|El tren ___ a las ocho.|sale|salir|salgo
a1_presente|Nosotros ___ en un hostal en el centro.|dormimos|dormir|duermen
a1_presente|¿Tú ___ español en tus viajes?|hablas|hablar|habla
a1_presente|Los turistas ___ fotos en la plaza.|toman|tomar|toma
a1_presente|Yo ___ un mapa de la ciudad.|necesito|necesitar|necesita
a1_presente|Mi hermana ___ en Montevideo.|vive|vivir|vivo
a1_presente|Ustedes ___ mucho, ¿verdad?|viajan|viajar|viajamos
a1_presente|El autobús ___ cerca del hotel.|para|parar|paro
a1_presente|Yo ___ en el restaurante del hotel.|como|comer|come
a1_irregulares|Yo ___ mi pasaporte en la mochila.|tengo|teno|tiene
a1_irregulares|Yo ___ la maleta la noche antes del viaje.|hago|hazo|hace
a1_irregulares|Yo ___ temprano para el aeropuerto.|salgo|salo|sale
a1_irregulares|Yo no ___ esta ciudad.|conozco|conoco|conoce
a1_irregulares|Yo ___ a la playa todos los veranos.|voy|vo|va
a1_irregulares|Nosotros ___ visitar Machu Picchu.|queremos|quieremos|quieren
a1_irregulares|¿___ ayudarme con la maleta, por favor?|Puede|Pode|Puedo
a1_irregulares|Yo no ___ dónde está la estación.|sé|sabo|sabe
a1_irregulares|Yo siempre ___ ocho horas en el avión.|duermo|dormo|duerme
a1_articulo|Quiero ___ habitación doble, por favor.|una|un|unas
a1_articulo|___ aeropuerto está lejos del centro.|El|La|Los
a1_articulo|¿Dónde está ___ estación de autobuses?|la|el|las
a1_articulo|Compré ___ boletos para el museo.|unos|unas|un
a1_articulo|___ playas de esta zona son muy limpias.|Las|Los|La
a1_articulo|Necesito ___ mapa, por favor.|un|una|el
a1_articulo|___ agua del hotel no es potable.|El|La|Los
a1_articulo|___ vuelo sale a las seis.|El|La|Los
a1_articulo|Hay ___ farmacia en la esquina.|una|un|unas
a1_concordancia|Es una playa muy ___.|tranquila|tranquilo|tranquilas
a1_concordancia|Los hoteles son ___.|caros|caras|caro
a1_concordancia|Tenemos dos maletas ___.|grandes|grande|grandas
a1_concordancia|La comida del hotel es ___.|deliciosa|delicioso|deliciosas
a1_concordancia|El pueblo es muy ___.|pequeño|pequeña|pequeños
a1_concordancia|Las calles son muy ___.|estrechas|estrechos|estrecha
a1_concordancia|Es un viaje muy ___.|largo|larga|largos
a1_concordancia|Los museos de la ciudad son ___.|famosos|famosas|famoso
a1_concordancia|La habitación es ___.|cómoda|cómodo|cómodas
a1_hay|En el hotel ___ una piscina.|hay|está|es
a1_hay|La piscina ___ en el último piso.|está|hay|es
a1_hay|¿___ un cajero automático por aquí?|Hay|Está|Es
a1_hay|Los baños ___ al final del pasillo.|están|hay|son
a1_hay|En esta ciudad ___ muchos museos.|hay|están|son
a1_hay|¿Dónde ___ la oficina de turismo?|está|hay|es
a1_hay|No ___ habitaciones libres esta noche.|hay|están|son
a1_hay|Mis amigos ___ en el lobby.|están|hay|son
a1_hay|Cerca de la playa ___ restaurantes baratos.|hay|están|son
a1_gustar|A mí ___ viajar en tren.|me gusta|me gustan|yo gusto
a1_gustar|A mis padres ___ las playas tranquilas.|les gustan|les gusta|le gustan
a1_gustar|¿A ti ___ los museos?|te gustan|te gusta|me gustan
a1_gustar|A nosotros ___ mucho este hotel.|nos gusta|nos gustan|les gusta
a1_gustar|A Pablo no ___ los aviones.|le gustan|le gusta|les gustan
a1_gustar|A mí ___ las montañas.|me encantan|me encanta|yo encanto
a1_gustar|¿A ustedes ___ la comida peruana?|les gusta|les gustan|le gustan
a1_gustar|A mi hermana ___ conocer lugares nuevos.|le encanta|le encantan|les encantan
a1_gustar|A mí no ___ los viajes largos en autobús.|me gustan|me gusta|yo gusto
a1_reflexivos|En vacaciones, yo ___ tarde.|me levanto|levanto|se levanto
a1_reflexivos|Los turistas ___ en un hotel del centro.|se quedan|quedan|se quedamos
a1_reflexivos|¿Cómo ___ el guía? — Andrés.|se llama|llama|se llamo
a1_reflexivos|Nosotros ___ en el mar por la mañana.|nos bañamos|bañamos|se bañamos
a1_reflexivos|¿A qué hora ___ tú para ir al aeropuerto?|te levantas|levantas|se levantas
a1_reflexivos|Yo siempre ___ en el avión.|me mareo|mareo|se mareo
a1_reflexivos|Mis hijos ___ mucho en la playa.|se divierten|divierten|se divertimos
a1_reflexivos|Yo ___ crema solar antes de salir.|me pongo|pongo me|se pongo
a1_reflexivos|Ustedes ___ mañana temprano, ¿no?|se van|van se|nos van
a1_posesivos|Este es ___ pasaporte. Yo soy Ana.|mi|mis|mío
a1_posesivos|Señora, ¿son estas ___ maletas?|sus|su|suyo
a1_posesivos|Pedro, ¿dónde está ___ boleto?|tu|tus|tuyo
a1_posesivos|___ hotel está en el centro. Estamos todos allí.|Nuestro|Nuestra|Nuestros
a1_posesivos|Los turistas buscan ___ guía.|su|sus|suyo
a1_posesivos|Yo viajo con ___ amigos.|mis|mi|mío
a1_posesivos|___ habitación tiene vista al mar. Somos cuatro.|Nuestra|Nuestro|Nuestras
a1_posesivos|Ana, ¿estas son ___ gafas de sol?|tus|tu|tuyo
a1_posesivos|Luis y Carla viajan con ___ hijos.|sus|su|suyo
a1_preposiciones|Vamos ___ la playa mañana.|a|en|de
a1_preposiciones|Viajamos ___ tren.|en|a|de
a1_preposiciones|Soy ___ Chile.|de|en|a
a1_preposiciones|Llegamos ___ aeropuerto a las seis.|al|del|en
a1_preposiciones|Salimos ___ hotel muy temprano.|del|al|en
a1_preposiciones|El museo abre ___ las nueve hasta las cinco.|desde|en|con
a1_preposiciones|Viajo ___ mi familia.|con|de|en
a1_preposiciones|Una habitación ___ baño privado, por favor.|con|de|a
a1_preposiciones|El vuelo sale ___ las once.|a|en|de
a1_interrogativos|¿___ está el hotel? — En la calle Bolívar.|Dónde|Cuándo|Quién
a1_interrogativos|¿___ cuesta la habitación? — Ochenta dólares.|Cuánto|Cuántos|Cómo
a1_interrogativos|¿___ sale el tren? — A las diez.|Cuándo|Dónde|Cuánto
a1_interrogativos|¿___ vas en vacaciones? — A Costa Rica.|Adónde|De dónde|Cuándo
a1_interrogativos|¿___ eres? — De Uruguay.|De dónde|Adónde|Dónde
a1_interrogativos|¿___ días vas a estar? — Cinco.|Cuántos|Cuántas|Cuánto
a1_interrogativos|¿___ te gusta hacer en vacaciones? — Leer en la playa.|Qué|Cuál|Cómo
a1_interrogativos|¿___ es tu asiento? — El 12A.|Cuál|Qué|Dónde
a1_interrogativos|¿___ viajas, en avión o en autobús?|Cómo|Qué|Dónde
a1_muy_mucho|El hotel es ___ bonito.|muy|mucho|mucha
a1_muy_mucho|En verano hace ___ calor.|mucho|muy|mucha
a1_muy_mucho|Hay ___ gente en la playa.|mucha|mucho|muy
a1_muy_mucho|Me gusta viajar ___.|mucho|muy|mucha
a1_muy_mucho|Tenemos ___ maletas.|muchas|muchos|muy
a1_muy_mucho|El vuelo es ___ largo.|muy|mucho|muchos
a1_muy_mucho|Hay ___ turistas en el centro.|muchos|muchas|muy
a1_muy_mucho|La estación está ___ lejos.|muy|mucho|mucha
a1_muy_mucho|No tengo ___ dinero para el viaje.|mucho|muy|mucha
# ── A2 ──
a2_preterito|El verano pasado ___ a Cancún.|viajé|viajo|viajó
a2_preterito|Ayer ___ el museo de arte.|visitamos|visitar|visitaron
a2_preterito|En 2019 mis padres ___ en Brasil un mes.|vivieron|viven|vivió
a2_preterito|Anoche ___ en un restaurante típico.|cenamos|cenar|cenaron
a2_preterito|¿Dónde ___ las vacaciones el año pasado?|pasaste|pasas|pasó
a2_preterito|El vuelo ___ con dos horas de retraso.|llegó|llega|llegué
a2_preterito|Hace tres días ___ la maleta en el aeropuerto.|perdí|pierdo|perdió
a2_preterito|El sábado ___ en el lago.|nadamos|nadar|nadaron
a2_preterito|La semana pasada ___ los boletos por internet.|compré|compro|compró
a2_pret_irregular|El año pasado ___ que cancelar el viaje.|tuve|tení|tengo
a2_pret_irregular|Ayer ___ que esperar tres horas en el aeropuerto.|tuvimos|tenimos|tenemos
a2_pret_irregular|En el viaje no ___ dormir bien.|pude|podí|puedo
a2_pret_irregular|¿Qué ___ en tus vacaciones?|hiciste|haciste|haces
a2_pret_irregular|El chofer nos ___ hasta la plaza principal.|condujo|condució|conduce
a2_pret_irregular|Mis amigos ___ a visitarme en julio.|vinieron|venieron|vienen
a2_pret_irregular|El guía nos ___ que el museo cerraba temprano.|dijo|deció|dice
a2_pret_irregular|El taxista ___ las maletas en el carro.|puso|ponió|pone
a2_pret_irregular|Le ___ un regalo a mi abuela del viaje.|traje|traí|traigo
a2_imperfecto|De niño, ___ a la playa todos los veranos.|iba|fui|voy
a2_imperfecto|Antes los viajes en avión ___ muy caros.|eran|fueron|son
a2_imperfecto|Cuando éramos jóvenes, ___ con mochila todo el continente.|recorríamos|recorrimos|recorremos
a2_imperfecto|El hotel ___ una vista increíble al volcán.|tenía|tuvo|tiene
a2_imperfecto|Mis abuelos ___ en un pueblo junto al mar.|vivían|vivieron|viven
a2_imperfecto|Cuando era pequeña, siempre ___ en el carro.|me mareaba|me mareé|me mareo
a2_imperfecto|En esa época no ___ celulares para buscar direcciones.|había|hubo|hay
a2_imperfecto|Mi papá siempre ___ los mapas en papel.|usaba|usó|usa
a2_imperfecto|Antes ___ en tren porque no tenía carro.|viajaba|viajé|viajo
a2_participio|La nieve ha ___ toda la montaña.|cubierto|cubrido|cubrió
a2_participio|Nunca he ___ un volcán activo.|visto|veído|vi
a2_participio|Ya hemos ___ las maletas.|hecho|hacido|hicimos
a2_participio|¿Has ___ las postales a tu familia?|escrito|escribido|escribiste
a2_participio|El guía todavía no ha ___ del almuerzo.|vuelto|volvido|volvió
a2_participio|¿Dónde has ___ los pasaportes?|puesto|ponido|pusiste
a2_participio|La tienda de recuerdos ha ___ temprano hoy.|abierto|abrido|abrió
a2_participio|Mi maleta se ha ___ en el viaje.|roto|rompido|rompió
a2_participio|¿Quién te ha ___ que el museo cierra hoy?|dicho|decido|dijo
a2_ir_a|Este verano ___ viajar a Chile.|voy a|voy|va a
a2_ir_a|¿Qué ___ hacer en Cusco?|vas a|vas|va a
a2_ir_a|Nosotros ___ visitar a mis tíos en Quito.|vamos a|vamos|van a
a2_ir_a|El avión ___ despegar en cinco minutos.|va a|va|vas a
a2_ir_a|Mis amigos ___ alquilar un carro.|van a|van|vamos a
a2_ir_a|Mañana ___ hacer una excursión al lago.|vamos a|vamos|van a
a2_ir_a|¿Ustedes ___ quedarse en un hotel o en un hostal?|van a|van|vamos a
a2_ir_a|Laura ___ estudiar en México el próximo año.|va a|va|vas a
a2_ir_a|Hoy ___ descansar en la habitación.|voy a|voy|va a
a2_comparativos|Viajar en autobús es más barato ___ viajar en avión.|que|como|de
a2_comparativos|Este hotel es ___ que el del año pasado.|mejor|más bueno|mayor
a2_comparativos|La playa es tan bonita ___ en las fotos.|como|que|de
a2_comparativos|El viaje dura más ___ diez horas.|de|que|como
a2_comparativos|No hay ___ turistas como en enero.|tantos|tantas|tan
a2_comparativos|El servicio de este restaurante es ___ que el de ayer.|peor|más malo|menor
a2_comparativos|Mi hermano ___ vive en Panamá.|mayor|más grande|mejor
a2_comparativos|Lima no es tan fría ___ La Paz.|como|que|de
a2_comparativos|Hoy hay ___ gente como ayer en el museo.|tanta|tanto|tan
a2_superlativo|Es el hotel más caro ___ la ciudad.|de|que|como
a2_superlativo|Es la playa más bonita ___ país.|del|que|como
a2_superlativo|El Aconcagua es la montaña más alta ___ América.|de|que|como
a2_superlativo|Fue el mejor viaje ___ mi vida.|de|que|como
a2_superlativo|Es el museo más visitado ___ continente.|del|que|como
a2_superlativo|Agosto es el mes más caro ___ año para viajar.|del|que|como
a2_superlativo|Es la ciudad más antigua ___ la región.|de|que|como
a2_superlativo|Es la habitación más tranquila ___ hotel.|del|que|como
a2_superlativo|Es el plato más típico ___ todos.|de|que|como
a2_pronombres|¿El pasaporte? ___ tengo en la mochila.|Lo|La|Le
a2_pronombres|¿La maleta? ___ dejé en el hotel.|La|Lo|Le
a2_pronombres|¿Los boletos? ___ compré ayer.|Los|Las|Les
a2_pronombres|¿Las fotos? ___ subí a internet.|Las|Los|Les
a2_pronombres|Al recepcionista ___ di una propina.|le|lo|les
a2_pronombres|A mis padres ___ mandé una postal.|les|los|le
a2_pronombres|¿La dirección para el taxista? Ya ___ la di.|se|le|les
a2_pronombres|¿Conoces a la guía? Sí, ___ conocí ayer.|la|le|lo
a2_pronombres|¿Y tus amigos? — ___ vi en el aeropuerto.|Los|Les|Las
a2_gerundio|Ahora estamos ___ por la costa.|viajando|viajar|viajado
a2_gerundio|Los niños están ___ en el mar.|nadando|nadar|nadado
a2_gerundio|¿Qué estás ___? — Busco el mapa.|haciendo|hacer|hecho
a2_gerundio|Está ___ mucho; mejor nos quedamos en el hotel.|lloviendo|llover|llovido
a2_gerundio|El guía está ___ la historia de la catedral.|explicando|explicar|explicado
a2_gerundio|Estoy ___ la maleta para mañana.|preparando|preparar|preparado
a2_gerundio|Mis padres están ___ en un restaurante del puerto.|cenando|cenar|cenado
a2_gerundio|¿Estás ___ fotos de todo?|sacando|sacar|sacado
a2_gerundio|Estamos ___ un hotel barato en internet.|buscando|buscar|buscado
a2_por_para|Mañana salgo ___ Lima.|para|por|de
a2_por_para|Paseamos ___ el centro histórico.|por|para|a
a2_por_para|Compré un recuerdo ___ mi mamá.|para|por|a
a2_por_para|Pagué cincuenta dólares ___ la excursión.|por|para|en
a2_por_para|Viajo ___ conocer otras culturas.|para|por|a
a2_por_para|El vuelo se canceló ___ la tormenta.|por|para|de
a2_por_para|Necesito la reserva ___ el viernes.|para|por|a
a2_por_para|Reservé el hotel ___ internet.|por|para|a
a2_por_para|Gracias ___ la información, señor.|por|para|de
a2_indefinidos|¿Hay ___ restaurante abierto ahora?|algún|alguno|ningún
a2_indefinidos|No hay ___ habitación libre.|ninguna|alguna|ningún
a2_indefinidos|¿Quieres ___ del supermercado?|algo|nada|alguien
a2_indefinidos|No conozco a ___ en esta ciudad.|nadie|alguien|nada
a2_indefinidos|¿Hay ___ en recepción? — No, no hay nadie.|alguien|nadie|algo
a2_indefinidos|No compré ___ en el mercado.|nada|algo|nadie
a2_indefinidos|No me gustan los cruceros. — A mí ___.|tampoco|también|nunca
a2_indefinidos|Me encanta viajar en tren. — A mí ___.|también|tampoco|nunca
a2_indefinidos|___ viajo sin seguro médico. Es muy importante.|Nunca|Siempre|Nada
a2_imperativo|___ derecho y luego dobla a la izquierda.|Sigue|Seguir|Sigues
a2_imperativo|Señor, ___ su pasaporte, por favor.|muestre|mostrar|muestra
a2_imperativo|___ la calle con cuidado, Ana.|Cruza|Cruzar|Cruzas
a2_imperativo|___ aquí, la vista es increíble.|Ven|Venir|Vienes
a2_imperativo|___ protector solar antes de ir a la playa.|Ponte|Ponerte|Te pones
a2_imperativo|Pasajeros, ___ el cinturón de seguridad.|abróchense|abrocharse|se abrochan
a2_imperativo|___ la verdad: ¿te gustó el viaje?|Di|Decir|Dices
a2_imperativo|Si llueve, ___ un paraguas.|lleva|llevar|llevas
a2_imperativo|Señora, ___ su equipaje aquí, por favor.|deje|dejar|deja
# ── B1 ──
b1_subj_deseo|Quiero que ___ conmigo a Cartagena.|vengas|vienes|venir
b1_subj_deseo|Te pido que me ___ cuando llegues.|escribas|escribes|escribir
b1_subj_deseo|Espero que ___ buen tiempo en la playa.|haga|hace|hacer
b1_subj_deseo|El guía pide que no ___ del grupo.|nos separemos|nos separamos|separarnos
b1_subj_deseo|Mis padres quieren que ___ con cuidado.|viajemos|viajamos|viajar
b1_subj_deseo|Necesito que me ___ la dirección del hotel.|des|das|dar
b1_subj_deseo|La aerolínea pide que ___ dos horas antes.|lleguemos|llegamos|llegar
b1_subj_deseo|Espero que les ___ la ciudad.|guste|gusta|gustar
b1_subj_deseo|Prefiero que ___ un hotel en el centro.|reservemos|reservamos|reservar
b1_subj_valor|Es importante que ___ el pasaporte vigente.|tengas|tienes|tener
b1_subj_valor|Me alegra que ___ de vacaciones.|estés|estás|estar
b1_subj_valor|Es mejor que ___ en temporada baja.|viajen|viajan|viajar
b1_subj_valor|Es una lástima que el museo ___ cerrado.|esté|está|estar
b1_subj_valor|Me molesta que los vuelos ___ tanto retraso.|tengan|tienen|tener
b1_subj_valor|Es necesario que ___ seguro de viaje.|compres|compras|comprar
b1_subj_valor|Es increíble que el hotel ___ tan barato.|sea|es|ser
b1_subj_valor|Es normal que la gente ___ cansada después del vuelo.|esté|está|estar
b1_subj_valor|Me encanta que mis amigos ___ conmigo.|viajen|viajan|viajar
b1_cuando|Cuando ___ al hotel, te llamo.|llegue|llegaré|llego
b1_cuando|Cuando ___ a México, comeré tacos todos los días.|vaya|iré|voy
b1_cuando|Te mandaré fotos cuando ___ wifi.|tenga|tendré|tengo
b1_cuando|En cuanto ___ el avión, prende el celular.|aterrice|aterrizará|aterriza
b1_cuando|Esperaremos hasta que ___ el autobús.|llegue|llegará|llega
b1_cuando|Cuando ___ más dinero, viajaré a Europa.|ahorre|ahorraré|ahorro
b1_cuando|Cuando ___ en Lima, visitaremos el centro.|estemos|estaremos|estamos
b1_cuando|Llámame cuando ___ del aeropuerto.|salgas|saldrás|sales
b1_cuando|Cuando ___ vacaciones, iremos a la playa.|tengamos|tendremos|tenemos
b1_futuro|El próximo año ___ a Japón.|iré|iría|iraré
b1_futuro|Mañana ___ sol en toda la costa.|hará|haría|hacerá
b1_futuro|¿Cuándo ___ tus vacaciones?|tendrás|tendrías|tenerás
b1_futuro|El tren ___ a las nueve en punto.|saldrá|saldría|salirá
b1_futuro|Te prometo que ___ a visitarte.|vendré|vendría|veniré
b1_futuro|Creo que no ___ ir a la excursión.|podré|podría|poderé
b1_futuro|Mis primos ___ el fin de semana.|vendrán|vendrían|venirán
b1_futuro|¿Sabes cuánto ___ el pasaje?|costará|costaría|costerá
b1_futuro|El guía nos ___ todo sobre la ciudad.|dirá|diría|decirá
b1_condicional|Me ___ conocer la Patagonia.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ un seguro de viaje.|compraría|compraré|compre
b1_condicional|¿Te ___ cambiar de asiento conmigo?|importaría|importará|importe
b1_condicional|Yo en tu lugar, no ___ en esa zona de noche.|caminaría|caminaré|camine
b1_condicional|Nos ___ una habitación con vista al mar.|gustaría|gustará|guste
b1_condicional|Con más tiempo, ___ todo el país.|recorrería|recorreré|recorra
b1_condicional|Yo que ustedes, ___ el hotel con anticipación.|reservaría|reservaré|reserve
b1_condicional|¿Le ___ abrir la ventana, por favor?|importaría|importará|importe
b1_condicional|Me ___ vivir un año en Buenos Aires.|encantaría|encantará|encante
b1_contraste_pasado|Estábamos en la playa cuando ___ a llover.|empezó|empezaba|empieza
b1_contraste_pasado|Mientras ___ por el mercado, me robaron la cartera.|caminaba|caminé|camino
b1_contraste_pasado|Hacía mucho frío, así que ___ un abrigo.|compré|compraba|compro
b1_contraste_pasado|Cuando llegamos al hotel, el recepcionista ___ dormido.|estaba|estuvo|está
b1_contraste_pasado|El avión ___ cuando de repente hubo turbulencia.|aterrizaba|aterrizó|aterriza
b1_contraste_pasado|Eran las once cuando por fin ___ las luces del pueblo.|vimos|veíamos|vemos
b1_contraste_pasado|Viajaba por Bolivia cuando ___ a mi mejor amigo.|conocí|conocía|conozco
b1_contraste_pasado|El pueblo ___ muy tranquilo y la gente era amable.|era|fue|es
b1_contraste_pasado|De repente, el autobús ___ en medio de la carretera.|se detuvo|se detenía|se detiene
b1_relativos|El hotel ___ reservamos tiene piscina.|que|quien|donde
b1_relativos|Esa es la playa ___ conocí a mi esposa.|donde|que|quien
b1_relativos|No entiendo ___ dice el guía.|lo que|que|el que
b1_relativos|La señora con ___ hablé es la dueña del hostal.|quien|que|donde
b1_relativos|El tren ___ sale a las ocho es más rápido.|que|quien|lo que
b1_relativos|___ más me gustó del viaje fue la comida.|Lo que|Que|El que
b1_relativos|Visitamos el pueblo ___ nació mi abuelo.|donde|que|quien
b1_relativos|Los turistas, ___ venían de Japón, no hablaban español.|quienes|lo que|donde
b1_relativos|Es el restaurante ___ te recomendé.|que|quien|lo que
b1_imperativo_neg|No ___ agua de la llave en esa ciudad.|tomes|toma|tomar
b1_imperativo_neg|No ___ la cámara en el autobús.|olvides|olvida|olvidar
b1_imperativo_neg|Señores, no ___ fotos con flash en el museo.|tomen|toman|tomar
b1_imperativo_neg|No ___ tarde al aeropuerto.|llegues|llega|llegar
b1_imperativo_neg|No ___ el pasaporte en la habitación.|dejes|deja|dejar
b1_imperativo_neg|Señora, no ___ preocupada; su maleta llegará mañana.|esté|está|estar
b1_imperativo_neg|No ___ por esa calle de noche.|vayas|ve|ir
b1_imperativo_neg|No ___ nada a los vendedores de la playa si no quieres.|compres|compra|comprar
b1_imperativo_neg|Niños, no ___ en el agua sin un adulto.|se metan|se meten|meterse
b1_imperativo_pron|¿El mapa? ___, por favor.|Dámelo|Me lo da|Dámelole
b1_imperativo_pron|Si tienes frío, ___ la chaqueta.|ponte|te pones|pónete
b1_imperativo_pron|¿Las maletas? ___ en la recepción, señor.|Déjelas|Las deje|Déjeles
b1_imperativo_pron|___, el autobús sale en cinco minutos.|Apúrate|Te apuras|Apúrete
b1_imperativo_pron|¿Tienes la dirección? ___ al taxista.|Dísela|Se la dice|Dílesela
b1_imperativo_pron|Si ves a Laura, ___ que la espero en el hotel.|dile|le dice|dílele
b1_imperativo_pron|¿Las fotos? ___ por correo.|Mándamelas|Me las manda|Mándalas me
b1_imperativo_pron|Señores, ___ aquí, por favor.|siéntense|se sientan|siéntese
b1_imperativo_pron|¿El boleto? ___ bien; lo vas a necesitar.|Guárdalo|Lo guarda|Guárdale lo
b1_pluscuamperfecto|Cuando llegamos a la estación, el tren ya ___.|había salido|salió|había salida
b1_pluscuamperfecto|Nunca ___ el mar antes de ese viaje.|había visto|vi|hube visto
b1_pluscuamperfecto|No pudimos entrar porque el museo ya ___.|había cerrado|cerró|había cerrando
b1_pluscuamperfecto|Cuando llegué al hotel, mis amigos ya ___.|habían cenado|cenaron|habían cenando
b1_pluscuamperfecto|Cuando llegamos al restaurante, ya ___ la cocina.|habían cerrado|cerraron|habían cerrando
b1_pluscuamperfecto|Al llegar, descubrimos que la agencia no ___ la reserva.|había hecho|hizo|había hacido
b1_pluscuamperfecto|Antes de ese viaje, nunca ___ en avión.|había volado|volé|hube volado
b1_pluscuamperfecto|Cuando encontramos la playa, ya ___ el sol.|se había puesto|se puso|se había ponido
b1_pluscuamperfecto|Cuando me di cuenta, ya ___ el pasaporte.|había perdido|perdí|había perdida
b1_ser_estar_adj|Las maletas ya ___ listas.|están|son|está
b1_ser_estar_adj|El guía ___ muy listo; sabe todo sobre la ciudad.|es|está|son
b1_ser_estar_adj|Este pueblo ___ muy aburrido; no hay nada que hacer.|es|está|son
b1_ser_estar_adj|Los niños ___ aburridos en el avión.|están|son|está
b1_ser_estar_adj|El ceviche ___ riquísimo, ¡pruébalo!|está|es|están
b1_ser_estar_adj|La tienda ___ abierta hasta las nueve.|está|es|están
b1_ser_estar_adj|La gente de este pueblo ___ muy abierta con los turistas.|es|está|son
b1_ser_estar_adj|Después del viaje, ___ muy cansados.|estamos|somos|está
b1_ser_estar_adj|El vuelo ___ completo; no hay asientos libres.|está|es|están
b1_conectores|No fuimos a la playa ___ llovía.|porque|aunque|por eso
b1_conectores|El hotel era caro; ___, valió la pena.|sin embargo|porque|además
b1_conectores|Perdimos el vuelo; ___, dormimos en el aeropuerto.|por eso|aunque|además
b1_conectores|___ hacía frío, nos bañamos en el lago.|Aunque|Porque|Por eso
b1_conectores|La ciudad es bonita y, ___, muy segura.|además|sin embargo|aunque
b1_conectores|___ no conocíamos la ciudad, contratamos un guía.|Como|Aunque|Sin embargo
b1_conectores|No hablo portugués, ___ me hice entender en Brasil.|pero|porque|así que
b1_conectores|Era temporada alta, ___ todo estaba lleno.|así que|aunque|porque
b1_conectores|A mí me gusta la montaña; a mi esposa, ___, le encanta la playa.|en cambio|por eso|porque
b1_desde_hace|Estoy en Quito ___ el lunes.|desde|desde hace|hace
b1_desde_hace|Viajamos por Sudamérica ___ tres meses.|desde hace|desde|durante
b1_desde_hace|Fui a Cuba ___ cinco años.|hace|desde|desde hace
b1_desde_hace|Viví en Chile ___ dos años y luego volví.|durante|desde|desde hace
b1_desde_hace|No voy a la playa ___ 2021.|desde|hace|durante
b1_desde_hace|Esperamos el autobús ___ una hora y todavía no llega.|desde hace|desde|en
b1_desde_hace|Llegamos a Lima ___ dos días.|hace|desde|durante
b1_desde_hace|Estuvimos en la playa ___ toda la tarde.|durante|desde|hace
b1_desde_hace|El museo está cerrado ___ las cinco.|desde|desde hace|hace
# ── B2 ──
b2_imperf_subj|El guía nos pidió que ___ juntos.|camináramos|caminemos|caminábamos
b2_imperf_subj|Mis padres querían que ___ en un hotel seguro.|nos quedáramos|nos quedemos|nos quedábamos
b2_imperf_subj|Sería genial que ___ juntos a Brasil.|viajáramos|viajemos|viajábamos
b2_imperf_subj|No esperaba que el hotel ___ tan lujoso.|fuera|sea|era
b2_imperf_subj|Me sorprendió que no ___ turistas en la playa.|hubiera|haya|había
b2_imperf_subj|Le dije al taxista que ___ más despacio.|manejara|maneje|manejaba
b2_imperf_subj|Nos recomendaron que ___ la excursión temprano.|hiciéramos|hagamos|hacíamos
b2_imperf_subj|Me gustaría que ___ conmigo a la Patagonia.|vinieras|vengas|venías
b2_imperf_subj|Era necesario que ___ visa para entrar al país.|tuviéramos|tengamos|teníamos
b2_si_hipotesis|Si ___ más vacaciones, viajaría por toda Sudamérica.|tuviera|tendría|tenga
b2_si_hipotesis|Si ___ millonario, daría la vuelta al mundo.|fuera|sería|sea
b2_si_hipotesis|Si el vuelo ___ más barato, iríamos este mes.|fuera|sería|sea
b2_si_hipotesis|Si ___ portugués, sería más fácil viajar por Brasil.|hablara|hablaría|hable
b2_si_hipotesis|Si ___ tiempo, visitaríamos también Uruguay.|tuviéramos|tendríamos|tengamos
b2_si_hipotesis|Si ___ en la costa, iría a la playa todos los días.|viviera|viviría|viva
b2_si_hipotesis|Si no ___ tanto, iríamos de excursión.|lloviera|llovería|llueva
b2_si_hipotesis|Si ___ elegir, viviría en Cartagena.|pudiera|podría|pueda
b2_si_hipotesis|Si los hoteles ___ más baratos, viajaríamos más.|costaran|costarían|cuesten
b2_si_principal|Si tuviera dinero, ___ a la Isla de Pascua.|iría|iré|fuera
b2_si_principal|Si fueras a Lima, ___ ceviche, ¿verdad?|comerías|comerás|comieras
b2_si_principal|Si no hubiera tanto tráfico, ___ a tiempo al aeropuerto.|llegaríamos|llegaremos|llegáramos
b2_si_principal|Si el hotel tuviera piscina, los niños ___ felices.|estarían|estarán|estuvieran
b2_si_principal|Si supiera manejar, ___ un carro para recorrer la costa.|alquilaría|alquilaré|alquilara
b2_si_principal|Si fuera tú, ___ en temporada baja.|viajaría|viajaré|viajara
b2_si_principal|Si tuviéramos más días, ___ el desierto de Atacama.|visitaríamos|visitaremos|visitáramos
b2_si_principal|Si hablaras con el gerente, te ___ el precio.|bajaría|bajará|bajara
b2_si_principal|Si viviera cerca del mar, ___ todos los días.|nadaría|nadaré|nadara
b2_subj_duda|No creo que ___ habitaciones libres esta noche.|haya|hay|haber
b2_subj_duda|Dudo que el tren ___ a tiempo.|llegue|llega|llegar
b2_subj_duda|Es posible que ___ el vuelo por la tormenta.|cancelen|cancelan|cancelar
b2_subj_duda|No pienso que ___ peligroso viajar solo.|sea|es|ser
b2_subj_duda|Puede que ___ frío en la montaña.|haga|hace|hacer
b2_subj_duda|No estoy seguro de que el museo ___ abierto hoy.|esté|está|estar
b2_subj_duda|Es probable que ___ mucha gente en la playa.|haya|hay|haber
b2_subj_duda|No me parece que este hotel ___ cinco estrellas.|merezca|merece|merecer
b2_subj_duda|Dudo que ___ tiempo de ver todo en un día.|tengamos|tenemos|tener
b2_subj_relativo|Buscamos un hotel que ___ cerca del centro.|esté|está|estar
b2_subj_relativo|¿Hay algún restaurante que ___ comida vegetariana?|sirva|sirve|servir
b2_subj_relativo|Queremos una playa que no ___ tanta gente.|tenga|tiene|tener
b2_subj_relativo|No hay ningún vuelo que ___ directo a esa isla.|vaya|va|ir
b2_subj_relativo|Necesito un guía que ___ inglés.|hable|habla|hablar
b2_subj_relativo|¿Conoces un lugar donde ___ ver ballenas?|se puedan|se pueden|poder
b2_subj_relativo|No encontramos ningún hostal que ___ barato.|fuera|era|ser
b2_subj_relativo|Elige el destino que más te ___.|guste|gusta|gustar
b2_subj_relativo|Busco una agencia que ___ buenos precios.|ofrezca|ofrece|ofrecer
b2_finalidad|Te doy el mapa para que no te ___.|pierdas|pierdes|perder
b2_finalidad|Salgamos antes de que ___ a llover.|empiece|empieza|empezar
b2_finalidad|Reservé con tiempo para que ___ buenos asientos.|tuviéramos|teníamos|tener
b2_finalidad|Llegó al hotel sin que nadie lo ___.|viera|vio|ver
b2_finalidad|Llama a la aerolínea antes de que ___ la oficina.|cierren|cierran|cerrar
b2_finalidad|Hablo despacio para que los turistas me ___.|entiendan|entienden|entender
b2_finalidad|Guardé el pasaporte para que no ___.|se perdiera|se perdía|perderse
b2_finalidad|Salimos del hotel sin que ___ la cuenta.|pagáramos|pagamos|pagar
b2_finalidad|Te escribo para que ___ cómo llegar.|sepas|sabes|saber
b2_estilo_indirecto|El guía dijo: "El museo está cerrado". → Dijo que el museo ___ cerrado.|estaba|está|estuvo
b2_estilo_indirecto|"Llegaremos a las seis", dijo el piloto. → El piloto dijo que ___ a las seis.|llegaríamos|llegaremos|llegamos
b2_estilo_indirecto|"Perdí mi pasaporte", dijo Ana. → Ana dijo que ___ su pasaporte.|había perdido|perdí|perdía
b2_estilo_indirecto|"Hay una playa muy bonita cerca", nos contó. → Nos contó que ___ una playa muy bonita cerca.|había|hay|habría habido
b2_estilo_indirecto|"Vamos a ir a Bariloche", dijeron. → Dijeron que ___ a ir a Bariloche.|iban|van|irán
b2_estilo_indirecto|"No puedo viajar en julio", dijo Luis. → Luis dijo que no ___ viajar en julio.|podía|puede|podrá
b2_estilo_indirecto|"Ya compré los boletos", me dijo. → Me dijo que ya ___ los boletos.|había comprado|compró|compra
b2_estilo_indirecto|"El tren saldrá tarde", anunciaron. → Anunciaron que el tren ___ tarde.|saldría|saldrá|sale
b2_estilo_indirecto|"Me encanta Cartagena", dijo Marta. → Marta dijo que le ___ Cartagena.|encantaba|encanta|encantó
b2_pasiva_se|En esta tienda ___ recuerdos artesanales.|se venden|se vende|venden se
b2_pasiva_se|___ habitaciones con desayuno.|Se alquilan|Se alquila|Alquilan se
b2_pasiva_se|En Brasil ___ portugués.|se habla|se hablan|habla se
b2_pasiva_se|Aquí ___ las mejores empanadas de la ciudad.|se preparan|se prepara|preparan se
b2_pasiva_se|___ los boletos en la taquilla.|Se compran|Se compra|Compran se
b2_pasiva_se|Desde la torre ___ todos los volcanes.|se ven|se ve|ven se
b2_pasiva_se|___ muchos turistas este año.|Se esperan|Se espera|Esperan se
b2_pasiva_se|En el museo no ___ fotos con flash.|se permiten|se permite|permiten se
b2_pasiva_se|___ el horario de los vuelos en la pantalla.|Se muestra|Se muestran|Muestra se
b2_pasiva_ser|La catedral ___ en el siglo XVII.|fue construida|estuvo construida|fue construido
b2_pasiva_ser|Machu Picchu ___ por los incas.|fue construido|estuvo construido|fue construida
b2_pasiva_ser|Los turistas ___ por el alcalde.|fueron recibidos|estuvieron recibidos|fueron recibidas
b2_pasiva_ser|Las ruinas ___ en 1911.|fueron descubiertas|estuvieron descubiertas|fueron descubiertos
b2_pasiva_ser|El vuelo ___ por mal tiempo.|fue cancelado|estuvo cancelado|fue cancelada
b2_pasiva_ser|El hotel ___ el año pasado.|fue renovado|estuvo renovado|fue renovada
b2_pasiva_ser|La ciudad ___ por los españoles en 1538.|fue fundada|estuvo fundada|fue fundado
b2_pasiva_ser|Los murales ___ por un artista famoso.|fueron pintados|estuvieron pintados|fueron pintadas
b2_pasiva_ser|La playa ___ como la más limpia del país.|fue elegida|estuvo elegida|fue elegido
b2_perifrasis|¿Ya llegaron? — Sí, ___ aterrizar.|acabamos de|volvimos a|dejamos de
b2_perifrasis|Me encantó Lima; quiero ___ visitarla pronto.|volver a|acabar de|dejar de
b2_perifrasis|Después del accidente, ___ viajar en moto.|dejé de|volví a|acabé de
b2_perifrasis|¿Todavía están en Cusco? — Sí, ___ viajando por Perú.|seguimos|dejamos|acabamos
b2_perifrasis|___ dos horas esperando el autobús.|Llevamos|Seguimos|Acabamos
b2_perifrasis|Cuando vio el mar, el niño ___ correr.|se puso a|dejó de|acabó de
b2_perifrasis|Lo siento, el tren ___ salir hace un minuto.|acaba de|vuelve a|sigue
b2_perifrasis|La lluvia ___ caer y por fin salimos del hotel.|dejó de|volvió a|siguió
b2_perifrasis|Este año ___ ir a la misma playa que el año pasado.|volvimos a|dejamos de|acabamos de
b2_a_pesar_de|A pesar de ___ lejos, el viaje fue cómodo.|estar|estaba|estuviera
b2_a_pesar_de|Después de ___ el museo, fuimos al mercado.|visitar|visitamos|visitáramos
b2_a_pesar_de|Antes de ___, revisa que tienes el pasaporte.|salir|sales|salgas
b2_a_pesar_de|Se fue de viaje sin ___ a nadie.|avisar|avisó|avisara
b2_a_pesar_de|Al ___ al aeropuerto, vi que el vuelo estaba cancelado.|llegar|llegué|llegara
b2_a_pesar_de|En vez de ___ el autobús, tomamos un taxi.|esperar|esperamos|esperáramos
b2_a_pesar_de|A pesar de ___ en temporada alta, encontramos hotel.|viajar|viajamos|viajáramos
b2_a_pesar_de|Gracias por ___ tan buen guía.|ser|fuiste|fueras
b2_a_pesar_de|Tras ___ diez horas, llegamos a la frontera.|manejar|manejamos|manejáramos
b2_relativos_prep|El hotel ___ nos quedamos tenía una vista increíble.|en el que|que|cuyo
b2_relativos_prep|La amiga ___ viajé a Brasil vive en Lima.|con quien|que|quien
b2_relativos_prep|Es un pueblo ___ habitantes son muy amables.|cuyos|cuyas|que
b2_relativos_prep|La guía ___ te hablé está aquí.|de la que|que|donde
b2_relativos_prep|El restaurante ___ cenamos ayer es famoso.|en el que|que|cuyo
b2_relativos_prep|Es un país ___ cultura me fascina.|cuya|cuyo|que
b2_relativos_prep|La persona ___ pregunté por el camino fue muy amable.|a quien|que|quien
b2_relativos_prep|El autobús ___ viajamos era muy viejo.|en el que|que|cuyo
b2_relativos_prep|Es una isla ___ playas son de arena blanca.|cuyas|cuyos|que
b2_probabilidad|El hotel no contesta; ___ cerrada la recepción.|estará|está|estaría
b2_probabilidad|¿Dónde está el guía? — ___ ido a buscar los boletos.|Habrá|Ha|Habría
b2_probabilidad|¿Cuánto costará el pasaje? — No sé, ___ unos doscientos dólares.|costará|cuesta|costaría
b2_probabilidad|Cuando llegamos, el pueblo estaba vacío; ___ las tres de la tarde.|serían|eran|serán
b2_probabilidad|¿Qué hora es en Madrid ahora? — ___ las diez de la noche.|Serán|Son|Serían
b2_probabilidad|Ana no llegó a la excursión ayer; ___ dormida.|se quedaría|se quedó|se quedará
b2_probabilidad|Hay mucha gente en la playa; ___ un día festivo.|será|es|sería
b2_probabilidad|Mis amigos no responden; ___ sin señal en la montaña.|estarán|están|estarían
b2_probabilidad|El avión aún no ha aterrizado; ___ algún problema.|habrá|hay|habría
# ── C1 ──
c1_si_pasado|Si ___ el pronóstico, habríamos llevado paraguas.|hubiéramos visto|habríamos visto|habíamos visto
c1_si_pasado|Si ___ antes, habríamos encontrado hotel.|hubiéramos reservado|habríamos reservado|habíamos reservado
c1_si_pasado|Si no ___ el vuelo, ahora estaríamos en casa.|hubiéramos perdido|habríamos perdido|habíamos perdido
c1_si_pasado|Si me ___ que había huelga, no habría viajado.|hubieras dicho|habrías dicho|habías dicho
c1_si_pasado|Si ___ protector solar, no te habrías quemado.|te hubieras puesto|te habrías puesto|te habías puesto
c1_si_pasado|Si el guía ___ inglés, los turistas habrían entendido.|hubiera hablado|habría hablado|había hablado
c1_si_pasado|Si ___ el mapa, no nos habríamos perdido.|hubiéramos llevado|habríamos llevado|habíamos llevado
c1_si_pasado|Si ___ más tiempo, habríamos visitado el desierto.|hubiéramos tenido|habríamos tenido|habíamos tenido
c1_si_pasado|Si no ___ tanto, habríamos ido a la playa.|hubiera llovido|habría llovido|había llovido
c1_si_pasado|Si ___ el seguro, el hospital no te habría cobrado tanto.|hubieras comprado|habrías comprado|habías comprado
c1_mixta|Si hubiéramos tomado el tren de las ocho, ahora ___ en Valparaíso.|estaríamos|habríamos estado|estuviéramos
c1_mixta|Si no hubiera perdido el pasaporte, ahora ___ de vacaciones.|estaría|habría estado|estuviera
c1_mixta|Si fuera más organizado, no ___ el vuelo ayer.|habría perdido|perdería|perdiera
c1_mixta|Si hubieras aprendido portugués, ahora ___ trabajar en Brasil.|podrías|habrías podido|pudieras
c1_mixta|Si no tuviera miedo a volar, ya ___ a Europa hace años.|habría ido|iría|fuera
c1_mixta|Si hubiéramos reservado antes, ahora ___ en un hotel mejor.|estaríamos|habríamos estado|estuviéramos
c1_mixta|Si hablara inglés, ___ el tour en Nueva York el año pasado.|habría disfrutado más|disfrutaría más|disfrutara más
c1_mixta|Si no me hubiera quemado ayer, hoy ___ ir a la playa.|podría|habría podido|pudiera
c1_mixta|Si fueras más paciente, no ___ con el taxista anoche.|habrías discutido|discutirías|discutieras
c1_mixta|Si hubiera dormido en el avión, ahora no ___ tan cansada.|estaría|habría estado|estuviera
c1_ojala|Mañana vamos a la playa. ¡Ojalá ___ sol!|haga|hiciera|hace
c1_ojala|El vuelo se canceló. ¡Ojalá ___ tomado el anterior!|hubiéramos|hayamos|habíamos
c1_ojala|Vivo lejos del mar. ¡Ojalá ___ en la costa!|viviera|viva|vivo
c1_ojala|¡Ojalá ___ hotel cuando lleguemos!|encontremos|hubiéramos encontrado|encontramos
c1_ojala|Me quemé en la playa. ¡Ojalá me ___ puesto protector!|hubiera|haya|había
c1_ojala|No tengo vacaciones este año. ¡Ojalá ___ más días libres!|tuviera|tenga|tengo
c1_ojala|¡Ojalá el tren ___ a tiempo mañana!|llegue|hubiera llegado|llega
c1_ojala|No fui al concierto en Lima. ¡Ojalá ___ ido!|hubiera|haya|habría
c1_ojala|No hablo portugués. ¡Ojalá lo ___!|hablara|hable|hablo
c1_ojala|¡Ojalá te ___ muy bien en tu viaje!|vaya|fuera|va
c1_como_si|Habla de París como si ___ vivido allí.|hubiera|había|haya
c1_como_si|Camina por la ciudad como si la ___ de toda la vida.|conociera|conocía|conozca
c1_como_si|Hizo la maleta como si ___ a irse un año.|fuera|iba|vaya
c1_como_si|El guía habla como si ___ historiador.|fuera|es|sea
c1_como_si|Llovía como si nunca ___ a parar.|fuera|iba|vaya
c1_como_si|Gasta en sus viajes como si ___ millonario.|fuera|es|sea
c1_como_si|Nos recibieron como si ___ de la familia.|fuéramos|éramos|seamos
c1_como_si|Se comportó como si nunca ___ un avión.|hubiera visto|había visto|haya visto
c1_como_si|Me miró como si no me ___.|reconociera|reconocía|reconozca
c1_como_si|Duerme en el autobús como si ___ en su cama.|estuviera|estaba|esté
c1_concesivas|Por mucho que ___, no veremos todo en un día.|corramos|corremos|correr
c1_concesivas|Por más que ___, no encontrarás un hotel más barato.|busques|buscas|buscar
c1_concesivas|Por mucho que me ___, no subo a esa montaña rusa.|insistas|insistes|insistir
c1_concesivas|Por más que ___ el mapa, nos vamos a perder.|miremos|miramos|mirar
c1_concesivas|Aun cuando ___ dinero, no viajaría en crucero.|tuviera|tenía|tener
c1_concesivas|Por mucho que ___ la maleta, no te cabrá todo.|aprietes|aprietas|apretar
c1_concesivas|Por más que ___ temprano, habrá cola en el museo.|lleguemos|llegamos|llegar
c1_concesivas|Por mucho que ___, el vuelo no saldrá antes.|protesten|protestan|protestar
c1_concesivas|Aun cuando ___ mal tiempo, haremos la excursión.|haga|hace|hacer
c1_concesivas|Por mucho que ___ viajado, siempre hay lugares nuevos.|hayas|has|haber
c1_condicion_alt|Puedes usar la piscina siempre que ___ antes de las diez.|salgas|sales|saldrás
c1_condicion_alt|Iremos a la playa a no ser que ___.|llueva|llueve|lloverá
c1_condicion_alt|En caso de que ___ tu maleta, avisa a la aerolínea.|pierdas|pierdes|perderás
c1_condicion_alt|Te presto mi carro con tal de que lo ___ con cuidado.|manejes|manejas|manejarás
c1_condicion_alt|No te dejarán subir al avión a menos que ___ tu documento.|muestres|muestras|mostrarás
c1_condicion_alt|Podemos quedarnos un día más siempre que el hotel ___ habitación.|tenga|tiene|tendría
c1_condicion_alt|En caso de que el vuelo se ___, nos darán hotel.|retrase|retrasa|retrasará
c1_condicion_alt|Haremos la excursión con tal de que ___ suficientes personas.|haya|hay|habrá
c1_condicion_alt|No salgas del hotel de noche a no ser que ___ acompañada.|vayas|vas|irás
c1_condicion_alt|Los niños entran gratis siempre que ___ menos de seis años.|tengan|tienen|tendrán
c1_se_involuntario|___ el pasaporte en el taxi.|Se me olvidó|Se me olvidaron|Se olvidó
c1_se_involuntario|A Juan ___ las llaves del hotel.|se le perdieron|se le perdió|se perdieron
c1_se_involuntario|A nosotros ___ el último autobús.|se nos fue|se nos fueron|se fue
c1_se_involuntario|___ la batería del celular en plena excursión.|Se me acabó|Se me acabaron|Se acabó a mí
c1_se_involuntario|A la turista ___ la cámara al agua.|se le cayó|se le cayeron|se cayó
c1_se_involuntario|¿A ti ___ los boletos?|se te olvidaron|se te olvidó|te olvidaron se
c1_se_involuntario|A los niños ___ los helados por el calor.|se les derritieron|se les derritió|se derritieron
c1_se_involuntario|___ las gafas de sol en la playa.|Se me quedaron|Se me quedó|Me quedaron se
c1_se_involuntario|Al guía ___ una idea para cambiar la ruta.|se le ocurrió|se le ocurrieron|se ocurrió
c1_se_involuntario|___ la maleta al bajar del autobús.|Se me abrió|Se me abrieron|Me abrió se
c1_lo_adj|No te imaginas ___ bonita que es Cartagena.|lo|qué|tan
c1_lo_adj|Me sorprendió ___ barato que era todo.|lo|qué|muy
c1_lo_adj|Nadie sabe ___ cansado que es un viaje de veinte horas.|lo|qué|tan
c1_lo_adj|Fíjate en ___ limpia que está la playa.|lo|qué|muy
c1_lo_adj|Ya verás ___ amables que son en este pueblo.|lo|qué|tan
c1_lo_adj|No me di cuenta de ___ lejos que estaba el hotel.|lo|qué|muy
c1_lo_adj|Todos hablan de ___ rica que es la comida peruana.|lo|qué|tan
c1_lo_adj|Me encanta ___ tranquilo que es este lugar.|lo|qué|muy
c1_lo_adj|No sabes ___ alto que está el Aconcagua.|lo|qué|tan
c1_lo_adj|Con ___ caros que están los vuelos, iremos en autobús.|lo|qué|muy
c1_verbos_cambio|Al ver el precio del hotel, ___ pálido.|se puso|se volvió|se hizo
c1_verbos_cambio|El pequeño pueblo ___ un destino turístico famoso.|se convirtió en|se puso|se volvió en
c1_verbos_cambio|Con el viaje, mi hermano ___ más independiente.|se volvió|se puso|se quedó
c1_verbos_cambio|Nos ___ sin dinero en mitad del viaje.|quedamos|pusimos|hicimos
c1_verbos_cambio|Cuando el avión se movió, ___ muy nerviosa.|se puso|se hizo|se convirtió
c1_verbos_cambio|Después de vivir diez años en México, ___ mexicano.|se hizo|se puso|se quedó
c1_verbos_cambio|Al ver la vista desde la montaña, todos ___ sin palabras.|se quedaron|se pusieron|se hicieron
c1_verbos_cambio|Con tanto turismo, la ciudad ___ muy cara.|se ha vuelto|se ha puesto|se ha quedado
c1_verbos_cambio|Su blog de viajes ___ su principal fuente de ingresos.|se convirtió en|se hizo en|se puso
c1_verbos_cambio|Con el sol, ___ rojo como un tomate.|se puso|se hizo|se volvió en
c1_inf_compuesto|Después de ___ todo el día, cenamos en el hotel.|haber caminado|caminar ya|haber caminando
c1_inf_compuesto|Le agradezco ___ el viaje tan bien.|haber organizado|organizar ya|haber organizando
c1_inf_compuesto|Me arrepiento de no ___ más fotos.|haber tomado|tomar ya|haber tomando
c1_inf_compuesto|Tras ___ diez países, volvió a casa.|haber recorrido|recorrer ya|haber recorriendo
c1_inf_compuesto|Siento no ___ a despedirte al aeropuerto.|haber ido|ir ya|haber yendo
c1_inf_compuesto|Gracias por ___ tan buenos anfitriones.|haber sido|ser ya|haber siendo
c1_inf_compuesto|Estoy feliz de ___ esta aventura contigo.|haber vivido|vivir ya|haber viviendo
c1_inf_compuesto|Después de ___ el contrato del alquiler, recibimos las llaves.|haber firmado|firmar ya|haber firmando
c1_inf_compuesto|Lo multaron por ___ en una zona prohibida.|haber estacionado|estacionar ya|haber estacionando
c1_inf_compuesto|Está orgullosa de ___ sola por Sudamérica.|haber viajado|viajar ya|haber viajando
# ── C2 ──
c2_de_infinitivo|___, no habríamos ido en agosto.|De haberlo sabido|De lo haber sabido|De haber sabiéndolo
c2_de_infinitivo|___ con anticipación, habríamos pagado menos.|De haberlos comprado|De los haber comprado|De haber comprándolos
c2_de_infinitivo|___ ahora, llegaremos antes de la noche.|De irnos|De nos ir|De yéndonos
c2_de_infinitivo|___, te habría llevado al aeropuerto.|De habérmelo pedido|De me lo haber pedido|De haber pidiéndomelo
c2_de_infinitivo|___ el pronóstico, no habrían ido a la montaña.|De haberlo leído|De lo haber leído|De haber leyéndolo
c2_de_infinitivo|___ esa ruta, nos perderemos.|De tomarla|De la tomar|De tomándola
c2_de_infinitivo|___ de vacaciones, iré a Chile.|De irme|De me ir|De yéndome
c2_de_infinitivo|___ el seguro, no habríamos pagado el hospital.|De haberlo contratado|De lo haber contratado|De haber contratándolo
c2_de_infinitivo|___ a tiempo, habríamos visto el atardecer.|De habernos apurado|De nos haber apurado|De haber apurándonos
c2_de_infinitivo|___ bien, el viaje será inolvidable.|De organizarlo|De lo organizar|De organizándolo
c2_reduplicadas|___, mañana subimos al volcán.|Llueva o no llueva|Llueve o no llueve|Llueva o no llueve
c2_reduplicadas|___, yo me quedo en este hotel.|Cueste lo que cueste|Cuesta lo que cuesta|Cueste lo que cuesta
c2_reduplicadas|___, siempre llegamos tarde a la estación.|Hagamos lo que hagamos|Hacemos lo que hacemos|Hagamos lo que hacemos
c2_reduplicadas|___, el viaje será una aventura.|Pase lo que pase|Pasa lo que pasa|Pase lo que pasa
c2_reduplicadas|___, tendrás que mostrar el pasaporte.|Vayas adonde vayas|Vas adonde vas|Vayas adonde vas
c2_reduplicadas|___ el hotel, lo importante es la compañía.|Sea como sea|Es como es|Sea como es
c2_reduplicadas|___ la temporada, esa playa siempre está llena.|Sea cual sea|Es cual es|Sea cual es
c2_reduplicadas|___, no subo a ese barco.|Digan lo que digan|Dicen lo que dicen|Digan lo que dicen
c2_reduplicadas|___, llámame cuando llegues.|Llegues cuando llegues|Llegas cuando llegas|Llegues cuando llegas
c2_reduplicadas|___, vamos a disfrutar del viaje.|Quieras o no|Quieres o no|Quieras o no quieres
c2_por_adj_que|Por muy barato que ___, ese hotel no me convence.|sea|es|ser
c2_por_adj_que|Por lejos que ___, vale la pena visitar ese pueblo.|esté|está|estar
c2_por_adj_que|Por temprano que ___, siempre hay turistas en la plaza.|llegues|llegas|llegar
c2_por_adj_que|Por bonito que ___ el paisaje, hace demasiado frío.|sea|es|ser
c2_por_adj_que|Por muy cansados que ___, tenemos que caminar hasta el refugio.|estemos|estamos|estar
c2_por_adj_que|Por rápido que ___, no llegarás al último tren.|corras|corres|correr
c2_por_adj_que|Por mucho que ___ el vuelo, no voy a cancelar el viaje.|cueste|cuesta|costar
c2_por_adj_que|Por pequeña que ___ la isla, tiene playas increíbles.|sea|es|ser
c2_por_adj_que|Por bien que ___ el español, siempre aprendes palabras nuevas viajando.|hables|hablas|hablar
c2_por_adj_que|Por muy segura que ___ la zona, ten cuidado de noche.|parezca|parece|parecer
c2_ni_que|¿Tres maletas para un fin de semana? ¡Ni que te ___ a mudar!|fueras|vas|vayas
c2_ni_que|¡Qué susto tienes! ¡Ni que ___ un tiburón!|hubieras visto|habías visto|hayas visto
c2_ni_que|No para de hablar de su viaje. ¡Ni que ___ a la Luna!|hubiera ido|había ido|haya ido
c2_ni_que|¿Por qué gastas tanto? ¡Ni que ___ millonario!|fueras|eres|seas
c2_ni_que|¡Cuánta comida! ¡Ni que ___ veinte personas!|fuéramos|somos|seamos
c2_ni_que|Se queja del hotel. ¡Ni que ___ un palacio en su casa!|tuviera|tiene|tenga
c2_ni_que|¿Por qué tanta prisa? ¡Ni que el avión ___ sin nosotros!|fuera a salir|va a salir|vaya a salir
c2_ni_que|Habla como un experto. ¡Ni que ___ guía turístico!|fuera|es|sea
c2_ni_que|¡Qué pálida estás! ¡Ni que ___ un fantasma en el castillo!|hubieras visto|habías visto|hayas visto
c2_ni_que|¿Tanto miedo al avión? ¡Ni que ___ la primera vez!|fuera|es|sea
c2_conectores|El hotel era caro; ___, la ubicación era excelente.|no obstante|dado que|a fin de que
c2_conectores|Se cerró el aeropuerto por la nieve; ___, se cancelaron todos los vuelos.|por consiguiente|si bien|a fin de que
c2_conectores|___ el viaje fue largo, mereció la pena.|Si bien|Por ende|A fin de que
c2_conectores|Le enviamos el itinerario ___ pueda organizarse.|a fin de que|si bien|dado que
c2_conectores|Podrá cambiar la fecha del vuelo ___ avise con 48 horas.|siempre y cuando|si bien|no obstante
c2_conectores|___ es temporada alta, conviene reservar con antelación.|Dado que|No obstante|A fin de que
c2_conectores|___ la lluvia, la excursión se realizó.|Pese a|Si bien|Dado que
c2_conectores|La carretera estaba bloqueada; ___, tomamos otra ruta.|por ende|si bien|pese a
c2_conectores|___ no había vuelos, viajamos en autobús.|Puesto que|No obstante|A fin de que
c2_conectores|El tren se retrasó ___ una avería técnica.|debido a|puesto que|si bien
c2_cuanto_mas|Cuanto más ___, más ganas tendrás de seguir viajando.|viajes|viajas|viajarás
c2_cuanto_mas|Cuanto antes ___ los boletos, más baratos serán.|compres|compras|comprarás
c2_cuanto_mas|Cuanto más ___ en esta ciudad, más me gusta.|vivo|viva|viviré
c2_cuanto_mas|Cuanto menos equipaje ___, más cómodo será el viaje.|lleves|llevas|llevarás
c2_cuanto_mas|Cuanto más al sur ___, más frío hará.|vayamos|vamos|iremos
c2_cuanto_mas|Cuanto más ___ el avión, más se me tapan los oídos.|sube|suba|subirá
c2_cuanto_mas|Cuantas más ciudades ___ en este viaje, más cansados volveremos.|visitemos|visitamos|visitaremos
c2_cuanto_mas|Cuanto más ___ sobre un lugar antes de ir, más lo disfrutarás.|leas|lees|leerás
c2_cuanto_mas|Cuanto más ___ en temporada alta, más gente encuentro.|viajo|viaje|viajaré
c2_cuanto_mas|Cuanto antes ___, antes llegaremos a la playa.|salgamos|salimos|saldremos
c2_dequeismo|Creo ___ el vuelo sale a las nueve.|que|de que|en que
c2_dequeismo|Estoy seguro ___ te encantará Cartagena.|de que|que|en que
c2_dequeismo|Me di cuenta ___ había olvidado el pasaporte.|de que|que|a que
c2_dequeismo|El guía insistió ___ lleváramos agua.|en que|de que|que
c2_dequeismo|Me alegro ___ hayas disfrutado el viaje.|de que|que|en que
c2_dequeismo|Pienso ___ deberíamos alquilar un carro.|que|de que|en que
c2_dequeismo|Nos dijeron ___ la playa estaba cerrada.|que|de que|en que
c2_dequeismo|El retraso se debe ___ hubo una tormenta.|a que|de que|que
c2_dequeismo|Confío ___ todo saldrá bien en el viaje.|en que|de que|que
c2_dequeismo|Me parece ___ el hotel está muy lejos.|que|de que|a que
c2_haber|El verano pasado ___ muchos turistas en la isla.|hubo|hubieron|habían
c2_haber|En el aeropuerto ___ más de cien personas esperando.|había|habían|hubieron
c2_haber|Mañana ___ huelga de transporte.|habrá|habrán|hubieron
c2_haber|Esta semana ___ varios vuelos cancelados.|ha habido|han habido|habían
c2_haber|En la playa ___ muchas sombrillas de colores.|había|habían|hubieron
c2_haber|Si reservaras ahora, ___ más opciones.|habría|habrían|habrán
c2_haber|En el festival ___ miles de visitantes.|habrá|habrán|hubieron
c2_haber|Ayer ___ problemas con los trenes todo el día.|hubo|hubieron|habían
c2_haber|En temporada alta ___ demasiada gente en el museo.|puede haber|pueden haber|habrán
c2_haber|En el hostal ___ dos camas libres.|hay|habían|hubieron
c2_quien|Quien ___ hacer la excursión, que se inscriba en recepción.|quiera|quiere|querrá
c2_quien|El que ___ tarde al autobús se quedará en el hotel.|llegue|llega|llegará
c2_quien|Cualquiera que ___ Machu Picchu entenderá por qué es famoso.|visite|visita|visitará
c2_quien|Los que ___ sus boletos en línea tendrán descuento.|compren|compran|comprarán
c2_quien|Quienes ___ alergias, deben avisar al guía.|tengan|tienen|tendrán
c2_quien|La que ___ la mejor foto del viaje ganará un premio.|tome|toma|tomará
c2_quien|Quien ___ sin pasaporte no podrá embarcar.|viaje|viaja|viajará
c2_quien|Ayudaremos a quien ___ problemas con su reserva.|tenga|tiene|tendrá
c2_quien|El que ___ la ruta, que guíe al grupo.|conozca|conoce|conocerá
c2_quien|Cualquiera que ___ en esa playa quedará encantado.|se bañe|se baña|se bañará
c2_sino|No vamos a Lima, ___ a Cusco.|sino|sino que|si no
c2_sino|No tomamos el tren, ___ alquilamos un carro.|sino que|sino|si no
c2_sino|___ reservas hoy, no encontrarás hotel.|Si no|Sino|Sino que
c2_sino|El hotel no es lujoso, ___ es muy cómodo.|pero|sino|sino que
c2_sino|No quiero playa, ___ montaña.|sino|sino que|pero
c2_sino|No solo visitamos Chile, ___ también Argentina.|sino|sino que|si no
c2_sino|No se perdió, ___ decidió tomar otra ruta.|sino que|sino|si no
c2_sino|Lleva abrigo; ___, pasarás frío en la montaña.|si no|sino|sino que
c2_sino|El vuelo no sale a las ocho, ___ a las diez.|sino|si no|pero
c2_sino|No nos quedamos en un hotel, ___ acampamos en la playa.|sino que|sino|si no
`;

const reading = `
R1|Cartel en el aeropuerto: "Pasajeros del vuelo 245 a Santiago: embarque por la puerta 12." ¿Por dónde embarcan los pasajeros a Santiago?|Por la puerta 12|Por la puerta 245|Por cualquier puerta|El cartel indica la puerta 12.|245 es el número del vuelo.|Se indica una puerta concreta.
R1|Aviso en el hotel: "Desayuno de 7:00 a 10:00 en el primer piso." ¿Puedes desayunar a las 10:30?|No, a esa hora ya terminó.|Sí, hasta las 11.|Sí, en la habitación.|El desayuno termina a las 10:00.|El aviso dice hasta las 10:00, no las 11.|No menciona servicio a la habitación.
R1|Cartel en la playa: "Bandera roja: prohibido bañarse." ¿Qué significa?|No se puede entrar al mar.|Se puede nadar con cuidado.|La playa está cerrada para caminar.|Con bandera roja está prohibido bañarse.|"Prohibido" no permite bañarse.|Solo se prohíbe bañarse, no caminar.
R1|Letrero en el museo: "Entrada gratuita los domingos." ¿Cuándo no se paga entrada?|Los domingos|Todos los días|Los sábados|El letrero dice que los domingos es gratis.|Solo es gratis los domingos.|No menciona los sábados.
R1|Nota en la habitación: "Por favor, cuelgue la toalla si desea reutilizarla." ¿Qué haces si quieres usar la misma toalla otra vez?|La cuelgas.|La dejas en el piso.|Pides una nueva.|La nota pide colgarla para reutilizarla.|Dejarla en el piso no indica que la reutilizas.|Pedir una nueva es lo contrario.
R1|Cartel en la estación: "Boletos solo en efectivo." ¿Cómo pagas el boleto?|Con dinero en efectivo|Con tarjeta|Por internet|"Solo en efectivo" significa con billetes o monedas.|No se acepta tarjeta.|No menciona compra en línea.
R1|Aviso en la carretera: "Gasolinera a 50 km. Próxima: 120 km." ¿Dónde está la gasolinera más cercana?|A 50 kilómetros|A 120 kilómetros|No hay gasolineras|La primera está a 50 km.|A 120 km está la siguiente.|Hay dos gasolineras indicadas.
R1|Letrero: "Zona de silencio. Hospital." ¿Qué se pide?|No hacer ruido|No estacionar|No caminar|"Zona de silencio" pide no hacer ruido.|No habla de estacionar.|Caminar está permitido.
R1|Cartel en el hostal: "Check-out hasta las 11 h. Guardamos su equipaje gratis." ¿Qué ofrece el hostal?|Guardar las maletas sin costo|Salir a las 14 h|Desayuno gratis|Dice que guarda el equipaje gratis.|El check-out es hasta las 11.|No menciona desayuno.
R1|Aviso en el autobús: "Prohibido comer y beber a bordo." ¿Qué no puedes hacer en el autobús?|Comer|Dormir|Escuchar música|El aviso prohíbe comer y beber.|Dormir no está prohibido.|No menciona la música.
R2|Mensaje: "Hola, Sofía. Llegamos el viernes a las 8 de la noche. ¿Nos puedes buscar en la terminal? Besos, Marta." ¿Qué le pide Marta a Sofía?|Que la recoja en la terminal|Que le reserve un hotel|Que viaje con ella|Pide que la busquen en la terminal.|No habla de hoteles.|No le pide viajar.
R2|Correo del hotel: "Su reserva incluye desayuno y estacionamiento. El wifi tiene un costo adicional." ¿Qué tiene que pagar aparte?|El wifi|El desayuno|El estacionamiento|El wifi tiene costo adicional.|El desayuno está incluido.|El estacionamiento está incluido.
R2|Mensaje de la aerolínea: "Su vuelo LA803 cambió de horario: nueva salida 15:40." ¿Qué cambió?|La hora de salida|El número de vuelo|El destino|Cambió el horario: sale a las 15:40.|El número sigue siendo LA803.|No menciona el destino.
R2|Postal: "¡Hola! Bariloche es precioso, pero hace muchísimo frío. Mañana vamos al lago. Un abrazo, Tomás." ¿Qué dice Tomás del clima?|Que hace mucho frío|Que hace calor|Que llueve mucho|Dice que hace muchísimo frío.|Es lo contrario.|No menciona la lluvia.
R2|Mensaje: "El tour de mañana sale a las 6 de la mañana desde la plaza. Lleven ropa cómoda y agua." ¿Qué hay que llevar?|Ropa cómoda y agua|Pasaporte y dinero|Traje de baño|El mensaje pide ropa cómoda y agua.|No pide pasaporte.|No habla de traje de baño.
R2|Correo: "Lamentamos informarle que la excursión a las islas se canceló por mal tiempo. Le devolveremos el dinero." ¿Qué pasará con el dinero?|Se lo devolverán.|Lo perderá.|Lo usarán para otra excursión.|Dicen que devolverán el dinero.|Es lo contrario.|No se ofrece otra excursión.
R2|Mensaje: "Estamos en la habitación 304. La piscina abre a las 9; te esperamos allí. — Pablo" ¿Dónde espera Pablo a su amigo?|En la piscina|En la habitación 304|En la recepción|Dice "te esperamos allí", en la piscina.|La 304 es su habitación, no el punto de encuentro.|No menciona la recepción.
R2|Nota del guía: "Hoy almorzamos en un restaurante típico. La comida está incluida, pero las bebidas no." ¿Qué deben pagar los turistas?|Las bebidas|La comida|Nada|La comida está incluida y las bebidas no.|La comida está incluida.|Las bebidas no están incluidas.
R2|Mensaje: "Perdí el autobús de las 10. Tomo el de las 12 y llego a la 1. — Ana" ¿A qué hora llega Ana?|A la 1|A las 10|A las 12|Ana dice que llega a la 1.|A las 10 salía el autobús que perdió.|A las 12 sale el siguiente.
R2|Correo: "Recuerde que para entrar a Machu Picchu necesita su pasaporte original, no una copia." ¿Qué debes llevar?|El pasaporte original|Una copia del pasaporte|Cualquier documento|Necesitas el original.|Dice expresamente que no sirve una copia.|Pide el pasaporte.
R3|"Laura planeaba ir a la playa, pero el pronóstico anunciaba una semana de lluvia. Cambió de plan y se fue a la sierra, donde hizo sol todos los días." ¿Por qué cambió Laura de destino?|Por el pronóstico de lluvia en la playa|Porque la sierra era más barata|Porque sus amigos estaban en la sierra|Cambió por el pronóstico de lluvia.|No se habla de precio.|No se mencionan amigos.
R3|"En el mercado de Otavalo, los vendedores esperan que los turistas regateen. Pagar el primer precio no es un error, pero casi siempre se puede conseguir algo mejor." ¿Qué se recomienda en el mercado?|Negociar el precio|Pagar siempre el primer precio|No comprar nada|Los vendedores esperan que se regatee.|Dice que se puede conseguir algo mejor.|No desaconseja comprar.
R3|"Mateo eligió un hostal en lugar de un hotel. Pagó la mitad y además conoció a viajeros de muchos países, con quienes recorrió la ciudad." ¿Qué ventajas tuvo el hostal para Mateo?|Fue más barato y conoció gente.|Tenía piscina y desayuno.|Era más silencioso.|Pagó la mitad y conoció viajeros.|No se mencionan piscina ni desayuno.|No se habla de silencio.
R3|"Para subir al volcán hay que salir a las cuatro de la mañana. Después de las diez, las nubes cubren la cima y no se ve nada." ¿Por qué hay que salir tan temprano?|Para ver la cima antes de que lleguen las nubes|Porque el parque cierra a las diez|Para evitar el calor|Después de las diez las nubes tapan la vista.|No se dice que el parque cierre.|No menciona el calor.
R3|"Andrea perdió su vuelo de conexión en Panamá. La aerolínea le dio una noche de hotel y un vale para cenar, y al día siguiente siguió su viaje." ¿Qué hizo la aerolínea?|Le dio hotel y comida.|Le devolvió el dinero.|La envió en otro avión esa misma noche.|Le dio hotel y un vale para cenar.|No se habla de reembolso.|Siguió viaje al día siguiente.
R3|"Muchos turistas visitan solo la capital, pero el verdadero encanto del país está en sus pueblos pequeños, donde la vida es más lenta y la gente conversa con los visitantes." ¿Qué recomienda el texto?|Visitar los pueblos pequeños|Quedarse solo en la capital|Evitar hablar con la gente|Dice que el encanto está en los pueblos.|Critica visitar solo la capital.|Destaca que la gente conversa.
R3|"El parque nacional limita el número de visitantes por día. Por eso, quien no reserva con semanas de anticipación muchas veces no puede entrar." ¿Por qué es importante reservar con tiempo?|Porque hay un límite diario de visitantes|Porque la entrada es más barata|Porque el parque cierra pronto|El límite diario hace que sin reserva no se pueda entrar.|No habla de precio.|No dice que cierre pronto.
R3|"En el viaje en tren por la sierra, Javier se mareó por la altura. El guía le dio un té de coca y después de una hora se sintió mejor." ¿Qué le pasó a Javier?|Se sintió mal por la altura y luego mejoró.|Perdió el tren.|Se enfermó por la comida.|Se mareó por la altura y mejoró con el té.|No perdió el tren.|La causa fue la altura, no la comida.
R3|"El hotel tenía buenas fotos en internet, pero al llegar descubrimos que la 'vista al mar' era una pequeña ventana desde donde apenas se veía el agua." ¿Qué decepcionó a los viajeros?|La vista al mar no era como en las fotos.|El hotel estaba cerrado.|La habitación era muy cara.|La vista al mar era casi inexistente.|El hotel no estaba cerrado.|No se menciona el precio.
R3|"Viajar en temporada baja tiene ventajas: hay menos gente y los precios bajan. La desventaja es que algunos restaurantes y excursiones no funcionan." ¿Cuál es la desventaja de la temporada baja?|Algunos servicios están cerrados.|Hay demasiada gente.|Los precios suben.|Algunos restaurantes y excursiones no funcionan.|Hay menos gente.|Los precios bajan.
R4|"El turismo masivo ha transformado algunas ciudades: los alquileres turísticos suben los precios y los vecinos se mudan a las afueras. Algunos gobiernos ya limitan este tipo de alquiler." ¿Qué problema describe el texto?|Los vecinos son desplazados por el turismo.|Faltan turistas en las ciudades.|Los hoteles son muy baratos.|Los precios suben y los vecinos se van.|Es lo contrario: hay demasiados.|No dice que los hoteles sean baratos.
R4|"El ecoturismo promete viajar sin dañar la naturaleza, pero no todo lo que se anuncia como 'eco' lo es. Un verdadero proyecto ecoturístico beneficia a la comunidad local y protege el ambiente." Según el texto, ¿qué caracteriza al verdadero ecoturismo?|Ayuda a la comunidad y protege el ambiente.|Lleva la palabra "eco" en el nombre.|Es más barato que el turismo normal.|Define el ecoturismo verdadero por esos dos beneficios.|Advierte que el nombre no garantiza nada.|No se habla de precio.
R4|"Los viajeros de hoy confían más en las opiniones de otros usuarios que en la publicidad. Sin embargo, muchas reseñas son falsas o pagadas, y conviene leer varias antes de decidir." ¿Qué aconseja el texto?|Leer varias opiniones antes de elegir|Confiar solo en la publicidad|No leer opiniones|Aconseja leer varias reseñas.|Dice que confían menos en la publicidad.|No desaconseja leerlas.
R4|"Las aerolíneas de bajo costo hicieron que volar fuera accesible para más personas. A cambio, cobran por casi todo: la maleta, el asiento y hasta el agua." ¿Qué contrapartida tienen las aerolíneas de bajo costo?|Cobran extra por muchos servicios.|Sus vuelos son más largos.|Solo vuelan a pocos destinos.|Cobran por maleta, asiento, agua.|No se habla de duración.|No se habla de destinos.
R4|"En muchos destinos de playa, el plástico de un solo uso está prohibido. Al principio hubo quejas de los comerciantes, pero hoy las playas están más limpias y atraen a más visitantes." ¿Cuál fue el resultado de la prohibición?|Playas más limpias y más turistas|Menos turistas|Más plástico en las playas|Hoy hay playas más limpias y más visitantes.|Atraen a más visitantes, no menos.|Es lo contrario.
R4|"Viajar solo ya no es algo raro. Cada vez más personas eligen hacerlo para tener libertad total, aunque reconocen que a veces se sienten solas y que algunos servicios son más caros para una persona." ¿Qué desventaja de viajar solo menciona el texto?|Algunos servicios cuestan más para una persona.|No hay libertad.|Es peligroso en todos los países.|Menciona la soledad y el costo mayor.|Precisamente se elige por libertad.|No dice que sea peligroso en todas partes.
R4|"Las comunidades indígenas de algunos países ofrecen turismo comunitario: los visitantes duermen en sus casas y participan en sus actividades. Los ingresos se reparten entre las familias." ¿Cómo se distribuye el dinero en el turismo comunitario?|Se reparte entre las familias.|Se lo queda una agencia.|Se lo queda el gobierno.|El texto dice que los ingresos se reparten entre las familias.|No menciona agencias.|No menciona al gobierno.
R4|"Durante la pandemia, muchos descubrieron el turismo cercano: lugares a pocas horas de casa que nunca habían visitado. Algunos expertos creen que esta tendencia continuará por razones económicas y ambientales." ¿Por qué podría continuar el turismo cercano?|Por razones económicas y ambientales|Porque los vuelos están prohibidos|Porque los lugares lejanos cerraron|Los expertos dan esas dos razones.|No dice que los vuelos estén prohibidos.|No dice que cerraran.
R4|"El 'turismo de selfie' preocupa a los parques naturales: algunos visitantes se acercan a los animales o se ponen en peligro para conseguir la foto perfecta." ¿Qué preocupa a los parques?|Conductas peligrosas por las fotos|La falta de visitantes|Las cámaras prohibidas|Se acercan a animales o se arriesgan por la foto.|No hay falta de visitantes.|No habla de cámaras prohibidas.
R4|"Aprender algunas frases del idioma local cambia la experiencia de viaje. Aunque muchos hablen inglés, un simple 'gracias' en la lengua del lugar abre puertas y genera simpatía." ¿Qué idea defiende el texto?|Aprender frases locales mejora el viaje.|Basta con hablar inglés.|Hay que hablar el idioma con fluidez.|Dice que unas frases cambian la experiencia.|Reconoce el inglés pero valora el idioma local.|Habla de frases simples, no de fluidez.
R5|"Se critica a los turistas que solo buscan la foto para redes sociales. Pero quizás el problema no sea la foto en sí, sino viajar sin curiosidad: visitar un lugar sin preguntar nada sobre él." ¿Qué critica realmente el autor?|Viajar sin interés por conocer el lugar|Sacar fotos|Usar redes sociales|Dice que el problema es la falta de curiosidad.|Dice que la foto no es el problema.|No critica las redes en sí.
R5|"Prohibir los cruceros en una ciudad histórica reduce la contaminación y el turismo masivo, pero también los ingresos de muchos pequeños comerciantes. Cualquier decisión debe considerar a ambos grupos." ¿Cuál es la postura del autor?|Hay que equilibrar ambiente e ingresos locales.|Hay que prohibir todos los cruceros.|Los comerciantes no importan.|Pide considerar a ambos grupos.|No defiende una prohibición total.|Dice que sus ingresos también cuentan.
R5|"Muchos dicen que viajar 'abre la mente'. Sin embargo, quien viaja encerrado en hoteles de lujo y solo habla con otros turistas puede volver con los mismos prejuicios con que se fue." ¿Qué sugiere el autor?|Viajar no basta; importa cómo se viaja.|Viajar siempre abre la mente.|Los hoteles de lujo son malos.|Dice que según cómo se viaje, los prejuicios siguen.|Es la idea que matiza.|No critica el lujo en sí, sino el aislamiento.
R5|"Las tasas turísticas suelen generar quejas. No obstante, si el dinero se usa de forma transparente para mantener calles, museos y playas, el visitante paga por algo que disfruta directamente." ¿Cuándo considera el autor justa la tasa?|Cuando se usa de forma transparente en el lugar|Siempre, sin condiciones|Nunca|La justifica si el uso es transparente y local.|Pone una condición.|No la rechaza.
R5|"Volar contamina, pero renunciar a los viajes largos no es realista para muchos. Una alternativa razonable es viajar menos veces y quedarse más tiempo en cada lugar." ¿Qué propone el autor?|Hacer menos viajes pero más largos|Dejar de viajar en avión|Viajar más seguido|Propone viajar menos veces y quedarse más.|Dice que renunciar no es realista.|Es lo contrario.
R5|"Las guías de viaje recomiendan los mismos diez lugares a millones de personas. Paradójicamente, esos lugares 'imprescindibles' se vuelven los menos auténticos precisamente por estar llenos de turistas." ¿Qué paradoja señala el autor?|Lo recomendado pierde autenticidad por la multitud.|Las guías siempre se equivocan.|Los lugares auténticos son caros.|La fama de los lugares los llena y les quita autenticidad.|No dice que siempre se equivoquen.|No habla de precios.
R5|"El turista que regatea con un artesano por un dólar quizás no piense que, para él, es poco dinero, pero para el vendedor puede ser la diferencia de su día." ¿Qué invita a pensar el autor?|En el impacto de pequeñas cantidades para los vendedores|En que no se debe comprar artesanía|En que los artesanos cobran demasiado|Pide considerar lo que significa ese dólar para el vendedor.|No desaconseja comprar.|No acusa a los artesanos.
R5|"Viajar con niños pequeños parece complicado, y lo es. Pero los niños ven detalles que los adultos ignoran, y obligan a viajar más despacio, lo que a veces es la mejor manera de conocer un lugar." ¿Qué ventaja ve el autor en viajar con niños?|Obligan a viajar más despacio y a observar.|Es más barato.|Es más fácil.|Destaca la lentitud y la mirada de los niños.|No habla de costo.|Admite que es complicado.
R5|"Las aplicaciones de mapas nos impiden perdernos, y eso tiene un precio: muchas de las mejores experiencias de viaje empiezan justamente cuando uno se pierde y tiene que preguntar." ¿Qué sostiene el autor?|Perderse puede llevar a buenas experiencias.|Hay que prohibir las aplicaciones.|Los mapas en papel son mejores.|Dice que perderse genera buenas experiencias.|No propone prohibirlas.|No compara con mapas de papel.
R5|"El 'turismo de última oportunidad' lleva a miles de personas a ver glaciares o arrecifes antes de que desaparezcan. La ironía es que esos mismos viajes aceleran el daño que se quiere presenciar." ¿Cuál es la ironía?|El viaje para ver un lugar amenazado contribuye a dañarlo.|Los glaciares están creciendo.|Esos viajes son muy baratos.|Los viajes aceleran el daño que se quiere ver.|Desaparecen, no crecen.|No habla de precios.
`;

export const VIAJES: ThemeBank = {
  id: 'viajes',
  title: 'Viagens e turismo',
  subtitle: 'Aeroporto, hotel, passeios e imprevistos',
  icon: 'airplane-outline',
  grammar,
  reading,
};
