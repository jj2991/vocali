/**
 * Tema: Cocina latinoamericana y del mundo (español de América Latina). Una pregunta por línea.
 * Gramática: patrón|frase con ___|correcta|incorrecta1|incorrecta2[|nota en español]
 * Lectura:   R1..R5|texto y pregunta|correcta|incorrecta1|incorrecta2|por qué la correcta|por qué incorrecta1|por qué incorrecta2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_ser_estar|La sopa ___ muy caliente.|está|es|están
a1_ser_estar|El ceviche ___ un plato peruano.|es|está|son
a1_ser_estar|Yo ___ cocinero en un restaurante.|soy|estoy|es
a1_ser_estar|Los tacos ___ en la mesa.|están|son|está
a1_ser_estar|Las arepas ___ de maíz.|son|están|es
a1_ser_estar|La cocina ___ sucia después de la fiesta.|está|es|están
a1_ser_estar|Nosotros ___ vegetarianos.|somos|estamos|son
a1_ser_estar|¿Dónde ___ el azúcar?|está|es|están
a1_ser_estar|El restaurante ___ de una familia argentina.|es|está|son
a1_presente|Mi abuela ___ empanadas todos los domingos.|prepara|preparar|preparo
a1_presente|Nosotros ___ a las dos.|almorzamos|almorzar|almuerzan
a1_presente|¿Tú ___ carne?|comes|comer|come
a1_presente|Los niños ___ jugo de naranja.|toman|tomar|toma
a1_presente|Yo ___ el arroz con un poco de sal.|cocino|cocinar|cocina
a1_presente|Mi papá ___ el pan en la panadería.|compra|comprar|compro
a1_presente|Ustedes ___ muy bien, ¿quién les enseñó?|cocinan|cocinar|cocinamos
a1_presente|Ana ___ en un café del centro.|desayuna|desayunar|desayuno
a1_presente|Yo ___ la mesa antes de cenar.|limpio|limpiar|limpia
a1_irregulares|Yo ___ hambre.|tengo|teno|tiene
a1_irregulares|Yo ___ la comida para toda la familia.|hago|hazo|hace
a1_irregulares|Yo ___ la mesa antes de comer.|pongo|pono|pone
a1_irregulares|Yo no ___ cocinar arroz.|sé|sabo|sabe
a1_irregulares|Yo ___ al mercado los sábados.|voy|vo|va
a1_irregulares|¿___ más café, señora?|Quiere|Quere|Quiero
a1_irregulares|Nosotros no ___ comer picante.|podemos|puedemos|pueden
a1_irregulares|Yo ___ la comida en el microondas.|caliento|calento|calienta
a1_irregulares|¿A qué hora ___ la cena?|sirves|serves|sirvo
a1_articulo|Quiero ___ café con leche.|un|una|unos
a1_articulo|___ sopa está muy rica.|La|El|Las
a1_articulo|Necesito ___ huevos para el pastel.|unos|unas|un
a1_articulo|___ tortillas están calientes.|Las|Los|La
a1_articulo|¿Me pasas ___ sal, por favor?|la|el|las
a1_articulo|___ pan de esta panadería es excelente.|El|La|Los
a1_articulo|Compré ___ manzanas en el mercado.|unas|unos|una
a1_articulo|Tengo ___ receta muy fácil.|una|un|la
a1_articulo|___ agua de coco es muy refrescante.|El|La|Los
a1_concordancia|La comida mexicana es ___.|picante|picanta|picantes
a1_concordancia|Las fresas están muy ___.|dulces|dulce|dulcas
a1_concordancia|El café está ___.|frío|fría|fríos
a1_concordancia|Es una receta muy ___.|sencilla|sencillo|sencillas
a1_concordancia|Los frijoles están ___.|ricos|ricas|rico
a1_concordancia|La carne está ___.|cruda|crudo|crudas
a1_concordancia|Son unos platos muy ___.|típicos|típicas|típico
a1_concordancia|Las papas fritas están ___.|saladas|salados|salada
a1_concordancia|El postre es muy ___.|famoso|famosa|famosos
a1_hay|En la refrigeradora ___ leche.|hay|está|es
a1_hay|La leche ___ en la refrigeradora.|está|hay|es
a1_hay|¿___ un supermercado cerca?|Hay|Está|Es
a1_hay|Los platos ___ en el armario.|están|hay|son
a1_hay|En este restaurante ___ comida vegetariana.|hay|está|es
a1_hay|¿Dónde ___ el abrelatas?|está|hay|es
a1_hay|No ___ pan para el desayuno.|hay|está|es
a1_hay|Las especias ___ al lado de la estufa.|están|hay|son
a1_hay|En el mercado ___ muchas frutas tropicales.|hay|están|son
a1_gustar|A mí ___ el chocolate.|me gusta|me gustan|yo gusto
a1_gustar|A mis hijos ___ las hamburguesas.|les gustan|les gusta|le gustan
a1_gustar|¿A ti ___ la comida picante?|te gusta|te gustan|me gusta
a1_gustar|A nosotros ___ los tamales.|nos encantan|nos encanta|les encantan
a1_gustar|A mi papá no ___ el pescado.|le gusta|le gustan|les gusta
a1_gustar|¿A ustedes ___ cocinar?|les gusta|les gustan|le gustan
a1_gustar|A mí no ___ las cebollas.|me gustan|me gusta|yo gusto
a1_gustar|A Lucía ___ los postres.|le encantan|le encanta|les encantan
a1_gustar|¿A usted ___ el café sin azúcar?|le gusta|le gustan|te gusta
a1_reflexivos|Yo ___ las manos antes de cocinar.|me lavo|lavo|se lavo
a1_reflexivos|Mi mamá ___ en la cocina con la radio.|se divierte|divierte|se divierto
a1_reflexivos|¿Tú ___ nervioso cuando cocinas para muchos?|te pones|pones|se pones
a1_reflexivos|Nosotros ___ a la mesa a las ocho.|nos sentamos|sentamos|se sentamos
a1_reflexivos|Los niños ___ las manos antes de comer.|se lavan|lavan|se lavamos
a1_reflexivos|Yo ___ el pelo antes de cocinar.|me recojo|recojo|se recojo
a1_reflexivos|¿Cómo ___ este plato?|se llama|llama|se llamo
a1_reflexivos|Mi hermano ___ temprano para hacer el pan.|se levanta|levanta|se levanto
a1_reflexivos|Ustedes ___ mucho en las fiestas familiares.|se divierten|divierten|se divertimos
a1_posesivos|Esta es ___ receta favorita.|mi|mis|mía
a1_posesivos|Señor, ¿este es ___ plato?|su|sus|suyo
a1_posesivos|Ana, ¿son estas ___ galletas?|tus|tu|tuyo
a1_posesivos|___ restaurante es pequeño. Mi esposo y yo lo atendemos.|Nuestro|Nuestra|Nuestros
a1_posesivos|Los cocineros guardan ___ cuchillos con cuidado.|sus|su|suyo
a1_posesivos|___ cocina es muy grande. Vivimos todos juntos.|Nuestra|Nuestro|Nuestras
a1_posesivos|Yo como con ___ abuelos los domingos.|mis|mi|mío
a1_posesivos|Pedro, ¿dónde está ___ taza?|tu|tus|tuyo
a1_posesivos|Mis vecinos me dieron ___ receta de mole.|su|sus|suyo
a1_preposiciones|Quiero un café ___ leche.|con|de|a
a1_preposiciones|Es una torta ___ chocolate.|de|con|en
a1_preposiciones|Vamos ___ mercado.|al|del|en
a1_preposiciones|Cenamos ___ las nueve.|a|en|de
a1_preposiciones|La sopa está ___ la olla.|en|a|de
a1_preposiciones|Un té ___ azúcar, por favor.|sin|de|a
a1_preposiciones|El restaurante abre ___ el mediodía.|desde|en|con
a1_preposiciones|Este queso es ___ Oaxaca.|de|a|en
a1_preposiciones|Vengo ___ supermercado con las compras.|del|al|en
a1_interrogativos|¿___ quieres comer? — Pollo con arroz.|Qué|Cuál|Quién
a1_interrogativos|¿___ cuesta el menú del día?|Cuánto|Cuántos|Cómo
a1_interrogativos|¿___ cocina hoy? — Mi abuela.|Quién|Qué|Dónde
a1_interrogativos|¿___ huevos necesitas? — Tres.|Cuántos|Cuántas|Cuánto
a1_interrogativos|¿___ está la sal?|Dónde|Cuándo|Quién
a1_interrogativos|¿___ se prepara el guacamole?|Cómo|Qué|Cuál
a1_interrogativos|¿___ no comes carne? — Porque soy vegetariana.|Por qué|Cómo|Cuándo
a1_interrogativos|¿___ es tu plato favorito?|Cuál|Qué|Cuánto
a1_interrogativos|¿___ abren la panadería? — A las seis.|Cuándo|Dónde|Cuánto
a1_muy_mucho|La comida está ___ rica.|muy|mucho|mucha
a1_muy_mucho|Comí ___.|mucho|muy|mucha
a1_muy_mucho|Este plato tiene ___ sal.|mucha|mucho|muy
a1_muy_mucho|Hay ___ restaurantes en esta calle.|muchos|muchas|muy
a1_muy_mucho|El café está ___ caliente.|muy|mucho|mucha
a1_muy_mucho|Necesito ___ tomates para la salsa.|muchos|muchas|muy
a1_muy_mucho|Mi papá cocina ___ bien.|muy|mucho|mucha
a1_muy_mucho|No tengo ___ hambre.|mucha|mucho|muy
a1_muy_mucho|Comemos ___ frutas en verano.|muchas|muchos|muy
# ── A2 ──
a2_preterito|Ayer ___ un pastel de cumpleaños.|preparé|preparo|preparó
a2_preterito|Anoche ___ en un restaurante peruano.|cenamos|cenar|cenaron
a2_preterito|El domingo mi abuela ___ tamales.|cocinó|cocina|cociné
a2_preterito|La semana pasada ___ comida para toda la familia.|compré|compro|compró
a2_preterito|¿Qué ___ en la fiesta?|comiste|comes|comió
a2_preterito|Hace dos años ___ un curso de cocina.|tomé|tomo|tomó
a2_preterito|El sábado los invitados ___ todo el asado.|terminaron|terminan|terminó
a2_preterito|Ayer ___ el arroz y se quemó.|olvidé|olvido|olvidó
a2_preterito|El mes pasado ___ a cocinar comida tailandesa.|aprendí|aprendo|aprendió
a2_pret_irregular|Ayer ___ arepas para el desayuno.|hice|hací|hago
a2_pret_irregular|Mis tíos ___ un pastel a la fiesta.|trajeron|traeron|traen
a2_pret_irregular|No ___ terminar el postre.|pude|podí|puedo
a2_pret_irregular|¿Dónde ___ la leche?|pusiste|poniste|pones
a2_pret_irregular|El cocinero nos ___ el secreto de la salsa.|dijo|deció|dice
a2_pret_irregular|Anoche ___ que lavar todos los platos.|tuve|tení|tengo
a2_pret_irregular|Mi hermana ___ a cenar con su novio.|vino|venió|viene
a2_pret_irregular|Ayer ___ en un restaurante buenísimo.|estuvimos|estimos|estamos
a2_pret_irregular|El mesero nos ___ el menú en inglés.|tradujo|tradució|traduce
a2_imperfecto|De niña, mi mamá ___ sopa todos los días.|cocinaba|cocinó|cocina
a2_imperfecto|Antes ___ más pan que ahora.|comíamos|comimos|comemos
a2_imperfecto|Mi abuelo siempre ___ café de olla.|tomaba|tomó|toma
a2_imperfecto|En el pueblo, todos ___ tortillas a mano.|hacían|hicieron|hacen
a2_imperfecto|Cuando era niño, no me ___ las verduras.|gustaban|gustaron|gustan
a2_imperfecto|El restaurante ___ en otra calle antes.|estaba|estuvo|está
a2_imperfecto|De niños, los domingos ___ con toda la familia.|comíamos|comimos|comemos
a2_imperfecto|Antes la comida ___ más barata.|era|fue|es
a2_imperfecto|Mi abuela siempre ___ la receta de memoria.|sabía|supo|sabe
a2_participio|¿Has ___ alguna vez un mole poblano en casa?|hecho|hacido|haces
a2_participio|Ya he ___ la cena.|hecho|hacido|hice
a2_participio|¿Quién ha ___ las ventanas de la cocina?|abierto|abrido|abrió
a2_participio|Nunca he ___ una receta tan larga.|visto|veído|vi
a2_participio|Se me ha ___ un plato.|roto|rompido|rompió
a2_participio|¿Dónde has ___ el azúcar?|puesto|ponido|pusiste
a2_participio|La abuela ha ___ la receta en un cuaderno.|escrito|escribido|escribió
a2_participio|El cocinero todavía no ha ___ del mercado.|vuelto|volvido|volvió
a2_participio|¿Te han ___ cómo se hace el pan?|dicho|decido|dijeron
a2_ir_a|Esta noche ___ cocinar pasta.|voy a|voy|va a
a2_ir_a|¿Qué ___ preparar para la fiesta?|vas a|vas|va a
a2_ir_a|Nosotros ___ comer en casa de mi abuela.|vamos a|vamos|van a
a2_ir_a|Mis amigos ___ traer el postre.|van a|van|vamos a
a2_ir_a|El chef ___ enseñarnos a hacer sushi.|va a|va|vas a
a2_ir_a|Mañana ___ comprar frutas en el mercado.|voy a|voy|va a
a2_ir_a|¿Ustedes ___ cenar aquí?|van a|van|vamos a
a2_ir_a|Laura ___ abrir una cafetería.|va a|va|vas a
a2_ir_a|Hoy ___ probar un plato nuevo.|vamos a|vamos|van a
a2_comparativos|La comida casera es mejor ___ la comida rápida.|que|como|de
a2_comparativos|Este restaurante es ___ que el otro.|mejor|más bueno|mayor
a2_comparativos|El café de Colombia es tan bueno ___ el de Brasil.|como|que|de
a2_comparativos|La receta lleva más ___ diez ingredientes.|de|que|como
a2_comparativos|No como ___ carne como antes.|tanta|tanto|tan
a2_comparativos|Esta salsa es ___ que la de ayer.|peor|más mala|menor
a2_comparativos|El pan de hoy está tan fresco ___ el de ayer.|como|que|de
a2_comparativos|Mi hermana ___ cocina mejor que yo.|mayor|más grande|mejor
a2_comparativos|No hay ___ restaurantes como en el centro.|tantos|tantas|tan
a2_superlativo|Es el mejor restaurante ___ la ciudad.|de|que|como
a2_superlativo|Es el plato más famoso ___ país.|del|que|como
a2_superlativo|Es la fruta más dulce ___ todas.|de|que|como
a2_superlativo|Es el chile más picante ___ mundo.|del|que|como
a2_superlativo|Mi abuela es la mejor cocinera ___ la familia.|de|que|como
a2_superlativo|Es el postre más rico ___ menú.|del|que|como
a2_superlativo|Es el mercado más grande ___ la región.|de|que|como
a2_superlativo|Diciembre es el mes más ocupado ___ año para las panaderías.|del|que|como
a2_superlativo|Es la receta más fácil ___ libro.|del|que|como
a2_pronombres|¿El pastel? ___ hice yo.|Lo|La|Le
a2_pronombres|¿La salsa? ___ preparé esta mañana.|La|Lo|Le
a2_pronombres|¿Los tomates? ___ compré en el mercado.|Los|Las|Les
a2_pronombres|¿Las tortillas? ___ calienté en el comal.|Las|Los|Les
a2_pronombres|Al mesero ___ pedimos la cuenta.|le|lo|les
a2_pronombres|A los invitados ___ servimos vino.|les|los|le
a2_pronombres|¿La receta para tu amiga? Ya ___ la mandé.|se|le|les
a2_pronombres|¿Y el pan? — Ya ___ compré.|lo|le|la
a2_pronombres|¿Conoces a la chef? Sí, ___ conocí en un festival.|la|le|lo
a2_gerundio|Estoy ___ la cena.|preparando|preparar|preparado
a2_gerundio|Mi mamá está ___ el pescado.|friendo|freír|frito
a2_gerundio|¿Qué estás ___? Huele muy bien.|cocinando|cocinar|cocinado
a2_gerundio|Los niños están ___ el pastel.|decorando|decorar|decorado
a2_gerundio|El agua está ___.|hirviendo|hervir|hervido
a2_gerundio|Estamos ___ en un restaurante nuevo.|comiendo|comer|comido
a2_gerundio|El chef está ___ las verduras.|cortando|cortar|cortado
a2_gerundio|¿Estás ___ la receta?|leyendo|leer|leído
a2_gerundio|Mi papá está ___ la carne en la parrilla.|asando|asar|asado
a2_por_para|Este pastel es ___ mi abuela.|para|por|a
a2_por_para|Pagué diez dólares ___ el almuerzo.|por|para|en
a2_por_para|Compré harina ___ hacer pan.|para|por|a
a2_por_para|Pedimos la comida ___ teléfono.|por|para|a
a2_por_para|Necesito la torta ___ el sábado.|para|por|a
a2_por_para|No comí nada ___ la mañana.|por|para|a
a2_por_para|Gracias ___ la cena, estaba deliciosa.|por|para|de
a2_por_para|Cerraron el restaurante ___ problemas de higiene.|por|para|de
a2_por_para|Una mesa ___ cuatro personas, por favor.|para|por|de
a2_indefinidos|¿Quieres ___ de postre?|algo|nada|alguien
a2_indefinidos|No hay ___ en la refrigeradora.|nada|algo|nadie
a2_indefinidos|¿Hay ___ restaurante vegetariano por aquí?|algún|alguno|ningún
a2_indefinidos|No tengo ___ receta de pescado.|ninguna|alguna|ningún
a2_indefinidos|¿___ quiere más sopa? — No, nadie, gracias.|Alguien|Nadie|Algo
a2_indefinidos|No conozco a ___ que cocine como mi abuela.|nadie|alguien|nada
a2_indefinidos|No me gusta el hígado. — A mí ___.|tampoco|también|nunca
a2_indefinidos|Me encanta el ceviche. — A mí ___.|también|tampoco|nunca
a2_indefinidos|___ como carne roja; soy vegetariano.|Nunca|Siempre|Nada
a2_imperativo|___ el horno a 180 grados.|Calienta|Calentar|Calientas
a2_imperativo|___ la cebolla en trozos pequeños.|Corta|Cortar|Cortas
a2_imperativo|Señora, ___ la sopa, por favor.|pruebe|probar|prueba
a2_imperativo|___ la mesa, por favor.|Pon|Poner|Pones
a2_imperativo|___ aquí y ayúdame con la masa.|Ven|Venir|Vienes
a2_imperativo|___ el arroz durante veinte minutos.|Cocina|Cocinar|Cocinas
a2_imperativo|Chicos, ___ las manos antes de comer.|lávense|lavarse|se lavan
a2_imperativo|___ un poco de sal a la salsa.|Agrega|Agregar|Agregas
a2_imperativo|___ cuidado, el aceite está muy caliente.|Ten|Tener|Tienes
# ── B1 ──
b1_subj_deseo|Quiero que ___ mi pastel.|pruebes|pruebas|probar
b1_subj_deseo|Mi mamá me pide que ___ la mesa.|ponga|pongo|poner
b1_subj_deseo|Espero que les ___ la comida.|guste|gusta|gustar
b1_subj_deseo|El chef quiere que ___ los ingredientes frescos.|usemos|usamos|usar
b1_subj_deseo|Necesito que me ___ la receta.|des|das|dar
b1_subj_deseo|Te pido que no le ___ mucha sal.|pongas|pones|poner
b1_subj_deseo|Prefiero que ___ en casa esta noche.|cenemos|cenamos|cenar
b1_subj_deseo|Queremos que ___ a comer el domingo.|vengan|vienen|venir
b1_subj_deseo|Mi abuela insiste en que ___ más.|comamos|comemos|comer
b1_subj_valor|Es importante que ___ las verduras antes de comerlas.|laves|lavas|lavar
b1_subj_valor|Me alegra que te ___ la comida mexicana.|guste|gusta|gustar
b1_subj_valor|Es mejor que el pescado ___ fresco.|esté|está|estar
b1_subj_valor|Es una pena que el restaurante ___ cerrado.|esté|está|estar
b1_subj_valor|Me molesta que la gente ___ comida.|desperdicie|desperdicia|desperdiciar
b1_subj_valor|Es necesario que la carne se ___ bien.|cocine|cocina|cocinar
b1_subj_valor|Es raro que no ___ tortillas en esta tienda.|haya|hay|haber
b1_subj_valor|Es normal que los niños no ___ comer verduras.|quieran|quieren|querer
b1_subj_valor|Me encanta que mis hijos ___ conmigo.|cocinen|cocinan|cocinar
b1_cuando|Cuando ___ el agua, añade la pasta.|hierva|hervirá|hierve
b1_cuando|Cuando ___ a Lima, probaré el ceviche.|vaya|iré|voy
b1_cuando|Sirve el café cuando ___ los invitados.|lleguen|llegarán|llegan
b1_cuando|En cuanto ___ el pastel, apaga el horno.|esté listo|estará listo|está listo
b1_cuando|No comas hasta que ___ todos en la mesa.|estemos|estaremos|estamos
b1_cuando|Cuando ___ tiempo, aprenderé a hacer pan.|tenga|tendré|tengo
b1_cuando|Te llamo cuando ___ la comida.|esté lista|estará lista|está lista
b1_cuando|Cuando ___ las papas, córtalas en cubos.|se enfríen|se enfriarán|se enfrían
b1_cuando|Cuando ___ mi restaurante, te invitaré a cenar.|abra|abriré|abro
b1_futuro|Mañana ___ una paella para diez personas.|haré|haría|haceré
b1_futuro|El restaurante ___ un menú nuevo en marzo.|tendrá|tendría|tenerá
b1_futuro|¿___ a la cena del viernes?|Vendrás|Vendrías|Venirás
b1_futuro|No sé si ___ preparar todo a tiempo.|podré|podría|poderé
b1_futuro|¿Cuánto ___ la cena de fin de año?|costará|costaría|costerá
b1_futuro|El chef ___ los secretos de su cocina en el libro.|dirá|diría|decirá
b1_futuro|Creo que ___ suficiente comida para todos.|habrá|habría|haberá
b1_futuro|Los invitados ___ el postre.|traerán|traerían|traierán
b1_futuro|Te prometo que ___ la cocina después.|limpiaré|limpiaría|limpiré
b1_condicional|Me ___ aprender a cocinar comida japonesa.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ menos sal.|pondría|pondré|ponga
b1_condicional|¿Te ___ pasarme el aceite?|importaría|importará|importe
b1_condicional|Yo en tu lugar, ___ el pescado al horno.|haría|haré|haga
b1_condicional|Nos ___ una mesa junto a la ventana.|gustaría|gustará|guste
b1_condicional|Con más tiempo, ___ un pastel de tres pisos.|prepararía|prepararé|prepare
b1_condicional|Yo que ustedes, ___ el plato del día.|pediría|pediré|pida
b1_condicional|¿Le ___ traerme otro tenedor, por favor?|importaría|importará|importe
b1_condicional|Me ___ comer en ese restaurante algún día.|encantaría|encantará|encante
b1_contraste_pasado|Estaba cocinando cuando ___ el teléfono.|sonó|sonaba|suena
b1_contraste_pasado|Mientras la sopa se ___, preparé la ensalada.|calentaba|calentó|calienta
b1_contraste_pasado|Cuando llegamos, la comida ya ___ en la mesa.|estaba|estuvo|está
b1_contraste_pasado|El restaurante ___ lleno, así que fuimos a otro.|estaba|estuvo|está
b1_contraste_pasado|De repente, el aceite ___ fuego.|se prendió|se prendía|se prende
b1_contraste_pasado|Mientras mi papá ___, mi mamá ponía la mesa.|cocinaba|cocinó|cocina
b1_contraste_pasado|Comíamos tranquilos cuando ___ la luz.|se fue|se iba|se va
b1_contraste_pasado|Eran las diez cuando por fin ___ la cena.|sirvieron|servían|sirven
b1_contraste_pasado|Cuando entré, mi abuela ___ tortillas.|hacía|hizo|hace
b1_relativos|El plato ___ pedí está delicioso.|que|quien|donde
b1_relativos|Es el mercado ___ compro las frutas.|donde|que|quien
b1_relativos|No entiendo ___ dice la receta.|lo que|que|el que
b1_relativos|La cocinera con ___ trabajé es mexicana.|quien|que|donde
b1_relativos|___ más me gusta de la comida peruana es la variedad.|Lo que|Que|El que
b1_relativos|Es la receta ___ me dio mi abuela.|que|quien|lo que
b1_relativos|El restaurante ___ cenamos ayer cerró.|donde|que|quien
b1_relativos|Los invitados, ___ llegaron tarde, no probaron el postre.|quienes|lo que|donde
b1_relativos|El queso ___ compraste está muy salado.|que|quien|donde
b1_imperativo_neg|No ___ el pollo crudo.|comas|come|comer
b1_imperativo_neg|No ___ la puerta del horno todavía.|abras|abre|abrir
b1_imperativo_neg|Señor, no ___ ese plato; pica mucho.|pida|pide|pedir
b1_imperativo_neg|No ___ los cuchillos en el agua.|dejes|deja|dejar
b1_imperativo_neg|No ___ tanto azúcar al café.|pongas|pon|poner
b1_imperativo_neg|Niños, no ___ con la comida.|jueguen|juegan|jugar
b1_imperativo_neg|No ___ la comida que sobra; guárdala.|tires|tira|tirar
b1_imperativo_neg|No ___ nervioso; la cena saldrá bien.|estés|está|estar
b1_imperativo_neg|No ___ al mercado hoy; está cerrado.|vayas|ve|ir
b1_imperativo_pron|¿La sal? ___, por favor.|Pásamela|Me la pasa|Pásamelale
b1_imperativo_pron|La sopa está caliente; ___ con cuidado.|tómatela|te la tomas|tómala te
b1_imperativo_pron|¿El pastel? ___ antes de servirlo.|Decóralo|Lo decora|Decórale
b1_imperativo_pron|Las tortillas se enfrían; ___ ya.|cómetelas|te las comes|cómelas te
b1_imperativo_pron|Señora, ___ la receta, por favor.|explíquemela|me la explica|explíquemelale
b1_imperativo_pron|Si te gusta el vino, ___ otra copa.|sírvete|te sirves|sírvate
b1_imperativo_pron|¿Los platos sucios? ___ en el lavaplatos.|Ponlos|Los pones|Ponles
b1_imperativo_pron|Chicos, ___ ya; la comida está servida.|siéntense|se sientan|siéntese
b1_imperativo_pron|¿Tienes la receta de tu abuela? ___.|Dámela|Me la da|Dámelale
b1_pluscuamperfecto|Cuando llegué a la fiesta, ya se ___ toda la comida.|habían comido|comieron|habían comida
b1_pluscuamperfecto|Nunca ___ comida tailandesa antes de ese viaje.|había probado|probé|hube probado
b1_pluscuamperfecto|Cuando abrí el horno, el pastel ya se ___.|había quemado|quemó|había quemando
b1_pluscuamperfecto|Cuando llegamos al restaurante, ya ___ la cocina.|habían cerrado|cerraron|habían cerrando
b1_pluscuamperfecto|Cuando fui a comprar, ya ___ el pan.|se había acabado|se acabó|se había acabando
b1_pluscuamperfecto|Antes de ese curso, nunca ___ pan en casa.|había hecho|hice|había hacido
b1_pluscuamperfecto|Cuando el mesero volvió, ya ___ qué pedir.|habíamos decidido|decidimos|habíamos decidiendo
b1_pluscuamperfecto|Cuando me di cuenta, ya ___ demasiada sal.|había puesto|puse|había ponido
b1_pluscuamperfecto|Cuando llegaron los invitados, mi mamá ya ___ todo.|había preparado|preparó|había preparando
b1_ser_estar_adj|La cena ya ___ lista.|está|es|están
b1_ser_estar_adj|Mi hermano ___ muy listo para los negocios de comida.|es|está|son
b1_ser_estar_adj|Esta sopa ___ riquísima.|está|es|están
b1_ser_estar_adj|Ese chef ___ rico; tiene diez restaurantes.|es|está|son
b1_ser_estar_adj|El aguacate todavía ___ verde; no está maduro.|está|es|están
b1_ser_estar_adj|El aguacate ___ verde por fuera y por dentro.|es|está|son
b1_ser_estar_adj|Las manzanas ___ verdes, pero ya están maduras.|son|están|es
b1_ser_estar_adj|Los invitados ___ muy contentos con la comida.|están|son|está
b1_ser_estar_adj|El restaurante ___ cerrado por vacaciones.|está|es|están
b1_conectores|No comí postre ___ estaba lleno.|porque|aunque|por eso
b1_conectores|El restaurante es caro; ___, la comida es excelente.|sin embargo|porque|además
b1_conectores|Se acabó el gas; ___, pedimos pizza.|por eso|aunque|además
b1_conectores|___ no tenía hambre, probé el pastel.|Aunque|Porque|Por eso
b1_conectores|La receta es fácil y, ___, barata.|además|sin embargo|aunque
b1_conectores|___ no había tomates, hice la salsa con pimientos.|Como|Aunque|Sin embargo
b1_conectores|Me gusta cocinar, ___ odio lavar los platos.|pero|porque|así que
b1_conectores|No había pan, ___ comimos arepas.|así que|aunque|porque
b1_conectores|Yo como de todo; mi hermana, ___, es vegana.|en cambio|por eso|porque
b1_desde_hace|Soy vegetariano ___ 2020.|desde|desde hace|hace
b1_desde_hace|Trabajo en esta panadería ___ diez años.|desde hace|desde|durante
b1_desde_hace|Probé el ceviche por primera vez ___ cinco años.|hace|desde|desde hace
b1_desde_hace|Viví en Oaxaca ___ un año y aprendí a hacer mole.|durante|desde|desde hace
b1_desde_hace|No como carne ___ el mes pasado.|desde|hace|durante
b1_desde_hace|Estoy esperando la comida ___ media hora.|desde hace|desde|en
b1_desde_hace|Abrimos el restaurante ___ tres meses.|hace|desde|durante
b1_desde_hace|Cocinamos ___ toda la tarde para la fiesta.|durante|desde|hace
b1_desde_hace|La sopa está en el fuego ___ las diez.|desde|desde hace|hace
# ── B2 ──
b2_imperf_subj|Mi abuela quería que ___ a cocinar.|aprendiera|aprenda|aprendía
b2_imperf_subj|El chef nos pidió que ___ las manos.|nos laváramos|nos lavemos|nos lavábamos
b2_imperf_subj|Sería mejor que ___ menos azúcar.|usáramos|usemos|usábamos
b2_imperf_subj|No esperaba que la comida ___ tan picante.|fuera|sea|era
b2_imperf_subj|Me sorprendió que no ___ opciones vegetarianas.|hubiera|haya|había
b2_imperf_subj|Le dije al mesero que no ___ cebolla.|pusiera|ponga|ponía
b2_imperf_subj|Nos recomendaron que ___ el plato de la casa.|pidiéramos|pidamos|pedíamos
b2_imperf_subj|Me gustaría que me ___ la receta.|enseñaras|enseñes|enseñabas
b2_imperf_subj|Era importante que la carne ___ fresca.|estuviera|esté|estaba
b2_si_hipotesis|Si ___ más tiempo, cocinaría todos los días.|tuviera|tendría|tenga
b2_si_hipotesis|Si ___ chef, abriría un restaurante de comida peruana.|fuera|sería|sea
b2_si_hipotesis|Si el restaurante ___ más barato, iríamos más.|fuera|sería|sea
b2_si_hipotesis|Si ___ cocinar, prepararía la cena.|supiera|sabría|sepa
b2_si_hipotesis|Si ___ ingredientes, haría un pastel.|hubiera|habría|haya
b2_si_hipotesis|Si ___ en México, comería tacos todos los días.|viviera|viviría|viva
b2_si_hipotesis|Si no ___ alérgico, comería mariscos.|fuera|sería|sea
b2_si_hipotesis|Si ___ elegir, comería pizza.|pudiera|podría|pueda
b2_si_hipotesis|Si la comida ___ más sana, me sentiría mejor.|fuera|sería|sea
b2_si_principal|Si tuviera un horno grande, ___ pan para todo el barrio.|haría|haré|hiciera
b2_si_principal|Si no fuera tan caro, ___ en ese restaurante cada semana.|comería|comeré|comiera
b2_si_principal|Si supiera la receta, te la ___.|daría|daré|diera
b2_si_principal|Si fuera tú, no ___ tanto picante.|pondría|pondré|pusiera
b2_si_principal|Si tuviéramos más invitados, ___ más comida.|necesitaríamos|necesitaremos|necesitáramos
b2_si_principal|Si hubiera menos gente, nos ___ más rápido.|atenderían|atenderán|atendieran
b2_si_principal|Si el chef usara ingredientes locales, la comida ___ más fresca.|sería|será|fuera
b2_si_principal|Si comieras menos azúcar, te ___ mejor.|sentirías|sentirás|sintieras
b2_si_principal|Si viviera cerca del mar, ___ pescado todos los días.|comería|comeré|comiera
b2_subj_duda|No creo que ___ suficiente comida para todos.|haya|hay|haber
b2_subj_duda|Dudo que el restaurante ___ abierto a esta hora.|esté|está|estar
b2_subj_duda|Es posible que la carne ___ un poco dura.|esté|está|estar
b2_subj_duda|No pienso que ___ difícil hacer arepas.|sea|es|ser
b2_subj_duda|Puede que le ___ falta sal a la sopa.|haga|hace|hacer
b2_subj_duda|No estoy seguro de que el pescado ___ fresco.|sea|es|ser
b2_subj_duda|Es probable que ___ que esperar una hora.|tengamos|tenemos|tener
b2_subj_duda|No me parece que este plato ___ tan caro.|valga|vale|valer
b2_subj_duda|Dudo que los niños ___ las verduras.|coman|comen|comer
b2_subj_relativo|Busco una receta que ___ fácil y rápida.|sea|es|ser
b2_subj_relativo|¿Hay algún restaurante que ___ comida sin gluten?|tenga|tiene|tener
b2_subj_relativo|Necesitamos un cocinero que ___ cocina italiana.|sepa|sabe|saber
b2_subj_relativo|No hay nada que me ___ más que el chocolate.|guste|gusta|gustar
b2_subj_relativo|Quiero un postre que no ___ demasiado dulce.|sea|es|ser
b2_subj_relativo|No conozco a nadie que ___ tan bien como mi madre.|cocine|cocina|cocinar
b2_subj_relativo|Pide lo que ___; yo invito.|quieras|quieres|querer
b2_subj_relativo|¿Conoces un mercado donde ___ especias asiáticas?|vendan|venden|vender
b2_subj_relativo|Busco un café que ___ abierto toda la noche.|esté|está|estar
b2_finalidad|Tapa la olla para que no se ___ el agua.|evapore|evapora|evaporar
b2_finalidad|Sirvamos antes de que se ___ la comida.|enfríe|enfría|enfriar
b2_finalidad|Te doy la receta para que la ___ en casa.|prepares|preparas|preparar
b2_finalidad|Saqué el pastel sin que los niños lo ___.|vieran|vieron|ver
b2_finalidad|Mete la carne al refrigerador antes de que se ___.|eche a perder|echa a perder|echar a perder
b2_finalidad|Escribí la receta para que nadie la ___.|olvidara|olvidaba|olvidar
b2_finalidad|Cocinamos poco para que no ___ comida.|sobre|sobra|sobrar
b2_finalidad|Comimos sin que nadie ___ nada.|dijera|dijo|decir
b2_finalidad|Llamo al restaurante para que nos ___ una mesa.|guarden|guardan|guardar
b2_estilo_indirecto|El mesero dijo: "La cocina está cerrada". → Dijo que la cocina ___ cerrada.|estaba|está|estuvo
b2_estilo_indirecto|"Traeré el postre", dijo Ana. → Ana dijo que ___ el postre.|traería|traeré|trae
b2_estilo_indirecto|"Ya comí", dijo mi hijo. → Mi hijo dijo que ya ___.|había comido|comí|come
b2_estilo_indirecto|"No me gusta el picante", dijo Luis. → Luis dijo que no le ___ el picante.|gustaba|gusta|gustará
b2_estilo_indirecto|"Vamos a abrir un restaurante", nos contaron. → Nos contaron que ___ a abrir un restaurante.|iban|van|irán
b2_estilo_indirecto|"No puedo comer gluten", explicó. → Explicó que no ___ comer gluten.|podía|puede|podrá
b2_estilo_indirecto|"Cociné toda la tarde", dijo mi madre. → Mi madre dijo que ___ toda la tarde.|había cocinado|cociné|cocina
b2_estilo_indirecto|"El pan estará listo a las seis", dijo el panadero. → Dijo que el pan ___ listo a las seis.|estaría|estará|está
b2_estilo_indirecto|"Hay pastel en la cocina", me dijo. → Me dijo que ___ pastel en la cocina.|había|hay|habría habido
b2_pasiva_se|En esa panadería ___ pasteles por encargo.|se hacen|se hace|hacen se
b2_pasiva_se|___ empanadas caseras.|Se venden|Se vende|Venden se
b2_pasiva_se|El arroz ___ con agua y sal.|se cocina|se cocinan|cocina se
b2_pasiva_se|Aquí ___ los mejores tacos de la ciudad.|se preparan|se prepara|preparan se
b2_pasiva_se|En Perú ___ muchos tipos de papa.|se cultivan|se cultiva|cultivan se
b2_pasiva_se|Las verduras ___ en trozos pequeños.|se cortan|se corta|cortan se
b2_pasiva_se|___ cocineros con experiencia.|Se necesitan|Se necesita|Necesitan se
b2_pasiva_se|En ese restaurante no ___ tarjetas.|se aceptan|se acepta|aceptan se
b2_pasiva_se|El mole ___ con más de veinte ingredientes.|se prepara|se preparan|prepara se
b2_pasiva_ser|El restaurante ___ en 1950.|fue fundado|estuvo fundado|fue fundada
b2_pasiva_ser|La receta ___ por mi bisabuela.|fue creada|estuvo creada|fue creado
b2_pasiva_ser|Los premios ___ por un jurado internacional.|fueron entregados|estuvieron entregados|fueron entregadas
b2_pasiva_ser|La cena ___ por un chef famoso.|fue preparada|estuvo preparada|fue preparado
b2_pasiva_ser|El chocolate ___ por los pueblos mesoamericanos.|fue cultivado|estuvo cultivado|fue cultivada
b2_pasiva_ser|Las galletas ___ en una hora.|fueron vendidas|estuvieron vendidas|fueron vendidos
b2_pasiva_ser|El ceviche ___ patrimonio cultural del Perú.|fue declarado|estuvo declarado|fue declarada
b2_pasiva_ser|Los platos ___ por los mejores cocineros del país.|fueron elaborados|estuvieron elaborados|fueron elaboradas
b2_pasiva_ser|La papa ___ por primera vez en los Andes.|fue cultivada|estuvo cultivada|fue cultivado
b2_perifrasis|¿Hay pan? — Sí, ___ sacarlo del horno.|acabo de|vuelvo a|dejo de
b2_perifrasis|El pastel salió mal; voy a ___ hacerlo.|volver a|acabar de|dejar de
b2_perifrasis|Mi papá ___ comer carne roja por salud.|dejó de|volvió a|acabó de
b2_perifrasis|¿Todavía cocinas los domingos? — Sí, ___ cocinando cada semana.|sigo|dejo|acabo
b2_perifrasis|___ dos horas cocinando y todavía no termino.|Llevo|Sigo|Acabo
b2_perifrasis|Cuando llegó la comida, todos ___ comer en silencio.|se pusieron a|dejaron de|acabaron de
b2_perifrasis|Lo siento, ___ cerrar la cocina.|acabamos de|volvemos a|seguimos
b2_perifrasis|Después de la dieta, ___ comer pan.|volví a|dejé de|acabé de
b2_perifrasis|¿Comes carne? — No, ___ comerla hace años.|dejé de|volví a|acabé de
b2_a_pesar_de|A pesar de ___ dieta, comió pastel.|estar a|estaba a|estuviera a
b2_a_pesar_de|Después de ___, lavamos los platos.|comer|comimos|comiéramos
b2_a_pesar_de|Antes de ___ la carne, sécala bien.|freír|fríes|frías
b2_a_pesar_de|Se fue sin ___ el postre.|probar|probó|probara
b2_a_pesar_de|Al ___ la tapa, salió mucho vapor.|abrir|abrí|abriera
b2_a_pesar_de|En vez de ___ comida rápida, cocina en casa.|comprar|compras|compres
b2_a_pesar_de|A pesar de ___ poca experiencia, cocina de maravilla.|tener|tiene|tuviera
b2_a_pesar_de|Gracias por ___ esta cena tan rica.|preparar|preparaste|prepararas
b2_a_pesar_de|Tras ___ toda la noche, la masa estaba lista.|reposar|reposó|reposara
b2_relativos_prep|La olla ___ cocino el arroz es de mi abuela.|en la que|que|cuya
b2_relativos_prep|El amigo ___ cociné ayer es chef.|con quien|que|quien
b2_relativos_prep|Es un restaurante ___ dueño es argentino.|cuyo|cuya|que
b2_relativos_prep|La receta ___ te hablé lleva cilantro.|de la que|que|donde
b2_relativos_prep|El mercado ___ compré las especias es enorme.|en el que|que|cuyo
b2_relativos_prep|Es un plato ___ origen es incierto.|cuyo|cuya|que
b2_relativos_prep|El cocinero ___ pedí la receta me la dio.|al que|que|quien
b2_relativos_prep|La mesa ___ comimos era de madera.|en la que|que|cuya
b2_relativos_prep|Es una fruta ___ semillas son comestibles.|cuyas|cuyos|que
b2_probabilidad|El restaurante está vacío; ___ cerrado.|estará|está|estaría
b2_probabilidad|¿Dónde está el pan? — ___ comido los niños.|Se lo habrán|Se lo han|Se lo habrían
b2_probabilidad|¿Cuánto costará la cena? — ___ unos cincuenta dólares.|Costará|Cuesta|Costaría
b2_probabilidad|Cuando llegamos, la cocina estaba cerrada; ___ las once.|serían|eran|serán
b2_probabilidad|Huele raro; la leche ___ mala.|estará|está|estaría
b2_probabilidad|El chef no vino ayer; ___ enfermo.|estaría|estaba|estará
b2_probabilidad|Hay mucha cola; la comida ___ buenísima.|será|es|sería
b2_probabilidad|Mis padres no contestan; ___ cenando.|estarán|están|estarían
b2_probabilidad|El pastel no subió; ___ olvidado la levadura.|habré|he|habría
# ── C1 ──
c1_si_pasado|Si ___ la receta, el pastel habría salido bien.|hubiera seguido|habría seguido|había seguido
c1_si_pasado|Si ___ más sal, la sopa habría estado mejor.|le hubieras puesto|le habrías puesto|le habías puesto
c1_si_pasado|Si ___ antes, habríamos conseguido mesa.|hubiéramos llegado|habríamos llegado|habíamos llegado
c1_si_pasado|Si me ___ que eras vegetariano, habría cocinado otra cosa.|hubieras dicho|habrías dicho|habías dicho
c1_si_pasado|Si no ___ la carne, no te habrías enfermado.|hubieras comido|habrías comido|habías comido
c1_si_pasado|Si ___ el horno a tiempo, el pan no se habría quemado.|hubiera apagado|habría apagado|había apagado
c1_si_pasado|Si ___ más comida, nadie habría pasado hambre.|hubiéramos hecho|habríamos hecho|habíamos hecho
c1_si_pasado|Si el mesero ___ más amable, le habríamos dejado propina.|hubiera sido|habría sido|había sido
c1_si_pasado|Si ___ el pescado fresco, la cena habría sido perfecta.|hubieran traído|habrían traído|habían traído
c1_si_pasado|Si no ___ tanto, no te habría dolido el estómago.|hubieras comido|habrías comido|habías comido
c1_mixta|Si hubiera estudiado gastronomía, ahora ___ chef.|sería|habría sido|fuera
c1_mixta|Si no hubiéramos comido tanto, ahora ___ postre.|pediríamos|habríamos pedido|pidiéramos
c1_mixta|Si fuera más ordenado, no ___ la receta ayer.|habría perdido|perdería|perdiera
c1_mixta|Si hubieras comprado pan, ahora ___ sándwiches.|tendríamos|habríamos tenido|tuviéramos
c1_mixta|Si supiera cocinar, ___ la cena de anoche.|habría preparado|prepararía|preparara
c1_mixta|Si no hubiera dejado la carne afuera, ahora ___ cenar.|podríamos|habríamos podido|pudiéramos
c1_mixta|Si hubiéramos reservado, ahora ___ sentados.|estaríamos|habríamos estado|estuviéramos
c1_mixta|Si no fuera alérgica, ___ los mariscos en la fiesta de anoche.|habría probado|probaría|probara
c1_mixta|Si hubiera desayunado, ahora no ___ tanta hambre.|tendría|habría tenido|tuviera
c1_mixta|Si fueras más paciente, el pan no ___ crudo ayer.|habría salido|saldría|saliera
c1_ojala|Mañana es la cena. ¡Ojalá les ___ la comida!|guste|gustara|gusta
c1_ojala|Se quemó el pastel. ¡Ojalá lo ___ sacado antes!|hubiera|haya|había
c1_ojala|No sé cocinar. ¡Ojalá ___ hacerlo!|supiera|sepa|sé
c1_ojala|¡Ojalá ___ tortillas en esa tienda!|haya|hubiera habido|hay
c1_ojala|No fui a la feria gastronómica. ¡Ojalá ___ ido!|hubiera|haya|habría
c1_ojala|Siempre como solo. ¡Ojalá ___ alguien con quien cenar!|tuviera|tenga|tengo
c1_ojala|¡Ojalá el restaurante ___ abierto cuando lleguemos!|esté|hubiera estado|está
c1_ojala|Pedí el plato equivocado. ¡Ojalá ___ pedido el pescado!|hubiera|haya|habría
c1_ojala|Mi cocina es muy pequeña. ¡Ojalá ___ más grande!|fuera|sea|es
c1_ojala|¡Ojalá te ___ bien el examen de cocina!|vaya|fuera|va
c1_como_si|Come como si no ___ comido en días.|hubiera|había|haya
c1_como_si|Cocina como si ___ un chef profesional.|fuera|es|sea
c1_como_si|Habla de vinos como si ___ experto.|fuera|es|sea
c1_como_si|Compró comida como si ___ cien invitados.|vinieran|venían|vengan
c1_como_si|Me miró como si ___ algo horrible.|hubiera dicho|había dicho|haya dicho
c1_como_si|Sirve los platos como si ___ obras de arte.|fueran|son|sean
c1_como_si|Pone sal como si no ___ sabor.|tuviera|tiene|tenga
c1_como_si|Probó la sopa como si ___ veneno.|fuera|era|sea
c1_como_si|Actúa como si nunca ___ un aguacate.|hubiera visto|había visto|haya visto
c1_como_si|Gasta en restaurantes como si ___ millonaria.|fuera|es|sea
c1_concesivas|Por mucho que ___, no te saldrá como el de mi abuela.|practiques|practicas|practicar
c1_concesivas|Por más que le ___ azúcar, el café sigue amargo.|pongas|pones|poner
c1_concesivas|Por mucho que me ___, no voy a comer insectos.|insistas|insistes|insistir
c1_concesivas|Por más que ___ la receta, algo saldrá diferente.|sigas|sigues|seguir
c1_concesivas|Aun cuando ___ hambre, no comería eso.|tuviera|tenía|tener
c1_concesivas|Por mucho que ___ la carne, quedará dura.|cocines|cocinas|cocinar
c1_concesivas|Por más que ___ temprano, habrá cola en la panadería.|vayamos|vamos|ir
c1_concesivas|Por mucho que ___ en la dieta, el pastel me tienta.|piense|pienso|pensar
c1_concesivas|Aun cuando ___ poco, la fiesta será divertida.|comamos|comemos|comer
c1_concesivas|Por mucho que ___ estudiado cocina, siempre hay algo que aprender.|hayas|has|haber
c1_condicion_alt|Te doy la receta siempre que no se la ___ a nadie.|des|das|darás
c1_condicion_alt|Comeremos afuera a no ser que ___.|llueva|llueve|lloverá
c1_condicion_alt|En caso de que ___ alergias, avisa al mesero.|tengas|tienes|tendrás
c1_condicion_alt|Cocino yo con tal de que tú ___ los platos.|laves|lavas|lavarás
c1_condicion_alt|No podrás entrar a la cocina a menos que ___ gorro.|uses|usas|usarás
c1_condicion_alt|Puedes comer postre siempre que ___ las verduras.|termines|terminas|terminarías
c1_condicion_alt|En caso de que ___ comida, guárdala en el refrigerador.|sobre|sobra|sobrará
c1_condicion_alt|Haremos la parrillada con tal de que ___ buen tiempo.|haga|hace|hará
c1_condicion_alt|No pidas mariscos a no ser que ___ frescos.|estén|están|estarán
c1_condicion_alt|Los niños comen gratis siempre que ___ con un adulto.|vengan|vienen|vendrán
c1_se_involuntario|___ el arroz.|Se me quemó|Se me quemaron|Se quemó a mí
c1_se_involuntario|A mi mamá ___ los huevos al piso.|se le cayeron|se le cayó|se cayeron
c1_se_involuntario|A nosotros ___ el pan.|se nos acabó|se nos acabaron|se acabó
c1_se_involuntario|¿A ti ___ comprar la leche?|se te olvidó|se te olvidaron|te olvidó se
c1_se_involuntario|Al cocinero ___ la salsa.|se le cortó|se le cortaron|se cortó
c1_se_involuntario|___ dos vasos lavando los platos.|Se me rompieron|Se me rompió|Me rompieron se
c1_se_involuntario|A los niños ___ los helados.|se les derritieron|se les derritió|se derritieron
c1_se_involuntario|A Ana ___ una idea para la cena.|se le ocurrió|se le ocurrieron|se ocurrió
c1_se_involuntario|A mí ___ las llaves del restaurante en casa.|se me quedaron|se me quedó|me quedaron se
c1_se_involuntario|___ la leche en la estufa.|Se me derramó|Se me derramaron|Me derramó se
c1_lo_adj|No te imaginas ___ rico que está este mole.|lo|qué|tan
c1_lo_adj|Me sorprendió ___ barata que es la comida aquí.|lo|qué|muy
c1_lo_adj|Nadie sabe ___ difícil que es hacer un buen pan.|lo|qué|tan
c1_lo_adj|Fíjate en ___ frescas que están las frutas.|lo|qué|muy
c1_lo_adj|Ya verás ___ fácil que es esta receta.|lo|qué|tan
c1_lo_adj|No me di cuenta de ___ picante que era la salsa.|lo|qué|muy
c1_lo_adj|Todos hablan de ___ bueno que es ese restaurante.|lo|qué|tan
c1_lo_adj|Me encanta ___ suave que queda el flan.|lo|qué|muy
c1_lo_adj|No sabes ___ caro que está el aguacate.|lo|qué|tan
c1_lo_adj|Con ___ llenos que estamos, no hay espacio para el postre.|lo|qué|muy
c1_verbos_cambio|Al probar el chile, ___ rojo.|se puso|se volvió|se hizo
c1_verbos_cambio|Con los años, ___ un gran cocinero.|se hizo|se puso|se quedó
c1_verbos_cambio|El pequeño puesto de tacos ___ una cadena de restaurantes.|se convirtió en|se puso|se volvió en
c1_verbos_cambio|Nos ___ sin gas en plena cena.|quedamos|pusimos|hicimos
c1_verbos_cambio|Desde que es chef, ___ muy exigente con la comida.|se ha vuelto|se ha puesto|se ha quedado
c1_verbos_cambio|Cuando se quemó la cena, ___ de muy mal humor.|se puso|se hizo|se convirtió
c1_verbos_cambio|Después de ver el documental, ___ vegetariano.|se hizo|se puso|se quedó
c1_verbos_cambio|Al ver el pastel, los niños ___ boquiabiertos.|se quedaron|se hicieron|se convirtieron
c1_verbos_cambio|Con el tiempo, la leche ___ yogur.|se convirtió en|se puso|se hizo en
c1_verbos_cambio|Con tantos restaurantes de moda, el barrio ___ muy caro.|se ha vuelto|se ha puesto|se ha quedado
c1_inf_compuesto|Después de ___ tanto, nos fuimos a caminar.|haber comido|comer ya|haber comiendo
c1_inf_compuesto|Te agradezco ___ esta cena tan rica.|haber preparado|preparar ya|haber preparando
c1_inf_compuesto|Me arrepiento de no ___ el postre.|haber probado|probar ya|haber probando
c1_inf_compuesto|Tras ___ diez años en París, volvió a Lima a cocinar.|haber trabajado|trabajar ya|haber trabajando
c1_inf_compuesto|Siento no ___ a tu fiesta de cumpleaños.|haber ido|ir ya|haber yendo
c1_inf_compuesto|Gracias por ___ tantos ingredientes.|haber traído|traer ya|haber trayendo
c1_inf_compuesto|Está orgulloso de ___ su propio restaurante.|haber abierto|abrir ya|haber abriendo
c1_inf_compuesto|Después de ___ la masa, déjala reposar.|haber amasado|amasar ya|haber amasando
c1_inf_compuesto|Lo multaron por ___ comida en mal estado.|haber vendido|vender ya|haber vendiendo
c1_inf_compuesto|Me alegro de ___ esa receta contigo.|haber compartido|compartir ya|haber compartiendo
# ── C2 ──
c2_de_infinitivo|___, habría hecho más comida.|De haberlo sabido|De lo haber sabido|De haber sabiéndolo
c2_de_infinitivo|___ a tiempo, el pastel no se habría quemado.|De haberlo sacado|De lo haber sacado|De haber sacándolo
c2_de_infinitivo|___ bien, la carne quedará suave.|De marinarla|De la marinar|De marinándola
c2_de_infinitivo|___, te habría guardado un plato.|De habérmelo pedido|De me lo haber pedido|De haber pidiéndomelo
c2_de_infinitivo|___ con más cuidado, no te habrías cortado el dedo.|De haberlo hecho|De lo haber hecho|De haber haciéndolo
c2_de_infinitivo|___ ahora, comeremos a las dos.|De ponernos a cocinar|De nos poner a cocinar|De poniéndonos a cocinar
c2_de_infinitivo|___ demasiado, el arroz quedará pegajoso.|De moverlo|De lo mover|De moviéndolo
c2_de_infinitivo|___ la receta, te habría salido perfecto.|De haberla seguido|De la haber seguido|De haber siguiéndola
c2_de_infinitivo|___ fresco, el pescado sabrá mejor.|De comprarlo|De lo comprar|De comprándolo
c2_de_infinitivo|___ antes, habríamos encontrado mesa.|De habernos apurado|De nos haber apurado|De haber apurándonos
c2_reduplicadas|___, hoy cocino yo.|Digan lo que digan|Dicen lo que dicen|Digan lo que dicen
c2_reduplicadas|___, siempre te quedará rico.|Hagas lo que hagas|Haces lo que haces|Hagas lo que haces
c2_reduplicadas|___, la cena es a las ocho.|Pase lo que pase|Pasa lo que pasa|Pase lo que pasa
c2_reduplicadas|___, compraremos el mejor aceite.|Cueste lo que cueste|Cuesta lo que cuesta|Cueste lo que cuesta
c2_reduplicadas|___, vas a probar la sopa.|Quieras o no|Quieres o no|Quieras o no quieres
c2_reduplicadas|___ el plato, lo importante es compartir.|Sea cual sea|Es cual es|Sea cual es
c2_reduplicadas|___, en esa casa siempre te ofrecen café.|Vayas cuando vayas|Vas cuando vas|Vayas cuando vas
c2_reduplicadas|___ el chef, la receta es secreta.|Sea quien sea|Es quien es|Sea quien es
c2_reduplicadas|___, avísame si vienes a cenar.|Llegues cuando llegues|Llegas cuando llegas|Llegues cuando llegas
c2_reduplicadas|___, el mole tarda horas.|Se mire como se mire|Se mira como se mira|Se mire como se mira
c2_por_adj_que|Por muy rico que ___, no puedo comer más.|esté|está|estar
c2_por_adj_que|Por caro que ___ el azafrán, vale la pena usarlo.|sea|es|ser
c2_por_adj_que|Por rápido que ___, la masa necesita tiempo.|cocines|cocinas|cocinar
c2_por_adj_que|Por bien que ___, siempre critica la comida.|cocinemos|cocinamos|cocinar
c2_por_adj_que|Por muy cansada que ___, siempre prepara la cena.|esté|está|estar
c2_por_adj_que|Por pequeño que ___ el restaurante, siempre está lleno.|sea|es|ser
c2_por_adj_que|Por mucha hambre que ___, no comas tan rápido.|tengas|tienes|tener
c2_por_adj_que|Por sencilla que ___ la receta, requiere práctica.|parezca|parece|parecer
c2_por_adj_que|Por temprano que ___, el pan ya está vendido.|llegue|llego|llegar
c2_por_adj_que|Por muy sano que ___ el plato, no me gusta.|sea|es|ser
c2_ni_que|¿Tanta comida? ¡Ni que ___ a venir un ejército!|fuera|va|vaya
c2_ni_que|Come muchísimo. ¡Ni que no ___ comido en una semana!|hubiera|había|haya
c2_ni_que|Habla de vinos con arrogancia. ¡Ni que ___ sommelier!|fuera|es|sea
c2_ni_que|¿Por qué esa cara? ¡Ni que la sopa ___ tan mala!|estuviera|está|esté
c2_ni_que|Gasta mucho en restaurantes. ¡Ni que ___ millonario!|fuera|es|sea
c2_ni_que|¿Tanto alboroto por un pastel? ¡Ni que ___ una boda!|fuera|es|sea
c2_ni_que|Se cree chef. ¡Ni que ___ un restaurante con estrellas!|tuviera|tiene|tenga
c2_ni_que|¿Por qué tanto miedo al picante? ¡Ni que ___ fuego!|fuera|es|sea
c2_ni_que|¡Qué orgulloso está del pan! ¡Ni que lo ___ inventado él!|hubiera|había|haya
c2_ni_que|¿Por qué cocinas tanto? ¡Ni que ___ cincuenta personas!|fuéramos|somos|seamos
c2_conectores|El plato era sencillo; ___, tenía un sabor extraordinario.|no obstante|dado que|a fin de que
c2_conectores|Faltó un ingrediente clave; ___, la receta fracasó.|por ende|si bien|a fin de que
c2_conectores|___ la comida estaba rica, el servicio fue lento.|Si bien|Por ende|A fin de que
c2_conectores|Enviamos el menú ___ los clientes elijan con tiempo.|a fin de que|si bien|dado que
c2_conectores|Podrá cambiar su pedido ___ lo haga antes de las doce.|siempre y cuando|si bien|no obstante
c2_conectores|___ el producto es artesanal, su precio es mayor.|Dado que|No obstante|A fin de que
c2_conectores|___ las críticas, el restaurante sigue lleno.|Pese a|Si bien|Dado que
c2_conectores|Subió el precio del cacao; ___, el chocolate es más caro.|por consiguiente|si bien|pese a
c2_conectores|___ no había reservas, nos fuimos a otro lugar.|Puesto que|No obstante|A fin de que
c2_conectores|Se cerró el local ___ problemas de higiene.|debido a|puesto que|si bien
c2_cuanto_mas|Cuanto más ___, mejor te saldrá el pan.|practiques|practicas|practicarás
c2_cuanto_mas|Cuanto más fresco ___ el pescado, más rico será.|sea|es|será
c2_cuanto_mas|Cuanto más picante ___, más agua tomo.|como|coma|comeré
c2_cuanto_mas|Cuanto menos azúcar ___, más sano comerás.|uses|usas|usarás
c2_cuanto_mas|Cuanto antes ___ la masa, antes podremos hornear.|prepares|preparas|prepararás
c2_cuanto_mas|Cuanto más ___ la salsa, más espesa se pone.|hierve|hierva|hervirá
c2_cuanto_mas|Cuantos más invitados ___, más comida tendremos que hacer.|vengan|vienen|vendrán
c2_cuanto_mas|Cuanto más ___ sobre cocina, más disfrutarás comiendo.|aprendas|aprendes|aprenderás
c2_cuanto_mas|Cuanto más ___ en ese restaurante, más me gusta.|ceno|cene|cenaré
c2_cuanto_mas|Cuanto antes ___ los ingredientes, mejor.|compremos|compramos|compraremos
c2_dequeismo|Creo ___ le falta sal a la sopa.|que|de que|en que
c2_dequeismo|Estoy seguro ___ te gustará este plato.|de que|que|en que
c2_dequeismo|Me di cuenta ___ no había comprado huevos.|de que|que|a que
c2_dequeismo|Mi abuela insiste ___ comamos más verduras.|en que|de que|que
c2_dequeismo|Me alegro ___ te haya gustado la cena.|de que|que|en que
c2_dequeismo|Pienso ___ deberíamos pedir comida.|que|de que|en que
c2_dequeismo|El chef dijo ___ el plato tardaría veinte minutos.|que|de que|en que
c2_dequeismo|El sabor se debe ___ usamos especias frescas.|a que|de que|que
c2_dequeismo|Contamos ___ traigas el postre.|con que|de que|que
c2_dequeismo|Me parece ___ el pastel está crudo.|que|de que|a que
c2_haber|En la fiesta ___ comida para cien personas.|hubo|hubieron|habían
c2_haber|En la mesa ___ más de veinte platos.|había|habían|hubieron
c2_haber|Mañana ___ una feria gastronómica en la plaza.|habrá|habrán|hubieron
c2_haber|Este año ___ muchos restaurantes nuevos.|ha habido|han habido|habían
c2_haber|En el mercado ___ frutas de todos los colores.|había|habían|hubieron
c2_haber|Si cocinaras más, ___ menos comida rápida en casa.|habría|habrían|habrán
c2_haber|En el festival ___ cocineros de todo el continente.|habrá|habrán|hubieron
c2_haber|Ayer ___ problemas con el horno todo el día.|hubo|hubieron|habían
c2_haber|En el refrigerador ___ restos de la cena.|puede haber|pueden haber|habrán
c2_haber|En la despensa ___ tres latas de frijoles.|hay|habían|hubieron
c2_quien|Quien ___ más pastel, que levante la mano.|quiera|quiere|querrá
c2_quien|El que ___ el último plato lava la olla.|termine|termina|terminará
c2_quien|Cualquiera que ___ este mole querrá la receta.|pruebe|prueba|probará
c2_quien|Los que ___ alergia al maní, avisen al mesero.|tengan|tienen|tendrán
c2_quien|Quienes ___ la clase de cocina recibirán un delantal.|terminen|terminan|terminarán
c2_quien|La que ___ el mejor postre ganará el concurso.|prepare|prepara|preparará
c2_quien|Quien ___ tarde a la cena se quedará sin postre.|llegue|llega|llegará
c2_quien|Contrataremos a quien ___ más experiencia en panadería.|tenga|tiene|tendrá
c2_quien|El que ___ la comida, que no lave los platos.|cocine|cocina|cocinará
c2_quien|Cualquiera que ___ a esta casa será bien recibido.|venga|viene|vendrá
c2_sino|No es pollo, ___ pescado.|sino|sino que|si no
c2_sino|No lo frió, ___ lo hizo al horno.|sino que|sino|si no
c2_sino|___ comes ahora, se enfriará la comida.|Si no|Sino|Sino que
c2_sino|El restaurante no es barato, ___ vale la pena.|pero|sino|sino que
c2_sino|No quiero café, ___ té.|sino|sino que|pero
c2_sino|No solo cocina bien, ___ también hace pan.|sino|sino que|si no
c2_sino|No pidió postre, ___ se fue antes.|sino que|sino|si no
c2_sino|Tapa la olla; ___, se evaporará el agua.|si no|sino|sino que
c2_sino|El mole no es dulce, ___ un poco picante.|sino|si no|pero
c2_sino|No compramos la torta, ___ la hicimos en casa.|sino que|sino|si no
`;

const reading = `
R1|Cartel en el restaurante: "Menú del día: sopa, plato fuerte y postre. 8 dólares." ¿Qué incluye el menú?|Sopa, plato fuerte y postre|Solo el plato fuerte|Bebida y postre|El cartel lista sopa, plato fuerte y postre.|Incluye más que el plato fuerte.|No menciona la bebida.
R1|Etiqueta de un producto: "Contiene maní. No apto para alérgicos." ¿Quién no debe comerlo?|Las personas alérgicas al maní|Los niños|Las personas vegetarianas|La etiqueta advierte a los alérgicos al maní.|No menciona a los niños.|No dice nada sobre vegetarianos.
R1|Aviso en la panadería: "Pan recién horneado a las 7 y a las 17 h." ¿Cuándo hay pan fresco?|A las 7 y a las 17|Todo el día|Solo por la mañana|El aviso da dos horarios.|Solo en esos horarios sale pan recién hecho.|También hay a las 17.
R1|Cartel: "Prohibido ingresar con alimentos." ¿Qué no puedes hacer?|Entrar con comida|Comer dentro|Comprar comida|Prohíbe ingresar con alimentos.|No habla de comer lo que vendan dentro.|No prohíbe comprar.
R1|Etiqueta: "Consumir antes del 15/03. Mantener refrigerado." ¿Dónde se guarda el producto?|En el refrigerador|En la despensa|En el congelador|Dice "mantener refrigerado".|La despensa no es fría.|Refrigerado no es congelado.
R1|Cartel en el mercado: "Aguacates: 3 por 2 dólares." ¿Cuánto cuestan tres aguacates?|Dos dólares|Tres dólares|Seis dólares|"3 por 2 dólares" = tres cuestan dos.|Ese sería el número de aguacates.|No es dos dólares cada uno.
R1|Aviso: "Cocina abierta hasta las 22 h. Bar hasta la medianoche." ¿Puedes pedir comida a las 23 h?|No, la cocina ya cerró.|Sí, hasta la medianoche.|Sí, en la cocina.|La cocina cierra a las 22 h.|Hasta medianoche abre el bar, no la cocina.|A las 23 la cocina está cerrada.
R1|Cartel: "Pedidos para llevar: llame al 555-0198." ¿Cómo pides comida para llevar?|Llamando por teléfono|En la mesa|Por correo|El cartel da un teléfono.|No dice pedir en la mesa.|No menciona correo.
R1|Etiqueta del frasco: "Agitar antes de usar." ¿Qué debes hacer?|Mover el frasco antes de usarlo|Calentarlo|Abrirlo con cuidado|"Agitar" significa mover el frasco.|No dice calentarlo.|No habla de abrirlo.
R1|Cartel del restaurante: "Se aceptan reservas solo para grupos de 6 o más." ¿Puede reservar una pareja?|No|Sí, siempre|Solo los fines de semana|Las reservas son solo para 6 personas o más.|Hay una condición.|No menciona fines de semana.
R2|Mensaje: "Mamá, ¿qué necesitas del súper? Paso de regreso a casa. — Diego" ¿Qué ofrece Diego?|Comprar algo en el supermercado|Cocinar la cena|Ir a buscar a su mamá|Ofrece comprar en el súper de regreso.|No habla de cocinar.|No dice que vaya a buscarla.
R2|Receta: "Mezcla la harina con los huevos. Si la masa está muy seca, agrega un poco de leche." ¿Cuándo hay que agregar leche?|Si la masa está seca|Siempre|Al final de la receta|Solo si está muy seca.|No es siempre; es una condición.|No dice "al final".
R2|Correo: "Su pedido llegará entre las 13 y las 14 h. El repartidor le llamará al llegar." ¿Qué hará el repartidor?|Llamar al llegar|Dejar el pedido en la puerta|Llegar a las 15 h|El correo dice que llamará.|No dice que lo deje sin avisar.|Llegará entre las 13 y las 14.
R2|Nota en la refrigeradora: "No toquen el pastel; es para la fiesta del sábado. ¡Gracias!" ¿Por qué no se puede comer el pastel?|Es para una fiesta.|Está en mal estado.|Es de otra persona del edificio.|La nota dice que es para la fiesta.|No dice que esté malo.|No menciona otra persona.
R2|Mensaje: "Reservé mesa para las 9 en el restaurante peruano. Si llegas antes, pide el ceviche para compartir. — Carla" ¿Qué pide Carla si su amiga llega antes?|Que pida un ceviche para compartir|Que cambie la reserva|Que la espere afuera|Pide que ordene el ceviche.|No pide cambiar nada.|No dice esperar afuera.
R2|Menú: "Todos nuestros platos pueden prepararse sin gluten. Consulte al mesero." ¿Qué ofrece el restaurante?|Versiones sin gluten de sus platos|Solo platos sin gluten|Menú para niños|Dice que pueden prepararse sin gluten.|No son todos sin gluten de entrada.|No menciona niños.
R2|Mensaje: "Se me quemó el arroz 😅. Mejor pedimos pizza. ¿Te parece? — Leo" ¿Por qué propone Leo pedir pizza?|Porque se le quemó el arroz|Porque le encanta la pizza|Porque no tiene hambre|Lo propone porque se quemó el arroz.|No dice que sea su favorita.|No habla de hambre.
R2|Correo del curso: "Traigan delantal y un cuchillo. Los ingredientes los pone la escuela." ¿Qué no tienen que llevar los alumnos?|Los ingredientes|El delantal|El cuchillo|La escuela pone los ingredientes.|Deben llevar delantal.|Deben llevar cuchillo.
R2|Mensaje: "El mercado de los domingos abre a las 6. A las 10 ya no quedan frutas buenas." ¿Qué conviene hacer?|Ir temprano|Ir a las 10|Ir el sábado|A las 10 ya no hay buenas frutas; conviene ir temprano.|A las 10 quedan pocas frutas buenas.|Habla del mercado de los domingos.
R2|Nota: "Calentar la sopa 3 minutos en el microondas. No calentar en el envase de plástico." ¿Cómo hay que calentar la sopa?|En otro recipiente, 3 minutos|En el envase de plástico|En la estufa|Indica no usar el envase de plástico.|Es justo lo que prohíbe.|Dice microondas.
R3|"Cuando Rosa se mudó a Canadá, extrañaba la comida de su país. Empezó a cocinar arepas para sus vecinos y hoy tiene un pequeño negocio de comida venezolana." ¿Cómo empezó el negocio de Rosa?|Cocinando para sus vecinos|Con un préstamo del banco|Trabajando en un restaurante|Empezó cocinando arepas para los vecinos.|No se habla de préstamos.|No menciona que trabajara en un restaurante.
R3|"El maíz es la base de muchas comidas latinoamericanas: tortillas, arepas, tamales y humitas. Cada país lo prepara de forma diferente, pero todos comparten su origen indígena." ¿Qué tienen en común esos platos?|Están hechos de maíz y tienen origen indígena.|Se comen solo en México.|Son postres.|El texto dice que comparten el maíz y su origen.|Se preparan en muchos países.|No son postres.
R3|"Pablo aprendió a cocinar viendo videos. Al principio todo le salía mal, pero no se rindió. Ahora sus amigos le piden que cocine en cada reunión." ¿Qué muestra la historia de Pablo?|La práctica le permitió mejorar.|Nunca aprendió a cocinar.|Sus amigos no quieren su comida.|Le salía mal y, con constancia, mejoró.|Ahora cocina bien.|Al contrario, le piden que cocine.
R3|"En muchos hogares mexicanos, la comida principal es a las dos o tres de la tarde, y la cena es algo ligero, como pan dulce con café." ¿Cómo es la cena en esos hogares?|Ligera|La comida más grande del día|A las dos de la tarde|Dice que la cena es algo ligero.|La principal es la comida de la tarde.|A las dos es la comida, no la cena.
R3|"El restaurante tiene muy buenas críticas, pero no acepta reservas. Por eso, los fines de semana la gente hace fila durante más de una hora." ¿Por qué hay filas largas?|Porque es popular y no acepta reservas|Porque el servicio es lento|Porque es muy barato|Las críticas lo hacen popular y sin reservas se forma fila.|No dice que sea lento.|No habla del precio.
R3|"Mi abuela nunca usaba recetas escritas. Medía todo 'a ojo' y la comida siempre le quedaba perfecta. Cuando intentamos copiarla, nunca nos sale igual." ¿Por qué es difícil copiar la comida de la abuela?|Porque no medía con exactitud ni escribía recetas|Porque usaba ingredientes caros|Porque cocinaba muy rápido|Cocinaba "a ojo", sin recetas escritas.|No menciona ingredientes caros.|No habla de rapidez.
R3|"Las ferias de comida callejera atraen a turistas y locales. Allí se puede probar platos de todo el país a precios bajos, aunque a veces es difícil encontrar dónde sentarse." ¿Cuál es el inconveniente de las ferias?|Falta lugar para sentarse.|Los precios son altos.|Solo hay comida extranjera.|Dice que a veces es difícil sentarse.|Los precios son bajos.|Hay platos de todo el país.
R3|"Desde que Valeria cocina en casa, gasta menos y come más sano. Lo único que extraña de comer afuera es no tener que lavar los platos." ¿Qué ventajas obtuvo Valeria?|Ahorra dinero y come mejor.|Ya no lava platos.|Come más en restaurantes.|Gasta menos y come más sano.|Justamente ahora sí lava platos.|Cocina en casa.
R3|"El chef cambió el menú porque los tomates subieron mucho de precio. Ahora usa más ingredientes de temporada, que son más baratos y frescos." ¿Por qué cambió el menú?|Por el aumento del precio de los tomates|Porque los clientes se quejaron|Porque cerró el mercado|El cambio fue por el precio de los tomates.|No se mencionan quejas.|No dice que cerrara el mercado.
R3|"En la fiesta, cada invitado llevó un plato típico de su país. Al final, la mesa parecía un mapa de América Latina." ¿Qué quiere decir la última frase?|Había comida de muchos países latinoamericanos.|Había un mapa en la mesa.|La comida era aburrida.|Es una comparación: comida de muchos países.|No había un mapa real.|Al contrario, era variada.
R4|"La comida rápida es barata y práctica, pero su consumo frecuente se asocia con problemas de salud. Algunos países obligan a poner advertencias en los envases con exceso de azúcar, sal o grasas." ¿Para qué sirven las advertencias?|Para informar sobre excesos de azúcar, sal o grasas|Para bajar los precios|Para promocionar los productos|Informan de los excesos en el envase.|No tienen relación con el precio.|Advierten, no promocionan.
R4|"Durante años, la cocina latinoamericana fue poco valorada en el mundo. Hoy, restaurantes de Lima, Ciudad de México y Bogotá aparecen en las listas de los mejores del planeta." ¿Qué cambio describe el texto?|La cocina latinoamericana ganó reconocimiento.|Los restaurantes cerraron.|La comida latinoamericana se volvió más cara.|Antes poco valorada, hoy reconocida en el mundo.|No habla de cierres.|No se refiere a precios.
R4|"Se calcula que un tercio de los alimentos producidos en el mundo se desperdicia. Comprar solo lo necesario y aprovechar las sobras son formas sencillas de reducir el problema." ¿Qué propone el texto?|Comprar lo necesario y aprovechar las sobras|Producir más alimentos|Comer menos|Propone esas dos acciones.|No propone producir más.|No dice comer menos.
R4|"El café de especialidad ha cambiado la vida de algunos productores: al vender directamente a cafeterías, reciben mejores precios. Sin embargo, la mayoría sigue dependiendo de intermediarios." ¿Cuál es la situación de la mayoría de los productores?|Siguen dependiendo de intermediarios.|Venden directamente.|Dejaron de producir café.|El texto dice que la mayoría depende de intermediarios.|Solo algunos venden directamente.|No dice que dejaran de producir.
R4|"Las dietas de moda prometen resultados rápidos, pero los nutricionistas coinciden en que lo más efectivo a largo plazo es una alimentación variada y equilibrada." ¿Qué recomiendan los nutricionistas?|Comer de forma variada y equilibrada|Seguir dietas de moda|Comer una sola vez al día|Coinciden en una alimentación variada.|Las dietas de moda no son lo más efectivo.|No lo mencionan.
R4|"La quinua, cultivada en los Andes durante siglos, se volvió popular en todo el mundo. Esto aumentó los ingresos de algunos agricultores, pero también subió su precio en los mercados locales." ¿Qué efecto negativo tuvo la popularidad de la quinua?|Subió su precio para los consumidores locales.|Los agricultores ganaron menos.|Dejó de cultivarse.|Encareció la quinua en los mercados locales.|Al contrario, algunos ganaron más.|Se sigue cultivando.
R4|"Cocinar en familia no solo produce comida: también es un momento para conversar y transmitir tradiciones. Muchas recetas se conservan porque se enseñan de generación en generación." Según el texto, ¿por qué se conservan muchas recetas?|Porque se transmiten de generación en generación|Porque están en libros de cocina|Porque son fáciles|Se conservan por la transmisión familiar.|No menciona libros.|No dice que sean fáciles.
R4|"Las aplicaciones de reparto facilitan pedir comida, pero los restaurantes pagan comisiones altas. Algunos ya ofrecen descuentos a quienes piden directamente por teléfono." ¿Por qué algunos restaurantes ofrecen descuentos por teléfono?|Para evitar las comisiones de las aplicaciones|Porque no tienen internet|Porque las aplicaciones son ilegales|Pedir directamente evita las comisiones.|No dice que no tengan internet.|No son ilegales.
R4|"En las ciudades crece el número de huertos urbanos. Además de producir verduras, estos espacios unen a los vecinos y enseñan a los niños de dónde viene la comida." ¿Qué beneficio social tienen los huertos urbanos?|Unen a los vecinos.|Venden verduras caras.|Reemplazan a los supermercados.|El texto dice que unen a los vecinos.|No habla de venta.|No dice que reemplacen los supermercados.
R4|"El mole es más que una salsa: puede llevar más de veinte ingredientes y días de preparación. Por eso, en muchas familias se prepara solo en ocasiones especiales." ¿Por qué el mole se prepara en ocasiones especiales?|Porque es muy laborioso|Porque es muy picante|Porque es barato|Lleva muchos ingredientes y días de trabajo.|No se menciona el picante.|No se habla del precio.
R5|"Se dice que la comida tradicional debe mantenerse 'pura'. Sin embargo, casi todas las cocinas nacionales son el resultado de mezclas: ingredientes indígenas, técnicas europeas e influencias africanas y asiáticas." ¿Qué cuestiona el autor?|La idea de una comida tradicional "pura"|La calidad de la comida tradicional|Las influencias europeas|Muestra que las cocinas nacionales son mezclas.|No critica su calidad.|Solo las cita como parte de la mezcla.
R5|"Prohibir los refrescos en las escuelas no resolverá la obesidad infantil por sí solo. Pero, combinado con educación nutricional y acceso a agua potable, puede marcar una diferencia." ¿Cuál es la postura del autor?|La prohibición sirve si se combina con otras medidas.|La prohibición resolverá el problema.|No hay que hacer nada.|Dice que sola no basta, pero combinada sí ayuda.|Dice que sola no lo resolverá.|Propone medidas.
R5|"Los restaurantes de lujo presentan platos pequeñísimos a precios altísimos. Algunos lo llaman arte; otros, simplemente, poca comida. Tal vez la discusión revele que cada uno busca algo distinto al comer." ¿Qué concluye el autor?|Las personas valoran cosas distintas en la comida.|Los restaurantes de lujo son un engaño.|Los platos pequeños son mejores.|Concluye que cada uno busca algo distinto.|No toma partido por esa crítica.|No afirma que sean mejores.
R5|"Comer carne todos los días es una costumbre reciente para muchas familias. Reducir su consumo no significa renunciar a la tradición, sino volver a una dieta más parecida a la de nuestros abuelos." ¿Qué argumenta el autor?|Comer menos carne es coherente con la tradición.|Hay que eliminar la carne.|Los abuelos comían más carne.|Dice que reducirla nos acerca a la dieta de los abuelos.|Habla de reducir, no eliminar.|Al contrario, comían menos.
R5|"Las fotos de comida en redes sociales han cambiado la forma de cocinar: algunos restaurantes diseñan platos para que se vean bien en la cámara, aunque no sean los más sabrosos." ¿Qué critica el texto?|Priorizar la apariencia sobre el sabor|Sacar fotos de la comida|Los restaurantes caros|Critica diseñar platos para la cámara antes que para el sabor.|No critica la foto en sí.|No habla de precios.
R5|"El precio bajo de algunos alimentos esconde costos que no pagamos en la caja: el agua usada, la contaminación o los salarios bajos de quienes los producen." ¿Qué quiere mostrar el autor?|Que el precio no refleja todos los costos|Que la comida es demasiado cara|Que los productores ganan mucho|Habla de costos ocultos detrás del precio bajo.|Dice que algunos son baratos.|Menciona salarios bajos.
R5|"Muchos creen que cocinar es una pérdida de tiempo. Pero quien cocina controla lo que come, ahorra dinero y, a menudo, comparte la mesa con otros. Pocas actividades ofrecen tanto en una hora." ¿Qué defiende el autor?|El valor de cocinar en casa|Que cocinar es una pérdida de tiempo|Comer siempre en restaurantes|Enumera beneficios de cocinar.|Es la idea que rechaza.|No lo defiende.
R5|"Los mercados tradicionales compiten con los supermercados. Pierden en comodidad, pero ganan en frescura, trato personal y en mantener vivos los oficios del barrio." ¿Qué ventaja tienen los mercados tradicionales según el autor?|Frescura, trato personal y oficios del barrio|Son más cómodos.|Tienen precios fijos.|Menciona esas tres ventajas.|Dice que pierden en comodidad.|No habla de precios fijos.
R5|"Etiquetar un plato como 'auténtico' se ha vuelto una estrategia de venta. Paradójicamente, cuanto más se repite la palabra, menos confianza genera." ¿Qué paradoja menciona el autor?|Repetir "auténtico" reduce la confianza.|Lo auténtico es más barato.|Los clientes buscan platos modernos.|Cuanto más se usa la palabra, menos se cree.|No habla de precios.|No menciona platos modernos.
R5|"Algunos chefs famosos han llevado platos humildes, como el ceviche o la arepa, a restaurantes de lujo. Esto los da a conocer, pero también puede alejar esos platos de la gente que los creó." ¿Qué riesgo señala el autor?|Que los platos se alejen de su origen popular|Que los platos desaparezcan|Que los chefs pierdan dinero|Advierte que pueden alejarse de quienes los crearon.|No dice que desaparezcan.|No habla del dinero de los chefs.
`;

export const COCINA: ThemeBank = {
  id: 'cocina',
  title: 'Culinária latino-americana',
  subtitle: 'Receitas, mercados e pratos da América Latina',
  icon: 'restaurant-outline',
  grammar,
  reading,
};
