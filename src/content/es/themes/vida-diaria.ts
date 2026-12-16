/**
 * Tema: Vida diaria (español de América Latina). Una pregunta por línea.
 * Gramática: patrón|frase con ___|correcta|incorrecta1|incorrecta2[|nota en español]
 * Lectura:   R1..R5|texto y pregunta|correcta|incorrecta1|incorrecta2|por qué la correcta|por qué incorrecta1|por qué incorrecta2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_ser_estar|Mi casa ___ pequeña pero cómoda.|es|está|son
a1_ser_estar|Hoy ___ lunes.|es|está|son
a1_ser_estar|Mis vecinos ___ de Guatemala.|son|están|es
a1_ser_estar|Las llaves ___ en la mesa.|están|son|está
a1_ser_estar|¿Dónde ___ el baño?|está|es|están
a1_ser_estar|Mi papá ___ en el trabajo ahora.|está|es|están
a1_ser_estar|Yo ___ estudiante.|soy|estoy|es
a1_ser_estar|La reunión de padres ___ a las siete.|es|está|son
a1_ser_estar|Nosotros ___ en la cocina.|estamos|somos|están
a1_presente|Yo ___ en un apartamento.|vivo|vivir|vive
a1_presente|Mi mamá ___ el desayuno.|prepara|preparar|preparo
a1_presente|Nosotros ___ la casa los sábados.|limpiamos|limpiar|limpian
a1_presente|¿Tú ___ en autobús o en metro?|viajas|viajar|viaja
a1_presente|Los niños ___ la tele después de la escuela.|miran|mirar|miramos
a1_presente|Mi hermana ___ el perro por la tarde.|pasea|pasear|paseo
a1_presente|Ustedes ___ temprano.|desayunan|desayunar|desayunamos
a1_presente|Yo ___ la ropa los domingos.|lavo|lavar|lava
a1_presente|Mi abuelo ___ el periódico cada mañana.|lee|leer|leo
a1_irregulares|Yo ___ de casa a las ocho.|salgo|salo|sale
a1_irregulares|Yo ___ la mesa para cenar.|pongo|pono|pone
a1_irregulares|Yo no ___ dónde están mis llaves.|sé|sabo|sabe
a1_irregulares|Yo ___ la televisión por la noche.|veo|vo|ve
a1_irregulares|Yo ___ al supermercado los viernes.|voy|vo|va
a1_irregulares|Mi hermana ___ mucho los fines de semana.|duerme|dorme|duermo
a1_irregulares|Yo ___ dos gatos.|tengo|teno|tiene
a1_irregulares|¿___ cerrar la ventana, por favor? Hace frío.|Puedes|Podes|Puedo
a1_irregulares|Yo ___ la verdad siempre.|digo|deco|dice
a1_articulo|Vivo en ___ edificio muy alto.|un|una|unos
a1_articulo|___ cocina es mi lugar favorito.|La|El|Las
a1_articulo|Compré ___ tomates en el mercado.|unos|unas|un
a1_articulo|___ perro de mi vecino ladra mucho.|El|La|Los
a1_articulo|Abre ___ ventanas, por favor.|las|los|la
a1_articulo|Necesito ___ silla para la sala.|una|un|unas
a1_articulo|___ niños juegan en el parque.|Los|Las|El
a1_articulo|Tengo ___ hermana mayor.|una|un|la
a1_articulo|Me gusta ___ café con leche.|el|la|un
a1_concordancia|Mi casa es ___.|blanca|blanco|blancas
a1_concordancia|Los vecinos son muy ___.|simpáticos|simpáticas|simpático
a1_concordancia|Las sillas son ___.|nuevas|nuevos|nueva
a1_concordancia|Tengo un perro ___.|pequeño|pequeña|pequeños
a1_concordancia|Las calles están ___.|limpias|limpios|limpia
a1_concordancia|Es una ciudad ___.|tranquila|tranquilo|tranquilas
a1_concordancia|Mis hijos están ___.|contentos|contentas|contento
a1_concordancia|Compré unas toallas ___.|azules|azul|azulas
a1_concordancia|El departamento es muy ___.|bonito|bonita|bonitos
a1_hay|En mi calle ___ una panadería.|hay|está|es
a1_hay|La panadería ___ en la esquina.|está|hay|es
a1_hay|¿___ leche en el refrigerador?|Hay|Está|Es
a1_hay|Los platos ___ en el armario.|están|hay|son
a1_hay|En la sala ___ dos sofás.|hay|están|son
a1_hay|¿Dónde ___ mis zapatos?|están|hay|son
a1_hay|En el parque ___ muchos niños.|hay|están|son
a1_hay|Mi mamá ___ en la cocina.|está|hay|es
a1_hay|No ___ pan para el desayuno.|hay|está|es
a1_gustar|A mí ___ cocinar los domingos.|me gusta|me gustan|yo gusto
a1_gustar|A mis hijos ___ los dibujos animados.|les gustan|les gusta|ellos gustan
a1_gustar|¿A ti ___ los gatos?|te gustan|te gusta|tú gustas
a1_gustar|A mi esposo no ___ lavar los platos.|le gusta|le gustan|él gusta
a1_gustar|A nosotros ___ las tardes tranquilas.|nos gustan|nos gusta|nosotros gustamos
a1_gustar|A ella ___ el café sin azúcar.|le gusta|le gustan|ella gusta
a1_gustar|¿A ustedes ___ vivir en el centro?|les gusta|les gustan|ustedes gustan
a1_gustar|A mí no ___ los lunes.|me gustan|me gusta|yo gusto
a1_gustar|A mi abuela ___ las plantas.|le gustan|le gusta|ella gusta
a1_reflexivos|Yo ___ a las siete.|me despierto|despierto|se despierto
a1_reflexivos|Mi hija ___ el pelo cada mañana.|se peina|peina|me peina
a1_reflexivos|Nosotros ___ a las once.|nos acostamos|acostamos|se acostamos
a1_reflexivos|¿Tú ___ con agua fría?|te bañas|bañas|se bañas
a1_reflexivos|Mis hermanos ___ rápido para ir a la escuela.|se visten|visten|se vestimos
a1_reflexivos|Yo ___ los dientes después de comer.|me lavo|lavo|se lavo
a1_reflexivos|Mi papá ___ antes del trabajo.|se afeita|afeita|me afeita
a1_reflexivos|Ustedes ___ muy tarde los domingos.|se levantan|levantan|se levantamos
a1_reflexivos|Yo ___ Laura. ¿Y tú?|me llamo|llamo|se llamo
a1_posesivos|Esta es ___ casa. Vivo aquí con mi familia.|mi|mis|mía
a1_posesivos|¿Son ___ llaves, Pedro?|tus|tu|tuyo
a1_posesivos|Mis vecinos pasean a ___ perro.|su|sus|suyo
a1_posesivos|Nosotros limpiamos ___ cuarto.|nuestro|nuestra|nuestros
a1_posesivos|Mi esposa y yo visitamos a ___ padres.|nuestros|nuestro|nuestras
a1_posesivos|¿Dónde está ___ celular? No lo encuentro.|mi|mis|mío
a1_posesivos|Ana lava ___ ropa los lunes.|su|sus|suyo
a1_posesivos|¿Cómo se llaman ___ hijos, señora?|sus|su|suyo
a1_posesivos|Nosotros regamos ___ plantas cada día.|nuestras|nuestra|nuestros
a1_preposiciones|Voy ___ supermercado.|al|a|en
a1_preposiciones|Vivo ___ Lima.|en|a|de
a1_preposiciones|Soy ___ Colombia.|de|en|a
a1_preposiciones|Ceno ___ mi familia.|con|de|en
a1_preposiciones|Voy al trabajo ___ metro.|en|a|de
a1_preposiciones|La escuela abre ___ las siete.|a|en|de
a1_preposiciones|Es la casa ___ mi abuela.|de|en|con
a1_preposiciones|Tomo café ___ leche.|sin|en|a
a1_preposiciones|Trabajo ___ las nueve hasta las cinco.|desde|en|a
a1_interrogativos|¿___ vives? — En Bogotá.|Dónde|Cuándo|Qué
a1_interrogativos|¿___ te llamas?|Cómo|Qué|Cuál
a1_interrogativos|¿___ hermanos tienes?|Cuántos|Cuántas|Cuánto
a1_interrogativos|¿___ es tu cumpleaños?|Cuándo|Dónde|Cómo
a1_interrogativos|¿___ es ese señor? — Es mi vecino.|Quién|Qué|Cuál
a1_interrogativos|¿___ haces los domingos?|Qué|Cuál|Cómo
a1_interrogativos|¿___ cuesta el pan?|Cuánto|Cuántos|Cuál
a1_interrogativos|¿___ llegas tarde? — Porque había tráfico.|Por qué|Qué|Cómo
a1_interrogativos|¿___ vas tan rápido? — A la escuela.|Adónde|Cuál|Cuándo
a1_muy_mucho|Mi casa está ___ lejos del centro.|muy|mucho|mucha
a1_muy_mucho|Hoy hay ___ tráfico.|mucho|mucha|muy
a1_muy_mucho|Tengo ___ cosas que hacer.|muchas|muchos|muy
a1_muy_mucho|Mi vecina es ___ amable.|muy|mucha|mucho
a1_muy_mucho|En mi barrio hay ___ árboles.|muchos|muchas|muy
a1_muy_mucho|Trabajo ___.|mucho|muy|mucha
a1_muy_mucho|El café está ___ caliente.|muy|mucho|mucha
a1_muy_mucho|Hoy hace ___ calor.|mucho|muy|mucha
a1_muy_mucho|Tengo ___ prisa.|mucha|mucho|muy

# ── A2 ──
a2_preterito|Ayer ___ la casa.|limpié|limpio|limpió
a2_preterito|El sábado mis padres ___ a cenar.|salieron|salen|salimos
a2_preterito|Anoche ___ una película en casa.|vimos|vemos|vieron
a2_preterito|La semana pasada ___ el auto.|lavé|lavo|lavó
a2_preterito|Ayer mi hermana ___ una pizza.|pidió|pide|pedí
a2_preterito|El domingo ___ a mis abuelos.|visité|visito|visitó
a2_preterito|Anoche ___ muy tarde.|volví|vuelvo|volvió
a2_preterito|El mes pasado mi hermana ___ de casa.|se mudó|se muda|me mudé
a2_preterito|Ayer ___ las plantas.|regué|riego|regó
a2_pret_irregular|Ayer ___ la cena para todos.|hice|hací|hago
a2_pret_irregular|El sábado ___ que trabajar.|tuve|tení|tengo
a2_pret_irregular|Ayer mis primos ___ a visitarnos.|vinieron|venieron|vienen
a2_pret_irregular|¿Dónde ___ las llaves anoche?|pusiste|poniste|pones
a2_pret_irregular|Ayer no ___ dormir por el ruido.|pude|podí|puedo
a2_pret_irregular|El vecino me ___ que se muda.|dijo|decí|dice
a2_pret_irregular|Ayer ___ en casa todo el día.|estuve|estí|estoy
a2_pret_irregular|Mi hijo no ___ comer las verduras.|quiso|querió|quiere
a2_pret_irregular|Ayer ___ las bolsas del mercado hasta la casa.|traje|traí|traigo
a2_imperfecto|De niño, ___ en un pueblo pequeño.|vivía|viví|vivo
a2_imperfecto|Mi abuela siempre ___ pan los domingos.|hacía|hizo|hace
a2_imperfecto|Antes no ___ supermercados en mi barrio.|había|hubo|hay
a2_imperfecto|Cuando era niña, ___ a la escuela caminando.|iba|fui|voy
a2_imperfecto|Mi casa de la infancia ___ un patio grande.|tenía|tuvo|tiene
a2_imperfecto|Antes mis padres ___ en el campo.|trabajaban|trabajaron|trabajan
a2_imperfecto|De niño, mi hermano ___ en la calle hasta la noche.|jugaba|jugó|juega
a2_imperfecto|Mi abuelo siempre ___ la radio por la mañana.|escuchaba|escuchó|escucha
a2_imperfecto|En esa época, la vida ___ más tranquila.|era|fue|es
a2_participio|¿Has ___ la ventana?|abierto|abrido|abres
a2_participio|Todavía no he ___ la cama.|hecho|hacido|hago
a2_participio|Mi hijo ha ___ un vaso.|roto|rompido|rompe
a2_participio|¿Ya has ___ la lista de compras?|escrito|escribido|escribes
a2_participio|¿Dónde has ___ las llaves?|puesto|ponido|pones
a2_participio|Mis padres han ___ de vacaciones.|vuelto|volvido|vuelven
a2_participio|¿Has ___ a mi gato?|visto|vido|ves
a2_participio|El vecino me ha ___ que hay una fiesta.|dicho|decido|dice
a2_participio|Hemos ___ la mesa con un mantel nuevo.|cubierto|cubrido|cubrimos
a2_ir_a|Mañana ___ limpiar la casa.|voy a|voy|va a
a2_ir_a|Este fin de semana ___ pintar la sala.|vamos a|vamos|van a
a2_ir_a|¿Qué ___ cocinar hoy?|vas a|vas|va a
a2_ir_a|Mis vecinos ___ mudarse en enero.|van a|van|vamos a
a2_ir_a|Hoy ___ acostarme temprano.|voy a|voy|vas a
a2_ir_a|El sábado mi hermano ___ cortar el pasto.|va a|va|voy a
a2_ir_a|¿Ustedes ___ venir a la fiesta?|van a|van|vamos a
a2_ir_a|Esta noche ___ ver una película.|vamos a|vamos|van a
a2_ir_a|Mi mamá ___ llamar al plomero.|va a|va|vas a
a2_comparativos|Mi casa es más grande ___ la tuya.|que|como|de
a2_comparativos|El metro es ___ que el autobús.|mejor|más bueno|más buena
a2_comparativos|Mi cuarto es tan pequeño ___ el tuyo.|como|que|de
a2_comparativos|Mi barrio es ___ tranquilo que el centro.|más|tan|tanto
a2_comparativos|El tráfico de hoy es ___ que el de ayer.|peor|más malo|más mala
a2_comparativos|Tengo ___ ropa como mi hermana.|tanta|tanto|tan
a2_comparativos|Gasto ___ dinero que antes.|menos|tan|tanto
a2_comparativos|Mi hermana tiene 12 años y yo 15; ella es ___ que yo.|menor|mayor|más pequeño
a2_comparativos|Este mes pagué ___ luz que el mes pasado.|más|tan|tanto
a2_superlativo|Es la calle más ruidosa ___ barrio.|del|que|como
a2_superlativo|Es el día más largo ___ la semana.|de|que|como
a2_superlativo|Es la casa más antigua ___ la ciudad.|de|que|como
a2_superlativo|Es el vecino más simpático ___ edificio.|del|que|como
a2_superlativo|Es la mejor panadería ___ la zona.|de|que|como
a2_superlativo|Es el cuarto más pequeño ___ la casa.|de|que|como
a2_superlativo|Es el peor horario ___ todos.|de|que|como
a2_superlativo|Es el parque más bonito ___ mi ciudad.|de|que|como
a2_superlativo|Es el mercado más barato ___ centro.|del|que|como
a2_pronombres|¿Los platos? Ya ___ lavé.|los|las|les
a2_pronombres|¿La basura? Mi hijo ___ saca todos los días.|la|lo|le
a2_pronombres|Mi mamá ___ cuenta cuentos a los niños.|les|los|las
a2_pronombres|¿El pan? ___ compré esta mañana.|Lo|La|Le
a2_pronombres|Mi vecino ___ prestó una escalera a mi papá.|le|lo|la
a2_pronombres|¿Las llaves? No ___ encuentro.|las|los|les
a2_pronombres|A mí ___ encanta mi barrio.|me|se|te
a2_pronombres|¿La ropa? Ya ___ planché.|la|lo|le
a2_pronombres|A nosotros ___ invitaron a una fiesta.|nos|les|se
a2_gerundio|Estoy ___ la cena.|preparando|preparar|preparado
a2_gerundio|Los niños están ___ en el patio.|jugando|jugar|jugado
a2_gerundio|Mi papá está ___ el auto.|lavando|lavar|lavado
a2_gerundio|¿Qué estás ___? — Una novela.|leyendo|leiendo|leído
a2_gerundio|Estamos ___ la casa para la fiesta.|limpiando|limpiar|limpiado
a2_gerundio|El bebé está ___.|durmiendo|dormiendo|dormido
a2_gerundio|Mi hermana está ___ música.|escuchando|escuchar|escuchado
a2_gerundio|Sigo ___ en el mismo barrio.|viviendo|vivir|vivido
a2_gerundio|Ella está ___ la ropa.|doblando|doblar|doblado
a2_por_para|Salgo a caminar ___ la tarde.|por|para|en
a2_por_para|Este regalo es ___ mi mamá.|para|por|a
a2_por_para|Ahorro ___ comprar una casa.|para|por|de
a2_por_para|Gracias ___ la invitación.|por|para|a
a2_por_para|Paseo ___ el parque con mi perro.|por|para|de
a2_por_para|Necesito la ropa limpia ___ mañana.|para|por|a
a2_por_para|Compré la mesa ___ cien dólares.|por|para|de
a2_por_para|Llegué tarde ___ el tráfico.|por|para|con
a2_por_para|Salimos ___ la playa a las seis.|para|por|en
a2_indefinidos|¿Hay ___ en casa?|alguien|nadie|algo
a2_indefinidos|No hay ___ en el refrigerador.|nada|algo|nadie
a2_indefinidos|¿Tienes ___ plan para el sábado?|algún|alguno|ningún
a2_indefinidos|No tengo ___ idea de dónde está.|ninguna|alguna|ningún
a2_indefinidos|¿Quieres ___ de tomar?|algo|nada|alguien
a2_indefinidos|No vino ___ a la reunión de vecinos.|nadie|alguien|nada
a2_indefinidos|Yo no tengo auto. — Yo ___.|tampoco|también|nunca
a2_indefinidos|Yo vivo cerca del metro. — Yo ___.|también|tampoco|siempre
a2_indefinidos|¿Conoces ___ restaurante bueno por aquí?|algún|alguno|ninguno
a2_imperativo|___ la puerta, por favor.|Cierra|Cerrar|Cierras
a2_imperativo|___ la mesa, que ya está la comida.|Pon|Poner|Pones
a2_imperativo|___ la basura antes de las ocho.|Saca|Sacar|Sacas
a2_imperativo|___ aquí, por favor.|Ven|Venir|Vienes
a2_imperativo|___ tu cuarto antes de salir.|Ordena|Ordenar|Ordenas
a2_imperativo|___ la tarea ahora.|Haz|Hacer|Haces
a2_imperativo|___ cuidado con el perro.|Ten|Tener|Tienes
a2_imperativo|___ temprano, que mañana hay escuela.|Acuéstate|Acostarte|Te acuestas
a2_imperativo|___ a la tienda y compra leche.|Ve|Ir|Vas

# ── B1 ──
b1_subj_deseo|Quiero que ___ tu cuarto.|ordenes|ordenas|ordenar
b1_subj_deseo|Mi mamá quiere que ___ a cenar el domingo.|vayamos|vamos|ir
b1_subj_deseo|Espero que ___ un buen fin de semana.|tengas|tienes|tener
b1_subj_deseo|Te pido que no ___ ruido.|hagas|haces|hacer
b1_subj_deseo|Prefiero que ___ en casa esta noche.|cenemos|cenamos|cenar
b1_subj_deseo|Necesito que me ___ con la mudanza.|ayudes|ayudas|ayudar
b1_subj_deseo|Mis padres quieren que ___ más cerca de ellos.|vivamos|vivimos|vivir
b1_subj_deseo|Ojalá ___ sol mañana.|haga|hace|hacer
b1_subj_deseo|El dueño nos pide que ___ el alquiler a tiempo.|paguemos|pagamos|pagar
b1_subj_valor|Es importante que los niños ___ temprano.|se acuesten|se acuestan|acostarse
b1_subj_valor|Es mejor que ___ un paraguas.|lleves|llevas|llevar
b1_subj_valor|Es raro que el vecino no ___ en casa.|esté|está|estar
b1_subj_valor|Me molesta que el perro ___ toda la noche.|ladre|ladra|ladrar
b1_subj_valor|Es necesario que ___ la luz este mes.|paguemos|pagamos|pagar
b1_subj_valor|Me encanta que ___ a visitarme.|vengas|vienes|venir
b1_subj_valor|Es una lástima que no ___ venir a la fiesta.|puedas|puedes|poder
b1_subj_valor|Es normal que los niños ___ cansados después de la escuela.|estén|están|estar
b1_subj_valor|Me alegra que ___ un trabajo cerca de casa.|tengas|tienes|tener
b1_cuando|Cuando ___ a casa, llámame.|llegues|llegarás|llegas
b1_cuando|Cuando ___ el apartamento, haremos una fiesta.|terminemos|terminaremos|terminamos
b1_cuando|En cuanto ___ la lluvia, salimos al parque.|pare|parará|para
b1_cuando|No salgas hasta que ___ la tarea.|termines|terminarás|terminas
b1_cuando|Cuando ___ mayor, viviré en la playa.|sea|seré|soy
b1_cuando|Te devuelvo el libro cuando lo ___.|termine|terminaré|termino
b1_cuando|Cuando ___ vacaciones, pintaremos la casa.|tengamos|tendremos|tenemos
b1_cuando|Avísame cuando ___ el técnico.|venga|vendrá|viene
b1_cuando|Cuando ___ al mercado mañana, compra tomates.|vayas|irás|vas
b1_futuro|Mañana ___ calor.|hará|haría|hacerá
b1_futuro|El próximo año ___ un parque nuevo en el barrio.|habrá|habría|haberá
b1_futuro|Te ___ la verdad cuando llegue.|diré|diría|deciré
b1_futuro|Mis primos ___ el sábado.|vendrán|vendrían|venirán
b1_futuro|Algún día ___ mi propia casa.|tendré|tendría|teneré
b1_futuro|El año que viene ___ treinta años.|cumpliré|cumpliría|cumpleré
b1_futuro|Mañana ___ la mesa nueva.|pondremos|pondríamos|poneremos
b1_futuro|El lunes ___ el plomero a arreglar el baño.|vendrá|vendría|venirá
b1_futuro|Mañana ___ de casa a las siete.|saldré|saldría|saliré
b1_condicional|Me ___ vivir cerca del mar.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ con el vecino.|hablaría|hablaré|hable
b1_condicional|¿Te ___ cuidar a mi perro el fin de semana?|importaría|importará|importe
b1_condicional|Yo en tu lugar, no ___ ese apartamento.|alquilaría|alquilaré|alquile
b1_condicional|Nos ___ tener un jardín.|encantaría|encantará|encante
b1_condicional|¿Te ___ venir a cenar el sábado?|gustaría|gustará|guste
b1_condicional|Yo que ustedes, ___ un taxi.|tomaría|tomaré|tome
b1_condicional|Me ___ tener más tiempo libre.|gustaría|gustará|guste
b1_condicional|Con un auto, ___ más fácil ir al trabajo, pero no tengo.|sería|será|sea
b1_contraste_pasado|Estaba cocinando cuando ___ el timbre.|sonó|sonaba|suena
b1_contraste_pasado|Mientras ___ la casa, escuchaba música.|limpiaba|limpié|limpio
b1_contraste_pasado|Cuando llegué, los niños ya ___ dormidos.|estaban|estuvieron|están
b1_contraste_pasado|De repente, se ___ la luz.|fue|iba|va
b1_contraste_pasado|Mientras yo ___ la ropa, mi esposo lavaba los platos.|planchaba|planché|plancho
b1_contraste_pasado|Caminaba por la calle cuando ___ a un viejo amigo.|vi|veía|veo
b1_contraste_pasado|Eran las once cuando por fin ___ a casa.|llegué|llegaba|llego
b1_contraste_pasado|De niño, ___ miedo a la oscuridad.|tenía|tuve|tengo
b1_contraste_pasado|Dormía tranquilamente cuando el perro ___ a ladrar.|empezó|empezaba|empieza
b1_relativos|La señora ___ vive al lado es muy amable.|que|quien|donde
b1_relativos|Esta es la casa ___ crecí.|donde|que|quien
b1_relativos|No entiendo ___ quieres decir.|lo que|que|el que
b1_relativos|El sofá ___ compramos es muy cómodo.|que|quien|donde
b1_relativos|Mi vecino, ___ es carpintero, arregló la puerta.|quien|donde|lo que
b1_relativos|Haz ___ quieras el sábado.|lo que|que|quien
b1_relativos|Es el parque ___ paseo al perro.|donde|que|quien
b1_relativos|Las personas ___ viven aquí son tranquilas.|que|quien|donde
b1_relativos|Mis tíos, ___ viven en Quito, vienen en diciembre.|quienes|quien|donde
b1_imperativo_neg|No ___ la puerta abierta.|dejes|deja|dejar
b1_imperativo_neg|No ___ tan tarde.|vuelvas|vuelve|volver
b1_imperativo_neg|No ___ los zapatos en la sala.|pongas|pon|poner
b1_imperativo_neg|No ___ con la boca llena.|hables|habla|hablar
b1_imperativo_neg|No te ___ las llaves.|olvides|olvida|olvidar
b1_imperativo_neg|No ___ ruido; el bebé duerme.|hagas|haz|hacer
b1_imperativo_neg|No ___ al perro en el sofá.|subas|sube|subir
b1_imperativo_neg|No ___ dulces antes de cenar.|comas|come|comer
b1_imperativo_neg|No ___ tarde a la escuela.|llegues|llega|llegar
b1_imperativo_pron|¿Las llaves? ___, por favor.|Dámelas|Me las da|Dámelaslas
b1_imperativo_pron|¿La basura? ___ ahora.|Sácala|La saca|Sácalala
b1_imperativo_pron|___ el abrigo; hace frío.|Ponte|Te pone|Pontete
b1_imperativo_pron|¿El pan? ___ en la panadería de la esquina.|Cómpralo|Lo compra|Cómpralolo
b1_imperativo_pron|___ temprano mañana.|Levántate|Te levanta|Levántatete
b1_imperativo_pron|¿Los platos? ___ después de comer.|Lávalos|Los lava|Lávaloslos
b1_imperativo_pron|¿La noticia? ___ a tu hermana.|Cuéntasela|Se la cuenta|Cuéntaselala
b1_imperativo_pron|___, que la comida está lista.|Siéntate|Te sienta|Siéntatete
b1_imperativo_pron|¿El libro? ___ cuando termines.|Devuélvemelo|Me lo devuelve|Devuélvemelolo
b1_pluscuamperfecto|Cuando llegué a casa, mi familia ya ___.|había cenado|cenó|había cenada
b1_pluscuamperfecto|Cuando me mudé a México, ya ___ en otras ciudades grandes.|había vivido|viví|había vivida
b1_pluscuamperfecto|Cuando fui a la tienda, ya ___.|había cerrado|cerró|había cerrada
b1_pluscuamperfecto|Cuando llegó el cerrajero, mi vecino ya ___ la puerta.|había abierto|abrió|había abrido
b1_pluscuamperfecto|Cuando me desperté, mi mamá ya ___ el desayuno.|había preparado|preparó|había preparada
b1_pluscuamperfecto|Cuando volví del viaje, mis plantas ya se ___.|habían secado|secaron|habían secadas
b1_pluscuamperfecto|Cuando llegó el autobús, yo ya ___ caminando.|me había ido|me fui|me había ida
b1_pluscuamperfecto|Cuando llegaron los invitados, mi hermano ya ___ la casa.|había limpiado|limpió|había limpiada
b1_pluscuamperfecto|Cuando volvimos, el perro ya ___ el sofá.|había roto|rompió|había rompido
b1_ser_estar_adj|La sopa ___ caliente; espera un poco.|está|es|están
b1_ser_estar_adj|Mi vecina ___ muy simpática.|es|está|son
b1_ser_estar_adj|Hoy ___ aburrido; no hay nada que hacer.|estoy|soy|está
b1_ser_estar_adj|La puerta ___ abierta.|está|es|están
b1_ser_estar_adj|Mi barrio ___ muy seguro.|es|está|son
b1_ser_estar_adj|El baño ___ ocupado.|está|es|están
b1_ser_estar_adj|La fiesta ___ en mi casa.|es|está|son
b1_ser_estar_adj|Mi hermano ___ listo; siempre saca buenas notas.|es|está|son
b1_ser_estar_adj|¿Ya ___ lista la cena?|está|es|están
b1_conectores|Me quedé en casa ___ llovía mucho.|porque|aunque|por eso
b1_conectores|Vivo lejos del trabajo; ___, salgo muy temprano.|por eso|aunque|porque
b1_conectores|___ estaba cansada, terminé de limpiar.|Aunque|Porque|Por eso
b1_conectores|El apartamento es pequeño; ___, es muy luminoso.|sin embargo|por eso|porque
b1_conectores|No había pan, ___ fui a la panadería.|así que|aunque|sin embargo
b1_conectores|La casa es grande; ___, tiene jardín.|además|aunque|porque
b1_conectores|___ no tenías llaves, te esperé.|Como|Aunque|Por eso
b1_conectores|Yo cocino; mi esposo, ___, lava los platos.|en cambio|por eso|porque
b1_conectores|Escucho la radio ___ cocino.|mientras|aunque|por eso
b1_desde_hace|Vivo en este barrio ___ 2015.|desde|desde hace|hace
b1_desde_hace|Conozco a mi vecina ___ diez años.|desde hace|desde|durante
b1_desde_hace|Me mudé ___ tres meses.|hace|desde|desde hace
b1_desde_hace|Viví en Chile ___ cinco años seguidos.|durante|desde|hace
b1_desde_hace|No llueve ___ el viernes.|desde|desde hace|hace
b1_desde_hace|Compré este sofá ___ un año.|hace|desde|durante
b1_desde_hace|No veo a mis primos ___ mucho tiempo.|desde hace|desde|durante
b1_desde_hace|Dormí la siesta ___ toda la tarde.|durante|desde|hace
b1_desde_hace|Tengo este perro ___ que era un cachorro.|desde|desde hace|hace

# ── B2 ──
b2_imperf_subj|Mi mamá me pidió que ___ la mesa.|pusiera|ponga|ponía
b2_imperf_subj|Queríamos que los niños ___ temprano.|se durmieran|se duerman|se dormían
b2_imperf_subj|El dueño nos dijo que ___ el alquiler el lunes.|pagáramos|paguemos|pagábamos
b2_imperf_subj|No creía que el vecino ___ tan amable.|fuera|sea|era
b2_imperf_subj|Me alegró que ___ a la fiesta.|vinieras|vengas|venías
b2_imperf_subj|Mis padres querían que ___ medicina.|estudiara|estudie|estudiaba
b2_imperf_subj|Le pedí al plomero que ___ el lunes.|viniera|venga|venía
b2_imperf_subj|Fue una pena que no ___ ir a la boda.|pudieras|puedas|podías
b2_imperf_subj|Era necesario que ___ la casa antes de mudarnos.|limpiáramos|limpiemos|limpiábamos
b2_si_hipotesis|Si ___ más espacio, tendría un perro.|tuviera|tendría|tenga
b2_si_hipotesis|Si ___ cerca del trabajo, iría caminando.|viviera|viviría|viva
b2_si_hipotesis|Si no ___ tanto, saldríamos al parque.|lloviera|llovería|llueva
b2_si_hipotesis|Si ___ cocinar, invitaría a mis amigos.|supiera|sabría|sepa
b2_si_hipotesis|Si ___ rico, compraría una casa en la playa.|fuera|sería|sea
b2_si_hipotesis|Si ___ un jardín, plantaría tomates.|tuviéramos|tendríamos|tengamos
b2_si_hipotesis|Si mi hermano ___ más ordenado, su cuarto estaría limpio.|fuera|sería|sea
b2_si_hipotesis|Si ___ menos ruido, dormiría mejor.|hubiera|habría|haya
b2_si_hipotesis|Si ___ tiempo, pintaría la casa.|tuviera|tendría|tenga
b2_si_principal|Si tuviera un auto, ___ a mis padres más seguido.|visitaría|visitaré|visitara
b2_si_principal|Si viviera en el campo, ___ más tranquilo.|estaría|estaré|estuviera
b2_si_principal|Si ganara la lotería, ___ de trabajar.|dejaría|dejaré|dejara
b2_si_principal|Si fuera tú, ___ con el dueño.|hablaría|hablaré|hablara
b2_si_principal|Si tuviéramos más espacio, ___ a mi abuela a vivir con nosotros.|invitaríamos|invitaremos|invitáramos
b2_si_principal|Si no hiciera frío, ___ en el balcón.|cenaríamos|cenaremos|cenáramos
b2_si_principal|Si supiera arreglarlo, no ___ al técnico.|llamaría|llamaré|llamara
b2_si_principal|Si el metro llegara a mi barrio, ___ menos tiempo en el tráfico.|perdería|perderé|perdiera
b2_si_principal|Si tuviera un perro, lo ___ todos los días.|sacaría|sacaré|sacara
b2_subj_duda|No creo que ___ en casa a esta hora.|estén|están|estar
b2_subj_duda|Dudo que el plomero ___ hoy.|venga|viene|venir
b2_subj_duda|Es posible que ___ esta tarde.|llueva|llueve|llover
b2_subj_duda|No estoy seguro de que la tienda ___ abierta.|esté|está|estar
b2_subj_duda|Puede que ___ que mudarnos el año que viene.|tengamos|tenemos|tener
b2_subj_duda|Es probable que el vecino ___ de viaje.|esté|está|estar
b2_subj_duda|No pienso que ___ buena idea pintar de negro.|sea|es|ser
b2_subj_duda|Dudo que los niños ___ su cuarto solos.|ordenen|ordenan|ordenar
b2_subj_duda|No me parece que el alquiler ___ caro.|sea|es|ser
b2_subj_relativo|Busco un apartamento que ___ balcón.|tenga|tiene|tener
b2_subj_relativo|¿Conoces a alguien que ___ arreglar lavadoras?|sepa|sabe|saber
b2_subj_relativo|Necesito una niñera que ___ los fines de semana.|pueda|puede|poder
b2_subj_relativo|No hay nadie en mi casa que ___ madrugar.|quiera|quiere|querer
b2_subj_relativo|Quiero vivir en un barrio que ___ tranquilo.|sea|es|ser
b2_subj_relativo|Busco una tienda que ___ abierta los domingos.|esté|está|estar
b2_subj_relativo|No conozco a nadie que ___ tantas plantas.|tenga|tiene|tener
b2_subj_relativo|Necesitamos una mesa que ___ en la cocina.|quepa|cabe|caber
b2_subj_relativo|¿Hay algún mercado que ___ fruta barata?|venda|vende|vender
b2_finalidad|Te dejo las llaves para que ___ entrar.|puedas|puedes|poder
b2_finalidad|Hablo bajo para que el bebé no se ___.|despierte|despierta|despertar
b2_finalidad|Cerré la ventana para que no ___ el frío.|entrara|entraba|entrar
b2_finalidad|Te llamo para que me ___ con la mudanza.|ayudes|ayudas|ayudar
b2_finalidad|Puse una nota para que nadie ___ la puerta.|abriera|abría|abrir
b2_finalidad|Compré otra cama para que mis primos ___ aquí.|duerman|duermen|dormir
b2_finalidad|Les doy dinero a mis hijos para que ___ el almuerzo.|compren|compran|comprar
b2_finalidad|Escribo la lista para que no se nos ___ nada.|olvide|olvida|olvidar
b2_finalidad|Dejé la luz prendida para que ___ el camino.|vieras|veías|ver
b2_estilo_indirecto|Mi mamá dijo: "La cena está lista". → Dijo que la cena ___ lista.|estaba|está|estuvo
b2_estilo_indirecto|El vecino dijo: "Me mudo en marzo". → Dijo que se ___ en marzo.|mudaba|muda|mudó
b2_estilo_indirecto|Ana dijo: "Tengo frío". → Dijo que ___ frío.|tenía|tengo|tuvo
b2_estilo_indirecto|Mi hijo dijo: "Ya hice la tarea". → Dijo que ya ___ la tarea.|había hecho|hice|hacía
b2_estilo_indirecto|Pedro dijo: "Mañana llevaré el pastel". → Dijo que al día siguiente ___ el pastel.|llevaría|llevará|llevó
b2_estilo_indirecto|Mi papá dijo: "No encuentro las llaves". → Dijo que no ___ las llaves.|encontraba|encuentro|encontró
b2_estilo_indirecto|La señora dijo: "Nunca he vivido sola". → Dijo que nunca ___ sola.|había vivido|ha vivido|vivió
b2_estilo_indirecto|Mi mamá me dijo: "Ordena tu cuarto". → Me dijo que ___ mi cuarto.|ordenara|ordena|ordenaba
b2_estilo_indirecto|Los niños dijeron: "Queremos ir al parque". → Dijeron que ___ ir al parque.|querían|queremos|quisieron
b2_pasiva_se|En esta tienda ___ muebles usados.|se venden|se vende|venden se
b2_pasiva_se|___ apartamento en el centro.|Se alquila|Se alquilan|Alquila se
b2_pasiva_se|En mi casa ___ a las ocho.|se cena|se cenan|cena se
b2_pasiva_se|Aquí ___ la basura los martes.|se recoge|se recogen|recoge se
b2_pasiva_se|___ clases de cocina en el centro cultural.|Se dan|Se da|Dan se
b2_pasiva_se|En mi barrio ___ muchas casas nuevas.|se construyen|se construye|construyen se
b2_pasiva_se|___ cuartos para estudiantes.|Se rentan|Se renta|Rentan se
b2_pasiva_se|En esta panadería ___ el mejor pan de la ciudad.|se hace|se hacen|hace se
b2_pasiva_se|Por la noche ___ los ruidos de la calle.|se oyen|se oye|oyen se
b2_pasiva_ser|La casa ___ por mi abuelo.|fue construida|estuvo construida|fue construido
b2_pasiva_ser|El parque ___ el año pasado.|fue renovado|estuvo renovado|fue renovada
b2_pasiva_ser|Los vecinos ___ a una reunión.|fueron invitados|estuvieron invitados|fueron invitadas
b2_pasiva_ser|La calle ___ por la policía.|fue cerrada|estuvo cerrada|fue cerrado
b2_pasiva_ser|Las ventanas ___ por un técnico.|fueron reparadas|estuvieron reparadas|fueron reparados
b2_pasiva_ser|El edificio ___ en 1980.|fue construido|estuvo construido|fue construida
b2_pasiva_ser|La fiesta ___ por los vecinos.|fue organizada|estuvo organizada|fue organizado
b2_pasiva_ser|Los muebles ___ por un carpintero.|fueron hechos|estuvieron hechos|fueron hechas
b2_pasiva_ser|La nueva biblioteca ___ por la alcaldesa.|fue inaugurada|estuvo inaugurada|fue inaugurado
b2_perifrasis|¿Ya no fumas? — No, ___ fumar el año pasado.|dejé de|volví a|acabo de
b2_perifrasis|___ llegar a casa; todavía no me cambio de ropa.|Acabo de|Dejo de|Vuelvo a
b2_perifrasis|Se fue la luz y luego ___ funcionar el refrigerador.|volvió a|dejó de|acaba de
b2_perifrasis|___ cocinar a los diez años.|Empecé a|Dejé de|Acabo de
b2_perifrasis|Mi abuela ___ caminar todas las mañanas; es su costumbre.|suele|deja de|acaba de
b2_perifrasis|Cuando vio el desorden, ___ gritar.|se puso a|dejó de|acabó de
b2_perifrasis|El grifo ___ gotear; ya está arreglado.|dejó de|volvió a|se puso a
b2_perifrasis|Se me rompió la lámpara nueva y ___ comprar otra.|tuve que|dejé de|acabé de
b2_perifrasis|___ vivir con mis padres después del divorcio.|Volví a|Dejé de|Acabo de
b2_a_pesar_de|A pesar de ___ cansado, salí con mis amigos.|estar|estaba|esté
b2_a_pesar_de|A pesar de ___ pequeño, el apartamento es cómodo.|ser|es|sea
b2_a_pesar_de|A pesar de ___ temprano, llegué tarde.|salir|salí|salga
b2_a_pesar_de|A pesar de ___ en el centro, la calle es tranquila.|estar|está|esté
b2_a_pesar_de|A pesar de ___ poco dinero, viven bien.|tener|tienen|tengan
b2_a_pesar_de|A pesar de ___ la casa, sigue sucia.|limpiar|limpié|limpie
b2_a_pesar_de|A pesar de ___ vecinos desde hace años, no nos conocemos.|ser|somos|seamos
b2_a_pesar_de|A pesar de ___ mucho, no encontré las llaves.|buscar|busqué|busque
b2_a_pesar_de|A pesar de ___ frío, los niños jugaron afuera.|hacer|hacía|haga
b2_relativos_prep|La casa ___ vivo es antigua.|en la que|que|cuya
b2_relativos_prep|El vecino ___ hablé es muy simpático.|con el que|que|cuyo
b2_relativos_prep|Mi amiga, ___ casa es enorme, hace fiestas cada mes.|cuya|que|cuyo
b2_relativos_prep|La señora ___ le compro el pan es muy amable.|a la que|que|cuya
b2_relativos_prep|Es el barrio ___ te hablé.|del que|que|cuyo
b2_relativos_prep|Es el amigo ___ comparto el apartamento.|con quien|que|cuyo
b2_relativos_prep|El edificio ___ ventanas son azules es el mío.|cuyas|que|cuyos
b2_relativos_prep|La calle ___ vivo tiene mucho tráfico.|en la que|que|cuya
b2_relativos_prep|El chico ___ le presté mi bici es mi primo.|al que|que|cuyo
b2_probabilidad|No contesta el teléfono; ___ dormido.|estará|está|estaría
b2_probabilidad|¿Dónde están mis llaves? — ___ en tu chaqueta.|Estarán|Están|Estarían
b2_probabilidad|El vecino tiene muchas visitas; ___ su cumpleaños.|será|es|sería
b2_probabilidad|¿Qué hora es? — ___ las tres.|Serán|Son|Serían
b2_probabilidad|Hay mucho tráfico; ___ un accidente.|habrá|hay|habría
b2_probabilidad|El perro ladra; ___ alguien en la puerta.|habrá|hay|habría
b2_probabilidad|Mi hijo no ha llegado; ___ con sus amigos.|estará|está|estaría
b2_probabilidad|Esa casa es enorme; ___ muy cara.|será|es|sería
b2_probabilidad|No hay luz en el edificio; ___ un problema eléctrico.|habrá|hay|habría

# ── C1 ──
c1_si_pasado|Si ___ el paraguas, no me habría mojado.|hubiera llevado|habría llevado|había llevado
c1_si_pasado|Si ___ antes, no habríamos llegado tarde.|hubiéramos salido|habríamos salido|habíamos salido
c1_si_pasado|Si me ___, te habría ayudado con la mudanza.|hubieras llamado|habrías llamado|habías llamado
c1_si_pasado|Si ___ la puerta, el perro no se habría escapado.|hubieras cerrado|habrías cerrado|habías cerrado
c1_si_pasado|Si ___ la lista, no se nos habría olvidado la leche.|hubiéramos hecho|habríamos hecho|habíamos hecho
c1_si_pasado|Si no ___ tan tarde, no estaría tan cansado.|me hubiera acostado|me habría acostado|me había acostado
c1_si_pasado|Si ___ el alquiler a tiempo, no habríamos pagado multa.|hubiéramos pagado|habríamos pagado|habíamos pagado
c1_si_pasado|Si ___ que venías, habría preparado algo.|hubiera sabido|habría sabido|había sabido
c1_si_pasado|Si ___ el despertador, no habría perdido el autobús.|hubiera oído|habría oído|había oído
c1_si_pasado|Si ___ más temprano, habrías conocido a mis vecinos.|hubieras llegado|habrías llegado|habías llegado
c1_mixta|Si hubiera comprado esa casa, ahora ___ en la playa.|viviría|habría vivido|viviera
c1_mixta|Si hubiéramos ahorrado más, ahora ___ un auto.|tendríamos|habríamos tenido|tuviéramos
c1_mixta|Si hubiera aprendido a cocinar, ahora no ___ tanto en restaurantes.|gastaría|habría gastado|gastara
c1_mixta|Si me hubiera acostado temprano, ahora no ___ tanto sueño.|tendría|habría tenido|tuviera
c1_mixta|Si hubieras arreglado el techo, ahora no ___ goteras.|habría|habría habido|hubiera
c1_mixta|Si no nos hubiéramos mudado, ahora ___ cerca de mis padres.|estaríamos|habríamos estado|estuviéramos
c1_mixta|Si hubiera estudiado más, ahora ___ un trabajo mejor.|tendría|habría tenido|tuviera
c1_mixta|Si hubiera traído el abrigo, ahora no ___ frío.|tendría|habría tenido|tuviera
c1_mixta|Si hubieran pintado la casa, ahora ___ más bonita.|estaría|habría estado|estuviera
c1_mixta|Si no hubiera adoptado al perro, ahora ___ más solo.|estaría|habría estado|estuviera
c1_ojala|Mañana es la fiesta. ¡Ojalá no ___!|llueva|hubiera llovido|llueve
c1_ojala|Perdí las llaves. ¡Ojalá ___ hecho una copia!|hubiera|haya|había
c1_ojala|Mi apartamento es muy pequeño. ¡Ojalá ___ más grande!|fuera|haya sido|es
c1_ojala|¡Ojalá ___ buen tiempo el fin de semana!|haga|hubiera hecho|hace
c1_ojala|Me quedé dormido. ¡Ojalá ___ puesto la alarma!|hubiera|haya|habría
c1_ojala|Vivo lejos de todo. ¡Ojalá ___ un metro cerca!|hubiera|haya habido|hay
c1_ojala|¡Ojalá mis vecinos ___ menos ruido esta noche!|hagan|hubieran hecho|hacen
c1_ojala|No fui a la boda de mi prima. ¡Ojalá ___ ido!|hubiera|haya|había
c1_ojala|No sé cocinar. ¡Ojalá ___ hacerlo como mi abuela!|supiera|haya sabido|sé
c1_ojala|Gasté todo el sueldo. ¡Ojalá no lo ___ gastado!|hubiera|haya|habría
c1_como_si|Habla como si ___ el dueño de la casa.|fuera|es|sea
c1_como_si|Duerme como si no ___ dormido en días.|hubiera|había|haya
c1_como_si|Me trata como si ___ un niño.|fuera|era|sea
c1_como_si|Gasta dinero como si ___ millonario.|fuera|es|sea
c1_como_si|Actúa como si no ___ nada.|pasara|pasaba|pase
c1_como_si|La casa estaba ordenada como si nadie ___ allí.|viviera|vivía|viva
c1_como_si|Me miró como si no me ___.|conociera|conocía|conozca
c1_como_si|Come como si no ___ comido en todo el día.|hubiera|había|haya
c1_como_si|Siguió hablando como si nada ___ pasado.|hubiera|había|haya
c1_como_si|Llueve como si ___ el fin del mundo.|fuera|era|sea
c1_concesivas|Por mucho que ___, el vecino no va a bajar la música.|te quejes|te quejas|quejarte
c1_concesivas|Por más que ___ el sábado, no terminarás de ordenar.|limpies|limpias|limpiar
c1_concesivas|Aun cuando ___ caro, vale la pena vivir en el centro.|sea|es|ser
c1_concesivas|Por mucho que ___, no vas a encontrar un apartamento tan barato.|busques|buscas|buscar
c1_concesivas|Por más que me lo ___, no voy a prestarte el auto.|pidas|pides|pedir
c1_concesivas|Aun cuando ___ tarde, avísame que llegaste bien.|llegues|llegas|llegar
c1_concesivas|Por mucho que ___ mañana, no llegarás a tiempo.|corras|corres|correr
c1_concesivas|Por más que ___ al gato, no va a obedecerte.|le hables|le hablas|hablarle
c1_concesivas|Aun cuando no ___ ganas, ven a la cena familiar.|tengas|tienes|tener
c1_concesivas|Por mucho que ___ la casa, siempre habrá algo que arreglar.|arregles|arreglas|arreglar
c1_condicion_alt|Te presto el auto siempre que lo ___ con gasolina.|devuelvas|devuelves|devolverás
c1_condicion_alt|Puedes hacer la fiesta con tal de que no ___ mucho ruido.|hagas|haces|harás
c1_condicion_alt|No llames antes de las nueve a menos que ___ urgente.|sea|es|será
c1_condicion_alt|En caso de que ___ la luz, hay velas en el cajón.|se vaya|se va|se irá
c1_condicion_alt|Iremos al parque siempre y cuando no ___.|llueva|llueve|lloverá
c1_condicion_alt|El perro puede subir al sofá con tal de que ___ limpio.|esté|está|estará
c1_condicion_alt|No te mudes a no ser que ___ un lugar mejor.|encuentres|encuentras|encontrarás
c1_condicion_alt|Puedes invitar a tus amigos siempre que ___ antes de las diez.|se vayan|se van|se irán
c1_condicion_alt|Te espero para cenar a menos que ___ muy tarde.|llegues|llegas|llegarás
c1_condicion_alt|Deja una llave al vecino en caso de que ___ un problema.|haya|hay|habrá
c1_se_involuntario|___ las llaves dentro de la casa.|Se me quedaron|Se me quedó|Se quedaron
c1_se_involuntario|A mi hijo ___ el vaso.|se le cayó|se le cayeron|se cayó
c1_se_involuntario|___ comprar el pan.|Se me olvidó|Se me olvidaron|Se olvidó
c1_se_involuntario|A nosotros ___ las plantas en vacaciones.|se nos secaron|se nos secó|se secaron
c1_se_involuntario|A mi mamá ___ el arroz.|se le quemó|se le quemaron|se quemó
c1_se_involuntario|¿___ los lentes otra vez, abuelo?|Se le perdieron|Se le perdió|Se perdieron
c1_se_involuntario|A ellos ___ la leche.|se les acabó|se les acabaron|se acabó
c1_se_involuntario|Perdón, ___ el plato.|se me rompió|se me rompieron|se rompió
c1_se_involuntario|A ti siempre ___ las cosas.|se te olvidan|se te olvida|se olvidan
c1_se_involuntario|A la vecina ___ el gato.|se le escapó|se le escaparon|se escapó
c1_lo_adj|No sabes ___ ruidoso que es mi vecino.|lo|qué|tan
c1_lo_adj|Me sorprendió ___ limpia que estaba la casa.|lo|qué|muy
c1_lo_adj|Fíjate en ___ grandes que están los niños.|lo|qué|tan
c1_lo_adj|Nadie imagina ___ difícil que es criar tres hijos.|lo|muy|tan
c1_lo_adj|Por ___ cara que es la vida aquí, vamos a mudarnos.|lo|qué|muy
c1_lo_adj|Me encanta ___ tranquilo que es este barrio.|lo|muy|tan
c1_lo_adj|No te imaginas ___ cansada que estoy.|lo|muy|tan
c1_lo_adj|Me preocupa ___ poco que comen los niños.|lo|qué|muy
c1_lo_adj|¿Viste ___ bonito que quedó el jardín?|lo|muy|tan
c1_lo_adj|Recuerdo ___ feliz que era en esa casa.|lo|muy|tan
c1_verbos_cambio|Cuando vio el desorden, mi mamá ___ furiosa.|se puso|se volvió|se hizo
c1_verbos_cambio|Con los años, mi vecino ___ muy desconfiado.|se volvió|se puso|llegó a ser
c1_verbos_cambio|Mi primo ___ rico con su negocio.|se hizo|se puso|se volvió a
c1_verbos_cambio|Al ver la cuenta de la luz, ___ pálido.|se puso|se hizo|llegó a ser
c1_verbos_cambio|Después de muchos años, ___ jefe de la empresa.|llegó a ser|se puso|se volvió a
c1_verbos_cambio|Desde que tiene hijos, ___ más paciente.|se ha vuelto|se ha puesto a|ha llegado
c1_verbos_cambio|El niño ___ rojo de vergüenza.|se puso|se hizo|llegó a ser
c1_verbos_cambio|Mi hermana ___ budista hace años.|se hizo|se puso|se puso a
c1_verbos_cambio|Con tanto ruido, ___ muy nervioso.|se puso|se hizo|llegó
c1_verbos_cambio|Cuando le dieron la casa, ___ contentísima.|se puso|se hizo|llegó a ser
c1_inf_compuesto|Después de ___ la casa, nos sentamos a descansar.|haber limpiado|limpiar ya|haber limpiando
c1_inf_compuesto|Me arrepiento de no ___ a mis abuelos más seguido.|haber visitado|visitar ya|haber visitando
c1_inf_compuesto|Gracias por ___ a mi perro.|haber cuidado|cuidar ya|haber cuidando
c1_inf_compuesto|Tras ___ diez años en Lima, volvió a su pueblo.|haber vivido|vivir ya|haber viviendo
c1_inf_compuesto|Siento no ___ a tu fiesta.|haber ido|ir ya|haber yendo
c1_inf_compuesto|Después de ___ todo el día, estaba agotada.|haber trabajado|trabajar ya|haber trabajando
c1_inf_compuesto|Estoy feliz de ___ a este barrio.|haberme mudado|mudarme ya|haberme mudando
c1_inf_compuesto|Lo multaron por ___ la basura en la calle.|haber tirado|tirar ya|haber tirando
c1_inf_compuesto|Después de ___ la mesa, llamamos a todos a cenar.|haber puesto|poner ya|haber poniendo
c1_inf_compuesto|Recuerdo ___ muy feliz en esa casa.|haber sido|ser ya|haber siendo

# ── C2 ──
c2_de_infinitivo|___, te habría guardado comida.|De haberlo sabido|De lo haber sabido|De haber sabiéndolo
c2_de_infinitivo|___ antes, te habría ayudado.|De habérmelo dicho|De me lo haber dicho|De haber diciéndomelo
c2_de_infinitivo|___ el paraguas, no te habrías mojado.|De haberte llevado|De te haber llevado|De haber llevándote
c2_de_infinitivo|___, no habrías perdido el autobús.|De haberte levantado antes|De te haber levantado antes|De haber levantándote antes
c2_de_infinitivo|___ a tiempo, la planta no se habría secado.|De haberla regado|De la haber regado|De haber regándola
c2_de_infinitivo|___ la verdad, no se habría enojado.|De haberle dicho|De le haber dicho|De haber diciéndole
c2_de_infinitivo|___ bien, no se habría roto el florero.|De haberlo guardado|De lo haber guardado|De haber guardándolo
c2_de_infinitivo|___ con el vecino, habríamos evitado el problema.|De habernos reunido|De nos haber reunido|De haber reuniéndonos
c2_de_infinitivo|___ en las llaves, no te habrías quedado afuera.|De haberte fijado|De te haber fijado|De haber fijándote
c2_de_infinitivo|___ a la fiesta, te habría encantado.|De haberte animado|De te haber animado|De haber animándote
c2_reduplicadas|___, mañana nos mudamos.|Pase lo que pase|Pasa lo que pasa|Pase lo que pasa
c2_reduplicadas|___, la casa siempre está desordenada.|Hagamos lo que hagamos|Hacemos lo que hacemos|Hagamos lo que hacemos
c2_reduplicadas|___, el domingo comemos con la familia.|Llueva o no llueva|Llueve o no llueve|Llueva o no llueve
c2_reduplicadas|___, tienes que ordenar tu cuarto.|Quieras o no quieras|Quieres o no quieres|Quieras o no quieres
c2_reduplicadas|___, la vida en el centro es cara.|Lo mires como lo mires|Lo miras como lo miras|Lo mires como lo miras
c2_reduplicadas|___, esa casa no se vende.|Ofrezcan lo que ofrezcan|Ofrecen lo que ofrecen|Ofrezcan lo que ofrecen
c2_reduplicadas|___, llegaremos tarde.|Vayamos por donde vayamos|Vamos por donde vamos|Vayamos por donde vamos
c2_reduplicadas|___, el vecino siempre se queja.|Digamos lo que digamos|Decimos lo que decimos|Digamos lo que decimos
c2_reduplicadas|___, voy a pintar la casa de azul.|Digan lo que digan|Dicen lo que dicen|Digan lo que dicen
c2_reduplicadas|___, el arreglo cuesta lo mismo.|Llames a quien llames|Llamas a quien llamas|Llames a quien llamas
c2_por_adj_que|Por muy cansado que ___, lava los platos antes de dormir.|estés|estás|estar
c2_por_adj_que|Por muy pequeña que ___ la casa, siempre hay lugar para uno más.|sea|es|ser
c2_por_adj_que|Por muy tarde que ___, llámame cuando llegues.|sea|es|ser
c2_por_adj_que|Por muy barato que ___ el alquiler, no viviría tan lejos.|fuera|era|ser
c2_por_adj_que|Por muy ocupado que ___, siempre tiene tiempo para su familia.|esté|está|estar
c2_por_adj_que|Por muy bien que ___, siempre se te olvida algo.|te organices|te organizas|organizarte
c2_por_adj_que|Por muy rápido que ___, no llegarás antes que el metro.|manejes|manejas|manejar
c2_por_adj_que|Por muy amable que ___ el vecino, no le prestes las llaves.|parezca|parece|parecer
c2_por_adj_que|Por muy temprano que me ___ mañana, no terminaré todo.|levante|levanto|levantar
c2_por_adj_que|Por muy limpia que ___ la casa, el perro la ensucia.|esté|está|estar
c2_ni_que|¿Tres horas en el baño? ¡Ni que ___ un spa!|fuera|es|sea
c2_ni_que|¿Tanta comida para dos? ¡Ni que ___ un ejército!|fuéramos|somos|seamos
c2_ni_que|¿Por qué gritas? ¡Ni que ___ sorda!|estuviera|estoy|esté
c2_ni_que|¿Otra vez tarde? ¡Ni que ___ tan lejos!|vivieras|vives|vivas
c2_ni_que|¿Te quejas de lavar un plato? ¡Ni que ___ lavado todos!|hubieras|habías|hayas
c2_ni_que|¿Tanto ruido por una fiesta? ¡Ni que ___ la primera vez!|fuera|es|sea
c2_ni_que|¿Por qué me miras así? ¡Ni que ___ un fantasma!|hubieras visto|habías visto|hayas visto
c2_ni_que|¿Te vas a vivir solo? ¡Ni que ___ cocinar!|supieras|sabes|sepas
c2_ni_que|¿Cuatro despertadores? ¡Ni que ___ tanto sueño!|tuvieras|tienes|tengas
c2_ni_que|¿Pagaste eso por un sofá? ¡Ni que ___ de oro!|fuera|es|sea
c2_conectores|El apartamento es caro; ___, está muy bien ubicado.|no obstante|dado que|a fin de que
c2_conectores|___ la calle estaba cerrada, tuvimos que dar la vuelta.|Dado que|No obstante|A fin de que
c2_conectores|Dejamos una llave al vecino ___ pueda regar las plantas.|a fin de que|dado que|no obstante
c2_conectores|Puedes quedarte en casa ___ ayudes con las tareas.|siempre y cuando|sin embargo|debido a
c2_conectores|___ el ruido, logramos dormir.|Pese a|Puesto que|Así pues
c2_conectores|Subió el alquiler; ___, buscamos otra casa.|por consiguiente|si bien|a pesar de
c2_conectores|___ el barrio es tranquilo, de noche hay poca luz.|Si bien|Por ende|Debido a
c2_conectores|Se suspendió la reunión de vecinos ___ la lluvia.|debido a|dado que|si bien
c2_conectores|Todos estamos de acuerdo; ___, pintaremos la fachada.|así pues|si bien|pese a
c2_conectores|___ llegues a casa, mándame un mensaje.|En cuanto|Pese a|Debido a
c2_cuanto_mas|Cuanto más ___ la casa ahora, menos tendremos que limpiar el domingo.|ordenemos|ordenamos|ordenaremos
c2_cuanto_mas|Cuanto antes ___, antes llegaremos.|salgamos|salimos|saldremos
c2_cuanto_mas|Cuanto más ___ en ese barrio, más te gustará.|vivas|vives|vivirás
c2_cuanto_mas|Cuanto menos ___ este mes, más podremos ahorrar.|gastemos|gastamos|gastaremos
c2_cuanto_mas|Cuantas más personas ___ a la fiesta, más divertida será.|vengan|vienen|vendrán
c2_cuanto_mas|Cuanto más ___ el perro mañana, más tranquilo estará.|camine|camina|caminará
c2_cuanto_mas|Cuanto más tarde ___ esta noche, peor dormirás.|cenes|cenas|cenarás
c2_cuanto_mas|Cuanto más ___ a los vecinos, mejor te llevarás con ellos.|conozcas|conoces|conocerás
c2_cuanto_mas|Cuanto más ___ mi abuela, más rica le salía la comida.|cocinaba|cocinara|cocinaría
c2_cuanto_mas|Cuanto más ___ en esta casa, más la quiero.|vivo|viva|viviré
c2_dequeismo|Creo ___ va a llover.|que|de que|en que
c2_dequeismo|Estoy seguro ___ dejé las llaves aquí.|de que|que|en que
c2_dequeismo|Mi mamá me dijo ___ volviera temprano.|que|de que|en que
c2_dequeismo|Me alegro ___ vivas cerca.|de que|que|en que
c2_dequeismo|Insistió ___ lo acompañara.|en que|que|de que
c2_dequeismo|Me acuerdo ___ esta casa era azul.|de que|que|en que
c2_dequeismo|Es probable ___ lleguen tarde.|que|de que|en que
c2_dequeismo|Me di cuenta ___ no había cerrado la puerta.|de que|que|en que
c2_dequeismo|Confío ___ todo salga bien en la mudanza.|en que|que|de que
c2_dequeismo|Los vecinos se oponen ___ construyan otro edificio.|a que|que|de que
c2_haber|Ayer ___ una fiesta en el edificio.|hubo|hubieron|habían
c2_haber|En mi calle ___ muchos árboles antes.|había|habían|hubieron
c2_haber|Mañana ___ cortes de agua en el barrio.|habrá|habrán|hubieron
c2_haber|En el parque ___ varios juegos para niños.|hay|habían|habrán
c2_haber|Este año ___ muchos robos en la zona.|ha habido|han habido|habían
c2_haber|Con un jardín, ___ más espacio para los niños.|habría|habrían|hubieron
c2_haber|En la reunión ___ quejas por el ruido.|hubo|hubieron|habían
c2_haber|Mañana ___ problemas con el tráfico.|puede haber|pueden haber|habrán
c2_haber|En la casa ___ al menos tres gatos; se oyen.|debe haber|deben haber|habían
c2_haber|Antes ___ más tiendas pequeñas en el barrio.|había|habían|hubieron
c2_quien|Quien ___ último, que apague la luz.|salga|sale|saldrá
c2_quien|Quien ___ hambre, que se sirva.|tenga|tiene|tendrá
c2_quien|Quien ___ las llaves mañana, que me las devuelva.|encuentre|encuentra|encontrará
c2_quien|Quien ___ ayudar en la mudanza, que venga el sábado.|pueda|puede|podrá
c2_quien|Quien ___ tarde esta noche, que no haga ruido.|llegue|llega|llegará
c2_quien|Quien ___ la mesa hoy, no tendrá que lavar los platos.|ponga|pone|pondrá
c2_quien|Quien ___ el perro el sábado, que lo saque temprano.|cuide|cuida|cuidará
c2_quien|Quien ___ venir a la fiesta, que me avise.|quiera|quiere|querrá
c2_quien|Quien ___ primero mañana, que prepare el café.|se levante|se levanta|se levantará
c2_quien|Quien ___ la basura esta semana, elegirá la película del viernes.|saque|saca|sacará
c2_sino|No vivo en el centro, ___ en las afueras.|sino|sino que|si no
c2_sino|No compramos la casa, ___ la alquilamos.|sino que|sino|si no
c2_sino|___ te apuras, perderás el autobús.|Si no|Sino|Sino que
c2_sino|No es grande, ___ es muy cómoda.|pero|sino|sino que
c2_sino|No quiero un perro, ___ un gato.|sino|sino que|pero
c2_sino|No solo cocina bien, ___ también limpia.|sino que|sino|si no
c2_sino|No se quedó en casa, ___ salió con sus amigos.|sino que|sino|si no
c2_sino|Ordena tu cuarto; ___, no vas a la fiesta.|si no|sino|sino que
c2_sino|El problema no es la casa, ___ el barrio.|sino|si no|pero
c2_sino|No lo dije yo, ___ mi hermana.|sino|si no|sino que
`;

const reading = `
R1|Cartel en el edificio: "No hay agua de 9:00 a 13:00 por reparaciones." ¿Qué pasa en la mañana?|No habrá agua unas horas|No habrá luz|El edificio estará cerrado|El cartel avisa que no hay agua de 9 a 13.|No habla de luz.|No dice que cierren.
R1|Nota en el refrigerador: "Compra leche, pan y huevos. — Mamá" ¿Qué pide la mamá?|Comprar algunas cosas|Limpiar el refrigerador|Cocinar la cena|Pide leche, pan y huevos.|No pide limpiar.|No pide cocinar.
R1|Aviso: "Se alquila departamento. 2 habitaciones. Cerca del metro." ¿Qué ofrece el aviso?|Un departamento para alquilar|Una casa en venta|Un trabajo|Dice que se alquila.|No se vende.|No es un trabajo.
R1|Cartel en el parque: "Perros con correa, por favor." ¿Qué deben hacer los dueños de perros?|Llevar a sus perros con correa|No entrar con perros|Bañar a los perros|Lo pide el cartel.|Los perros pueden entrar.|No dice eso.
R1|Mensaje: "Llego a las 8. Guárdame comida, porfa. — Tomás" ¿Qué quiere Tomás?|Que le guarden comida|Que lo esperen en la estación|Que cocinen para muchos|Pide que le guarden comida.|No pide eso.|No dice eso.
R1|Horario de la panadería: "Lunes a sábado: 7:00–20:00. Domingo: 8:00–13:00." ¿Cuándo cierra el domingo?|A la una de la tarde|A las ocho de la noche|No abre|El domingo cierra a las 13:00.|Ese es el horario de lunes a sábado.|Sí abre el domingo.
R1|Aviso del edificio: "La basura se saca martes y viernes por la noche." ¿Cuándo se saca la basura?|Martes y viernes en la noche|Todos los días|Solo los domingos|Lo dice el aviso.|No es todos los días.|No menciona domingos.
R1|Nota: "Fui al mercado. Vuelvo en una hora. Las llaves están con la vecina." ¿Dónde están las llaves?|Con la vecina|En el mercado|Debajo de la puerta|Dice que las tiene la vecina.|La persona fue al mercado.|No dice eso.
R1|Invitación: "¡Cumpleaños de Sofi! Sábado 5, a las 4 de la tarde. Trae tu traje de baño." ¿Qué debes llevar?|Traje de baño|Comida|Un regalo grande|Lo pide la invitación.|No pide comida.|No menciona regalo.
R1|Cartel en el ascensor: "Fuera de servicio. Use la escalera." ¿Qué debes hacer?|Subir por la escalera|Esperar el ascensor|Llamar al técnico|El ascensor no funciona.|Está fuera de servicio.|No lo pide.
R2|Mensaje del grupo de vecinos: "Mañana a las 7 viene el técnico del gas. Por favor, dejen a alguien en casa." ¿Qué piden los vecinos?|Que haya alguien en casa mañana|Que paguen el gas|Que salgan temprano|Piden dejar a alguien en casa.|No hablan de pagar.|Es lo contrario.
R2|Mensaje: "Hola, Marta. Mi perro se escapó esta mañana. Es café y pequeño. Si lo ves, avísame. — Rubén" ¿Para qué escribe Rubén?|Para pedir ayuda a encontrar su perro|Para regalar un perro|Para quejarse de un perro|Su perro se escapó.|No lo regala.|No se queja.
R2|Correo del dueño: "El alquiler subirá 5 % a partir de marzo. Los demás términos del contrato no cambian." ¿Qué cambia?|El precio del alquiler|La fecha del contrato|Las reglas del edificio|Sube el alquiler.|Dice que lo demás no cambia.|No menciona reglas.
R2|Mensaje: "Ya no puedo ir el domingo; tengo que trabajar. ¿Lo dejamos para el otro fin de semana? — Lupe" ¿Qué propone Lupe?|Cambiar el plan al otro fin de semana|Cancelar para siempre|Ir el domingo más tarde|Propone otro fin de semana.|Propone una nueva fecha.|Dice que no puede el domingo.
R2|Nota: "Niños: la cena está en el horno. Caliéntenla 10 minutos. Vuelvo a las 9. — Papá" ¿Qué deben hacer los niños?|Calentar la cena|Cocinar algo nuevo|Esperar a papá para comer|Les dice que la calienten.|Ya está hecha.|No pide esperar.
R2|Aviso de la escuela: "El viernes no hay clases por reunión de profesores." ¿Por qué no hay clases el viernes?|Porque los profesores tienen reunión|Porque es feriado|Porque llueve|Es por la reunión.|No menciona feriado.|No habla del clima.
R2|Mensaje: "Te dejé la llave debajo de la maceta. Riega las plantas y dale de comer al gato, por favor." ¿Qué NO pide el mensaje?|Limpiar la casa|Regar las plantas|Alimentar al gato|No lo menciona.|Sí lo pide.|Sí lo pide.
R2|Mensaje de la vecina: "Perdón por el ruido de anoche. Era el cumpleaños de mi hijo. No se repetirá." ¿Qué hace la vecina?|Se disculpa por el ruido|Invita a una fiesta|Se queja del ruido|Pide perdón.|La fiesta ya pasó.|Es ella quien hizo ruido.
R2|Recordatorio: "Pagar la luz antes del día 15 para evitar recargos." ¿Qué pasa si pagas tarde?|Pagarás un recargo|Te cortarán el agua|No pasa nada|Dice que hay recargos.|Habla de la luz, no del agua.|Sí hay consecuencia.
R2|Mensaje: "Mamá, me quedo a dormir en casa de Carla. Mañana voy directo a la escuela." ¿Dónde dormirá?|En casa de Carla|En su casa|En la escuela|Lo dice el mensaje.|Se queda en otra casa.|Va a la escuela mañana.
R3|"Antes vivía en un apartamento en el centro. Era ruidoso, pero estaba cerca de todo. Ahora vivo en las afueras: es tranquilo, aunque paso dos horas al día en el autobús." ¿Qué desventaja tiene vivir en las afueras?|El tiempo de viaje|El ruido|La falta de tranquilidad|Pasa dos horas en el autobús.|El ruido era en el centro.|Dice que es tranquilo.
R3|"En mi familia, el domingo es sagrado: almorzamos todos juntos en casa de mi abuela. Cada uno lleva algo y nadie mira el celular." ¿Qué regla tienen los domingos?|No usar el celular en el almuerzo|Comer en un restaurante|Cocinar solo la abuela|Nadie mira el celular.|Comen en casa de la abuela.|Cada uno lleva algo.
R3|"Desde que tengo un perro, salgo a caminar dos veces al día y conocí a muchos vecinos del parque." ¿Qué cambió con el perro?|Camina más y conoce a más gente|Ya no sale de casa|Se mudó de barrio|Lo dice el texto.|Es lo contrario.|No menciona mudanza.
R3|"Mi hija de 15 años empezó a cocinar los viernes. Al principio la cocina terminaba hecha un desastre, pero ahora prepara cenas deliciosas." ¿Cómo ha progresado la hija?|Ahora cocina muy bien|Dejó de cocinar|Siempre cocinó bien|Ahora prepara cenas deliciosas.|Sigue cocinando.|Al principio no le salía.
R3|"En Buenos Aires mucha gente toma mate con amigos o compañeros. Compartirlo es una forma de hacer amistad." ¿Qué significa compartir el mate?|Una forma de hacer amistad|Una obligación del trabajo|Un remedio para el frío|El texto lo dice.|No es una obligación.|No lo presenta como remedio.
R3|"Vivo con dos compañeros de piso. Hicimos un calendario de tareas: cada semana a uno le toca la cocina, a otro el baño y al otro la basura." ¿Para qué hicieron el calendario?|Para repartir las tareas de la casa|Para organizar fiestas|Para pagar el alquiler|Reparte cocina, baño y basura.|No habla de fiestas.|No habla de dinero.
R3|"Mi abuelo no usa celular. Dice que si alguien quiere hablar con él, que vaya a visitarlo." ¿Qué prefiere el abuelo?|Las visitas en persona|Las videollamadas|Los mensajes de texto|Prefiere que lo visiten.|No usa celular.|No usa celular.
R3|"Cada sábado, en mi barrio hay feria. Los productores venden frutas y verduras más frescas y más baratas que en el supermercado." ¿Qué ventaja tiene la feria?|Productos frescos y baratos|Abre todos los días|Vende ropa|Lo dice el texto.|Es solo los sábados.|Vende frutas y verduras.
R3|"Desde que trabajo desde casa, ahorro tiempo y dinero, pero a veces me siento solo y extraño a mis compañeros." ¿Qué desventaja menciona?|La soledad|Gastar más dinero|Perder tiempo en el tráfico|Dice que se siente solo.|Dice que ahorra.|Ya no viaja.
R3|"Pintamos el cuarto de los niños de azul claro. Ellos eligieron el color y ayudaron a pintar." ¿Quién eligió el color?|Los niños|Los padres|El pintor|Ellos eligieron el color.|No fueron los padres.|No había pintor.
R4|"En muchas ciudades de América Latina, los jóvenes tardan más en irse de la casa de sus padres. Los alquileres altos y los sueldos bajos explican buena parte de esta tendencia." ¿Por qué los jóvenes se quedan más tiempo en casa?|Por razones económicas|Porque no les gusta la independencia|Porque no hay casas|El texto menciona alquileres y sueldos.|No habla de gustos.|Habla del precio, no de la falta.
R4|"Las ollas comunes surgieron en barrios populares para enfrentar crisis económicas. Los vecinos cocinan juntos y comparten los gastos." ¿Qué son las ollas comunes?|Cocinas compartidas entre vecinos|Restaurantes baratos|Tiendas de ollas|Vecinos que cocinan juntos.|No son restaurantes.|No venden ollas.
R4|"Separar la basura en casa parece un gesto pequeño, pero cuando lo hace todo un barrio, la cantidad de residuos que llega al vertedero baja mucho." ¿Qué idea transmite el texto?|Los gestos pequeños suman cuando muchos los hacen|Separar la basura no sirve|Solo el gobierno puede reducir la basura|Lo explica el texto.|Dice lo contrario.|Habla de lo que hace un barrio.
R4|"Las aplicaciones de reparto han cambiado la forma de comer en casa. Son cómodas, pero muchos repartidores trabajan muchas horas sin seguro." ¿Qué problema señala el texto?|Las condiciones de los repartidores|El precio de la comida|La calidad de las aplicaciones|Lo menciona al final.|No habla de precios.|No critica las aplicaciones.
R4|"Las bibliotecas de barrio ya no son solo lugares para leer: ofrecen talleres, internet gratis y espacios para que los niños hagan la tarea." ¿Cómo han cambiado las bibliotecas?|Ofrecen más servicios|Cerraron|Solo prestan libros|Menciona talleres e internet.|No dice que cierren.|Dice 'ya no son solo'.
R4|"Tener plantas en casa mejora el ánimo y el aire, según varios estudios. No hace falta un jardín: basta una ventana con luz." ¿Qué se necesita según el texto?|Una ventana con luz|Un jardín grande|Mucho dinero|Lo dice al final.|Dice que no hace falta.|No habla de dinero.
R4|"En las grandes ciudades, muchos vecinos no se conocen. Algunas comunidades organizan comidas en la calle para recuperar la vida de barrio." ¿Para qué organizan esas comidas?|Para que los vecinos se conozcan|Para vender comida|Para protestar|Buscan recuperar la vida de barrio.|No es para vender.|No es una protesta.
R4|"Las abuelas cumplen un papel clave en muchas familias latinoamericanas: cuidan a los nietos mientras los padres trabajan." ¿Qué papel cumplen las abuelas?|Cuidan a los nietos|Mantienen económicamente a la familia|Trabajan fuera de casa|Lo dice el texto.|No habla de dinero.|Son los padres quienes trabajan.
R4|"Usar la bicicleta para ir al trabajo ahorra dinero y tiempo en ciudades con tráfico, siempre que existan ciclovías seguras." ¿Cuál es la condición?|Que haya ciclovías seguras|Que no llueva|Que el trabajo esté lejos|Dice 'siempre que existan ciclovías'.|No menciona la lluvia.|No dice eso.
R4|"Reparar en vez de tirar: en muchos barrios hay talleres donde se arreglan zapatos, ropa y electrodomésticos por poco dinero." ¿Qué promueve el texto?|Arreglar las cosas en lugar de tirarlas|Comprar cosas nuevas|Vender cosas usadas|Lo dice al inicio.|Es lo contrario.|No habla de vender.
R5|"La casa no es solo un lugar: es una forma de vivir. Por eso, mudarse no es cambiar de dirección, sino de rutinas, vecinos y hasta de manera de ser." ¿Qué sostiene el autor?|Mudarse transforma la vida más allá del lugar|Mudarse es solo un trámite|La casa no importa|Lo explica en la segunda frase.|Dice lo contrario.|Dice que es una forma de vivir.
R5|"Las tareas domésticas siguen repartidas de forma desigual. Aunque muchos hombres dicen 'ayudar', la palabra misma revela que consideran la casa responsabilidad de otra persona." ¿Qué critica el autor?|La idea de que el hombre solo 'ayuda' en casa|Que los hombres no limpien nada|Que las mujeres trabajen fuera|La palabra 'ayudar' revela la desigualdad.|No dice 'nada'.|No critica eso.
R5|"Vivimos rodeados de objetos que casi no usamos. Tal vez la verdadera comodidad no esté en tener más cosas, sino en necesitar menos." ¿Qué propone el texto?|Necesitar menos cosas|Comprar objetos más cómodos|Guardar todo|Lo dice al final.|Es lo contrario.|No propone guardar.
R5|"La rutina tiene mala fama, pero también da seguridad. Quien no tiene ninguna suele sentirse perdido; quien solo tiene rutina, atrapado." ¿Qué idea defiende el autor?|Un equilibrio entre rutina y novedad|Eliminar toda rutina|Vivir siempre con la misma rutina|Critica los dos extremos.|Dice que sin rutina uno se pierde.|Dice que con solo rutina uno se atrapa.
R5|"Se habla de la 'gentrificación' como progreso, pero cuando los alquileres suben, quienes dieron vida al barrio son los primeros en irse." ¿Qué critica el texto?|Que los vecinos de siempre tengan que irse|Que los barrios mejoren|Que bajen los alquileres|Lo dice al final.|No critica la mejora en sí.|Habla de alquileres que suben.
R5|"Comer en familia es una costumbre en retirada. No por falta de cariño, sino por horarios imposibles y pantallas que compiten por nuestra atención." ¿A qué atribuye el autor el cambio?|A los horarios y las pantallas|A la falta de cariño|Al precio de la comida|Lo dice explícitamente.|Lo niega.|No lo menciona.
R5|"El silencio se ha vuelto un lujo en las ciudades. Quien puede pagarlo se aleja del ruido; los demás aprenden a no oírlo." ¿Qué sugiere el autor?|Que el silencio es desigual según el dinero|Que el ruido no molesta|Que todos viven en silencio|Compara a quien puede pagar con los demás.|No dice eso.|Es lo contrario.
R5|"Los niños de hoy juegan menos en la calle. Más que por peligro real, por un miedo que los adultos transmiten aunque las cifras no siempre lo justifiquen." ¿Qué plantea el autor?|Que el miedo pesa más que el peligro real|Que la calle es más peligrosa que nunca|Que los niños no quieren jugar|Dice 'más que por peligro real'.|Pone en duda eso.|No lo dice.
R5|"Una casa ordenada no garantiza una vida ordenada, pero ayuda: el espacio que nos rodea influye en cómo pensamos." ¿Cuál es la idea del texto?|El entorno influye en nuestra mente|El orden lo resuelve todo|El espacio no importa|Lo dice al final.|Dice 'no garantiza'.|Dice lo contrario.
R5|"Prestar una herramienta al vecino parece poco, pero es así como se construye la confianza que luego sostiene a una comunidad en los momentos difíciles." ¿Qué sugiere el texto?|Los pequeños favores crean comunidad|Hay que comprar herramientas propias|No conviene prestar cosas|Lo dice el texto.|No es la idea.|Es lo contrario.
`;

export const VIDA_DIARIA: ThemeBank = {
  id: 'vida-diaria',
  title: 'Vida cotidiana',
  subtitle: 'Casa, família, bairro e rotina',
  icon: 'home-outline',
  grammar,
  reading,
};
