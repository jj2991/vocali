/**
 * Tema: Salud y bienestar (español de América Latina). Una pregunta por línea.
 * Gramática: patrón|frase con ___|correcta|incorrecta1|incorrecta2[|nota en español]
 * Lectura:   R1..R5|texto y pregunta|correcta|incorrecta1|incorrecta2|por qué la correcta|por qué incorrecta1|por qué incorrecta2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_ser_estar|Hoy no voy a trabajar porque ___ enfermo.|estoy|soy|está
a1_ser_estar|Mi hermana ___ enfermera.|es|está|son
a1_ser_estar|El hospital ___ cerca de mi casa.|está|es|están
a1_ser_estar|La consulta ___ a las nueve.|es|está|son
a1_ser_estar|Nosotros ___ cansados después del gimnasio.|estamos|somos|están
a1_ser_estar|El doctor Pérez ___ muy amable.|es|está|son
a1_ser_estar|¿Cómo ___ tu mamá? — Ya está mejor.|está|es|están
a1_ser_estar|Las frutas ___ buenas para la salud.|son|están|es
a1_ser_estar|¿Dónde ___ la farmacia?|está|es|están
a1_presente|Yo ___ agua todo el día.|tomo|tomar|toma
a1_presente|Mi papá ___ todas las mañanas en el parque.|camina|caminar|camino
a1_presente|Nosotros ___ verduras todos los días.|comemos|comer|comen
a1_presente|¿Tú ___ ejercicio los fines de semana?|haces|hacer|hace
a1_presente|Mis abuelos ___ temprano.|cenan|cenar|cena
a1_presente|La doctora ___ a los pacientes por la tarde.|atiende|atender|atiendo
a1_presente|Ustedes ___ mucho café.|toman|tomar|tomamos
a1_presente|Yo ___ en una clínica.|trabajo|trabajar|trabaja
a1_presente|Mi hijo ___ natación los martes.|practica|practicar|practico
a1_irregulares|Yo ___ dolor de cabeza.|tengo|teno|tiene
a1_irregulares|Yo ___ al gimnasio tres veces por semana.|voy|vo|va
a1_irregulares|Yo no ___ bien por la noche.|duermo|dormo|duerme
a1_irregulares|Mi abuela ___ que necesita descansar.|dice|dece|digo
a1_irregulares|Yo ___ yoga los domingos.|hago|haco|hace
a1_irregulares|¿___ tomar este jarabe con comida?|Puedo|Podo|Puede
a1_irregulares|Yo ___ la mesa con platos pequeños para comer menos.|pongo|pono|pone
a1_irregulares|Yo no ___ el nombre de la medicina.|sé|sabo|sabe
a1_irregulares|Mi hijo ___ mucha fiebre.|tiene|tene|tengo
a1_articulo|Me duele ___ cabeza.|la|el|una
a1_articulo|Necesito ___ cita con el dentista.|una|un|unas
a1_articulo|___ agua es importante para el cuerpo.|El|La|Los
a1_articulo|Me duelen ___ pies.|los|las|el
a1_articulo|Mi hermano es ___ médico muy bueno.|un|una|el
a1_articulo|Me lavo ___ manos antes de comer.|las|los|la
a1_articulo|Tomo ___ vitaminas por la mañana.|unas|unos|un
a1_articulo|___ hospital abre las 24 horas.|El|La|Un
a1_articulo|Tengo ___ problema en la rodilla.|un|una|unos
a1_concordancia|Las manzanas están ___.|maduras|maduro|madura
a1_concordancia|Mi médico es una persona muy ___.|paciente|pacientes|pacienta
a1_concordancia|Tengo los ojos ___.|cansados|cansadas|cansado
a1_concordancia|Es una enfermedad ___.|rara|raro|raras
a1_concordancia|Los ejercicios son ___.|fáciles|fácil|fácils
a1_concordancia|Mi abuela está muy ___.|delgada|delgado|delgadas
a1_concordancia|Las clínicas ___ son caras.|privadas|privados|privada
a1_concordancia|Necesito unas vitaminas ___.|nuevas|nuevos|nueva
a1_concordancia|Los niños están ___.|sanos|sanas|sano
a1_hay|En mi barrio ___ dos farmacias.|hay|están|son
a1_hay|El consultorio ___ en el segundo piso.|está|hay|es
a1_hay|¿___ un hospital cerca de aquí?|Hay|Está|Es
a1_hay|Las vendas ___ en el botiquín.|están|hay|son
a1_hay|En el gimnasio ___ muchas máquinas.|hay|están|son
a1_hay|¿Dónde ___ las pastillas?|están|hay|son
a1_hay|En la sala de espera ___ mucha gente.|hay|está|es
a1_hay|La doctora ___ en su oficina.|está|hay|es
a1_hay|No ___ médicos en ese pueblo.|hay|están|son
a1_gustar|A mí ___ las verduras.|me gustan|me gusta|yo gusto
a1_gustar|A mi hijo no ___ la sopa.|le gusta|le gustan|él gusta
a1_gustar|¿A ti ___ correr?|te gusta|te gustas|tú gustas
a1_gustar|A nosotros ___ nadar en el mar.|nos gusta|nos gustamos|nosotros gusta
a1_gustar|A mis padres ___ las caminatas largas.|les gustan|les gusta|ellos gustan
a1_gustar|A mí no ___ los hospitales.|me gustan|me gusta|yo gusto
a1_gustar|A ella ___ el yoga.|le gusta|le gustan|ella gusta
a1_gustar|¿A ustedes ___ las frutas tropicales?|les gustan|les gusta|ustedes gustan
a1_gustar|A mí ___ dormir la siesta.|me gusta|me gustan|yo gusto
a1_reflexivos|Yo ___ a las seis para correr.|me levanto|levanto|se levanto
a1_reflexivos|Mi hijo ___ los dientes después de comer.|se lava|lava|me lava
a1_reflexivos|Nosotros ___ temprano los domingos.|nos acostamos|acostamos|se acostamos
a1_reflexivos|¿A qué hora ___ tú?|te duermes|duermes te|se duermes
a1_reflexivos|Mis abuelos ___ muy tarde.|se despiertan|despiertan|se despertamos
a1_reflexivos|Yo ___ bien después de hacer ejercicio.|me siento|siento|se siento
a1_reflexivos|Ella ___ antes de ir al trabajo.|se ducha|ducha|me ducha
a1_reflexivos|Ustedes ___ mucho por la salud de su papá.|se preocupan|preocupan|se preocupamos
a1_reflexivos|Yo ___ en el sofá para descansar.|me siento|siento|se sento
a1_posesivos|Esta es ___ receta. Me la dio el doctor.|mi|mis|mía
a1_posesivos|¿Son ___ pastillas, Ana?|tus|tu|tuyo
a1_posesivos|El doctor revisa a ___ pacientes.|sus|su|suyo
a1_posesivos|Nosotros cuidamos ___ salud.|nuestra|nuestro|nuestras
a1_posesivos|¿Dónde está ___ tarjeta del seguro? La necesito yo.|mi|mis|mía
a1_posesivos|Mis hijos y yo vamos a ___ médico de siempre.|nuestro|nuestra|nuestros
a1_posesivos|¿Tomas ___ vitaminas todos los días?|tus|tu|tuyo
a1_posesivos|La enfermera trae ___ uniforme blanco.|su|sus|suyo
a1_posesivos|Visitamos a ___ abuelos en el hospital.|nuestros|nuestro|nuestras
a1_preposiciones|Voy ___ hospital.|al|a|en
a1_preposiciones|La cita es ___ las diez.|a|en|de
a1_preposiciones|El doctor está ___ su consultorio.|en|a|de
a1_preposiciones|Tomo café ___ azúcar.|sin|de|en
a1_preposiciones|Voy al gimnasio ___ mi hermano.|con|de|en
a1_preposiciones|Salgo ___ trabajo a las seis y voy a correr.|del|de|en
a1_preposiciones|La farmacia abre ___ las ocho hasta las diez.|desde|en|a
a1_preposiciones|Voy al médico ___ autobús.|en|a|de
a1_preposiciones|Es un jugo ___ naranja.|de|en|con
a1_interrogativos|¿___ te duele? — La espalda.|Qué|Cuál|Quién
a1_interrogativos|¿___ está el hospital?|Dónde|Cuándo|Qué
a1_interrogativos|¿___ años tiene tu hijo?|Cuántos|Cuántas|Cuánto
a1_interrogativos|¿___ es tu doctor? — El doctor Ruiz.|Quién|Qué|Cuál
a1_interrogativos|¿___ es la cita? — El lunes.|Cuándo|Dónde|Cómo
a1_interrogativos|¿___ te sientes hoy?|Cómo|Qué|Cuál
a1_interrogativos|¿___ cuesta la consulta?|Cuánto|Cuántos|Cuál
a1_interrogativos|¿___ no fuiste al trabajo? — Porque estaba enfermo.|Por qué|Qué|Cómo
a1_interrogativos|¿___ vasos de agua tomas al día?|Cuántos|Cuánto|Cuántas
a1_muy_mucho|Estoy ___ cansado.|muy|mucho|mucha
a1_muy_mucho|Tengo ___ hambre.|mucha|mucho|muy
a1_muy_mucho|El doctor tiene ___ pacientes.|muchos|muchas|muy
a1_muy_mucho|Hago ___ ejercicio.|mucho|mucha|muy
a1_muy_mucho|La clínica es ___ moderna.|muy|mucha|mucho
a1_muy_mucho|Como ___ frutas.|muchas|muchos|muy
a1_muy_mucho|Este jarabe es ___ dulce.|muy|mucho|mucha
a1_muy_mucho|Tomo ___ agua en verano.|mucha|mucho|muy
a1_muy_mucho|Mi abuelo camina ___ despacio.|muy|mucho|muchos

# ── A2 ──
a2_preterito|Ayer ___ al dentista.|fui|voy|fue
a2_preterito|La semana pasada ___ diez kilómetros.|corrí|corro|corrió
a2_preterito|Anoche mi hijo ___ fiebre.|tuvo|tiene|tuve
a2_preterito|El sábado ___ una ensalada para toda la familia.|preparé|preparo|preparó
a2_preterito|Ayer la doctora me ___ unos análisis.|pidió|pide|pedí
a2_preterito|El mes pasado ___ de fumar.|dejé|dejo|dejó
a2_preterito|Ayer nosotros ___ en el parque por una hora.|corrimos|corremos|corrieron
a2_preterito|El lunes ___ ocho horas.|dormí|duermo|durmió
a2_preterito|Mis padres ___ la vacuna la semana pasada.|recibieron|reciben|recibimos
a2_pret_irregular|Ayer ___ una sopa de pollo.|hice|hací|hago
a2_pret_irregular|El médico ___ que todo estaba bien.|dijo|decí|dice
a2_pret_irregular|Anoche ___ que tomar una pastilla para el dolor.|tuve|tení|tengo
a2_pret_irregular|Ayer no ___ ir al gimnasio.|pude|podí|puedo
a2_pret_irregular|La enfermera ___ la venda en la herida.|puso|ponió|pone
a2_pret_irregular|Mis hermanos ___ a visitarme al hospital.|vinieron|venieron|vienen
a2_pret_irregular|Ayer ___ en cama todo el día.|estuve|estí|estoy
a2_pret_irregular|¿___ el resultado del análisis? — Sí, ya lo vi.|Supiste|Sabiste|Sabes
a2_pret_irregular|El paciente no ___ dormir anoche.|quiso|querió|quiere
a2_imperfecto|De niño, ___ mucho los dulces.|comía|comí|como
a2_imperfecto|Antes mi papá ___ un paquete de cigarros al día.|fumaba|fumó|fuma
a2_imperfecto|Cuando era joven, ___ fútbol todos los sábados.|jugaba|jugué|juego
a2_imperfecto|Mi abuela siempre ___ té de manzanilla.|preparaba|preparó|prepara
a2_imperfecto|Antes no ___ tantos gimnasios en la ciudad.|había|hubo|hay
a2_imperfecto|De pequeña, ___ al pediatra cada seis meses.|iba|fui|voy
a2_imperfecto|En esa época, mi papá ___ muy poco.|dormía|durmió|duerme
a2_imperfecto|Antes la gente ___ más a pie.|caminaba|caminó|camina
a2_imperfecto|Mi abuelo ___ muy fuerte cuando era joven.|era|fue|es
a2_participio|El doctor ha ___ la receta.|escrito|escribido|escribe
a2_participio|¿Has ___ la ventana para que entre aire?|abierto|abrido|abres
a2_participio|Mi abuelo ha ___ a caminar después de la operación.|vuelto|volvido|vuelve
a2_participio|¿Ya han ___ los resultados?|visto|vido|ven
a2_participio|La enfermera me ha ___ una venda.|puesto|ponido|pone
a2_participio|Mi hermano se ha ___ la pierna.|roto|rompido|rompe
a2_participio|Todavía no he ___ la cita.|hecho|hacido|hago
a2_participio|El doctor me ha ___ que descanse.|dicho|decido|dice
a2_participio|Todavía no hemos ___ el problema de la alergia.|resuelto|resolvido|resolvemos
a2_ir_a|Mañana ___ empezar una dieta.|voy a|voy|va a
a2_ir_a|El doctor ___ revisar tu garganta.|va a|va|voy a
a2_ir_a|Este año nosotros ___ correr una maratón.|vamos a|vamos|van a
a2_ir_a|¿Tú ___ ir al gimnasio hoy?|vas a|vas|va a
a2_ir_a|Mis padres ___ hacerse un chequeo.|van a|van|vamos a
a2_ir_a|Hoy ___ acostarme temprano.|voy a|voy|vas a
a2_ir_a|La enfermera ___ ponerte una inyección.|va a|va|vas a
a2_ir_a|Ustedes ___ sentirse mejor con este tratamiento.|van a|van|vamos a
a2_ir_a|¿___ comer algo antes del análisis? — No, tengo que ir en ayunas.|Vas a|Vas|Va a
a2_comparativos|Caminar es más fácil ___ correr.|que|como|de
a2_comparativos|El agua es ___ que el refresco para la salud.|mejor|más bueno|más buena
a2_comparativos|Mi abuelo está tan sano ___ yo.|como|que|de
a2_comparativos|Este hospital es ___ grande que el otro.|más|tan|tanto
a2_comparativos|Fumar es ___ que comer mal.|peor|más malo|más mala
a2_comparativos|Hoy tengo ___ energía como ayer.|tanta|tanto|tan
a2_comparativos|Duermo ___ horas que antes.|menos|tan|tanto
a2_comparativos|Mi hermano tiene 40 años y yo 30; él es ___ que yo.|mayor|menor|más bueno
a2_comparativos|Esta semana hice ___ ejercicio como la semana pasada.|tanto|tan|tanta
a2_superlativo|Es el mejor hospital ___ la ciudad.|de|que|como
a2_superlativo|Es la fruta más sana ___ mercado.|del|de|que
a2_superlativo|Fue el día más difícil ___ mi vida.|de|que|como
a2_superlativo|Es el doctor más famoso ___ país.|del|que|como
a2_superlativo|Es la clínica más cara ___ todas.|de|que|como
a2_superlativo|Es el ejercicio más completo ___ la rutina.|de|que|como
a2_superlativo|Es el paciente más joven ___ hospital.|del|que|como
a2_superlativo|Es el peor dolor ___ todos.|de|que|como
a2_superlativo|Es la vacuna más nueva ___ mercado.|del|que|como
a2_pronombres|¿La medicina? Ya ___ tomé.|la|lo|le
a2_pronombres|¿Los análisis? El doctor ___ revisó ayer.|los|las|les
a2_pronombres|La enfermera ___ dio las pastillas a los pacientes.|les|los|las
a2_pronombres|¿Las vitaminas? ___ compré en la farmacia.|Las|Los|Les
a2_pronombres|El médico ___ explicó a mi mamá el tratamiento.|le|la|lo
a2_pronombres|¿El jarabe? No ___ encuentro.|lo|la|le
a2_pronombres|A mí ___ duele la espalda.|me|se|te
a2_pronombres|¿La receta? El doctor ya ___ escribió.|la|lo|le
a2_pronombres|A nosotros ___ recomendaron caminar más.|nos|les|se
a2_gerundio|Estoy ___ mucha agua.|tomando|tomar|tomado
a2_gerundio|El doctor está ___ a un paciente.|atendiendo|atender|atendido
a2_gerundio|Mi papá está ___ en el parque.|corriendo|correr|corrido
a2_gerundio|Los niños están ___ la siesta.|durmiendo|dormiendo|dormido
a2_gerundio|Estamos ___ comida saludable.|preparando|preparar|preparado
a2_gerundio|¿Qué estás ___? — Un libro sobre nutrición.|leyendo|leiendo|leído
a2_gerundio|La enfermera está ___ la presión.|tomando|tomar|tomada
a2_gerundio|Estoy ___ a comer mejor.|aprendiendo|aprender|aprendido
a2_gerundio|Ella sigue ___ ejercicio todos los días.|haciendo|hacer|hecho
a2_por_para|Camino una hora ___ la mañana.|por|para|en
a2_por_para|Estas pastillas son ___ el dolor de cabeza.|para|por|de
a2_por_para|Tomo vitaminas ___ tener más energía.|para|por|de
a2_por_para|Gracias ___ cuidarme.|por|para|a
a2_por_para|Corro ___ el parque todos los días.|por|para|de
a2_por_para|Tengo cita con el doctor ___ el lunes.|para|por|a
a2_por_para|Estuve en el hospital ___ una semana.|por|para|a
a2_por_para|Este jugo es ___ ti.|para|por|a
a2_por_para|No fui al trabajo ___ la gripe.|por|para|de
a2_indefinidos|¿Tienes ___ medicina para la tos?|alguna|algún|ningún
a2_indefinidos|No conozco a ___ en este hospital.|nadie|alguien|nada
a2_indefinidos|¿Quieres ___ para el dolor?|algo|nada|alguien
a2_indefinidos|No tengo ___ síntoma.|ningún|ninguno|algún
a2_indefinidos|¿Hay ___ en la sala de espera?|alguien|nadie|algo
a2_indefinidos|Yo no fumo. — Yo ___.|tampoco|también|nunca
a2_indefinidos|No comí ___ en todo el día.|nada|algo|nadie
a2_indefinidos|Todos los días, ___ hago ejercicio por la mañana.|siempre|nunca|nada
a2_indefinidos|¿Tienes ___ consejo para dormir mejor?|algún|alguno|ninguno
a2_imperativo|___ mucha agua.|Toma|Tomar|Tomas
a2_imperativo|___ la boca, por favor.|Abre|Abrir|Abres
a2_imperativo|___ temprano esta noche.|Acuéstate|Acostarte|Te acuestas
a2_imperativo|___ ocho horas.|Duerme|Dormir|Duermes
a2_imperativo|___ aquí, por favor. El doctor ya viene.|Siéntate|Sentarte|Te sientas
a2_imperativo|___ esta pastilla con comida.|Toma|Tomar|Tomas
a2_imperativo|___ ejercicio tres veces por semana.|Haz|Hacer|Haces
a2_imperativo|___ la verdad al médico.|Di|Decir|Dices
a2_imperativo|___ a la farmacia antes de las ocho.|Ve|Ir|Vas

# ── B1 ──
b1_subj_deseo|Quiero que ___ al médico.|vayas|vas|ir
b1_subj_deseo|El doctor quiere que ___ más.|descanse|descanso|descansar
b1_subj_deseo|Espero que te ___ mejor pronto.|sientas|sientes|sentir
b1_subj_deseo|Mi mamá prefiere que ___ menos azúcar.|comamos|comemos|comer
b1_subj_deseo|Te pido que ___ esta pastilla.|tomes|tomas|tomar
b1_subj_deseo|La nutricionista me recomienda que ___ más verduras.|coma|como|comer
b1_subj_deseo|Ojalá ___ el resultado mañana.|llegue|llega|llegar
b1_subj_deseo|Necesito que me ___ al hospital.|lleves|llevas|llevar
b1_subj_deseo|Deseo que ___ una pronta recuperación.|tengas|tienes|tener
b1_subj_valor|Es importante que ___ ocho horas.|duermas|duermes|dormir
b1_subj_valor|Es necesario que el paciente ___ en ayunas.|venga|viene|venir
b1_subj_valor|Es mejor que no ___ solo al gimnasio.|vayas|vas|ir
b1_subj_valor|Es bueno que ___ ejercicio todos los días.|hagas|haces|hacer
b1_subj_valor|Es raro que el doctor ___ tarde.|llegue|llega|llegar
b1_subj_valor|Me preocupa que mi papá ___ tanto.|fume|fuma|fumar
b1_subj_valor|Es fundamental que los niños ___ vacunados.|estén|están|estar
b1_subj_valor|Me alegra que ___ mejor.|estés|estás|estar
b1_subj_valor|Es una pena que no ___ venir a la caminata.|puedas|puedes|poder
b1_cuando|Cuando ___ los resultados, te llamo.|tenga|tendré|tengo
b1_cuando|En cuanto ___ la fiebre, podrás volver a la escuela.|baje|bajará|baja
b1_cuando|Tómate la pastilla cuando ___ dolor.|sientas|sentirás|sientes
b1_cuando|No comas nada hasta que ___ el análisis.|termines|terminarás|terminas
b1_cuando|Cuando ___ mejor, volveré al gimnasio.|me sienta|me sentiré|me siento
b1_cuando|Avísame cuando ___ el doctor.|llegue|llegará|llega
b1_cuando|Cuando ___ mayor, quiero ser enfermera.|sea|seré|soy
b1_cuando|Te daré el alta cuando ___ la herida.|cicatrice|cicatrizará|cicatriza
b1_cuando|Cuando ___ a casa, descansa un poco.|llegues|llegarás|llegas
b1_futuro|Con este tratamiento, ___ mejor en una semana.|estarás|estarías|estarés
b1_futuro|Mañana el doctor te ___ los resultados.|dirá|diría|decirá
b1_futuro|El próximo año ___ una nueva clínica en el barrio.|habrá|habría|haberá
b1_futuro|Si sigues así, ___ más energía.|tendrás|tendrías|tenerás
b1_futuro|La enfermera ___ en cinco minutos.|vendrá|vendría|venirá
b1_futuro|El lunes ___ la dieta.|empezaré|empezaría|empiezaré
b1_futuro|Con la vacuna, ___ protegido.|estarás|estarías|estarés
b1_futuro|Mañana te ___ la venda.|quitaremos|quitaríamos|quitarémos
b1_futuro|Pronto ___ correr sin dolor.|podrás|podrías|poderás
b1_condicional|Me ___ hacer yoga.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ al médico.|iría|iré|vaya
b1_condicional|¿Le ___ llamar a la enfermera?|importaría|importará|importe
b1_condicional|Yo en tu lugar, ___ menos sal.|comería|comeré|coma
b1_condicional|Nos ___ tener un gimnasio en el edificio.|encantaría|encantará|encante
b1_condicional|Si durmieras más, te ___ mejor.|sentirías|sentirás|sientas
b1_condicional|Yo que ustedes, ___ un seguro médico.|tendría|tendré|tenga
b1_condicional|¿Me ___ explicar el tratamiento otra vez?|podría|podrá|pueda
b1_condicional|Yo ___ más deporte, pero no tengo tiempo.|haría|haré|haga
b1_contraste_pasado|Estaba corriendo cuando me ___ el tobillo.|torcí|torcía|tuerzo
b1_contraste_pasado|Mientras ___ la cena, me corté el dedo.|preparaba|preparé|preparo
b1_contraste_pasado|Cuando llegué al hospital, mi hermano ya ___ en la sala de espera.|estaba|estuvo|está
b1_contraste_pasado|De repente, ___ un dolor fuerte en el pecho.|sentí|sentía|siento
b1_contraste_pasado|Mientras el doctor me ___, la enfermera preparaba la inyección.|revisaba|revisó|reviso
b1_contraste_pasado|Nadaba en el mar cuando me ___ una medusa.|picó|picaba|pica
b1_contraste_pasado|Eran las tres de la mañana cuando por fin me ___.|dormí|dormía|duermo
b1_contraste_pasado|De niño, ___ a menudo dolor de garganta.|tenía|tuve|tengo
b1_contraste_pasado|Estaba en el gimnasio cuando me ___ el doctor.|llamó|llamaba|llama
b1_relativos|La doctora ___ me atendió es muy amable.|que|quien|donde
b1_relativos|Este es el hospital ___ nací.|donde|que|quien
b1_relativos|No entendí ___ dijo el médico.|lo que|que|el que
b1_relativos|La medicina ___ me recetó es cara.|que|quien|donde
b1_relativos|El enfermero, ___ es de Colombia, habla tres idiomas.|quien|donde|lo que
b1_relativos|Haz ___ te diga el doctor.|lo que|que|quien
b1_relativos|Es el gimnasio ___ voy todos los días.|donde|que|quien
b1_relativos|Los pacientes ___ esperan son muchos.|que|quien|donde
b1_relativos|Mis abuelos, ___ tienen 80 años, caminan cada día.|quienes|quien|donde
b1_imperativo_neg|No ___ tanto café.|tomes|toma|tomar
b1_imperativo_neg|No ___ esa pastilla sin receta.|compres|compra|comprar
b1_imperativo_neg|No ___ el tratamiento antes de tiempo.|dejes|deja|dejar
b1_imperativo_neg|No te ___ de tomar agua.|olvides|olvida|olvidar
b1_imperativo_neg|No ___ comida chatarra.|comas|come|comer
b1_imperativo_neg|No ___ tarde a la cita.|llegues|llega|llegar
b1_imperativo_neg|No ___ pesas sin calentar.|levantes|levanta|levantar
b1_imperativo_neg|No te ___ la venda.|quites|quita|quitar
b1_imperativo_neg|No ___ nervioso; todo va a salir bien.|estés|está|estar
b1_imperativo_pron|¿La pastilla? ___ con agua.|Tómatela|Te la toma|Tómatelate
b1_imperativo_pron|¿El jarabe? ___ al niño ahora.|Dáselo|Se lo da|Dáselole
b1_imperativo_pron|¿Las vitaminas? ___ en la mañana.|Tómalas|Las toma|Tómalasla
b1_imperativo_pron|___ antes de comer.|Lávate las manos|Te lava las manos|Lávatete las manos
b1_imperativo_pron|¿El termómetro? ___, por favor.|Pásamelo|Me lo pasa|Pásamelolo
b1_imperativo_pron|___ un rato; estás muy cansado.|Acuéstate|Te acuesta|Acuéstatete
b1_imperativo_pron|¿La receta? ___ al farmacéutico.|Muéstrasela|Se la muestra|Muéstraselala
b1_imperativo_pron|___ temprano mañana.|Levántate|Te levanta|Levántatete
b1_imperativo_pron|¿Los resultados? ___ cuando lleguen.|Mándamelos|Me los manda|Mándamelosos
b1_pluscuamperfecto|Cuando llegó la ambulancia, el paciente ya se ___.|había despertado|despertó|había despertada
b1_pluscuamperfecto|Cuando llegué a la meta, mis amigos ya se ___.|habían ido|fueron|habían idos
b1_pluscuamperfecto|Cuando fui a la farmacia, ya ___.|había cerrado|cerró|había cerrada
b1_pluscuamperfecto|Cuando llegó el doctor, ya me ___ la pastilla.|había tomado|tomé|había tomada
b1_pluscuamperfecto|Cuando llegamos, el doctor ya se ___.|había ido|fue|había ida
b1_pluscuamperfecto|Cuando llegué al laboratorio, ya ___ el desayuno, así que no pude hacer el análisis.|había comido|comí|había comida
b1_pluscuamperfecto|Cuando llegó el cirujano, la enfermera ya ___ al paciente.|había preparado|preparó|había preparada
b1_pluscuamperfecto|Cuando me llamaste, ya ___ el examen.|había hecho|hice|había hacido
b1_pluscuamperfecto|Cuando empezó a llover, yo ya ___ 20 kilómetros.|había corrido|corrí|había corrida
b1_ser_estar_adj|El paciente ya ___ despierto.|está|es|están
b1_ser_estar_adj|La comida de ese restaurante ___ muy sana.|es|está|son
b1_ser_estar_adj|Mi abuela ___ muy activa para su edad.|es|está|son
b1_ser_estar_adj|Hoy ___ muy nerviosa por la operación.|estoy|soy|está
b1_ser_estar_adj|Este jarabe ___ para niños.|es|está|son
b1_ser_estar_adj|La sopa ___ fría; caliéntala, por favor.|está|es|están
b1_ser_estar_adj|El consultorio ___ cerrado los domingos.|está|es|están
b1_ser_estar_adj|La operación ___ en el hospital central.|es|está|son
b1_ser_estar_adj|Mi hermano ___ muy delgado últimamente.|está|es|son
b1_conectores|Fui al médico ___ me dolía mucho la cabeza.|porque|aunque|por eso
b1_conectores|Hace ejercicio todos los días; ___, está en forma.|por eso|aunque|porque
b1_conectores|___ estaba cansado, fui al gimnasio.|Aunque|Porque|Por eso
b1_conectores|Come muchas verduras; ___, no toma suficiente agua.|sin embargo|por eso|porque
b1_conectores|Tenía fiebre, ___ me quedé en casa.|así que|aunque|sin embargo
b1_conectores|Camina mucho; ___, va en bicicleta al trabajo.|además|aunque|porque
b1_conectores|___ no tenías cita, no te atendieron.|Como|Aunque|Por eso
b1_conectores|Mi hermano come de todo; yo, ___, soy vegetariano.|en cambio|por eso|porque
b1_conectores|Escucho música ___ corro.|mientras|aunque|por eso
b1_desde_hace|No fumo ___ 2019.|desde|desde hace|hace
b1_desde_hace|Hago yoga ___ tres años.|desde hace|desde|durante
b1_desde_hace|Me rompí el brazo ___ dos meses.|hace|desde|desde hace
b1_desde_hace|Me quedé en cama ___ toda la semana.|durante|desde|hace
b1_desde_hace|Tengo este dolor ___ el lunes.|desde|desde hace|hace
b1_desde_hace|Empecé la dieta ___ un mes.|hace|desde|durante
b1_desde_hace|No veo a mi doctor ___ mucho tiempo.|desde hace|desde|durante
b1_desde_hace|Tomé antibióticos ___ diez días seguidos.|durante|desde|hace
b1_desde_hace|Trabajo en este hospital ___ que terminé la carrera.|desde|desde hace|hace

# ── B2 ──
b2_imperf_subj|El doctor me pidió que ___ más agua.|tomara|tome|tomaba
b2_imperf_subj|Mi mamá quería que ___ medicina.|estudiara|estudie|estudiaba
b2_imperf_subj|Me recomendaron que ___ el azúcar.|dejara|deje|dejaba
b2_imperf_subj|Fue necesario que el paciente ___ en el hospital.|se quedara|se quede|se quedaba
b2_imperf_subj|La enfermera nos dijo que ___ en silencio.|esperáramos|esperemos|esperábamos
b2_imperf_subj|No creía que la operación ___ tan rápida.|fuera|sea|era
b2_imperf_subj|Le aconsejé que ___ a un especialista.|fuera|vaya|iba
b2_imperf_subj|Me alegró que ___ bien de la operación.|salieras|salgas|salías
b2_imperf_subj|El entrenador quería que ___ más rápido.|corriéramos|corramos|corríamos
b2_si_hipotesis|Si ___ más ejercicio, estarías en forma.|hicieras|harías|hagas
b2_si_hipotesis|Si no ___, tendría más energía.|fumara|fumaría|fume
b2_si_hipotesis|Si ___ tiempo, iría al gimnasio todos los días.|tuviera|tendría|tenga
b2_si_hipotesis|Si ___ mejor, no estarías tan cansado.|durmieras|dormirías|duermas
b2_si_hipotesis|Si ___ médico, trabajaría en mi pueblo.|fuera|sería|sea
b2_si_hipotesis|Si ___ menos azúcar, bajarías de peso.|comieras|comerías|comas
b2_si_hipotesis|Si mi papá ___ al doctor, se sentiría mejor.|fuera|iría|vaya
b2_si_hipotesis|Si ___ más cerca del parque, saldría a correr.|viviera|viviría|viva
b2_si_hipotesis|Si ___ tan estresada, dormirías mejor.|no estuvieras|no estarías|no estés
b2_si_principal|Si tuviera vacaciones, ___ a un spa.|iría|iré|fuera
b2_si_principal|Si comieras mejor, ___ más energía.|tendrías|tendrás|tuvieras
b2_si_principal|Si el seguro lo cubriera, me ___ la operación.|haría|haré|hiciera
b2_si_principal|Si no lloviera, ___ a correr.|saldríamos|saldremos|saliéramos
b2_si_principal|Si fuera tú, ___ al dentista.|llamaría|llamaré|llamara
b2_si_principal|Si tomaras menos café, ___ mejor.|dormirías|dormirás|durmieras
b2_si_principal|Si supiera cocinar, ___ más sano.|comería|comeré|comiera
b2_si_principal|Si hiciera ejercicio, mi papá se ___ mejor.|sentiría|sentirá|sintiera
b2_si_principal|Si tuviéramos un gimnasio cerca, ___ todos los días.|iríamos|iremos|fuéramos
b2_subj_duda|No creo que ___ algo grave.|sea|es|ser
b2_subj_duda|Dudo que el doctor ___ hoy.|atienda|atiende|atender
b2_subj_duda|Es posible que ___ una alergia.|tengas|tienes|tener
b2_subj_duda|No estoy seguro de que esta dieta ___.|funcione|funciona|funcionar
b2_subj_duda|Puede que ___ que operarte.|tengan|tienen|tener
b2_subj_duda|Es probable que el resultado ___ normal.|sea|es|ser
b2_subj_duda|No pienso que el café ___ tan malo.|sea|es|ser
b2_subj_duda|Dudo que mi abuelo ___ la dieta.|siga|sigue|seguir
b2_subj_duda|No me parece que ___ necesario operar.|sea|es|ser
b2_subj_relativo|Busco un médico que ___ los domingos.|atienda|atiende|atender
b2_subj_relativo|Necesito una dieta que ___ fácil de seguir.|sea|es|ser
b2_subj_relativo|¿Hay alguna farmacia que ___ abierta ahora?|esté|está|estar
b2_subj_relativo|No conozco a nadie que ___ tan sano como él.|esté|está|estar
b2_subj_relativo|Quiero un gimnasio que ___ piscina.|tenga|tiene|tener
b2_subj_relativo|Busco una crema que ___ para la piel seca.|sirva|sirve|servir
b2_subj_relativo|No hay ningún medicamento que ___ esta enfermedad.|cure|cura|curar
b2_subj_relativo|Necesitamos una enfermera que ___ inglés.|hable|habla|hablar
b2_subj_relativo|Recomiéndame un ejercicio que no ___ las rodillas.|dañe|daña|dañar
b2_finalidad|Te doy esta crema para que ___ menos.|te duela|te duele|dolerte
b2_finalidad|Hablo despacio para que el paciente me ___.|entienda|entiende|entender
b2_finalidad|Abrí la ventana para que ___ aire fresco.|entrara|entraba|entrar
b2_finalidad|Te llamo para que me ___ cómo estás.|cuentes|cuentas|contar
b2_finalidad|Dejo la luz prendida para que el niño no ___ miedo.|tenga|tiene|tener
b2_finalidad|Te escribo la dosis para que no te ___.|equivoques|equivocas|equivocar
b2_finalidad|Llevé a mi abuela al doctor para que la ___.|revisara|revisaba|revisar
b2_finalidad|Cocino sin sal para que mi papá ___ sano.|esté|está|estar
b2_finalidad|El doctor me dio una dieta para que ___ de peso.|baje|bajo|bajar
b2_estilo_indirecto|El doctor dijo: "Tienes que descansar". → Dijo que ___ que descansar.|tenía|tengo|tuve
b2_estilo_indirecto|La enfermera dijo: "El doctor está ocupado". → Dijo que el doctor ___ ocupado.|estaba|está|estuvo
b2_estilo_indirecto|Mi mamá dijo: "Voy a la farmacia". → Dijo que ___ a la farmacia.|iba|voy|fue
b2_estilo_indirecto|El paciente dijo: "Me duele la espalda". → Dijo que le ___ la espalda.|dolía|duele|dolió
b2_estilo_indirecto|Ana dijo: "Ya tomé la pastilla". → Dijo que ya ___ la pastilla.|había tomado|tomó|tomaba
b2_estilo_indirecto|El médico dijo: "Mañana te daré el alta". → Dijo que al día siguiente me ___ el alta.|daría|dará|di
b2_estilo_indirecto|Mi hermano dijo: "Nunca he estado tan cansado". → Dijo que nunca ___ tan cansado.|había estado|ha estado|estuvo
b2_estilo_indirecto|La doctora dijo: "No comas grasa". → Me dijo que no ___ grasa.|comiera|comas|comía
b2_estilo_indirecto|El entrenador dijo: "Vamos a correr". → Dijo que ___ a correr.|íbamos|vamos|fuimos
b2_pasiva_se|En esta clínica ___ vacunas gratis.|se ponen|se pone|ponen se
b2_pasiva_se|Aquí ___ inglés y español.|se habla|se hablan|habla se
b2_pasiva_se|En esa farmacia ___ medicinas naturales.|se venden|se vende|venden se
b2_pasiva_se|En verano ___ tomar mucha agua.|se recomienda|se recomiendan|recomienda se
b2_pasiva_se|En el hospital ___ dos nuevos quirófanos.|se construyeron|se construyó|construyeron se
b2_pasiva_se|___ las citas por teléfono.|Se piden|Se pide|Piden se
b2_pasiva_se|En este gimnasio ___ clases de yoga.|se dan|se da|dan se
b2_pasiva_se|___ los resultados en una semana.|Se entregan|Se entrega|Entregan se
b2_pasiva_se|En mi casa ___ poca sal.|se usa|se usan|usa se
b2_pasiva_ser|La vacuna ___ por un equipo de científicos.|fue desarrollada|estuvo desarrollada|fue desarrollado
b2_pasiva_ser|El paciente ___ por el mejor cirujano.|fue operado|estuvo operado|fue operada
b2_pasiva_ser|Las medicinas ___ por el seguro.|son pagadas|están pagadas|son pagados
b2_pasiva_ser|El hospital ___ en 1950.|fue construido|estuvo construido|fue construida
b2_pasiva_ser|Los heridos ___ al hospital en ambulancia.|fueron llevados|estuvieron llevados|fueron llevadas
b2_pasiva_ser|La clínica ___ por el ministro.|fue inaugurada|estuvo inaugurada|fue inaugurado
b2_pasiva_ser|Los resultados ___ por el laboratorio.|fueron enviados|estuvieron enviados|fueron enviadas
b2_pasiva_ser|La campaña ___ por el gobierno.|fue organizada|estuvo organizada|fue organizado
b2_pasiva_ser|Las enfermeras ___ por su trabajo.|fueron premiadas|estuvieron premiadas|fueron premiados
b2_perifrasis|¿Ya fumas? — No, ___ fumar hace un año.|dejé de|volví a|acabo de
b2_perifrasis|Estaba mejor, pero ___ tener fiebre ayer.|volví a|dejé de|acabo de
b2_perifrasis|___ salir del hospital; todavía estoy débil.|Acabo de|Dejo de|Vuelvo a
b2_perifrasis|Mi papá ___ hacer ejercicio a los 60 años.|empezó a|dejó de|acaba de
b2_perifrasis|___ ir al gimnasio por las mañanas; es mi costumbre.|Suelo|Dejo de|Acabo de
b2_perifrasis|Después de la lesión, ___ jugar fútbol para siempre.|dejó de|volvió a|acabó de
b2_perifrasis|El niño ___ llorar en cuanto vio la inyección.|se puso a|dejó de|acabó de
b2_perifrasis|Hoy ___ tomar los antibióticos; ya terminé el tratamiento.|dejo de|vuelvo a|me pongo a
b2_perifrasis|Ya estoy bien y ___ correr como antes.|vuelvo a|dejo de|acabo de
b2_a_pesar_de|A pesar de ___ enfermo, fue a trabajar.|estar|estaba|esté
b2_a_pesar_de|A pesar de ___ mucho, no bajo de peso.|correr|corro|corra
b2_a_pesar_de|A pesar de ___ 80 años, mi abuelo nada todos los días.|tener|tiene|tenga
b2_a_pesar_de|A pesar de ___ la dieta, subió de peso.|seguir|sigue|siga
b2_a_pesar_de|A pesar de ___ cansada, terminó la carrera.|estar|está|esté
b2_a_pesar_de|A pesar de ___ ocho horas, me siento cansado.|dormir|duermo|duerma
b2_a_pesar_de|A pesar de ___ médico, fuma mucho.|ser|es|sea
b2_a_pesar_de|A pesar de ___ el tratamiento, no mejoró.|hacer|hizo|haga
b2_a_pesar_de|A pesar de ___ miedo, se puso la vacuna.|tener|tenía|tenga
b2_relativos_prep|El hospital ___ trabajo es público.|en el que|que|cuyo
b2_relativos_prep|La doctora ___ hablé me tranquilizó.|con la que|que|cuya
b2_relativos_prep|El paciente ___ habitación está al fondo se llama Luis.|cuya|que|cuyo
b2_relativos_prep|La enfermera ___ le di las flores es muy amable.|a la que|que|cuya
b2_relativos_prep|Es la enfermedad ___ te hablé.|de la que|que|cuya
b2_relativos_prep|El médico ___ le pedí una segunda opinión fue muy claro.|al que|que|cuyo
b2_relativos_prep|La clínica ___ me operaron es muy moderna.|en la que|que|cuya
b2_relativos_prep|Los niños ___ padres no los vacunan corren riesgos.|cuyos|que|cuyas
b2_relativos_prep|El amigo ___ voy al gimnasio es entrenador.|con el que|que|cuyo
b2_probabilidad|Juan no vino al trabajo; ___ enfermo.|estará|está|estaría
b2_probabilidad|¿Qué hora es? — ___ las ocho.|Serán|Son|Serían
b2_probabilidad|El doctor no contesta; ___ en una operación.|estará|está|estaría
b2_probabilidad|Mi abuelo tiene mucha energía. ¿Cuántos años ___?|tendrá|tiene|tendría
b2_probabilidad|Ana no come nada; ___ dolor de estómago.|tendrá|tiene|tendría
b2_probabilidad|La farmacia está cerrada; ___ tarde ya.|será|es|sería
b2_probabilidad|El bebé llora mucho; ___ hambre.|tendrá|tiene|tendría
b2_probabilidad|No veo a Luis en el gimnasio; ___ lesionado.|estará|está|estaría
b2_probabilidad|La enfermera no llega; ___ mucho trabajo.|tendrá|tiene|tendría

# ── C1 ──
c1_si_pasado|Si ___ al médico antes, no te habrías complicado.|hubieras ido|habrías ido|habías ido
c1_si_pasado|Si ___ protector solar, no me habría quemado.|me hubiera puesto|me habría puesto|me había puesto
c1_si_pasado|Si ___ los síntomas, te habrían atendido antes.|hubieras explicado|habrías explicado|habías explicado
c1_si_pasado|Si ___ calentado, no te habrías lesionado.|hubieras|habrías|habías
c1_si_pasado|Si ___ la vacuna, no se habría enfermado.|se hubiera puesto|se habría puesto|se había puesto
c1_si_pasado|Si ___ más agua, no habría tenido dolor de cabeza.|hubiera tomado|habría tomado|había tomado
c1_si_pasado|Si no ___ tanto, no me habría dolido el estómago.|hubiera comido|habría comido|había comido
c1_si_pasado|Si ___ el tratamiento completo, se habría curado.|hubiera seguido|habría seguido|había seguido
c1_si_pasado|Si ___ la ambulancia a tiempo, lo habrían salvado.|hubiera llegado|habría llegado|había llegado
c1_si_pasado|Si ___ mejor, no habrías estado tan cansado en el examen.|hubieras dormido|habrías dormido|habías dormido
c1_mixta|Si hubiera dejado de fumar hace años, ahora ___ mejor.|respiraría|habría respirado|respirara
c1_mixta|Si me hubiera cuidado más, hoy no ___ este dolor.|tendría|habría tenido|tuviera
c1_mixta|Si hubiera estudiado medicina, ahora ___ cirujano.|sería|habría sido|fuera
c1_mixta|Si no se hubiera lesionado, ahora ___ en el equipo nacional.|jugaría|habría jugado|jugara
c1_mixta|Si hubieras desayunado, ahora no ___ hambre.|tendrías|habrías tenido|tuvieras
c1_mixta|Si me hubiera vacunado, ahora no ___ enfermo.|estaría|habría estado|estuviera
c1_mixta|Si hubiéramos comprado el seguro, ahora no ___ tanto.|pagaríamos|habríamos pagado|pagáramos
c1_mixta|Si hubieras dormido anoche, ahora ___ más concentrado.|estarías|habrías estado|estuvieras
c1_mixta|Si no hubiera comido tanto, ahora ___ bien.|me sentiría|me habría sentido|me sintiera
c1_mixta|Si hubiera hecho ejercicio de joven, hoy ___ más fuerte.|sería|habría sido|fuera
c1_ojala|Mañana es la operación. ¡Ojalá todo ___ bien!|salga|hubiera salido|sale
c1_ojala|Me duele la rodilla. ¡Ojalá no ___ corrido tanto ayer!|hubiera|haya|había
c1_ojala|No tengo energía. ¡Ojalá ___ dormir más horas!|pudiera|haya podido|puedo
c1_ojala|¡Ojalá te ___ pronto!|recuperes|hubieras recuperado|recuperas
c1_ojala|Me enfermé en el viaje. ¡Ojalá ___ llevado mis medicinas!|hubiera|haya|habría
c1_ojala|Mi papá fuma mucho. ¡Ojalá lo ___ ahora mismo!|dejara|haya dejado|deja
c1_ojala|¡Ojalá el resultado ___ negativo mañana!|sea|hubiera sido|es
c1_ojala|Llegué tarde a la cita. ¡Ojalá ___ salido antes!|hubiera|haya|había
c1_ojala|Siempre estoy cansada. ¡Ojalá ___ más tiempo para descansar!|tuviera|haya tenido|tengo
c1_ojala|No me puse protector y me quemé. ¡Ojalá me lo ___ puesto!|hubiera|haya|habría
c1_como_si|Corre como si ___ veinte años.|tuviera|tiene|tenga
c1_como_si|Come como si no ___ comido en días.|hubiera|había|haya
c1_como_si|Habla de medicina como si ___ doctor.|fuera|es|sea
c1_como_si|Se queja como si le ___ muchísimo.|doliera|duele|duela
c1_como_si|Me miró como si ___ un fantasma.|viera|veía|vea
c1_como_si|Entrena como si ___ a competir en las Olimpiadas.|fuera|iba|vaya
c1_como_si|Actúa como si no ___ enfermo.|estuviera|estaba|esté
c1_como_si|Siguió jugando como si nada ___ pasado.|hubiera|había|haya
c1_como_si|Duerme como si no ___ dormido en una semana.|hubiera|había|haya
c1_como_si|Toma pastillas como si ___ caramelos.|fueran|eran|sean
c1_concesivas|Por mucho que ___, no vas a bajar de peso sin dieta.|corras|corres|correr
c1_concesivas|Por más que ___ el médico, no va a dejar de fumar.|insista|insiste|insistir
c1_concesivas|Por mucho que te ___, tienes que ir al dentista.|asuste|asusta|asustar
c1_concesivas|Aun cuando ___ bien, debes terminar el tratamiento.|te sientas|te sientes|sentirte
c1_concesivas|Por mucho que ___ mañana, no recuperarás el sueño perdido.|duermas|duermes|dormir
c1_concesivas|Por más que ___ las vitaminas, sin descanso no tendrás energía.|tomes|tomas|tomar
c1_concesivas|Aun cuando el tratamiento ___ caro, vale la pena.|sea|es|ser
c1_concesivas|Por mucho que te ___ el doctor, no te va a convencer.|explique|explica|explicar
c1_concesivas|Por más que ___ dieta la próxima semana, no llegarás a tu meta.|hagas|haces|hacer
c1_concesivas|Aun cuando ___ ganas de comer dulces, intenta evitarlos.|tengas|tienes|tener
c1_condicion_alt|Puedes hacer ejercicio siempre que no te ___ la rodilla.|duela|duele|dolerá
c1_condicion_alt|No tomes esta pastilla a menos que ___ fiebre.|tengas|tienes|tendrás
c1_condicion_alt|Te dejo salir del hospital con tal de que ___.|descanses|descansas|descansarás
c1_condicion_alt|Puedes comer dulces siempre y cuando ___ poco.|sea|es|será
c1_condicion_alt|No te operarán a no ser que ___ necesario.|sea|es|será
c1_condicion_alt|Te acompaño al gimnasio con tal de que no ___ temprano.|vayamos|vamos|iremos
c1_condicion_alt|El tratamiento funciona siempre que lo ___ a tiempo.|empieces|empiezas|empezarás
c1_condicion_alt|En caso de que ___ dolor, toma esta pastilla.|sientas|sientes|sentirás
c1_condicion_alt|No llames a la ambulancia a menos que ___ una emergencia.|sea|es|será
c1_condicion_alt|Puedes correr mañana con tal de que ___ antes.|calientes|calientas|calentarás
c1_se_involuntario|___ las pastillas en casa.|Se me olvidaron|Se me olvidó|Se olvidaron
c1_se_involuntario|Al niño ___ un diente.|se le cayó|se le cayeron|se cayó
c1_se_involuntario|___ la receta del doctor.|Se me perdió|Se me perdieron|Se perdió
c1_se_involuntario|A mi abuelo ___ los lentes.|se le rompieron|se le rompió|se rompieron
c1_se_involuntario|___ el termómetro y se rompió.|Se me cayó|Se me cayeron|Se cayó
c1_se_involuntario|A nosotros ___ la hora de la cita.|se nos pasó|se nos pasaron|se pasó
c1_se_involuntario|¿___ las llaves del consultorio, doctora?|Se le perdieron|Se le perdió|Se perdieron
c1_se_involuntario|A Ana ___ el dolor de cabeza con un té.|se le quitó|se le quitaron|se quitó
c1_se_involuntario|Tranquilo, ___ el vaso; no pasa nada.|se te cayó|se te cayeron|se cayó
c1_se_involuntario|A ellos ___ la vacuna en el viaje.|se les olvidó|se les olvidaron|se olvidó
c1_lo_adj|No sabes ___ difícil que es dejar de fumar.|lo|qué|tan
c1_lo_adj|Me sorprendió ___ rápido que se recuperó.|lo|qué|muy
c1_lo_adj|Fíjate en ___ sanos que están tus abuelos.|lo|qué|tan
c1_lo_adj|Nadie imagina ___ cansada que estoy.|lo|muy|tan
c1_lo_adj|Por ___ caro que es, el tratamiento no está al alcance de todos.|lo|qué|muy
c1_lo_adj|Me impresionó ___ amables que fueron las enfermeras.|lo|muy|tan
c1_lo_adj|No te imaginas ___ bien que me siento después de correr.|lo|muy|tan
c1_lo_adj|Me preocupa ___ poco que duermes.|lo|qué|muy
c1_lo_adj|¿Viste ___ fuerte que está tu hermano?|lo|muy|tan
c1_lo_adj|Recuerdo ___ nerviosa que estaba antes de la operación.|lo|muy|tan
c1_verbos_cambio|Cuando le dieron la noticia, ___ pálido.|se puso|se volvió|se hizo
c1_verbos_cambio|Con los años, mi abuelo ___ muy callado.|se volvió|se puso|llegó a ser
c1_verbos_cambio|Después de mucho estudio, ___ cirujana.|se hizo|se puso|se volvió a
c1_verbos_cambio|Al ver la aguja, el niño ___ nervioso.|se puso|se hizo|llegó a ser
c1_verbos_cambio|Con esfuerzo, ___ director del hospital.|llegó a ser|se puso|se volvió a
c1_verbos_cambio|Desde la enfermedad, ___ más tranquilo.|se ha vuelto|se ha puesto a|ha llegado
c1_verbos_cambio|Después de correr, ___ rojo.|se puso|se hizo|llegó a ser
c1_verbos_cambio|Mi tía ___ vegetariana hace años.|se hizo|se puso|se puso a
c1_verbos_cambio|Con tanto estrés, ___ muy irritable.|se volvió|se hizo|llegó
c1_verbos_cambio|Cuando le dijeron que estaba sano, ___ feliz.|se puso|se hizo|llegó a ser
c1_inf_compuesto|Después de ___ el análisis, me fui a desayunar.|haber hecho|hacer ya|haber haciendo
c1_inf_compuesto|Me arrepiento de no ___ al médico antes.|haber ido|ir ya|haber yendo
c1_inf_compuesto|Gracias por ___ a mi mamá en el hospital.|haber cuidado|cuidar ya|haber cuidando
c1_inf_compuesto|Tras ___ la operación, necesitó un mes de reposo.|haber tenido|tener ya|haber teniendo
c1_inf_compuesto|Siento no ___ a visitarte cuando estabas enfermo.|haber venido|venir ya|haber viniendo
c1_inf_compuesto|Después de ___ diez kilómetros, estaba agotado.|haber corrido|correr ya|haber corriendo
c1_inf_compuesto|Estoy feliz de ___ de fumar.|haber dejado|dejar ya|haber dejando
c1_inf_compuesto|Lo acusaron de ___ medicinas sin receta.|haber vendido|vender ya|haber vendiendo
c1_inf_compuesto|Después de ___ la vacuna, sentí un poco de dolor en el brazo.|haberme puesto|ponerme ya|haberme poniendo
c1_inf_compuesto|Recuerdo ___ muy enfermo de niño.|haber estado|estar ya|haber estando

# ── C2 ──
c2_de_infinitivo|___, no te habría recomendado esa dieta.|De haberlo sabido|De lo haber sabido|De haber sabiéndolo
c2_de_infinitivo|___ a tiempo, se habría curado más rápido.|De haberse tratado|De se haber tratado|De haber tratándose
c2_de_infinitivo|___, no habrías tenido esa infección.|De haberte vacunado|De te haber vacunado|De haber vacunándote
c2_de_infinitivo|___ antes, no te dolería tanto ahora.|De habértelo dicho|De te lo haber dicho|De haber diciéndotelo
c2_de_infinitivo|___ los síntomas, el médico habría actuado antes.|De haberle contado|De le haber contado|De haber contándole
c2_de_infinitivo|___ bien, no te habrías lesionado.|De haberte calentado|De te haber calentado|De haber calentándote
c2_de_infinitivo|___ a la doctora, te habría dado otro tratamiento.|De haberle preguntado|De le haber preguntado|De haber preguntándole
c2_de_infinitivo|___ protector, no te habrías quemado.|De haberte puesto|De te haber puesto|De haber poniéndote
c2_de_infinitivo|___ en serio, ya se habría recuperado.|De habérselo tomado|De se lo haber tomado|De haber tomándoselo
c2_de_infinitivo|___ a tiempo, la habríamos llevado al hospital.|De haberla visto|De la haber visto|De haber viéndola
c2_reduplicadas|___, tienes que tomar la medicina.|Te guste o no te guste|Te gusta o no te gusta|Te guste o no te gusta
c2_reduplicadas|___, mañana empiezo a correr.|Pase lo que pase|Pasa lo que pasa|Pase lo que pasa
c2_reduplicadas|___, el resultado es el mismo.|Lo mires como lo mires|Lo miras como lo miras|Lo mires como lo miras
c2_reduplicadas|___, siempre llega tarde a la terapia.|Haga lo que haga|Hace lo que hace|Haga lo que hace
c2_reduplicadas|___, la salud es lo primero.|Digan lo que digan|Dicen lo que dicen|Digan lo que dicen
c2_reduplicadas|___, no te comas eso.|Tengas el hambre que tengas|Tienes el hambre que tienes|Tengas el hambre que tienes
c2_reduplicadas|___, debes ir al dentista.|Cueste lo que cueste|Cuesta lo que cuesta|Cueste lo que cuesta
c2_reduplicadas|___, no se cura sin reposo.|Tome lo que tome|Toma lo que toma|Tome lo que toma
c2_reduplicadas|___, hay que hacer ejercicio.|Quieras o no quieras|Quieres o no quieres|Quieras o no quieres
c2_reduplicadas|___, la operación será mañana.|Llueva o no llueva|Llueve o no llueve|Llueva o no llueve
c2_por_adj_que|Por muy sano que ___, debes hacerte un chequeo.|estés|estás|estar
c2_por_adj_que|Por muy buena que ___ la dieta, no funcionará sin ejercicio.|sea|es|ser
c2_por_adj_que|Por muy cansado que ___ mañana, ven a la terapia.|estés|estás|estar
c2_por_adj_que|Por muy caras que ___ las vitaminas, no sustituyen una buena alimentación.|sean|son|ser
c2_por_adj_que|Por muy rápido que ___, no llegarás a tiempo a la cita.|corras|corres|correr
c2_por_adj_que|Por muy fuerte que te ___, no dejes de tomar el medicamento.|sientas|sientes|sentir
c2_por_adj_que|Por muy experto que ___, cualquier médico puede equivocarse.|sea|es|ser
c2_por_adj_que|Por muy poco que ___, algo de ejercicio es mejor que nada.|hagas|haces|hacer
c2_por_adj_que|Por muy tarde que ___, llámame cuando salgas del hospital.|sea|es|ser
c2_por_adj_que|Por muy natural que ___ un producto, puede tener efectos secundarios.|sea|es|ser
c2_ni_que|¿Diez kilómetros todos los días? ¡Ni que ___ atleta!|fueras|eres|seas
c2_ni_que|¿Tres cafés seguidos? ¡Ni que no ___ dormido en un mes!|hubieras|habías|hayas
c2_ni_que|¿Tanto miedo a una inyección? ¡Ni que te ___ a operar!|fueran|van|vayan
c2_ni_que|¿Cinco médicos para un resfriado? ¡Ni que ___ algo grave!|tuvieras|tienes|tengas
c2_ni_que|¿No quieres verduras? ¡Ni que ___ veneno!|fueran|son|sean
c2_ni_que|¿Te quejas por una caminata? ¡Ni que ___ subido una montaña!|hubieras|habías|hayas
c2_ni_que|¿Otra vez al gimnasio? ¡Ni que ___ dueño!|fueras|eres|seas
c2_ni_que|¿Tanto azúcar en el café? ¡Ni que ___ un niño!|fueras|eres|seas
c2_ni_que|¿Por qué gritas? ¡Ni que te ___ doliendo tanto!|estuviera|está|esté
c2_ni_que|¿Pagaste tanto por esa crema? ¡Ni que ___ milagros!|hiciera|hace|haga
c2_conectores|El tratamiento es eficaz; ___, tiene efectos secundarios.|no obstante|dado que|a fin de que
c2_conectores|___ el paciente es alérgico, se le dio otro medicamento.|Dado que|No obstante|A fin de que
c2_conectores|Se recomienda descanso ___ el músculo se recupere.|a fin de que|dado que|no obstante
c2_conectores|Puede volver a entrenar ___ no sienta dolor.|siempre y cuando|sin embargo|debido a
c2_conectores|___ la edad del paciente, la operación fue un éxito.|Pese a|Puesto que|Así pues
c2_conectores|El hospital no tiene especialistas; ___, los pacientes viajan a la capital.|por consiguiente|si bien|a pesar de
c2_conectores|___ el ejercicio es bueno, el exceso puede causar lesiones.|Si bien|Por ende|Debido a
c2_conectores|Se suspendió la cirugía ___ una falla eléctrica.|debido a|dado que|si bien
c2_conectores|Los resultados son normales; ___, no hace falta repetir el análisis.|por ende|si bien|pese a
c2_conectores|___ llegue el especialista, comenzaremos la consulta.|En cuanto|Pese a|Debido a
c2_cuanto_mas|Cuanto más ___, mejor te sentirás.|descanses|descansas|descansarás
c2_cuanto_mas|Cuanto más ___ el tratamiento, más difícil será la recuperación.|retrases|retrasas|retrasarás
c2_cuanto_mas|Cuanto antes ___ al médico, mejor.|vayas|vas|irás
c2_cuanto_mas|Cuanta más agua ___ mañana, menos te dolerá la cabeza.|tomes|tomas|tomarás
c2_cuanto_mas|Cuanto menos azúcar ___ a partir de ahora, más energía tendrás.|comas|comes|comerás
c2_cuanto_mas|Cuantos más pasos ___ al día, más sano estarás.|des|das|darás
c2_cuanto_mas|Cuanto más ___ de nutrición, mejores decisiones tomarás.|sepas|sabes|sabrás
c2_cuanto_mas|Cuanto más ___ con el estrés, peor dormía.|vivía|viva|viviría
c2_cuanto_mas|Cuanto más tarde ___ esta noche, más cansado estarás mañana.|te acuestes|te acuestas|te acostarás
c2_cuanto_mas|Cuanto más ___ en el gimnasio, más fuerte me siento.|entreno|entrene|entrenaré
c2_dequeismo|Pienso ___ deberías descansar.|que|de que|en que
c2_dequeismo|Estoy seguro ___ te vas a recuperar.|de que|que|en que
c2_dequeismo|El doctor me dijo ___ no comiera grasa.|que|de que|en que
c2_dequeismo|Me alegro ___ estés mejor.|de que|que|en que
c2_dequeismo|Insistió ___ me hiciera el análisis.|en que|que|de que
c2_dequeismo|Me acuerdo ___ el doctor dijo que era grave.|de que|que|en que
c2_dequeismo|Es importante ___ duermas bien.|que|de que|en que
c2_dequeismo|Me di cuenta ___ estaba enfermo.|de que|que|en que
c2_dequeismo|Confío ___ el tratamiento funcione.|en que|que|de que
c2_dequeismo|Mi mamá se opone ___ deje la medicina.|a que|que|de que
c2_haber|El año pasado ___ muchos casos de dengue.|hubo|hubieron|habían
c2_haber|En el hospital ___ muchos pacientes ayer por la tarde.|había|habían|hubieron
c2_haber|Mañana ___ vacunas gratis en la plaza.|habrá|habrán|hubieron
c2_haber|En esta ciudad ___ varias clínicas privadas.|hay|habían|habrán
c2_haber|Este mes ___ menos contagios que el anterior.|ha habido|han habido|habían
c2_haber|Sin la campaña, ___ más enfermos.|habría|habrían|hubieron
c2_haber|En la reunión ___ médicos de todo el país.|hubo|hubieron|habían
c2_haber|Mañana ___ más camas en el hospital.|puede haber|pueden haber|habrán
c2_haber|En la sala de espera ___ al menos veinte personas.|debe haber|deben haber|habían
c2_haber|Antes ___ menos gimnasios en el barrio.|había|habían|hubieron
c2_quien|Quien ___ fiebre, que se quede en casa.|tenga|tiene|tendrá
c2_quien|Quien ___ donar sangre, que se inscriba aquí.|quiera|quiere|querrá
c2_quien|Quien no ___ en ayunas mañana, no podrá hacerse el análisis.|venga|viene|vendrá
c2_quien|Quien ___ mañana la primera dosis, deberá volver en un mes.|reciba|recibe|recibirá
c2_quien|Quien ___ síntomas mañana, que llame al doctor.|presente|presenta|presentará
c2_quien|Quien ___ terminar la carrera, recibirá una medalla.|logre|logra|logrará
c2_quien|Quien ___ más de 60 años, que se vacune.|tenga|tiene|tendrá
c2_quien|Quien ___ ayuda en el gimnasio, que hable con el entrenador.|necesite|necesita|necesitará
c2_quien|Quien ___ hoy a la consulta, será atendido primero.|llegue|llega|llegará
c2_quien|Quien ___ dejar de fumar este año, podrá pedir apoyo en la clínica.|desee|desea|deseará
c2_sino|No es un resfriado, ___ una alergia.|sino|sino que|si no
c2_sino|No se curó solo, ___ siguió un tratamiento largo.|sino que|sino|si no
c2_sino|___ descansas, no te vas a recuperar.|Si no|Sino|Sino que
c2_sino|No soy médico, ___ sé de primeros auxilios.|pero|sino|sino que
c2_sino|No quiero pastillas, ___ un remedio natural.|sino|sino que|pero
c2_sino|No solo es bueno para el corazón, ___ también para la mente.|sino|sino que|si no
c2_sino|No se quedó en casa, ___ fue a trabajar con fiebre.|sino que|sino|si no
c2_sino|Toma la medicina; ___, la fiebre no bajará.|si no|sino|sino que
c2_sino|El problema no es la rodilla, ___ la cadera.|sino|si no|pero
c2_sino|No corrimos, ___ caminamos despacio.|sino que|sino|si no
`;

const reading = `
R1|Cartel en la farmacia: "Abierto las 24 horas. Domingos también." ¿Cuándo puedes comprar medicinas?|Cualquier día y a cualquier hora|Solo de lunes a viernes|Solo en la mañana|El cartel dice 24 horas y también domingos.|Abre también los domingos.|Abre las 24 horas.
R1|Instrucciones: "Tomar una pastilla cada 8 horas, después de comer." ¿Cuándo se toma la pastilla?|Después de comer|Antes de dormir|Una vez al día|Dice después de comer, cada 8 horas.|No menciona la hora de dormir.|Son varias veces al día.
R1|Aviso en el gimnasio: "Prohibido entrar sin toalla." ¿Qué necesitas para entrar?|Una toalla|Una botella de agua|Zapatos nuevos|El aviso exige la toalla.|No menciona agua.|No menciona zapatos.
R1|Mensaje del consultorio: "Su cita es el martes 12 a las 10:00. Llegue 15 minutos antes." ¿A qué hora debes llegar?|A las 9:45|A las 10:15|A las 10:00 en punto|Quince minutos antes de las 10:00 son las 9:45.|Eso es después de la cita.|Pide llegar antes.
R1|Etiqueta del jarabe: "No dar a niños menores de 6 años." ¿Quién no puede tomar el jarabe?|Un niño de 4 años|Un niño de 8 años|Un adulto|Es menor de 6 años.|Tiene más de 6 años.|La restricción es para niños pequeños.
R1|Cartel en el hospital: "Silencio, por favor. Zona de descanso." ¿Qué te pide el cartel?|No hacer ruido|No comer|No usar el ascensor|Pide silencio.|No habla de comida.|No habla del ascensor.
R1|Nota de la nutricionista: "Desayuno: fruta, avena y un huevo. Nada de pan dulce." ¿Qué NO debes desayunar?|Pan dulce|Avena|Fruta|La nota lo prohíbe.|La avena está permitida.|La fruta está en la lista.
R1|Aviso: "Vacunación gratuita contra la gripe. Mayores de 60 años. Plaza central, sábado." ¿Para quién es la vacuna?|Para personas mayores de 60 años|Para niños|Para todos los adultos|El aviso dice mayores de 60.|No menciona niños.|Solo mayores de 60.
R1|Mensaje: "Mamá, me quedo en casa hoy. Tengo fiebre y me duele la garganta. — Pedro" ¿Por qué no sale Pedro?|Porque está enfermo|Porque está cansado de trabajar|Porque llueve|Tiene fiebre y dolor de garganta.|No habla de cansancio.|No habla del clima.
R1|Horario de la piscina: "Lunes a viernes de 7:00 a 21:00. Sábados de 8:00 a 14:00. Domingos cerrado." ¿Cuándo NO puedes nadar?|El domingo|El sábado por la mañana|El lunes a las 8:00|El domingo está cerrado.|El sábado abre de 8 a 14.|El lunes abre desde las 7.
R2|Mensaje: "Hola, Carla. El doctor cambió tu cita al jueves a la misma hora. Si no puedes, llámanos. — Clínica Salud" ¿Qué cambió?|El día de la cita|La hora de la cita|El doctor|La cita pasó al jueves.|Es la misma hora.|Es el mismo doctor.
R2|Correo: "Te recuerdo que mañana tienes el análisis de sangre. Ven en ayunas: no comas nada después de las 10 de la noche." ¿Qué no debes hacer?|Comer después de las 10 de la noche|Tomar agua por la mañana|Llegar temprano|Pide ayuno desde las 10 de la noche.|No prohíbe el agua.|No habla de llegar tarde.
R2|Nota: "Mi hijo no hará educación física esta semana porque se torció el tobillo. Adjunto el certificado médico. — Sra. Gómez" ¿Para qué escribe la Sra. Gómez?|Para justificar que su hijo no haga deporte|Para pedir una cita|Para inscribir a su hijo en un equipo|Explica la lesión y adjunta el certificado.|No pide cita.|Es lo contrario.
R2|Mensaje: "Ya no voy a la caminata del sábado. Me duele la rodilla y prefiero descansar. ¡Disfruten! — Raúl" ¿Qué decide Raúl?|No ir a la caminata|Ir más tarde|Ir en bicicleta|Dice que ya no va.|No dice que irá más tarde.|No menciona bicicleta.
R2|Aviso del gimnasio: "A partir de enero, la clase de yoga pasa de las 18:00 a las 19:00. El precio no cambia." ¿Qué cambia en enero?|El horario de la clase|El precio|El tipo de clase|Pasa de las 18:00 a las 19:00.|El precio no cambia.|Sigue siendo yoga.
R2|Mensaje: "Doctora, la fiebre bajó, pero sigo con tos. ¿Sigo con el jarabe? — Luis" ¿Qué pregunta Luis?|Si debe seguir tomando el jarabe|Si puede volver al trabajo|Cuánto cuesta la consulta|Pregunta por el jarabe.|No pregunta por el trabajo.|No pregunta precio.
R2|Recordatorio: "Tienes que renovar tu receta antes del día 30. Sin receta no podemos venderte el medicamento." ¿Qué pasa si no renuevas la receta?|No podrás comprar el medicamento|Te lo darán gratis|Te mandarán otro medicamento|Sin receta no se lo venden.|No dice que sea gratis.|No ofrece otro medicamento.
R2|Mensaje: "Ana, ¿vamos a correr mañana a las 6? Si llueve, mejor vamos al gimnasio." ¿Qué propone si llueve?|Ir al gimnasio|No hacer nada|Correr más tarde|Dice que si llueve van al gimnasio.|Propone otra actividad.|No propone otra hora.
R2|Nota del hospital: "Las visitas son de 16:00 a 18:00. Máximo dos personas por paciente." ¿Cuántas personas pueden visitar a la vez?|Dos|Una|Todas las que quieran|El máximo es dos.|Pueden ir hasta dos.|Hay un límite.
R2|Mensaje: "Hoy empecé la dieta. Sin refrescos ni frituras por un mes. ¡Deséenme suerte! — Mari" ¿Qué dejará Mari por un mes?|Los refrescos y las frituras|Las frutas|El ejercicio|Lo dice claramente.|No habla de frutas.|No habla de ejercicio.
R3|"Desde que camino 30 minutos al día, duermo mejor y estoy de mejor humor. Al principio me costaba, pero ahora lo extraño si no lo hago." ¿Cómo se siente ahora con la caminata?|La disfruta y la echa de menos si no camina|Le cuesta mucho todavía|Le parece aburrida|Dice que la extraña si no camina.|Eso era al principio.|No dice que sea aburrida.
R3|"Mi abuelo tiene 85 años y nunca ha estado en el hospital. Dice que su secreto es comer frutas del huerto y trabajar con las manos." ¿A qué atribuye el abuelo su buena salud?|A comer frutas y trabajar con las manos|A tomar muchas vitaminas|A dormir mucho|Lo dice como su secreto.|No menciona vitaminas.|No menciona el sueño.
R3|"En muchos pueblos de los Andes se toma mate de coca para aliviar el mal de altura. Los turistas lo prueban al llegar a ciudades como Cusco o La Paz." ¿Para qué se toma el mate de coca?|Para aliviar el mal de altura|Para dormir mejor|Para bajar de peso|El texto lo dice.|No habla del sueño.|No habla del peso.
R3|"Antes yo comía en la calle todos los días. Ahora cocino el domingo para toda la semana: gasto menos y como más sano." ¿Qué ganó con el cambio?|Ahorrar dinero y comer más sano|Más tiempo libre los domingos|Comer en restaurantes|Dice que gasta menos y come mejor.|Cocina el domingo.|Dejó de comer en la calle.
R3|"La doctora me explicó que el estrés también afecta el cuerpo: dolor de cabeza, problemas de estómago y cansancio. Me recomendó respirar profundo y tomar pausas." ¿Qué recomendó la doctora?|Respirar profundo y hacer pausas|Tomar pastillas para el estrés|Dejar el trabajo|Lo dice al final.|No recetó pastillas.|No dijo que dejara el trabajo.
R3|"En México, muchas familias usan remedios caseros como el té de manzanilla para el dolor de estómago, aunque siempre conviene consultar al médico si el dolor continúa." ¿Qué aconseja el texto?|Ir al médico si el dolor no se va|No usar nunca remedios caseros|Tomar solo té|Dice que conviene consultar si continúa.|No los prohíbe.|No dice que el té baste siempre.
R3|"Me inscribí en clases de natación a los 40 años. Tenía miedo al agua, pero el profesor fue muy paciente. Hoy nado un kilómetro sin parar." ¿Qué ayudó a superar el miedo?|La paciencia del profesor|Nadar con amigos|Ver videos|El texto destaca la paciencia del profesor.|No menciona amigos.|No menciona videos.
R3|"Dormir con el celular al lado no es buena idea: la luz de la pantalla engaña al cerebro y hace más difícil conciliar el sueño." ¿Qué problema causa el celular?|Dificulta dormirse|Causa dolor de cabeza|Hace ruido de noche|La luz engaña al cerebro y cuesta dormir.|No menciona dolor de cabeza.|No habla de ruido.
R3|"Cada mañana, antes de abrir la tienda, doña Rosa estira el cuerpo durante diez minutos. Dice que así ya no le duele la espalda." ¿Qué resultado tiene la rutina de Rosa?|Ya no le duele la espalda|Abre la tienda más tarde|Duerme más|Lo dice ella.|Lo hace antes de abrir.|No habla del sueño.
R3|"Mi hermana es médica rural. Atiende a personas que caminan horas para llegar al centro de salud. Dice que es duro, pero muy satisfactorio." ¿Cómo describe su trabajo?|Difícil pero satisfactorio|Fácil y bien pagado|Aburrido|Dice que es duro pero satisfactorio.|No dice que sea fácil.|No dice que sea aburrido.
R4|"Los expertos recomiendan al menos 150 minutos de actividad física moderada por semana. No hace falta ir al gimnasio: caminar rápido, bailar o subir escaleras también cuenta." ¿Qué idea transmite el texto?|Hay muchas formas sencillas de hacer actividad física|Solo sirve el ejercicio en el gimnasio|Hay que hacer ejercicio intenso cada día|Dice que caminar o bailar también cuenta.|Dice que no hace falta gimnasio.|Habla de actividad moderada.
R4|"Aunque el azúcar da energía rápida, su exceso se relaciona con diabetes y problemas dentales. Por eso, muchos países han puesto impuestos a las bebidas azucaradas." ¿Por qué hay impuestos a esas bebidas?|Para reducir problemas de salud ligados al azúcar|Para que el azúcar sea más barato|Porque dan energía|Los relaciona con el exceso de azúcar.|Es lo contrario.|La energía no es el motivo.
R4|"La telemedicina permite consultar a un médico por video. Es útil en zonas rurales, pero no reemplaza el examen físico cuando hace falta." ¿Cuál es el límite de la telemedicina?|No sustituye el examen físico|Solo funciona en ciudades|Es más cara|El texto lo señala.|Es útil en zonas rurales.|No habla de precio.
R4|"Dormir poco no solo produce cansancio. A largo plazo, la falta de sueño debilita el sistema inmunológico y afecta la memoria." ¿Qué añade el texto sobre dormir poco?|Tiene efectos a largo plazo en la salud|Solo causa cansancio|Mejora la memoria|Habla de efectos en defensas y memoria.|Dice 'no solo'.|Es lo contrario.
R4|"En varias ciudades latinoamericanas cierran avenidas los domingos para que la gente camine y ande en bicicleta. La iniciativa, nacida en Bogotá, se ha copiado en muchos lugares." ¿Qué dice el texto de esta iniciativa?|Empezó en Bogotá y se ha extendido|Es solo para autos|Se hace todos los días|Lo dice al final.|Es para peatones y ciclistas.|Es los domingos.
R4|"El agua es la mejor bebida para hidratarse. Los jugos naturales tienen vitaminas, pero también mucho azúcar, así que conviene tomarlos con moderación." ¿Qué recomienda sobre los jugos?|Tomarlos con moderación|Evitarlos totalmente|Tomarlos en lugar de agua|Dice que conviene moderación.|No dice que se eviten.|Dice que el agua es mejor.
R4|"La salud mental es tan importante como la física. Hablar con un profesional no es señal de debilidad, sino una forma de cuidarse." ¿Qué idea defiende el texto?|Pedir ayuda psicológica es cuidarse|Solo importa la salud física|Hablar de emociones es débil|Lo afirma directamente.|Dice que ambas importan.|Dice lo contrario.
R4|"Las vacunas no solo protegen a quien las recibe. Cuando mucha gente está vacunada, el virus circula menos y protege también a bebés y enfermos." ¿Qué beneficio extra destaca?|Protegen también a quienes no pueden vacunarse|Curan enfermedades ya existentes|Son gratis siempre|Habla de proteger a bebés y enfermos.|No dice que curen.|No habla de precio.
R4|"Comer frente a la pantalla hace que comamos más sin darnos cuenta. Los nutricionistas aconsejan comer despacio y prestar atención a la comida." ¿Qué aconsejan los nutricionistas?|Comer con atención y despacio|Comer mirando series|Comer más rápido|Lo dice al final.|Es lo que se desaconseja.|Es lo contrario.
R4|"Muchos dolores de espalda en oficinas se deben a la postura. Levantarse cada hora y ajustar la altura de la pantalla puede prevenirlos." ¿Cómo se pueden prevenir esos dolores?|Moviéndose y ajustando la pantalla|Trabajando más horas|Tomando analgésicos|El texto da esas dos medidas.|No ayuda.|No menciona medicinas.
R5|"Vivimos obsesionados con contar pasos, calorías y horas de sueño. Medir puede ayudar, pero también puede convertir el bienestar en una tarea más que cumplir." ¿Qué riesgo señala el autor?|Que medirlo todo vuelva el bienestar una obligación|Que los relojes inteligentes fallen|Que la gente camine poco|Dice que puede volverse una tarea más.|No habla de fallas.|No dice eso.
R5|"La medicina tradicional andina y la medicina moderna no tienen por qué competir. En muchas comunidades, el diálogo entre ambas ha mejorado la confianza de los pacientes." ¿Qué propone el texto?|Que ambas medicinas dialoguen|Que la tradicional reemplace a la moderna|Que se prohíba la tradicional|Habla del diálogo y la confianza.|No propone reemplazar.|No propone prohibir.
R5|"Se suele culpar al individuo por su mala alimentación, pero en barrios sin mercados de frutas y verduras, comer sano no es solo una cuestión de voluntad." ¿Qué critica el autor?|Que se ignore el entorno al hablar de alimentación|Que la gente coma frutas|Que haya demasiados mercados|Dice que no es solo voluntad sino acceso.|No critica comer frutas.|Habla de falta de mercados.
R5|"El descanso ha ganado mala fama en una cultura que premia estar siempre ocupado. Sin embargo, las pausas no son tiempo perdido: son parte del rendimiento." ¿Cuál es la tesis del texto?|Descansar es parte de rendir bien|Hay que trabajar sin pausas|El descanso es tiempo perdido|Lo afirma al final.|Es lo contrario.|Lo niega expresamente.
R5|"Los anuncios de suplementos prometen milagros con frases como 'científicamente probado'. Antes de comprar, conviene preguntar: ¿probado por quién y en qué condiciones?" ¿Qué actitud recomienda el texto?|Desconfiar y verificar las afirmaciones|Comprar los suplementos más caros|Creer en la publicidad|Propone preguntar quién lo probó.|No recomienda comprar.|Es lo contrario.
R5|"La pandemia mostró que la salud pública depende tanto de los hospitales como de la confianza en las instituciones. Sin esa confianza, ni las mejores medidas funcionan." ¿Qué lección destaca el autor?|La importancia de la confianza en las instituciones|Que solo importan los hospitales|Que las medidas siempre funcionan|Lo dice explícitamente.|Dice 'tanto como'.|Dice que sin confianza no funcionan.
R5|"Correr una maratón está de moda, pero no todos los cuerpos están preparados para ello. El deporte saludable es el que se adapta a la persona, no el que sigue la tendencia." ¿Qué defiende el autor?|Adaptar el deporte a cada persona|Que todos corran maratones|Seguir las modas deportivas|Lo dice en la última frase.|Advierte que no todos están preparados.|Critica seguir la tendencia.
R5|"Envejecer bien no depende solo de los genes. Las relaciones sociales, el propósito y la actividad tienen un peso que la ciencia apenas empieza a medir." ¿Qué sugiere el texto?|Que factores sociales también influyen en envejecer bien|Que todo depende de los genes|Que la ciencia ya lo sabe todo|Menciona relaciones y propósito.|Dice 'no solo de los genes'.|Dice que apenas empieza.
R5|"Llamamos 'comida rápida' a la que se prepara rápido, pero sus efectos en la salud son lentos y acumulativos. Quizás por eso cuesta tanto tomarlos en serio." ¿Por qué cuesta tomar en serio sus efectos?|Porque aparecen poco a poco|Porque no existen|Porque son inmediatos|Dice que son lentos y acumulativos.|El texto afirma que existen.|Es lo contrario.
R5|"El sistema de salud no debería medirse solo por la cantidad de hospitales, sino por cuántas enfermedades logra prevenir antes de que alguien necesite uno." ¿Qué propone el autor?|Valorar la prevención|Construir más hospitales|Cerrar hospitales|Propone medir la prevención.|Critica medir solo hospitales.|No propone cerrarlos.
`;

export const SALUD: ThemeBank = {
  id: 'salud',
  title: 'Saúde e bem-estar',
  subtitle: 'Consultas, farmácia, exercícios e alimentação',
  icon: 'fitness-outline',
  grammar,
  reading,
};
