/**
 * Tema: Trabajo (español de América Latina). Una pregunta por línea.
 * Gramática: patrón|frase con ___|correcta|incorrecta1|incorrecta2[|nota en español]
 * Lectura:   R1..R5|texto y pregunta|correcta|incorrecta1|incorrecta2|por qué la correcta|por qué incorrecta1|por qué incorrecta2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_ser_estar|Mi jefa ___ muy simpática.|es|está|son
a1_ser_estar|La oficina ___ en el tercer piso.|está|es|están
a1_ser_estar|Yo ___ ingeniero.|soy|estoy|es
a1_ser_estar|Los informes ___ en la mesa de la sala de juntas.|están|son|está
a1_ser_estar|Hoy mis compañeros ___ muy cansados.|están|son|está
a1_ser_estar|La empresa ___ mexicana.|es|está|son
a1_ser_estar|Nosotros ___ de Bogotá, pero trabajamos en Lima.|somos|estamos|son
a1_ser_estar|¿Dónde ___ tu escritorio?|está|es|están
a1_ser_estar|La reunión ___ a las diez.|es|está|son
a1_presente|Ana ___ en un banco.|trabaja|trabajar|trabajo
a1_presente|Nosotros ___ a las nueve.|empezamos|empezar|empiezan
a1_presente|¿Tú ___ en una oficina?|trabajas|trabajar|trabaja
a1_presente|Mis colegas ___ en la cafetería de la empresa.|comen|comer|come
a1_presente|Yo ___ correos todo el día.|escribo|escribir|escribe
a1_presente|El gerente ___ con los clientes por teléfono.|habla|hablar|hablan
a1_presente|Ustedes ___ mucho, ¿no?|trabajan|trabajar|trabajamos
a1_presente|Carlos ___ cerca de la oficina.|vive|vivir|vivo
a1_presente|Yo ___ el autobús a las siete.|tomo|tomar|toma
a1_irregulares|Yo ___ una reunión a las tres.|tengo|teno|tiene
a1_irregulares|Yo ___ mi trabajo en casa los viernes.|hago|hazo|hace
a1_irregulares|Yo ___ de la oficina a las seis.|salgo|salo|sale
a1_irregulares|Yo no ___ al nuevo director.|conozco|conoco|conoce
a1_irregulares|Yo ___ la computadora en el escritorio.|pongo|pono|pone
a1_irregulares|Yo ___ a la oficina en metro.|voy|vo|va
a1_irregulares|Nosotros ___ salir temprano hoy.|queremos|quieremos|quieren
a1_irregulares|¿___ usted ayudarme con este formulario?|Puede|Pode|Puedo
a1_irregulares|Yo no ___ hablar inglés muy bien.|sé|sabo|sabe
a1_articulo|Trabajo en ___ hospital grande.|un|una|unos
a1_articulo|___ reunión de hoy es muy importante.|La|El|Las
a1_articulo|Necesito ___ computadora nueva.|una|un|unas
a1_articulo|___ clientes llegan a las once.|Los|Las|El
a1_articulo|Mi oficina tiene ___ ventanas grandes.|unas|unos|una
a1_articulo|¿Dónde está ___ impresora?|la|el|las
a1_articulo|___ sueldo es bueno.|El|La|Los
a1_articulo|Tengo ___ idea para el proyecto.|una|un|la
a1_articulo|___ agua de la oficina es gratis.|El|La|Los
a1_concordancia|Es una empresa ___.|pequeña|pequeño|pequeñas
a1_concordancia|Tengo dos jefes muy ___.|buenos|buenas|bueno
a1_concordancia|La sala de juntas es muy ___.|moderna|moderno|modernas
a1_concordancia|Los horarios son ___.|flexibles|flexible|flexibla
a1_concordancia|Mi trabajo es ___.|interesante|interesanta|interesantes
a1_concordancia|Las oficinas están ___.|limpias|limpios|limpia
a1_concordancia|Mi compañera es muy ___.|trabajadora|trabajador|trabajadoras
a1_concordancia|Hoy tengo muchas reuniones ___.|largas|largos|larga
a1_concordancia|El nuevo programa es muy ___.|útil|útila|útiles
a1_hay|En mi oficina ___ diez computadoras.|hay|están|son
a1_hay|La sala de juntas ___ al final del pasillo.|está|hay|es
a1_hay|¿___ una farmacia cerca de la empresa?|Hay|Está|Es
a1_hay|Mis compañeros ___ en la cafetería.|están|hay|son
a1_hay|En la empresa ___ un gimnasio para los empleados.|hay|está|es
a1_hay|El jefe ___ en su oficina.|está|hay|es
a1_hay|No ___ café en la cocina.|hay|está|es
a1_hay|Las carpetas ___ en el cajón.|están|hay|son
a1_hay|En el edificio ___ tres elevadores.|hay|están|son
a1_gustar|A mí ___ mi trabajo.|me gusta|me gustan|yo gusto
a1_gustar|A Laura no ___ las reuniones largas.|le gustan|le gusta|les gustan
a1_gustar|¿A ti ___ trabajar desde casa?|te gusta|te gustan|me gusta
a1_gustar|A nosotros ___ los viernes.|nos gustan|nos gusta|les gustan
a1_gustar|A mis compañeros ___ el nuevo horario.|les gusta|les gustan|le gustan
a1_gustar|A mi jefe ___ los informes cortos.|le gustan|le gusta|me gustan
a1_gustar|A mí no ___ trabajar los sábados.|me gusta|me gustan|yo gusto
a1_gustar|¿A usted ___ las computadoras nuevas?|le gustan|le gusta|te gustan
a1_gustar|A ellos ___ mucho su trabajo.|les encanta|les encantan|le encantan
a1_reflexivos|Yo ___ a las seis para ir al trabajo.|me levanto|levanto|se levanto
a1_reflexivos|Mi jefe ___ Ricardo.|se llama|llama|se llamo
a1_reflexivos|¿A qué hora ___ tú los lunes?|te levantas|levantas|se levantas
a1_reflexivos|Nosotros ___ en la oficina a las ocho.|nos reunimos|reunimos|se reunimos
a1_reflexivos|Los empleados ___ en el vestidor.|se cambian|cambian|se cambiamos
a1_reflexivos|Yo ___ en el gimnasio de la oficina.|me ducho|ducho|se ducho
a1_reflexivos|Mi compañera ___ temprano para trabajar.|se acuesta|acuesta|se acuesto
a1_reflexivos|Ustedes ___ de la oficina muy tarde.|se van|van|nos van
a1_reflexivos|¿Cómo ___ usted?|se llama|llama|se llamas
a1_posesivos|Esta es ___ oficina. Trabajo aquí.|mi|mis|mía
a1_posesivos|¿Dónde están ___ documentos, señor Pérez?|sus|su|suyo
a1_posesivos|Marta, ¿es este ___ celular?|tu|tus|tuyo
a1_posesivos|___ empresa tiene cien empleados. Trabajamos todos aquí.|Nuestra|Nuestro|Nuestras
a1_posesivos|Los clientes dejaron ___ abrigos en la entrada.|sus|su|suyo
a1_posesivos|___ jefe es muy amable. Todos lo queremos.|Nuestro|Nuestra|Nuestros
a1_posesivos|Pedro, ¿estas son ___ llaves?|tus|tu|tuyo
a1_posesivos|Yo trabajo con ___ hermanos en la tienda.|mis|mi|mío
a1_posesivos|Ana y Luis presentan ___ proyecto hoy.|su|sus|suyo
a1_preposiciones|Trabajo ___ una oficina en el centro.|en|a|de
a1_preposiciones|La reunión es ___ las diez.|a|en|de
a1_preposiciones|Voy ___ trabajo en bicicleta.|al|del|en
a1_preposiciones|Salgo ___ trabajo a las seis.|del|al|en
a1_preposiciones|Trabajo ___ lunes a viernes.|de|en|con
a1_preposiciones|Hoy almuerzo ___ mis compañeros.|con|de|en
a1_preposiciones|La oficina está abierta ___ las ocho hasta las seis.|desde|en|a
a1_preposiciones|Necesito un café ___ azúcar, por favor.|sin|con|de
a1_preposiciones|Esta computadora es ___ Laura.|de|a|en
a1_interrogativos|¿___ trabajas? — En un hospital.|Dónde|Cuándo|Quién
a1_interrogativos|¿___ es tu jefe? — El señor Gómez.|Quién|Qué|Dónde
a1_interrogativos|¿___ empieza la reunión? — A las diez.|Cuándo|Dónde|Cuánto
a1_interrogativos|¿___ horas trabajas al día? — Ocho.|Cuántas|Cuántos|Cuánto
a1_interrogativos|¿___ haces? — Soy enfermera.|Qué|Cuál|Quién
a1_interrogativos|¿___ es tu número de oficina? — El 305.|Cuál|Qué|Cuánto
a1_interrogativos|¿___ vas al trabajo? — En metro.|Cómo|Qué|Dónde
a1_interrogativos|¿___ llegas tarde? — Porque había mucho tráfico.|Por qué|Cómo|Cuándo
a1_interrogativos|¿___ cuesta el curso de inglés de la empresa?|Cuánto|Cuántos|Cómo
a1_muy_mucho|Mi trabajo es ___ interesante.|muy|mucho|mucha
a1_muy_mucho|Hoy tengo ___ trabajo.|mucho|muy|mucha
a1_muy_mucho|En la oficina hay ___ gente.|mucha|mucho|muy
a1_muy_mucho|Mi jefe trabaja ___.|mucho|muy|mucha
a1_muy_mucho|Tengo ___ reuniones esta semana.|muchas|muchos|muy
a1_muy_mucho|El nuevo programa es ___ fácil.|muy|mucho|muchos
a1_muy_mucho|Hay ___ clientes en la tienda hoy.|muchos|muchas|muy
a1_muy_mucho|Llegaste ___ tarde a la reunión.|muy|mucho|mucha
a1_muy_mucho|No tengo ___ tiempo para almorzar.|mucho|muy|mucha
# ── A2 ──
a2_preterito|Ayer ___ hasta las ocho de la noche.|trabajé|trabajo|trabajó
a2_preterito|El año pasado mi hermana ___ en una empresa nueva.|empezó|empieza|empecé
a2_preterito|La semana pasada ___ tres entrevistas.|tuve|tengo|tuvo
a2_preterito|El lunes los clientes ___ a las nueve.|llegaron|llegan|llegó
a2_preterito|Anoche ___ todos los correos pendientes.|contesté|contesto|contestó
a2_preterito|En 2020 nosotros ___ a trabajar desde casa.|empezamos|empezar|empezaron
a2_preterito|¿___ el informe ayer?|Terminaste|Terminas|Terminó
a2_preterito|Hace dos días Laura ___ su contrato.|firmó|firma|firmé
a2_preterito|El viernes pasado ___ con el gerente.|hablé|hablo|habló
a2_pret_irregular|Ayer ___ por todo el centro buscando la oficina.|anduve|andé|ando
a2_pret_irregular|El año pasado mi jefe ___ los informes al inglés.|tradujo|tradució|traduce
a2_pret_irregular|La semana pasada ___ que trabajar el sábado.|tuve|tení|tengo
a2_pret_irregular|Ayer no ___ terminar el proyecto.|pude|podí|puedo
a2_pret_irregular|¿Qué ___ el director en la reunión?|dijo|decí|dice
a2_pret_irregular|El lunes ___ en la oficina hasta muy tarde.|estuve|estí|estoy
a2_pret_irregular|Los nuevos empleados ___ ayer por la mañana.|vinieron|venieron|vienen
a2_pret_irregular|¿Dónde ___ los documentos ayer?|pusiste|poniste|pones
a2_pret_irregular|Ayer ___ todo el trabajo antes de las cinco.|hice|hací|hago
a2_imperfecto|Antes yo ___ en una fábrica.|trabajaba|trabajé|trabajo
a2_imperfecto|Cuando era joven, mi papá ___ en el campo.|trabajaba|trabajó|trabaja
a2_imperfecto|En mi trabajo anterior, siempre ___ temprano.|llegaba|llegué|llego
a2_imperfecto|Antes la empresa ___ solo diez empleados.|tenía|tuvo|tiene
a2_imperfecto|Cuando trabajaba en el banco, ___ en autobús todos los días.|iba|fui|voy
a2_imperfecto|En mi primer trabajo, mi jefa ___ muy exigente.|era|fue|es
a2_imperfecto|Antes nosotros ___ los informes a mano.|hacíamos|hicimos|hacemos
a2_imperfecto|De niño, ___ ser bombero.|quería|quise|quiero
a2_imperfecto|Cuando empecé, la oficina ___ en el centro.|estaba|estuvo|está
a2_participio|¿Has ___ el correo del director?|visto|vido|vi
a2_participio|Todavía no he ___ el informe.|escrito|escribido|escribí
a2_participio|¿Quién ha ___ la ventana?|abierto|abrido|abrió
a2_participio|Ya hemos ___ todo el trabajo de hoy.|hecho|hacido|hicimos
a2_participio|Mi jefe ha ___ que mañana no hay reunión.|dicho|decido|dijo
a2_participio|¿Dónde has ___ las facturas?|puesto|ponido|pusiste
a2_participio|La impresora se ha ___ otra vez.|roto|rompido|rompió
a2_participio|El gerente todavía no ha ___ de su viaje.|vuelto|volvido|volvió
a2_participio|Nunca he ___ un error tan grande.|visto|veído|vi
a2_ir_a|Mañana ___ hablar con mi jefe.|voy a|voy|va a
a2_ir_a|El próximo mes la empresa ___ contratar a cinco personas.|va a|va|vamos a
a2_ir_a|¿Qué ___ hacer después de la reunión?|vas a|vas|va a
a2_ir_a|Nosotros ___ terminar el proyecto en marzo.|vamos a|vamos|van a
a2_ir_a|Mis compañeros ___ organizar una fiesta.|van a|van|vamos a
a2_ir_a|Este año ___ pedir un aumento.|voy a|voy|va a
a2_ir_a|¿Ustedes ___ trabajar el sábado?|van a|van|vamos a
a2_ir_a|Ana ___ cambiar de trabajo pronto.|va a|va|vas a
a2_ir_a|Hoy ___ salir temprano de la oficina.|voy a|voy|vamos
a2_comparativos|Mi nuevo trabajo es mejor ___ el anterior.|que|como|de
a2_comparativos|Esta computadora es ___ que la vieja.|mejor|más buena|mayor
a2_comparativos|Mi oficina es tan grande ___ la tuya.|como|que|de
a2_comparativos|Trabajo más ___ cuarenta horas por semana.|de|que|como
a2_comparativos|Este mes tengo ___ trabajo como el mes pasado.|tanto|tan|tanta
a2_comparativos|Mi hermano ___ es abogado.|mayor|más grande|mejor
a2_comparativos|El horario de la tarde es ___ que el de la mañana.|peor|más malo|menor
a2_comparativos|No hay ___ empleados como antes.|tantos|tantas|tan
a2_comparativos|Este proyecto es ___ difícil como el otro.|tan|tanto|más
a2_superlativo|Ana es la empleada más rápida ___ la oficina.|de|que|como
a2_superlativo|Es el mejor sueldo ___ país.|del|que|como
a2_superlativo|Es la reunión más larga ___ año.|del|que|como
a2_superlativo|Pedro es el más joven ___ equipo.|del|que|como
a2_superlativo|Este es el proyecto más importante ___ todos.|de|que|como
a2_superlativo|Es la empresa más grande ___ la ciudad.|de|que|como
a2_superlativo|Lunes es el día más ocupado ___ la semana.|de|que|como
a2_superlativo|Ella es la mejor vendedora ___ mes.|del|que|como
a2_superlativo|Es la oficina más moderna ___ edificio.|del|que|como
a2_pronombres|¿El informe? Ya ___ terminé.|lo|la|le
a2_pronombres|¿La carta? ___ escribo ahora mismo.|La|Lo|Le
a2_pronombres|Mañana ___ mando los documentos a la clienta.|le|la|lo
a2_pronombres|¿Las facturas? ___ tiene el contador.|Las|Los|Les
a2_pronombres|¿Los contratos? ___ firmamos ayer.|Los|Las|Les
a2_pronombres|A mis compañeros ___ di las buenas noticias.|les|los|le
a2_pronombres|¿El correo para el jefe? Ya ___ lo envié.|se|le|les
a2_pronombres|¿Conoces a la nueva gerente? Sí, ___ conocí ayer.|la|le|lo
a2_pronombres|¿Viste a los clientes? — Sí, ___ vi en la recepción.|los|les|las
a2_gerundio|Ahora mismo estoy ___ un informe.|escribiendo|escribir|escrito
a2_gerundio|El gerente está ___ con un cliente.|hablando|hablar|hablado
a2_gerundio|¿Qué estás ___? — Reviso los correos.|haciendo|hacer|hecho
a2_gerundio|Mis compañeros están ___ en la cafetería.|almorzando|almorzar|almorzado
a2_gerundio|Estamos ___ a una persona para el puesto.|buscando|buscar|buscado
a2_gerundio|La impresora está ___ los documentos.|imprimiendo|imprimir|imprimido
a2_gerundio|Laura está ___ una presentación para mañana.|preparando|preparar|preparado
a2_gerundio|Este mes estoy ___ mucho.|trabajando|trabajar|trabajado
a2_gerundio|¿Estás ___ la reunión? Hay mucho ruido.|escuchando|escuchar|escuchado
a2_por_para|Necesito el informe ___ el lunes.|para|por|en
a2_por_para|Trabajo ___ la mañana y estudio en la tarde.|por|para|a
a2_por_para|Te llamo ___ teléfono más tarde.|por|para|en
a2_por_para|Este regalo es ___ mi jefa.|para|por|a
a2_por_para|Estudio inglés ___ conseguir un trabajo mejor.|para|por|a
a2_por_para|Llegué tarde ___ el tráfico.|por|para|de
a2_por_para|Pagué cien dólares ___ el curso.|por|para|en
a2_por_para|Trabajo ___ una empresa de software.|para|por|de
a2_por_para|Gracias ___ tu ayuda con el proyecto.|por|para|de
a2_indefinidos|¿Hay ___ en la oficina? — No, no hay nadie.|alguien|nadie|algo
a2_indefinidos|No tengo ___ reunión hoy.|ninguna|alguna|ningún
a2_indefinidos|¿Necesitas ___? — No, gracias, no necesito nada.|algo|nada|alguien
a2_indefinidos|No conozco a ___ en esta empresa.|nadie|alguien|nada
a2_indefinidos|¿Tienes ___ pregunta sobre el contrato?|alguna|algún|ninguna
a2_indefinidos|No hay ___ problema con tu horario.|ningún|ninguno|algún
a2_indefinidos|Yo no trabajo los domingos. — Yo ___.|tampoco|también|nunca
a2_indefinidos|Yo trabajo desde casa. — Yo ___.|también|tampoco|nunca
a2_indefinidos|Mi jefe no llega tarde ___.|nunca|siempre|nada
a2_imperativo|Por favor, ___ este formulario, Juan.|llena|llenar|llenas
a2_imperativo|___ la puerta, por favor. Hace frío.|Cierra|Cerrar|Cierras
a2_imperativo|Señora Ruiz, ___ aquí, por favor.|firme|firmar|firma
a2_imperativo|___ a mi oficina cuando puedas.|Ven|Venir|Vienes
a2_imperativo|___ cuidado con la máquina, Pedro.|Ten|Tener|Tienes
a2_imperativo|___ el informe en mi escritorio, por favor.|Pon|Poner|Pones
a2_imperativo|Señores, ___ asiento, por favor.|tomen|tomar|toman
a2_imperativo|___ la verdad, Ana. ¿Qué pasó?|Di|Decir|Dices
a2_imperativo|Si terminas pronto, ___ temprano hoy.|sal|salir|sales
# ── B1 ──
b1_subj_deseo|Mi jefe quiere que ___ el informe hoy.|termine|termino|terminar
b1_subj_deseo|Te pido que ___ puntual mañana.|seas|eres|ser
b1_subj_deseo|Espero que te ___ el aumento.|den|dan|dar
b1_subj_deseo|La empresa necesita que los empleados ___ inglés.|hablen|hablan|hablar
b1_subj_deseo|Queremos que ustedes ___ a la reunión.|vengan|vienen|venir
b1_subj_deseo|El cliente pide que le ___ el precio.|bajemos|bajamos|bajar
b1_subj_deseo|Prefiero que ___ por correo, no por teléfono.|me escribas|me escribes|escribirme
b1_subj_deseo|Ojalá que ___ el puesto.|consigas|consigues|conseguir
b1_subj_deseo|Mi jefa me pide que ___ más ordenado.|sea|soy|ser
b1_subj_valor|Es importante que todos ___ las reglas.|sigan|siguen|seguir
b1_subj_valor|Me alegra que ___ en nuestro equipo.|estés|estás|estar
b1_subj_valor|Es necesario que ___ el contrato antes del viernes.|firmes|firmas|firmar
b1_subj_valor|Me molesta que mis compañeros ___ tarde.|lleguen|llegan|llegar
b1_subj_valor|Es mejor que ___ con tu jefe directamente.|hables|hablas|hablar
b1_subj_valor|Es raro que el gerente no ___ todavía.|haya llegado|ha llegado|llegar
b1_subj_valor|Es una pena que Laura ___ la empresa.|deje|deja|dejar
b1_subj_valor|Es normal que ___ nervioso en la entrevista.|estés|estás|estar
b1_subj_valor|Me encanta que la oficina ___ cerca de mi casa.|esté|está|estar
b1_cuando|Cuando ___ a la oficina, llámame.|llegues|llegarás|llegas
b1_cuando|Cuando ___ el proyecto, vamos a celebrar.|terminemos|terminaremos|terminamos
b1_cuando|Te pagarán cuando ___ el trabajo.|entregues|entregarás|entregas
b1_cuando|En cuanto ___ el contrato, empiezas.|firmes|firmarás|firmas
b1_cuando|Cuando ___ jubilado, viajaré por el mundo.|esté|estaré|estoy
b1_cuando|Hablaremos cuando ___ tiempo.|tengas|tendrás|tienes
b1_cuando|Espera aquí hasta que ___ el gerente.|llegue|llegará|llega
b1_cuando|Cuando ___ el informe, envíamelo.|termines|terminarás|terminas
b1_cuando|Cuando ___ más experiencia, pedirás un aumento.|tengas|tendrás|tienes
b1_futuro|El año que viene ___ un nuevo puesto.|tendré|tendría|teneré
b1_futuro|Mañana ___ el resultado de la entrevista.|sabremos|sabríamos|saberemos
b1_futuro|¿___ tiempo para la reunión de mañana?|Tendrás|Tendrías|Tenerás
b1_futuro|El director ___ los cambios el lunes.|dirá|diría|decirá
b1_futuro|Te prometo que ___ el informe a tiempo.|haré|haría|haceré
b1_futuro|La nueva oficina ___ más espacio.|tendrá|tendría|tenerá
b1_futuro|Mis compañeros ___ a la fiesta de fin de año.|vendrán|vendrían|venirán
b1_futuro|Creo que ___ salir temprano el viernes.|podremos|podríamos|poderemos
b1_futuro|¿Quién ___ el nuevo gerente?|será|sería|serará
b1_condicional|¿Te ___ si abro la ventana?|molestaría|molestará|moleste
b1_condicional|Me ___ trabajar en el extranjero.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ con el jefe.|hablaría|hablaré|hable
b1_condicional|Me ___ hablar con el gerente, por favor.|gustaría|gustará|guste
b1_condicional|Con más tiempo, ___ mejor el informe.|haría|haré|haga
b1_condicional|¿Te ___ cambiar de turno conmigo?|importaría|importará|importe
b1_condicional|Yo en tu lugar, no ___ ese trabajo.|aceptaría|aceptaré|acepte
b1_condicional|Nos ___ saber su opinión sobre el servicio.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ el contrato antes de firmarlo.|leería|leeré|lea
b1_contraste_pasado|Estaba en una reunión cuando ___ mi celular.|sonó|sonaba|suena
b1_contraste_pasado|Mientras yo ___ el informe, se fue la luz.|escribía|escribí|escribo
b1_contraste_pasado|Cuando llegué, mis compañeros ya ___ trabajando.|estaban|estuvieron|están
b1_contraste_pasado|El jefe ___ muy nervioso porque el cliente no llegaba.|estaba|estuvo|está
b1_contraste_pasado|Ayer, mientras almorzaba, ___ el director.|llamó|llamaba|llama
b1_contraste_pasado|Eran las nueve cuando ___ la reunión.|empezó|empezaba|empieza
b1_contraste_pasado|Trabajaba en un banco cuando ___ a mi esposa.|conocí|conocía|conozco
b1_contraste_pasado|Hacía mucho calor y la oficina no ___ aire acondicionado.|tenía|tuvo|tiene
b1_contraste_pasado|De repente, el sistema ___ de funcionar.|dejó|dejaba|deja
b1_relativos|El compañero ___ trabaja conmigo es de Chile.|que|quien|donde
b1_relativos|La oficina ___ trabajo es muy luminosa.|donde|que|quien
b1_relativos|No entiendo ___ quiere el cliente.|lo que|que|el que
b1_relativos|La persona con ___ hablé es la gerente.|quien|que|donde
b1_relativos|El proyecto ___ presentamos ganó un premio.|que|quien|donde
b1_relativos|Esa es la empresa ___ trabaja mi hermano.|donde|que|quien
b1_relativos|___ más me gusta de mi trabajo es el equipo.|Lo que|Que|El que
b1_relativos|Los clientes, ___ estaban muy contentos, firmaron el contrato.|quienes|lo que|donde
b1_relativos|Es el informe ___ te pedí ayer.|que|quien|lo que
b1_imperativo_neg|Por favor, no ___ tarde mañana.|llegues|llega|llegar
b1_imperativo_neg|No ___ esa puerta; es solo para el personal.|abras|abre|abrir
b1_imperativo_neg|Señor Díaz, no ___ el contrato todavía.|firme|firma|firmar
b1_imperativo_neg|No ___ nada al cliente hasta mañana.|digas|di|decir
b1_imperativo_neg|No ___ tu contraseña a nadie.|des|da|dar
b1_imperativo_neg|No ___ el celular en la reunión, por favor.|uses|usa|usar
b1_imperativo_neg|Chicos, no ___ ruido; estamos en una llamada.|hagan|hacen|hacer
b1_imperativo_neg|No ___ preocupado; todo va a salir bien.|estés|está|estar
b1_imperativo_neg|No ___ de la oficina sin avisar.|salgas|sal|salir
b1_imperativo_pron|El informe está listo. ___ al jefe, por favor.|Envíaselo|Se lo envía|Envíalose
b1_imperativo_pron|Si tienes una duda, ___.|pregúntame|me pregunta|pregúntome
b1_imperativo_pron|¿El contrato? ___ aquí, por favor.|Fírmelo|Lo firme|Fírmalole
b1_imperativo_pron|___, por favor; la reunión va a empezar.|Siéntate|Te sienta|Siéntete
b1_imperativo_pron|¿Tienes el número del cliente? ___.|Dámelo|Me lo da|Dámelole
b1_imperativo_pron|Las facturas están en la mesa. ___ en el cajón.|Guárdalas|Las guarda|Guárdales
b1_imperativo_pron|Necesito ver la presentación. ___ ahora.|Muéstramela|Me la muestra|Muéstrala me
b1_imperativo_pron|Señores, ___ los abrigos aquí.|quítense|se quitan|quítese
b1_imperativo_pron|¿Dónde está el informe? ___, es urgente.|Búscalo|Lo busca|Búscale lo
b1_pluscuamperfecto|Cuando llegué a la reunión, ya ___.|había empezado|empezó|había empezada
b1_pluscuamperfecto|Nunca ___ en una empresa tan grande antes.|había trabajado|trabajé|hubo trabajado
b1_pluscuamperfecto|El cliente se quejó porque no ___ el pedido.|habíamos enviado|enviamos|habíamos enviando
b1_pluscuamperfecto|Cuando me llamaron, ya ___ otro trabajo.|había aceptado|acepté|hube aceptada
b1_pluscuamperfecto|Cuando abrí el correo, el cliente ya ___ tres veces.|había llamado|llamó|había llamando
b1_pluscuamperfecto|Cuando llegué a la parada, el autobús ya ___.|había pasado|pasó|había pasada
b1_pluscuamperfecto|Cuando el jefe entró, nosotros ya ___ el informe.|habíamos terminado|terminamos|habíamos terminando
b1_pluscuamperfecto|Antes de este puesto, nunca ___ un equipo.|había dirigido|dirigí|hubo dirigido
b1_pluscuamperfecto|Cuando llegó la policía, el ladrón ya ___.|había escapado|escapó|había escapando
b1_ser_estar_adj|La presentación ___ lista. Podemos empezar.|está|es|están
b1_ser_estar_adj|Mi jefe ___ muy listo: siempre tiene buenas ideas.|es|está|son
b1_ser_estar_adj|Esta reunión ___ muy aburrida; nadie habla.|es|está|son
b1_ser_estar_adj|Los empleados ___ aburridos porque no tienen trabajo hoy.|están|son|está
b1_ser_estar_adj|La puerta de la oficina ___ abierta.|está|es|están
b1_ser_estar_adj|El nuevo director ___ muy abierto a las ideas del equipo.|es|está|son
b1_ser_estar_adj|Hoy Ana ___ muy seria; creo que está preocupada.|está|es|están
b1_ser_estar_adj|Mi compañero ___ muy serio y responsable.|es|está|son
b1_ser_estar_adj|¿Ya ___ listos para la reunión, chicos?|están|son|está
b1_conectores|Llegué tarde ___ había mucho tráfico.|porque|aunque|por eso
b1_conectores|El sueldo es bajo; ___, me gusta el trabajo.|sin embargo|porque|además
b1_conectores|Perdí el autobús; ___, llegué tarde.|por eso|aunque|además
b1_conectores|___ estaba cansado, terminó el informe.|Aunque|Porque|Por eso
b1_conectores|El trabajo es interesante y, ___, pagan bien.|además|sin embargo|aunque
b1_conectores|___ no había nadie en la oficina, me fui a casa.|Como|Aunque|Sin embargo
b1_conectores|No tengo experiencia, ___ aprendo rápido.|pero|porque|así que
b1_conectores|Mañana es feriado, ___ no hay que trabajar.|así que|aunque|porque
b1_conectores|Yo trabajo en la mañana; mi hermana, ___, trabaja de noche.|en cambio|por eso|porque
b1_desde_hace|Trabajo en esta empresa ___ 2018.|desde|desde hace|hace
b1_desde_hace|Trabajo aquí ___ cinco años.|desde hace|desde|durante
b1_desde_hace|Empecé en este puesto ___ dos meses.|hace|desde|desde hace
b1_desde_hace|Trabajé en Chile ___ tres años; luego volví a Perú.|durante|desde|desde hace
b1_desde_hace|No veo a mi antiguo jefe ___ el año pasado.|desde|hace|durante
b1_desde_hace|Estoy buscando trabajo ___ seis meses.|desde hace|desde|en
b1_desde_hace|Conocí a mi socio ___ diez años.|hace|desde|durante
b1_desde_hace|La reunión duró tres horas; hablamos ___ todo ese tiempo.|durante|desde|hace
b1_desde_hace|Estoy en la oficina ___ las siete de la mañana.|desde|desde hace|hace
# ── B2 ──
b2_imperf_subj|Mi jefe quería que ___ el sábado.|trabajara|trabaje|trabajaba
b2_imperf_subj|Le pedí que me ___ un día libre.|diera|dé|daba
b2_imperf_subj|Sería bueno que ___ más gente al equipo.|contrataran|contraten|contrataban
b2_imperf_subj|Nos dijeron que ___ temprano a la capacitación.|llegáramos|lleguemos|llegábamos
b2_imperf_subj|No esperaba que me ___ el puesto.|ofrecieran|ofrezcan|ofrecían
b2_imperf_subj|El cliente insistió en que ___ el precio.|bajáramos|bajemos|bajábamos
b2_imperf_subj|Me gustaría que ___ más flexibilidad de horario.|hubiera|haya|había
b2_imperf_subj|Era necesario que todos ___ la nueva política.|leyeran|lean|leían
b2_imperf_subj|Me sorprendió que Laura ___ la empresa.|dejara|deje|dejaba
b2_si_hipotesis|Si ___ más dinero, cambiaría de trabajo.|ganara|ganaría|gane
b2_si_hipotesis|Si ___ el jefe, cambiaría muchas cosas.|fuera|sería|sea
b2_si_hipotesis|Si ___ más tiempo, haría un curso de liderazgo.|tuviera|tendría|tenga
b2_si_hipotesis|Si la empresa ___ mejor, nadie renunciaría.|pagara|pagaría|pague
b2_si_hipotesis|Si ___ inglés, podrías trabajar en Canadá.|hablaras|hablarías|hables
b2_si_hipotesis|Si mi oficina ___ más cerca, iría caminando.|estuviera|estaría|esté
b2_si_hipotesis|Si ___ trabajar desde casa, ahorraría mucho tiempo.|pudiera|podría|pueda
b2_si_hipotesis|Si los clientes ___ antes, terminaríamos a tiempo.|respondieran|responderían|respondan
b2_si_hipotesis|Si ___ un error así, me despedirían.|cometiera|cometería|cometa
b2_si_principal|Si tuviera tu experiencia, ___ ese puesto.|pediría|pediré|pidiera
b2_si_principal|Si me ofrecieran un aumento, me ___ en la empresa.|quedaría|quedaré|quedara
b2_si_principal|Si el horario fuera flexible, ___ más productivos.|seríamos|seremos|fuéramos
b2_si_principal|Si tuviera mi propia empresa, ___ a más jóvenes.|contrataría|contrataré|contratara
b2_si_principal|Si el sueldo fuera mejor, nadie se ___.|iría|irá|fuera
b2_si_principal|Si supiera programar, ___ en tecnología.|trabajaría|trabajaré|trabajara
b2_si_principal|Si no hubiera tanto tráfico, ___ a tiempo todos los días.|llegaría|llegaré|llegara
b2_si_principal|Si fuera tú, ___ esa oferta.|aceptaría|aceptaré|aceptara
b2_si_principal|Si trabajáramos menos horas, ___ más tiempo con la familia.|pasaríamos|pasaremos|pasáramos
b2_subj_duda|No creo que el jefe ___ de acuerdo.|esté|está|estar
b2_subj_duda|Dudo que ___ el proyecto a tiempo.|terminemos|terminamos|terminar
b2_subj_duda|Es posible que me ___ a otra ciudad.|trasladen|trasladan|trasladar
b2_subj_duda|No pienso que ___ una buena idea renunciar ahora.|sea|es|ser
b2_subj_duda|Puede que la reunión se ___ para el lunes.|cambie|cambia|cambiar
b2_subj_duda|No estoy seguro de que ___ suficiente presupuesto.|haya|hay|haber
b2_subj_duda|Dudo que el cliente ___ hoy.|llame|llama|llamar
b2_subj_duda|No me parece que ___ justo trabajar el domingo.|sea|es|ser
b2_subj_duda|Es probable que ___ nuevos empleados en enero.|contraten|contratan|contratar
b2_subj_relativo|Buscamos a alguien que ___ hablar portugués.|sepa|sabe|saber
b2_subj_relativo|Necesito un asistente que ___ organizado.|sea|es|ser
b2_subj_relativo|No hay nadie en la oficina que ___ arreglar la impresora.|pueda|puede|poder
b2_subj_relativo|¿Conoces a alguien que ___ experiencia en ventas?|tenga|tiene|tener
b2_subj_relativo|Queremos una oficina que ___ cerca del metro.|esté|está|estar
b2_subj_relativo|No encuentro ningún trabajo que me ___.|guste|gusta|gustar
b2_subj_relativo|No conozco a nadie que ___ trabajar los domingos.|quiera|quiere|querer
b2_subj_relativo|Contrataremos a la persona que ___ la mejor entrevista.|haga|hace|hacer
b2_subj_relativo|Busco un puesto en el que ___ aprender.|pueda|puedo|poder
b2_finalidad|Te mando el archivo para que lo ___.|revises|revisas|revisar
b2_finalidad|Hablaré con el jefe antes de que ___ la reunión.|empiece|empieza|empezar
b2_finalidad|Salió de la oficina sin que nadie lo ___.|viera|vio|ver
b2_finalidad|La empresa ofrece cursos para que los empleados ___.|aprendan|aprenden|aprender
b2_finalidad|Llámame antes de que ___ al cliente.|llames|llamas|llamar
b2_finalidad|Te lo explico para que no ___ errores.|cometas|cometes|cometer
b2_finalidad|Cerré la puerta para que no ___ ruido.|entrara|entraba|entrar
b2_finalidad|Envié el informe sin que el director lo ___.|pidiera|pidió|pedir
b2_finalidad|Tenemos que terminar antes de que ___ los clientes.|lleguen|llegan|llegar
b2_estilo_indirecto|El jefe dijo: "Estoy ocupado". → El jefe dijo que ___ ocupado.|estaba|está|estuvo
b2_estilo_indirecto|Ana dijo: "Mañana llegaré tarde". → Ana dijo que al día siguiente ___ tarde.|llegaría|llegaré|llegará
b2_estilo_indirecto|"Terminé el informe", dijo Luis. → Luis dijo que ___ el informe.|había terminado|terminé|terminaba
b2_estilo_indirecto|Me contó que ___ un nuevo trabajo y que empezaba el lunes.|tenía|tiene|tuviera
b2_estilo_indirecto|"Vamos a contratar a dos personas", dijo la gerente. → La gerente dijo que ___ a contratar a dos personas.|iban|van|irán
b2_estilo_indirecto|El cliente dijo: "No puedo venir". → El cliente dijo que no ___ venir.|podía|puede|podrá
b2_estilo_indirecto|"Ya hablé con recursos humanos", me dijo. → Me dijo que ya ___ con recursos humanos.|había hablado|habló|habla
b2_estilo_indirecto|"Mi equipo trabajará el sábado", explicó. → Explicó que su equipo ___ el sábado.|trabajaría|trabajará|trabaja
b2_estilo_indirecto|Laura dijo: "Me gusta mi trabajo". → Laura dijo que le ___ su trabajo.|gustaba|gusta|gustó
b2_pasiva_se|En esta empresa ___ inglés y español.|se hablan|se habla|hablan se
b2_pasiva_se|___ vendedores con experiencia.|Se buscan|Se busca|Buscan se
b2_pasiva_se|En esta oficina ___ los informes los viernes.|se entregan|se entrega|entregan se
b2_pasiva_se|___ el contrato la semana pasada.|Se firmó|Se firmaron|Firmó se
b2_pasiva_se|En esa oficina ___ dos idiomas.|se usan|se usa|usan se
b2_pasiva_se|En la reunión ___ tres decisiones importantes.|se tomaron|se tomó|tomaron se
b2_pasiva_se|En esa tienda ___ computadoras usadas.|se venden|se vende|venden se
b2_pasiva_se|Todavía no ___ el nuevo horario.|se ha publicado|se han publicado|ha publicado se
b2_pasiva_se|___ los resultados mañana.|Se anunciarán|Se anunciará|Anunciarán se
b2_pasiva_ser|El edificio de la empresa ___ en 1990.|fue construido|estuvo construido|fue construida
b2_pasiva_ser|Los nuevos empleados ___ por el director.|fueron recibidos|estuvieron recibidos|fueron recibido
b2_pasiva_ser|La reunión ___ por la gerente general.|fue organizada|estuvo organizada|fue organizado
b2_pasiva_ser|Las oficinas ___ el año pasado.|fueron renovadas|estuvieron renovadas|fueron renovados
b2_pasiva_ser|El acuerdo ___ por ambas empresas ayer.|fue firmado|estuvo firmado|fue firmada
b2_pasiva_ser|La noticia ___ por el presidente de la compañía.|fue anunciada|estuvo anunciada|fue anunciado
b2_pasiva_ser|Los candidatos ___ durante una semana.|fueron entrevistados|estuvieron entrevistados|fueron entrevistadas
b2_pasiva_ser|El proyecto ___ por falta de presupuesto.|fue cancelado|estuvo cancelado|fue cancelada
b2_pasiva_ser|Las nuevas reglas ___ por todos los empleados.|fueron aceptadas|estuvieron aceptadas|fueron aceptados
b2_perifrasis|¿Ya llegó el jefe? — Sí, ___ llegar hace cinco minutos.|acaba de|vuelve a|deja de
b2_perifrasis|La impresora ___ fallar; es la tercera vez hoy.|volvió a|acabó de|dejó de
b2_perifrasis|Mi compañero ___ fumar el año pasado.|dejó de|volvió a|acabó de
b2_perifrasis|¿Todavía trabajas en el banco? — Sí, ___ trabajando allí.|sigo|dejo|acabo
b2_perifrasis|___ tres años trabajando en esta empresa.|Llevo|Sigo|Acabo
b2_perifrasis|Cuando el jefe se fue, todos ___ hablar al mismo tiempo.|se pusieron a|dejaron de|acabaron de
b2_perifrasis|Después de las vacaciones, ___ trabajar con más energía.|volví a|dejé de|acabé de
b2_perifrasis|Lo siento, ___ salir; vuelve en una hora.|acaba de|sigue|vuelve a
b2_perifrasis|El sistema ___ funcionar a las tres y no lo pudimos usar.|dejó de|volvió a|siguió
b2_a_pesar_de|A pesar de ___ cansada, terminó el informe.|estar|estaba|estuviera
b2_a_pesar_de|Después de ___ la reunión, fuimos a almorzar.|terminar|terminamos|termináramos
b2_a_pesar_de|Antes de ___ el contrato, léelo con atención.|firmar|firmas|firmes
b2_a_pesar_de|Se fue sin ___ adiós.|decir|dijo|dijera
b2_a_pesar_de|Al ___ a la oficina, vi que no había nadie.|llegar|llegué|llegara
b2_a_pesar_de|En vez de ___ quejándote, habla con el jefe.|seguir|sigues|sigas
b2_a_pesar_de|A pesar de ___ poca experiencia, la contrataron.|tener|tenía|tuviera
b2_a_pesar_de|Gracias por ___ tan rápido.|responder|respondiste|respondieras
b2_a_pesar_de|Tras ___ cinco años en Lima, volvió a Quito.|trabajar|trabajó|trabajara
b2_relativos_prep|La empresa ___ trabajo tiene oficinas en tres países.|en la que|que|cuya
b2_relativos_prep|El colega ___ comparto oficina es muy ordenado.|con quien|que|quien
b2_relativos_prep|La directora, ___ oficina está al fondo, quiere verte.|cuya|cuyo|que
b2_relativos_prep|El proyecto ___ te hablé fue aprobado.|del que|que|donde
b2_relativos_prep|Es una empresa ___ empleados están muy contentos.|cuyos|cuyas|que
b2_relativos_prep|La computadora ___ trabajo es muy lenta.|con la que|que|la cual
b2_relativos_prep|El cliente ___ envié la propuesta no ha respondido.|al que|que|quien
b2_relativos_prep|La reunión ___ se decidió el presupuesto fue muy larga.|en la que|que|cuya
b2_relativos_prep|Es un puesto ___ condiciones son excelentes.|cuyas|cuyos|que
b2_probabilidad|El jefe no contesta. ___ en una reunión.|Estará|Está|Estaría
b2_probabilidad|¿Dónde está Ana? — No sé, ___ salido a almorzar.|habrá|ha|habría
b2_probabilidad|¿Cuánto gana el director? — No sé, ___ mucho.|ganará|gana|ganaría
b2_probabilidad|Ayer el gerente no vino; ___ enfermo.|estaría|estaba|estará
b2_probabilidad|¿Qué hora es? — No tengo reloj; ___ las tres.|serán|son|serían
b2_probabilidad|Cuando llegué, la oficina estaba vacía; ___ las nueve de la noche.|serían|eran|serán
b2_probabilidad|Laura no ha llegado; ___ mucho tráfico.|habrá|hay|habría
b2_probabilidad|El cliente no respondió ayer; no ___ el correo.|vería|vio|verá
b2_probabilidad|¿Quién llama a esta hora? ___ el jefe.|Será|Es|Sería
# ── C1 ──
c1_si_pasado|Si ___ el anuncio, habría solicitado el puesto.|hubiera visto|habría visto|había visto
c1_si_pasado|Si me ___ antes, habría ido a la reunión.|hubieras avisado|habrías avisado|habías avisado
c1_si_pasado|Si ___ el informe, no habríamos perdido el cliente.|hubiéramos revisado|habríamos revisado|habíamos revisado
c1_si_pasado|Si la empresa ___ en tecnología, no habría quebrado.|hubiera invertido|habría invertido|había invertido
c1_si_pasado|Si no ___ tan tarde, habría conseguido el trabajo.|hubiera llegado|habría llegado|había llegado
c1_si_pasado|Si ___ de la crisis, habrían ahorrado más.|hubieran sabido|habrían sabido|habían sabido
c1_si_pasado|Si me ___ ese aumento, no me habría ido.|hubieran dado|habrían dado|habían dado
c1_si_pasado|Si ___ más cuidado, no habrías cometido ese error.|hubieras tenido|habrías tenido|habías tenido
c1_si_pasado|Si el cliente ___ el contrato, habríamos empezado ya.|hubiera firmado|habría firmado|había firmado
c1_si_pasado|Si no ___ esa entrevista, no te habría conocido.|hubiera hecho|habría hecho|había hecho
c1_mixta|Si hubiera estudiado Derecho, ahora ___ abogado.|sería|habría sido|fuera
c1_mixta|Si no hubiera aceptado este puesto, ahora ___ en Buenos Aires.|viviría|habría vivido|viviera
c1_mixta|Si fuera más organizado, no ___ la fecha límite ayer.|habría olvidado|olvidaría|olvidara
c1_mixta|Si hubieras ahorrado, ahora ___ tu propio negocio.|tendrías|habrías tenido|tuvieras
c1_mixta|Si no hubiéramos perdido ese cliente, hoy ___ más dinero.|tendríamos|habríamos tenido|tuviéramos
c1_mixta|Si hablara inglés, ___ el puesto en Toronto el año pasado.|habría conseguido|conseguiría|consiguiera
c1_mixta|Si me hubieran ascendido, ahora ___ jefe de equipo.|sería|habría sido|fuera
c1_mixta|Si fuera más paciente, no ___ con el cliente la semana pasada.|habría discutido|discutiría|discutiera
c1_mixta|Si hubiera dormido bien, ahora no ___ tan cansado.|estaría|habría estado|estuviera
c1_mixta|Si no tuviera miedo al cambio, ya ___ de empresa hace años.|habría cambiado|cambiaría|cambiara
c1_ojala|Mañana es la entrevista. ¡Ojalá me ___ el puesto!|den|dieran|dan
c1_ojala|No me dieron el aumento. ¡Ojalá ___ hablado antes con el jefe!|hubiera|haya|había
c1_ojala|Trabajo los domingos. ¡Ojalá no ___ que hacerlo!|tuviera|tenga|tengo
c1_ojala|¡Ojalá ___ a tiempo a la reunión de mañana!|lleguemos|hubiéramos llegado|llegamos
c1_ojala|Perdí el contrato. ¡Ojalá ___ más cuidado!|hubiera tenido|tenga|tuve
c1_ojala|No hablo inglés. ¡Ojalá ___ hablarlo!|supiera|sepa|sé
c1_ojala|¡Ojalá el cliente ___ la propuesta esta semana!|acepte|hubiera aceptado|acepta
c1_ojala|Ya pasó la fecha. ¡Ojalá ___ enviado la solicitud!|hubiera|haya|habría
c1_ojala|Vivo lejos de la oficina. ¡Ojalá ___ más cerca!|viviera|viva|vivo
c1_ojala|¡Ojalá te ___ bien en tu nuevo trabajo!|vaya|fuera|va
c1_como_si|Mi jefe habla como si lo ___ todo.|supiera|sabe|sepa
c1_como_si|Me trató como si ___ un niño.|fuera|era|sea
c1_como_si|Trabaja como si no ___ cansancio.|tuviera|tiene|tenga
c1_como_si|Actuó como si no ___ nada del problema.|hubiera sabido|había sabido|haya sabido
c1_como_si|Habla del proyecto como si ___ suyo.|fuera|es|sea
c1_como_si|Entró en la oficina como si ___ un fantasma.|hubiera visto|había visto|haya visto
c1_como_si|Gasta dinero como si ___ millonario.|fuera|es|sea
c1_como_si|Me miró como si no me ___.|conociera|conocía|conozca
c1_como_si|Sigue trabajando como si nada ___ pasado.|hubiera|había|haya
c1_como_si|Se comporta como si ___ el dueño de la empresa.|fuera|es|sea
c1_concesivas|Por mucho que ___, no terminarás hoy.|trabajes|trabajas|trabajar
c1_concesivas|Por más que le ___, no cambiará de opinión.|insistas|insistes|insistir
c1_concesivas|Por mucho que me ___, no voy a aceptar ese puesto.|paguen|pagan|pagar
c1_concesivas|Por más que ___ el informe, el jefe encontrará algún error.|revises|revisas|revisar
c1_concesivas|Aun cuando ___ tiempo, no iría a esa reunión.|tuviera|tenía|tener
c1_concesivas|Por mucho que ___, el jefe no te escuchará.|grites|gritas|gritar
c1_concesivas|Por más que lo ___, no encontrarás un trabajo mejor.|busques|buscas|buscar
c1_concesivas|Por mucho que ___ la oferta, no podemos bajar más el precio.|mejoren|mejoran|mejorar
c1_concesivas|Aun cuando ___ las reglas, siempre hay problemas.|sigamos|seguimos|seguir
c1_concesivas|Por mucho que ___ estudiado, la entrevista será difícil.|hayas|has|haber
c1_condicion_alt|Puedes trabajar desde casa siempre que ___ tus tareas.|cumplas|cumples|cumplirás
c1_condicion_alt|Te ayudo con tal de que me ___ con el informe después.|ayudes|ayudas|ayudarás
c1_condicion_alt|No firmaremos a no ser que ___ las condiciones.|cambien|cambian|cambiarán
c1_condicion_alt|En caso de que ___ problemas, llama a soporte.|tengas|tienes|tendrás
c1_condicion_alt|Iré a la reunión a menos que ___ algo urgente.|surja|surge|surgirá
c1_condicion_alt|Aceptaré el puesto siempre que me ___ trabajar dos días desde casa.|dejen|dejan|dejarán
c1_condicion_alt|Saldremos temprano con tal de que ___ todo listo.|esté|está|estaría
c1_condicion_alt|En caso de que el jefe ___, dile que vuelvo pronto.|pregunte|pregunta|preguntará
c1_condicion_alt|No te despedirán a no ser que ___ un error grave.|cometas|cometes|cometerías
c1_condicion_alt|Puedes llevarte la laptop siempre que la ___ el lunes.|devuelvas|devuelves|devolverías
c1_se_involuntario|Lo siento, ___ el informe en casa.|se me olvidó|se me olvidaron|se olvidó
c1_se_involuntario|A Pedro ___ las llaves de la oficina.|se le perdieron|se le perdió|se perdieron
c1_se_involuntario|___ la computadora en plena presentación.|Se me apagó|Se me apagaron|Se apagó a mí
c1_se_involuntario|A nosotros ___ la fecha de entrega.|se nos pasó|se nos pasaron|se pasó
c1_se_involuntario|A la secretaria ___ el café sobre los documentos.|se le cayó|se le cayeron|se cayó
c1_se_involuntario|¿A ti ___ los archivos?|se te borraron|se te borró|te borraron se
c1_se_involuntario|A los empleados ___ la contraseña del sistema.|se les olvidó|se les olvidaron|se olvidó
c1_se_involuntario|___ las gafas en la sala de juntas.|Se me quedaron|Se me quedó|Me quedaron se
c1_se_involuntario|Al jefe ___ una idea genial en la reunión.|se le ocurrió|se le ocurrieron|se ocurrió
c1_se_involuntario|___ dos tazas al lavar los platos de la oficina.|Se me rompieron|Se me rompió|Me rompieron se
c1_lo_adj|No te imaginas ___ cansada que estoy después de esta semana.|lo|qué|tan
c1_lo_adj|Me sorprendió ___ rápido que aprendió el nuevo empleado.|lo|qué|muy
c1_lo_adj|Nadie sabe ___ difícil que es dirigir un equipo.|lo|qué|tan
c1_lo_adj|Fíjate en ___ ordenada que tiene la oficina.|lo|qué|muy
c1_lo_adj|Ya verás ___ bien que trabajamos juntos.|lo|qué|tan
c1_lo_adj|No me di cuenta de ___ tarde que era.|lo|qué|muy
c1_lo_adj|Todos hablan de ___ generosos que son los dueños.|lo|qué|tan
c1_lo_adj|Me encanta ___ puntuales que son en esta empresa.|lo|qué|muy
c1_lo_adj|No sabes ___ importante que es este cliente.|lo|qué|tan
c1_lo_adj|Con ___ caro que está todo, necesito un aumento.|lo|qué|muy
c1_verbos_cambio|Cuando el jefe la felicitó, Ana ___ roja.|se puso|se volvió|se hizo
c1_verbos_cambio|Después de años de esfuerzo, ___ rico con su negocio.|se hizo|se puso|se quedó
c1_verbos_cambio|Con la crisis, muchos ___ sin trabajo.|se quedaron|se pusieron|se hicieron
c1_verbos_cambio|Desde que lo ascendieron, ___ muy arrogante.|se volvió|se puso|se quedó
c1_verbos_cambio|La pequeña tienda ___ una gran empresa.|se convirtió en|se puso|se volvió en
c1_verbos_cambio|Al ver el error, el director ___ furioso.|se puso|se hizo|se convirtió
c1_verbos_cambio|Estudió mucho y ___ abogada.|se hizo|se puso|se quedó
c1_verbos_cambio|Cuando anunciaron los despidos, todos ___ callados.|se quedaron|se hicieron|se convirtieron
c1_verbos_cambio|Con tantos problemas, mi jefe ___ muy desconfiado.|se ha vuelto|se ha puesto|se ha quedado
c1_verbos_cambio|Su idea ___ el mejor producto de la empresa.|se convirtió en|se hizo en|se puso
c1_inf_compuesto|Después de ___ el informe, se fue a casa.|haber terminado|terminar ya|haber terminando
c1_inf_compuesto|Le agradezco ___ tan rápido.|haberme respondido|responderme ya|haberme respondiendo
c1_inf_compuesto|Lo despidieron por ___ información confidencial.|haber compartido|compartir ya|haber compartiendo
c1_inf_compuesto|Siento no ___ a tu presentación ayer.|haber ido|ir ya|haber yendo
c1_inf_compuesto|Tras ___ diez años en la empresa, se jubiló.|haber trabajado|trabajar ya|haber trabajando
c1_inf_compuesto|Me arrepiento de no ___ esa oferta.|haber aceptado|aceptar ya|haber aceptando
c1_inf_compuesto|Gracias por ___ tanta paciencia conmigo.|haber tenido|tener ya|haber teniendo
c1_inf_compuesto|Después de ___ con el cliente, cambiamos el plan.|haber hablado|hablar ya|haber hablando
c1_inf_compuesto|Me molesta ___ tanto tiempo en esa reunión.|haber perdido|perder ya|haber perdiendo
c1_inf_compuesto|Está orgulloso de ___ su propia empresa.|haber fundado|fundar ya|haber fundando
# ── C2 ──
c2_de_infinitivo|___, no habría aceptado el puesto.|De haberlo sabido|De lo haber sabido|De haber sabiéndolo
c2_de_infinitivo|___ a tiempo, el cliente nos habría elegido.|De haberlo presentado|De lo haber presentado|De haber presentándolo
c2_de_infinitivo|___ a tiempo, habríamos ganado el contrato.|De haberlo enviado|De lo haber enviado|De haber enviándolo
c2_de_infinitivo|___, me habrían contratado.|De haberlos convencido|De los haber convencido|De haber convenciéndolos
c2_de_infinitivo|___ el presupuesto, el proyecto será viable.|De aprobarse|De se aprobar|De aprobando
c2_de_infinitivo|___ antes, te habría ayudado.|De habérmelo dicho|De me lo haber dicho|De haber diciéndomelo
c2_de_infinitivo|___ las condiciones, firmaremos mañana.|De aceptarlas|De las aceptar|De aceptándolas
c2_de_infinitivo|___ con tiempo, te habría acompañado.|De habérmelo pedido|De me lo haber pedido|De haber pidiéndomelo
c2_de_infinitivo|___ ese error, nos habrían despedido a todos.|De haberlo cometido|De lo haber cometido|De haber cometiéndolo
c2_de_infinitivo|___ la verdad, el cliente se habría ido.|De saberla|De la saber|De sabiéndola
c2_reduplicadas|___, mañana presentaremos el proyecto.|Pase lo que pase|Pasa lo que pasa|Pase lo que pasa
c2_reduplicadas|___, yo voy a pedir el aumento.|Digan lo que digan|Dicen lo que dicen|Digan lo que dicen
c2_reduplicadas|___, tenemos que terminar hoy.|Cueste lo que cueste|Cuesta lo que cuesta|Cueste lo que cuesta
c2_reduplicadas|___, la reunión es obligatoria.|Quieras o no|Quieres o no|Quieras o no quieres
c2_reduplicadas|___, el informe debe estar listo el viernes.|Sea como sea|Es como es|Sea como es
c2_reduplicadas|___ el candidato, tendrá que hacer la prueba.|Sea quien sea|Es quien es|Sea quien es
c2_reduplicadas|___, siempre encuentra algo que criticar.|Haga lo que haga|Hace lo que hace|Haga lo que hace
c2_reduplicadas|___, no cambiarán la decisión.|Protesten lo que protesten|Protestan lo que protestan|Protesten lo que protestan
c2_reduplicadas|___, avísame cuando llegues a la oficina.|Llegues cuando llegues|Llegas cuando llegas|Llegues cuando llegas
c2_reduplicadas|___ el resultado, aprenderemos algo.|Sea cual sea|Es cual es|Sea cual es
c2_por_adj_que|Por muy experto que ___, también se equivoca.|sea|es|ser
c2_por_adj_que|Por difícil que ___ el proyecto, lo terminaremos.|parezca|parece|parecer
c2_por_adj_que|Por muy rápido que ___, no llegarás a tiempo.|trabajes|trabajas|trabajar
c2_por_adj_que|Por bien que ___ las cosas, siempre hay riesgos.|vayan|van|ir
c2_por_adj_que|Por muy cansada que ___, nunca se queja.|esté|está|estar
c2_por_adj_que|Por pequeña que ___ la empresa, necesita un buen equipo.|sea|es|ser
c2_por_adj_que|Por mucho dinero que ___, no es feliz en su trabajo.|gane|gana|ganar
c2_por_adj_que|Por temprano que ___, siempre hay alguien en la oficina.|llegue|llego|llegar
c2_por_adj_que|Por claro que lo ___, algunos no lo entienden.|explique|explico|explicar
c2_por_adj_que|Por muy amable que ___ el cliente, el contrato es caro.|parezca|parece|parecer
c2_ni_que|¿Por qué me hablas así? ¡Ni que ___ tu empleado!|fuera|soy|sea
c2_ni_que|Trabaja como loco. ¡Ni que le ___ el doble!|pagaran|pagan|paguen
c2_ni_que|¡Qué cara tienes! ¡Ni que ___ visto un fantasma!|hubieras|habías|hayas
c2_ni_que|Siempre da órdenes. ¡Ni que ___ el dueño de la empresa!|fuera|es|sea
c2_ni_que|¿Tanto miedo al jefe? ¡Ni que te ___ a despedir!|fuera|va|vaya
c2_ni_que|Se cree perfecto. ¡Ni que nunca ___ un error!|hubiera cometido|ha cometido|haya cometido
c2_ni_que|¡Cuánto trabajo! ¡Ni que ___ diez personas en el equipo!|fuéramos|somos|seamos
c2_ni_que|Gasta sin parar. ¡Ni que ___ millonaria!|fuera|es|sea
c2_ni_que|¿Por qué tanta prisa? ¡Ni que se ___ a acabar el mundo!|fuera|va|vaya
c2_ni_que|Habla del proyecto con orgullo. ¡Ni que lo ___ hecho él solo!|hubiera|había|haya
c2_conectores|Las ventas subieron; ___, los beneficios bajaron.|no obstante|dado que|a fin de que
c2_conectores|El contrato no se firmó; ___, el proyecto quedó suspendido.|por ende|si bien|a fin de que
c2_conectores|___ los resultados fueron buenos, aún hay mucho por mejorar.|Si bien|Por ende|A fin de que
c2_conectores|Le enviamos el documento ___ lo revise antes de la reunión.|a fin de que|si bien|dado que
c2_conectores|Podrá trabajar desde casa ___ cumpla los objetivos.|siempre y cuando|si bien|no obstante
c2_conectores|___ el presupuesto es limitado, debemos priorizar.|Dado que|No obstante|A fin de que
c2_conectores|___ la crisis, la empresa siguió contratando.|Pese a|Si bien|Dado que
c2_conectores|La demanda ha caído; ___, reduciremos la producción.|por consiguiente|si bien|pese a
c2_conectores|___ no hubo acuerdo, la reunión se suspendió.|Puesto que|No obstante|A fin de que
c2_conectores|El proyecto se retrasó ___ la falta de personal.|debido a|puesto que|si bien
c2_cuanto_mas|Cuanto más ___, más aprenderás en este puesto.|preguntes|preguntas|preguntarás
c2_cuanto_mas|Cuanto antes ___ el informe, mejor.|lo envíes|lo envías|lo enviarás
c2_cuanto_mas|Cuanto más ___ en mi trabajo, menos tiempo tengo para mí.|trabajo|trabaje|trabajaré
c2_cuanto_mas|Cuanto menos ___ en la reunión, más rápido terminaremos.|hablemos|hablamos|hablaremos
c2_cuanto_mas|Cuanta más experiencia ___, mejor sueldo podrás pedir.|tengas|tienes|tendrás
c2_cuanto_mas|Cuanto más ___ con ese cliente, peor me cae.|hablo|hable|hablaré
c2_cuanto_mas|Cuantos más clientes ___ este año, más bonos recibiremos.|consigamos|conseguimos|conseguiremos
c2_cuanto_mas|Cuanto más ___ el jefe, más nervioso se pone todo el equipo.|grita|grite|gritará
c2_cuanto_mas|Cuanto más ___ los plazos, más difícil será cumplirlos.|se retrasen|se retrasan|se retrasarán
c2_cuanto_mas|Cuanto antes ___ el contrato, antes empezaremos.|firmen|firman|firmarán
c2_dequeismo|Pienso ___ deberíamos contratar a más personal.|que|de que|en que
c2_dequeismo|Estoy seguro ___ el cliente aceptará.|de que|que|en que
c2_dequeismo|Me di cuenta ___ el informe tenía errores.|de que|que|a que
c2_dequeismo|El jefe insistió ___ llegáramos temprano.|en que|de que|que
c2_dequeismo|Me alegro ___ te hayan ascendido.|de que|que|en que
c2_dequeismo|Creo ___ la reunión es a las diez.|que|de que|en que
c2_dequeismo|Dijo ___ no podía venir.|que|de que|en que
c2_dequeismo|El retraso se debe ___ faltó personal.|a que|de que|que
c2_dequeismo|Contamos ___ nos apoyarán en el proyecto.|con que|de que|que
c2_dequeismo|Me parece ___ el plan es bueno.|que|de que|a que
c2_haber|El año pasado ___ muchos despidos en la empresa.|hubo|hubieron|habían
c2_haber|En la reunión ___ más de cincuenta personas.|había|habían|hubieron
c2_haber|Mañana ___ cambios en el horario.|habrá|habrán|hubieron
c2_haber|Este mes ___ varias quejas de los clientes.|ha habido|han habido|habían
c2_haber|Si fuera necesario, ___ más reuniones.|habría|habrían|habrán
c2_haber|En la oficina ___ dos computadoras sin usar.|hay|habían|hubieron
c2_haber|Ayer ___ problemas con el sistema todo el día.|hubo|hubieron|habían
c2_haber|Antes ___ más empleados en este departamento.|había|habían|hubieron
c2_haber|En la fiesta de fin de año ___ más de cien invitados.|habrá|habrán|hubieron
c2_haber|En la próxima reunión ___ cambios importantes.|puede haber|pueden haber|habrán
c2_quien|Quien ___ trabajar desde casa, que hable con recursos humanos.|quiera|quiere|querrá
c2_quien|El que ___ tarde a la reunión no podrá entrar.|llegue|llega|llegará
c2_quien|Cualquiera que ___ el informe verá que hay errores.|lea|lee|leerá
c2_quien|Quien ___ las metas este año recibirá un bono.|cumpla|cumple|cumplirá
c2_quien|La que ___ la mejor propuesta ganará el viaje.|presente|presenta|presentará
c2_quien|Quienes ___ dudas, pueden escribirme después de la reunión.|tengan|tienen|tendrán
c2_quien|Los que ___ el curso recibirán un certificado.|terminen|terminan|terminarán
c2_quien|Contrataremos a quien ___ mejor preparado.|esté|está|estará
c2_quien|Quien ___ información confidencial será despedido.|comparta|comparte|compartirá
c2_quien|Cualquiera que ___ en este equipo aprenderá muchísimo.|trabaje|trabaja|trabajará
c2_sino|No es el gerente, ___ el director general.|sino|sino que|si no
c2_sino|No renunció, ___ lo despidieron.|sino que|sino|si no
c2_sino|___ terminas hoy, tendrás que trabajar el sábado.|Si no|Sino|Sino que
c2_sino|El sueldo no es alto, ___ las condiciones son buenas.|pero|sino|sino que
c2_sino|No quiero un aumento, ___ más vacaciones.|sino|sino que|pero
c2_sino|No solo habla inglés, ___ también portugués.|sino|sino que|si no
c2_sino|No lo dijo para ofender, ___ quería ayudar.|sino que|sino|si no
c2_sino|Llama al cliente; ___, perderemos el contrato.|si no|sino|sino que
c2_sino|No trabaja en ventas, ___ en marketing.|sino|si no|pero
c2_sino|El proyecto no se canceló, ___ se pospuso.|sino que|sino|si no
`;

const reading = `
R1|Cartel en la oficina: "Sala de juntas ocupada de 10:00 a 12:00. No interrumpir." ¿Qué significa?|No se puede entrar en la sala en ese horario.|La sala está cerrada todo el día.|La reunión empieza a las 12:00.|El cartel dice que la sala está ocupada de 10 a 12 y pide no interrumpir.|Solo está ocupada dos horas, no todo el día.|A las 12:00 termina la reunión, no empieza.
R1|Nota en la puerta: "Recursos Humanos: atención de lunes a viernes, 9 a 14 h." ¿Cuándo puedes ir?|Un martes a las 11|Un sábado a las 10|Un lunes a las 16|El martes a las 11 está dentro del horario (lunes a viernes, 9 a 14).|Los sábados no hay atención.|A las 16 ya cerró (atiende hasta las 14).
R1|Aviso: "Prohibido usar el elevador en caso de incendio. Use las escaleras." ¿Qué debes hacer si hay un incendio?|Bajar por las escaleras|Tomar el elevador|Esperar en la oficina|El aviso dice que en un incendio se usan las escaleras.|El elevador está prohibido en ese caso.|El aviso no dice que hay que esperar.
R1|Mensaje en el refrigerador: "Por favor, marque su comida con su nombre. Los viernes se vacía el refrigerador." ¿Qué pasa los viernes?|Se saca la comida del refrigerador.|Se regala comida a todos.|Se compra comida nueva.|"Se vacía el refrigerador" significa que se saca todo.|No dice que se regale comida.|No habla de comprar comida.
R1|Cartel: "Estacionamiento exclusivo para clientes. Empleados: nivel -2." ¿Dónde estacionan los empleados?|En el nivel -2|En el estacionamiento de clientes|En la calle|El cartel indica que los empleados usan el nivel -2.|Ese estacionamiento es solo para clientes.|No menciona la calle.
R1|Nota: "Impresora del segundo piso fuera de servicio. Use la del tercer piso." ¿Qué impresora funciona?|La del tercer piso|La del segundo piso|Ninguna|La nota manda usar la del tercer piso.|La del segundo piso está "fuera de servicio".|La del tercer piso sí funciona.
R1|Aviso en el baño: "Lávese las manos antes de volver al trabajo." ¿Qué pide el aviso?|Lavarse las manos|Volver rápido al trabajo|No usar el baño|El aviso pide lavarse las manos.|No habla de volver rápido.|No prohíbe usar el baño.
R1|Anuncio: "Se busca recepcionista. Medio tiempo. Inglés básico." ¿Qué ofrece el anuncio?|Un trabajo de medio tiempo|Un curso de inglés|Un trabajo de tiempo completo|"Medio tiempo" indica la jornada del puesto.|El inglés es un requisito, no un curso.|Dice "medio tiempo", no tiempo completo.
R1|Nota del jefe: "Hoy salgo a las 15 h. Cualquier urgencia, llamen a Marta." ¿A quién llamas a las 17 h si hay un problema urgente?|A Marta|Al jefe|A nadie|El jefe ya no está después de las 15 h y pide llamar a Marta.|El jefe sale a las 15 h.|La nota da a Marta como contacto.
R1|Cartel: "Cafetería cerrada por remodelación hasta el lunes." ¿Cuándo abre la cafetería?|El lunes|Hoy|No va a abrir más|"Hasta el lunes" indica que abre otra vez el lunes.|Ahora está cerrada.|Solo está cerrada por remodelación, no para siempre.
R2|Correo: "Hola, Daniel: la reunión con el cliente pasó del jueves al viernes, misma hora. Saludos, Paula." ¿Qué cambió?|El día de la reunión|La hora de la reunión|El cliente|La reunión pasó del jueves al viernes.|Paula dice "misma hora".|El cliente no cambia.
R2|Mensaje: "Llego 20 minutos tarde por el tráfico. Empiecen sin mí, por favor. — Jorge" ¿Qué pide Jorge?|Que empiecen la reunión sin esperarlo|Que cancelen la reunión|Que lo esperen 20 minutos|Jorge escribe "empiecen sin mí".|No pide cancelar.|Pide no esperarlo.
R2|Correo: "Estimada Sra. Ríos: le confirmamos su entrevista el martes 5 a las 10 h. Traiga su currículum impreso." ¿Qué debe llevar la Sra. Ríos?|Su currículum en papel|Su computadora|Una carta de recomendación|El correo pide el currículum impreso.|No pide computadora.|No menciona cartas.
R2|Mensaje en el chat del equipo: "Ya subí el informe a la carpeta compartida. Revísenlo antes de mañana, por favor." ¿Dónde está el informe?|En la carpeta compartida|En el correo|En el escritorio del jefe|Dice que lo subió a la carpeta compartida.|No dice que lo envió por correo.|No habla de una copia en papel.
R2|Correo: "A partir de octubre, el horario de verano termina: entrada a las 9 en lugar de las 8." ¿Qué cambia en octubre?|Se entra una hora más tarde.|Se entra una hora más temprano.|Se sale más temprano.|La entrada pasa de las 8 a las 9.|Es al revés: de 8 a 9 es más tarde.|El correo no habla de la salida.
R2|Mensaje: "Mañana trabajo desde casa. Si necesitan algo, escríbanme por chat; no voy a contestar el teléfono fijo." ¿Cómo hay que contactarla mañana?|Por chat|Por el teléfono fijo|En la oficina|Pide que le escriban por chat.|Dice que no va a contestar el fijo.|Trabaja desde casa.
R2|Correo de RR. HH.: "Recuerden pedir sus vacaciones con un mes de anticipación." ¿Qué deben hacer los empleados?|Pedir las vacaciones con tiempo|Tomar vacaciones en un mes|Cancelar sus vacaciones|Deben pedirlas un mes antes.|No dice que haya que tomarlas en un mes.|No habla de cancelarlas.
R2|Mensaje: "Gracias a todos por el esfuerzo de este mes. ¡Cumplimos la meta de ventas! El viernes invito el almuerzo. — Laura" ¿Por qué invita Laura?|Porque el equipo cumplió la meta.|Porque es su cumpleaños.|Porque se va de la empresa.|Laura celebra que cumplieron la meta de ventas.|No menciona su cumpleaños.|No dice que se va.
R2|Correo: "La capacitación de seguridad es obligatoria. Quien no asista deberá hacerla en línea antes del día 30." ¿Qué pasa si no vas a la capacitación?|Tienes que hacerla en línea.|No pasa nada.|Te despiden.|El correo dice que deberás hacerla en línea.|Es obligatoria, así que sí hay consecuencia.|No habla de despidos.
R2|Mensaje: "El técnico viene a las 3 a revisar el aire acondicionado. Por favor, que alguien le abra la sala." ¿Qué se pide?|Que alguien abra la sala al técnico|Que alguien arregle el aire|Que nadie entre a la sala|Se pide abrirle la sala al técnico.|El técnico es quien revisa el aire.|No se prohíbe entrar.
R3|"Desde que la empresa permitió trabajar dos días desde casa, Sofía ahorra casi dos horas de viaje esos días. Dice que ahora duerme mejor y que trabaja con más concentración." ¿Qué ha mejorado para Sofía?|Su descanso y su concentración|Su sueldo|Su relación con el jefe|El texto dice que duerme mejor y se concentra más.|No habla del sueldo.|No menciona al jefe.
R3|"Martín empezó como mesero en un restaurante. Tres años después, ya era el encargado del turno de noche. Hoy está estudiando administración para abrir su propio local." ¿Qué quiere hacer Martín en el futuro?|Abrir su propio restaurante|Volver a ser mesero|Trabajar de día|Estudia administración para abrir su propio local.|Ya dejó de ser mesero y quiere avanzar.|El texto no dice que quiera cambiar de turno.
R3|"En la entrevista, a Camila le preguntaron por qué quería dejar su trabajo actual. Ella explicó que le gustaba su equipo, pero que no tenía posibilidades de crecer." ¿Por qué quiere cambiar de trabajo Camila?|Porque no puede crecer en su puesto|Porque no le gusta su equipo|Porque gana muy poco|Dice que no tenía posibilidades de crecer.|Dice que le gustaba su equipo.|No menciona el sueldo.
R3|"El nuevo programa de la empresa iba a facilitar el trabajo, pero durante el primer mes causó más problemas: muchos empleados no sabían usarlo y nadie los capacitó." ¿Cuál fue el problema principal?|Faltó capacitación para usar el programa.|El programa era muy caro.|Los empleados no querían trabajar.|Nadie los capacitó y no sabían usarlo.|No se habla del precio.|No dice que no quisieran trabajar.
R3|"Para Diego, la peor parte de su trabajo no son las horas extra, sino las reuniones que podrían ser un correo." ¿Qué le molesta más a Diego?|Las reuniones innecesarias|Las horas extra|Escribir correos|Dice que lo peor son las reuniones que podrían ser un correo.|Dice que las horas extra no son lo peor.|No se queja de escribir correos.
R3|"Andrea pidió un aumento y su jefe le dijo que no había presupuesto. Dos meses después, la empresa contrató a tres gerentes nuevos." ¿Qué sugiere el texto?|Que la explicación del jefe no era del todo cierta|Que Andrea recibió el aumento|Que la empresa tenía problemas económicos graves|Contratar a tres gerentes indica que sí había dinero.|No dice que recibiera el aumento.|Contratar gerentes contradice una crisis grave.
R3|"La cooperativa de café de Rosa vende ahora directamente a tiendas de Canadá. Antes dependía de intermediarios que se quedaban con gran parte de la ganancia." ¿Qué ventaja tiene vender directamente?|La cooperativa gana más dinero.|El café es de mejor calidad.|Trabajan menos horas.|Sin intermediarios, la ganancia queda en la cooperativa.|No se habla de calidad.|No menciona las horas de trabajo.
R3|"Luis aceptó un trabajo con un sueldo un poco menor porque la oficina estaba a diez minutos de su casa y tenía horario flexible." ¿Qué fue más importante para Luis?|La cercanía y la flexibilidad|El sueldo|El prestigio de la empresa|Aceptó menos sueldo por la cercanía y el horario.|Aceptó ganar un poco menos.|No se menciona el prestigio.
R3|"En la empresa de Valeria, cada viernes un empleado presenta algo que aprendió esa semana. Al principio a muchos les daba vergüenza; ahora es la reunión favorita del equipo." ¿Cómo cambió la actitud del equipo?|Pasaron de sentir vergüenza a disfrutarla.|Siempre les gustó.|Ahora quieren cancelarla.|Al principio daba vergüenza y ahora es su favorita.|Al principio les daba vergüenza.|Es su reunión favorita.
R3|"El gerente decidió cerrar la oficina los viernes por la tarde. Las ventas no bajaron y los empleados faltan menos." ¿Cuál fue el resultado de la decisión?|Positivo: menos ausencias sin perder ventas|Negativo: bajaron las ventas|Los empleados trabajan más horas|Las ventas no bajaron y hay menos ausencias.|El texto dice que no bajaron.|Trabajan menos horas, no más.
R4|"Muchas empresas latinoamericanas adoptaron el trabajo híbrido después de la pandemia. Los empleados valoran la flexibilidad, pero algunos gerentes temen perder el control del equipo. Los estudios muestran que la productividad no depende tanto del lugar como de objetivos claros." Según el texto, ¿de qué depende más la productividad?|De tener objetivos claros|De trabajar en la oficina|Del control de los gerentes|El texto dice que depende de objetivos claros más que del lugar.|Dice que el lugar importa menos.|El control es un temor de los gerentes, no la clave.
R4|"La informalidad laboral sigue siendo alta en la región: millones de personas trabajan sin contrato ni seguro social. Esto les da cierta libertad, pero los deja sin protección ante una enfermedad o la vejez." ¿Cuál es la principal desventaja del trabajo informal según el texto?|La falta de protección social|La falta de libertad|Los sueldos muy altos|Sin contrato ni seguro, no hay protección ante enfermedad o vejez.|El texto dice que da cierta libertad.|No habla de sueldos altos.
R4|"Las entrevistas de trabajo están cambiando. Cada vez más empresas piden a los candidatos resolver un problema real en lugar de responder preguntas típicas como '¿cuál es tu mayor defecto?'." ¿Qué buscan ahora muchas empresas?|Ver cómo el candidato resuelve problemas reales|Conocer los defectos del candidato|Hacer entrevistas más cortas|Piden resolver un problema real.|Esa pregunta es la típica que se está dejando.|No se habla de duración.
R4|"El emprendimiento se presenta a menudo como el camino al éxito. Sin embargo, la mayoría de los pequeños negocios cierra en sus primeros cinco años, muchas veces por falta de planificación financiera más que por falta de buenas ideas." Según el texto, ¿por qué cierran muchos negocios?|Por mala planificación financiera|Por falta de buenas ideas|Porque tienen demasiado éxito|El texto dice que la causa es más la falta de planificación que de ideas.|Dice que no es tanto por falta de ideas.|Cerrar no es señal de demasiado éxito.
R4|"Las empresas que ofrecen capacitación constante retienen mejor a sus empleados. Aunque formar a alguien cuesta dinero, reemplazar a un trabajador que se va cuesta todavía más." ¿Qué argumento usa el texto a favor de la capacitación?|Es más barato capacitar que reemplazar empleados.|Los cursos son gratis.|Los empleados piden menos sueldo.|Reemplazar a alguien cuesta más que formarlo.|Dice que formar cuesta dinero.|No se habla de sueldos.
R4|"La semana laboral de cuatro días se está probando en varios países. Los primeros resultados indican menos estrés y la misma productividad, aunque no todos los sectores, como la salud, pueden aplicarla fácilmente." ¿Qué limitación menciona el texto?|No todos los sectores pueden adoptarla.|Aumenta el estrés.|Baja la productividad.|Dice que sectores como la salud no pueden aplicarla fácilmente.|Dice que reduce el estrés.|Dice que la productividad se mantiene.
R4|"Las mujeres siguen ganando menos que los hombres por el mismo trabajo en la mayoría de los países de la región. Algunas empresas publican ahora sus escalas salariales para reducir esa diferencia." ¿Para qué publican sus salarios algunas empresas?|Para reducir la brecha salarial|Para atraer clientes|Para bajar los sueldos|Lo hacen para reducir la diferencia entre hombres y mujeres.|No se mencionan clientes.|El objetivo no es bajar sueldos.
R4|"Muchos jóvenes profesionales cambian de empleo cada dos o tres años. Para algunos reclutadores es falta de compromiso; para otros, es una forma rápida de ganar experiencia y mejores sueldos." ¿Qué muestra el texto?|Que hay opiniones distintas sobre cambiar de empleo seguido|Que todos los reclutadores lo critican|Que los jóvenes no tienen experiencia|Presenta dos visiones: falta de compromiso o forma de crecer.|Solo algunos lo ven como falta de compromiso.|Dice que así ganan experiencia.
R4|"El 'agotamiento laboral' fue reconocido como un fenómeno ocupacional. Se caracteriza por cansancio extremo, distancia mental del trabajo y sensación de ineficacia. No es una debilidad personal, sino un problema de organización del trabajo." Según el texto, ¿de dónde viene el agotamiento laboral?|De cómo está organizado el trabajo|De la debilidad de cada persona|De dormir poco|El texto dice que es un problema de organización del trabajo.|Dice expresamente que no es una debilidad personal.|No lo atribuye a dormir poco.
R4|"Las plataformas digitales de reparto crearon miles de empleos. Sin embargo, los repartidores no suelen tener seguro médico ni sueldo fijo, y varios países debaten cómo protegerlos sin eliminar la flexibilidad." ¿Qué debate se menciona?|Cómo proteger a los repartidores manteniendo la flexibilidad|Si hay que cerrar las plataformas|Cómo bajar el precio de los envíos|Los países debaten protegerlos sin quitar flexibilidad.|No se propone cerrarlas.|No habla de precios.
R5|"Algunos defienden que el sueldo de cada empleado sea público dentro de la empresa, porque así se evitan injusticias. Otros responden que esto genera comparaciones y conflictos. Quizás la solución no sea elegir un extremo, sino publicar criterios claros de cómo se fijan los sueldos." ¿Qué propone el autor?|Transparentar los criterios, no necesariamente cada sueldo|Publicar todos los sueldos|Mantener todo en secreto|Propone publicar criterios claros en lugar de elegir un extremo.|Ese es uno de los extremos que descarta.|Es el otro extremo.
R5|"Durante décadas se creyó que trabajar más horas significaba producir más. Hoy sabemos que, pasado cierto límite, el cansancio aumenta los errores y la productividad cae. Premiar a quien se queda hasta tarde puede, por tanto, ser un mal incentivo." ¿Qué critica el autor?|Premiar las horas en lugar de los resultados|El trabajo en equipo|Los descansos|Dice que premiar a quien se queda tarde es un mal incentivo.|No habla del trabajo en equipo.|Defiende implícitamente el descanso.
R5|"La inteligencia artificial no eliminará todos los empleos, pero sí transformará casi todos. El riesgo mayor no es que las máquinas trabajen, sino que las personas no tengan oportunidades de aprender a trabajar con ellas." ¿Cuál es el mayor riesgo según el texto?|La falta de oportunidades para aprender|Que desaparezcan todos los empleos|Que las máquinas sean caras|El riesgo es que las personas no puedan aprender a usarlas.|Dice que no eliminará todos los empleos.|No habla del costo.
R5|"Se suele decir que el mejor empleado es el que nunca dice que no. Sin embargo, quien acepta todas las tareas termina haciendo mal varias de ellas. Saber poner límites también es una competencia profesional." ¿Qué idea defiende el autor?|Saber decir que no es una habilidad valiosa.|El buen empleado acepta todo.|Hay que trabajar solo.|Afirma que poner límites es una competencia profesional.|Es la idea que el autor cuestiona.|No dice que haya que trabajar solo.
R5|"Las oficinas abiertas se pensaron para mejorar la comunicación. Paradójicamente, en muchas de ellas la gente se pone audífonos y se escribe por chat aunque esté a dos metros de distancia." ¿Qué paradoja describe el texto?|Un espacio pensado para hablar más termina aislando a la gente.|Las oficinas abiertas son más baratas.|Los audífonos mejoran la comunicación.|Se buscaba más comunicación y la gente se aísla.|No se habla de costos.|Los audífonos son señal de aislamiento.
R5|"Exigir 'cinco años de experiencia' para un puesto de nivel inicial es una contradicción frecuente en los anuncios de empleo. El resultado es que los jóvenes no consiguen su primer trabajo, y sin primer trabajo nunca tendrán experiencia." ¿Qué problema señala el autor?|Un círculo vicioso que impide a los jóvenes empezar|Que los jóvenes no quieren trabajar|Que hay demasiadas ofertas|Sin experiencia no hay trabajo y sin trabajo no hay experiencia.|No dice que no quieran trabajar.|No habla de exceso de ofertas.
R5|"Muchas empresas dicen que 'su gente es lo más importante'. La prueba no está en el discurso, sino en las decisiones: cómo tratan a los empleados en una crisis, cuándo despiden y a quién consultan." Según el autor, ¿cómo se ve si una empresa valora a su gente?|Por sus decisiones en momentos difíciles|Por lo que dice en su publicidad|Por el tamaño de sus oficinas|Dice que la prueba está en las decisiones, por ejemplo en una crisis.|Afirma que el discurso no es prueba.|No menciona oficinas.
R5|"Algunos líderes creen que mostrar dudas es una señal de debilidad. Pero un jefe que admite 'no lo sé, vamos a averiguarlo' suele generar más confianza que uno que finge saberlo todo." ¿Qué sostiene el autor?|Reconocer dudas puede aumentar la confianza.|Un líder nunca debe dudar.|Los jefes deben saberlo todo.|Dice que admitir que no sabe genera más confianza.|Es la creencia que critica.|Critica fingir saberlo todo.
R5|"El trabajo remoto permitió a muchos profesionales vivir lejos de las capitales. Esto alivia el tráfico y los alquileres en las grandes ciudades, pero también puede encarecer la vida en pueblos donde los salarios locales son bajos." ¿Qué efecto negativo menciona el texto?|Puede subir el costo de vida en pueblos.|Aumenta el tráfico en la capital.|Bajan los salarios de los profesionales.|Los recién llegados pueden encarecer la vida donde los sueldos son bajos.|Dice que alivia el tráfico.|No dice que bajen sus salarios.
R5|"Despedir a alguien por correo electrónico puede ser rápido y eficiente, pero transmite un mensaje: la persona no merecía ni una conversación. La forma de terminar una relación laboral dice mucho de la cultura de una empresa." ¿Qué critica el autor?|La falta de respeto en la forma de despedir|Que se despida a empleados|El uso del correo en general|Critica que despedir por correo transmite falta de consideración.|No critica los despidos en sí.|Solo habla del correo para despedir.
`;

export const TRABAJO: ThemeBank = {
  id: 'trabajo',
  title: 'Trabalho',
  subtitle: 'Escritório, reuniões, entrevistas e carreira',
  icon: 'briefcase-outline',
  grammar,
  reading,
};
