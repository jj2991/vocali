/**
 * Tema: Tecnología (español de América Latina). Una pregunta por línea.
 * Gramática: patrón|frase con ___|correcta|incorrecta1|incorrecta2[|nota en español]
 * Lectura:   R1..R5|texto y pregunta|correcta|incorrecta1|incorrecta2|por qué la correcta|por qué incorrecta1|por qué incorrecta2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_ser_estar|Mi celular ___ de color negro.|es|está|son
a1_ser_estar|La computadora ___ apagada.|está|es|están
a1_ser_estar|Yo ___ programador.|soy|estoy|es
a1_ser_estar|Los cables ___ en el cajón.|están|son|está
a1_ser_estar|Esta aplicación ___ gratis.|es|está|son
a1_ser_estar|El wifi ___ muy lento hoy.|está|es|están
a1_ser_estar|Nosotros ___ estudiantes de informática.|somos|estamos|son
a1_ser_estar|¿Dónde ___ el cargador?|está|es|están
a1_ser_estar|La pantalla ___ de alta resolución.|es|está|son
a1_presente|Mi hermano ___ videojuegos todas las noches.|juega|jugar|juego
a1_presente|Nosotros ___ mensajes todo el día.|mandamos|mandar|mandan
a1_presente|¿Tú ___ en la computadora o en el celular?|trabajas|trabajar|trabaja
a1_presente|Los estudiantes ___ información en internet.|buscan|buscar|busca
a1_presente|Yo ___ fotos con el celular.|tomo|tomar|toma
a1_presente|Ana ___ un blog de viajes.|escribe|escribir|escribo
a1_presente|Ustedes ___ mucho tiempo en las redes, ¿no?|pasan|pasar|pasamos
a1_presente|El programa ___ los archivos automáticamente.|guarda|guardar|guardo
a1_presente|Yo ___ música en el celular.|escucho|escuchar|escucha
a1_irregulares|Yo ___ dos computadoras en casa.|tengo|teno|tiene
a1_irregulares|Yo ___ una copia de seguridad cada semana.|hago|hazo|hace
a1_irregulares|Yo no ___ usar este programa.|sé|sabo|sabe
a1_irregulares|Yo ___ el celular en modo silencio en clase.|pongo|pono|pone
a1_irregulares|Yo no ___ esta aplicación.|conozco|conoco|conoce
a1_irregulares|¿___ usted conectarse al wifi?|Puede|Pode|Puedo
a1_irregulares|Nosotros ___ comprar una impresora nueva.|queremos|quieremos|quieren
a1_irregulares|Yo ___ ocho horas frente a la pantalla.|estoy|esto|está
a1_irregulares|¿Tú ___ la contraseña del wifi?|sabes|sabos|sé
a1_articulo|Necesito ___ computadora nueva.|una|un|unas
a1_articulo|___ teclado no funciona.|El|La|Los
a1_articulo|¿Dónde está ___ impresora?|la|el|las
a1_articulo|Compré ___ audífonos inalámbricos.|unos|unas|un
a1_articulo|___ aplicaciones de este celular son muy útiles.|Las|Los|La
a1_articulo|Tengo ___ problema con el correo.|un|una|el
a1_articulo|___ contraseña es muy segura.|La|El|Las
a1_articulo|___ archivos están en la nube.|Los|Las|El
a1_articulo|Busco ___ tableta barata.|una|un|unas
a1_concordancia|Es una computadora muy ___.|rápida|rápido|rápidas
a1_concordancia|Los celulares son muy ___.|caros|caras|caro
a1_concordancia|Las aplicaciones son ___.|gratuitas|gratuitos|gratuita
a1_concordancia|El programa es ___.|nuevo|nueva|nuevos
a1_concordancia|La pantalla es muy ___.|grande|granda|grandes
a1_concordancia|Los videos son muy ___.|cortos|cortas|corto
a1_concordancia|Mi contraseña es ___.|segura|seguro|seguras
a1_concordancia|Las redes sociales son muy ___.|populares|popular|populara
a1_concordancia|El teclado es ___.|inalámbrico|inalámbrica|inalámbricos
a1_hay|En la oficina ___ tres impresoras.|hay|están|son
a1_hay|La impresora ___ al lado de la ventana.|está|hay|es
a1_hay|¿___ wifi en este café?|Hay|Está|Es
a1_hay|Mis archivos ___ en la nube.|están|hay|son
a1_hay|En mi celular ___ muchas fotos.|hay|están|son
a1_hay|¿Dónde ___ el botón de encendido?|está|hay|es
a1_hay|No ___ señal en el sótano.|hay|está|es
a1_hay|Los cargadores ___ en la mochila.|están|hay|son
a1_hay|En esta aplicación ___ juegos para niños.|hay|están|son
a1_gustar|A mí ___ los videojuegos.|me gustan|me gusta|yo gusto
a1_gustar|A mi abuela ___ las videollamadas.|le encantan|le encanta|les encantan
a1_gustar|¿A ti ___ esta aplicación?|te gusta|te gustan|me gusta
a1_gustar|A nosotros ___ ver series en línea.|nos gusta|nos gustan|les gusta
a1_gustar|A mis padres no ___ las redes sociales.|les gustan|les gusta|le gustan
a1_gustar|A Pedro ___ programar.|le gusta|le gustan|les gusta
a1_gustar|A mí no ___ los teclados pequeños.|me gustan|me gusta|yo gusto
a1_gustar|¿A ustedes ___ el nuevo celular?|les gusta|les gustan|le gustan
a1_gustar|A mi hijo ___ los robots.|le encantan|le encanta|les encantan
a1_reflexivos|Yo ___ a la red del hotel.|me conecto|conecto|se conecto
a1_reflexivos|Mi papá ___ con la tecnología.|se confunde|confunde|se confundo
a1_reflexivos|¿Tú ___ de las contraseñas?|te acuerdas|acuerdas|se acuerdas
a1_reflexivos|Nosotros ___ por videollamada cada semana.|nos vemos|vemos|se vemos
a1_reflexivos|Los niños ___ mucho con los videojuegos.|se divierten|divierten|se divertimos
a1_reflexivos|Yo ___ muy tarde por usar el celular.|me duermo|duermo|se duermo
a1_reflexivos|La computadora ___ sola a las diez.|se apaga|apaga|se apago
a1_reflexivos|Ustedes ___ al grupo de la clase.|se unen|unen|se unimos
a1_reflexivos|Yo siempre ___ de cerrar la sesión.|me olvido|olvido de|se olvido
a1_posesivos|Esta es ___ computadora. La uso yo.|mi|mis|mía
a1_posesivos|Señor, ¿es este ___ celular?|su|sus|suyo
a1_posesivos|Ana, ¿son estos ___ audífonos?|tus|tu|tuyo
a1_posesivos|___ página web es nueva. La hicimos nosotros.|Nuestra|Nuestro|Nuestras
a1_posesivos|Los usuarios cambian ___ contraseñas cada mes.|sus|su|suyo
a1_posesivos|___ equipo de programadores es pequeño. Somos cinco.|Nuestro|Nuestra|Nuestros
a1_posesivos|Yo guardo ___ fotos en la nube.|mis|mi|mío
a1_posesivos|Pedro, ¿cuál es ___ correo electrónico?|tu|tus|tuyo
a1_posesivos|Mis padres tienen ___ propia tableta.|su|sus|mis
a1_preposiciones|Trabajo ___ una empresa de software.|en|a|de
a1_preposiciones|Te mando el archivo ___ correo.|por|en|a
a1_preposiciones|El curso es ___ las seis.|a|en|de
a1_preposiciones|Es un celular ___ Corea.|de|en|a
a1_preposiciones|Hablo ___ mis amigos por chat.|con|de|en
a1_preposiciones|El soporte técnico atiende ___ las ocho hasta las cinco.|desde|en|con
a1_preposiciones|Mañana voy ___ la tienda de electrónica.|a|en|con
a1_preposiciones|No puedo trabajar ___ internet.|sin|de|a
a1_preposiciones|Saqué los datos ___ disco duro.|del|al|en
a1_interrogativos|¿___ es tu contraseña? — No te la voy a decir.|Cuál|Qué|Cuánto
a1_interrogativos|¿___ cuesta este celular?|Cuánto|Cuántos|Cómo
a1_interrogativos|¿___ funciona esta aplicación?|Cómo|Qué|Cuál
a1_interrogativos|¿___ te mandó ese mensaje? — Mi hermana.|Quién|Qué|Dónde
a1_interrogativos|¿___ está el cargador?|Dónde|Cuándo|Quién
a1_interrogativos|¿___ horas usas el celular al día?|Cuántas|Cuántos|Cuánto
a1_interrogativos|¿___ no funciona el wifi?|Por qué|Cómo|Cuándo
a1_interrogativos|¿___ sale el nuevo modelo? — En marzo.|Cuándo|Dónde|Cuánto
a1_interrogativos|¿___ significa esta palabra en la pantalla?|Qué|Cuál|Quién
a1_muy_mucho|Este programa es ___ útil.|muy|mucho|mucha
a1_muy_mucho|Uso el celular ___.|mucho|muy|mucha
a1_muy_mucho|Tengo ___ fotos en la nube.|muchas|muchos|muy
a1_muy_mucho|La aplicación es ___ fácil de usar.|muy|mucho|mucha
a1_muy_mucho|Hay ___ información en internet.|mucha|mucho|muy
a1_muy_mucho|La batería dura ___ poco.|muy|mucho|mucha
a1_muy_mucho|Tengo ___ correos sin leer.|muchos|muchas|muy
a1_muy_mucho|La computadora tiene ___ memoria.|mucha|mucho|muy
a1_muy_mucho|El wifi funciona ___ mal hoy.|muy|mucho|mucha
# ── A2 ──
a2_preterito|Ayer ___ un celular nuevo.|compré|compro|compró
a2_preterito|El año pasado ___ a programar en Python.|aprendí|aprendo|aprendió
a2_preterito|Anoche la computadora se ___ tres veces.|apagó|apaga|apagué
a2_preterito|La semana pasada ___ todas mis fotos a la nube.|subí|subo|subió
a2_preterito|¿Ya ___ el mensaje que te mandé ayer?|leíste|lees|leyó
a2_preterito|En 2015 mis padres ___ su primer teléfono inteligente.|compraron|compran|compró
a2_preterito|Hace dos días ___ la aplicación.|borré|borro|borró
a2_preterito|El lunes el técnico ___ la impresora.|arregló|arregla|arreglé
a2_preterito|Ayer ___ tres horas jugando en línea.|pasé|paso|pasó
a2_pret_irregular|Ayer ___ una copia de seguridad.|hice|hací|hago
a2_pret_irregular|No ___ abrir el archivo.|pude|podí|puedo
a2_pret_irregular|¿Dónde ___ el cargador ayer?|pusiste|poniste|pones
a2_pret_irregular|El técnico me ___ que el disco estaba dañado.|dijo|deció|dice
a2_pret_irregular|Ayer ___ problemas con el wifi todo el día.|tuve|tení|tengo
a2_pret_irregular|Mi hermano ___ su laptop a la reunión.|trajo|traió|trae
a2_pret_irregular|___ conectado toda la noche.|Estuve|Estí|Estoy
a2_pret_irregular|El programa ___ el texto al inglés automáticamente.|tradujo|tradució|traduce
a2_pret_irregular|Mis amigos ___ a ver el partido en mi pantalla nueva.|vinieron|venieron|vienen
a2_imperfecto|Antes las computadoras ___ muy grandes.|eran|fueron|son
a2_imperfecto|De niño, ___ videojuegos en la casa de mi primo.|jugaba|jugué|juego
a2_imperfecto|Antes no ___ teléfonos con cámara.|había|hubo|hay
a2_imperfecto|Mis padres ___ cartas en lugar de correos.|escribían|escribieron|escriben
a2_imperfecto|Cuando era estudiante, ___ en la biblioteca para usar internet.|iba|fui|voy
a2_imperfecto|Mi primer celular ___ una pantalla muy pequeña.|tenía|tuvo|tiene
a2_imperfecto|Antes la gente ___ mapas de papel.|usaba|usó|usa
a2_imperfecto|En esa época, internet ___ muy lento.|era|fue|es
a2_imperfecto|Mi abuelo siempre ___ las noticias en la radio.|escuchaba|escuchó|escucha
a2_participio|¿Has ___ el correo del profesor?|visto|vido|viste
a2_participio|Ya he ___ el informe en la computadora.|escrito|escribido|escribí
a2_participio|¿Quién ha ___ mi sesión?|abierto|abrido|abrió
a2_participio|Todavía no hemos ___ la actualización.|hecho|hacido|hicimos
a2_participio|La pantalla se ha ___.|roto|rompido|rompió
a2_participio|¿Dónde has ___ el disco externo?|puesto|ponido|pusiste
a2_participio|El técnico ha ___ que mañana viene.|dicho|decido|dijo
a2_participio|El sistema ha ___ a funcionar.|vuelto|volvido|volvió
a2_participio|El programa ha ___ todos los archivos.|descubierto|descubrido|descubrió
a2_ir_a|Mañana ___ instalar el nuevo sistema.|voy a|voy|va a
a2_ir_a|¿Qué ___ hacer con tu computadora vieja?|vas a|vas|va a
a2_ir_a|Nosotros ___ crear una aplicación.|vamos a|vamos|van a
a2_ir_a|La empresa ___ lanzar un celular nuevo.|va a|va|vas a
a2_ir_a|Mis amigos ___ jugar en línea esta noche.|van a|van|vamos a
a2_ir_a|Este año ___ aprender a programar.|voy a|voy|va a
a2_ir_a|¿Ustedes ___ comprar la tableta?|van a|van|vamos a
a2_ir_a|El técnico ___ venir el lunes.|va a|va|vas a
a2_ir_a|Hoy ___ apagar el celular a las diez.|voy a|voy|va a
a2_comparativos|Mi celular nuevo es más rápido ___ el viejo.|que|como|de
a2_comparativos|Esta cámara es ___ que la otra.|mejor|más buena|mayor
a2_comparativos|La tableta es tan cara ___ la computadora.|como|que|de
a2_comparativos|Tengo más ___ mil fotos en el celular.|de|que|como
a2_comparativos|No uso ___ aplicaciones como antes.|tantas|tantos|tan
a2_comparativos|El servicio de este proveedor es ___ que el anterior.|peor|más malo|menor
a2_comparativos|Mi hermana ___ sabe más de computadoras que yo.|mayor|más grande|mejor
a2_comparativos|Este modelo no es tan pesado ___ el anterior.|como|que|de
a2_comparativos|No paso ___ tiempo en redes como mi hermano.|tanto|tan|tanta
a2_superlativo|Es el celular más caro ___ la tienda.|de|que|como
a2_superlativo|Es la aplicación más descargada ___ año.|del|que|como
a2_superlativo|Es la computadora más rápida ___ todas.|de|que|como
a2_superlativo|Es la red social más popular ___ mundo.|del|que|como
a2_superlativo|Ana es la mejor programadora ___ equipo.|del|que|como
a2_superlativo|Es el juego más vendido ___ la historia.|de|que|como
a2_superlativo|Es el modelo más ligero ___ mercado.|del|que|como
a2_superlativo|Es la contraseña más débil ___ la lista.|de|que|como
a2_superlativo|Es el día más lento ___ la semana para internet.|de|que|como
a2_pronombres|¿El archivo? Ya ___ borré.|lo|la|le
a2_pronombres|¿La contraseña? ___ cambié ayer.|La|Lo|Le
a2_pronombres|¿Los videos? ___ subí anoche.|Los|Las|Les
a2_pronombres|¿Las fotos? ___ guardé en la nube.|Las|Los|Les
a2_pronombres|Al técnico ___ expliqué el problema.|le|lo|les
a2_pronombres|A mis alumnos ___ mandé el enlace.|les|los|le
a2_pronombres|¿El enlace para tu jefa? Ya ___ lo mandé.|se|le|les
a2_pronombres|¿Y el celular? — No ___ encuentro.|lo|le|la
a2_pronombres|¿Conoces a la nueva programadora? Sí, ___ conocí ayer.|la|le|lo
a2_gerundio|Estoy ___ una aplicación nueva.|descargando|descargar|descargado
a2_gerundio|El sistema se está ___.|actualizando|actualizar|actualizado
a2_gerundio|¿Qué estás ___? — Un correo.|escribiendo|escribir|escrito
a2_gerundio|Los niños están ___ videojuegos.|jugando|jugar|jugado
a2_gerundio|Estamos ___ un problema con el servidor.|teniendo|tener|tenido
a2_gerundio|La impresora está ___ las páginas.|imprimiendo|imprimir|imprimido
a2_gerundio|Mi papá está ___ a usar el celular.|aprendiendo|aprender|aprendido
a2_gerundio|¿Estás ___ el video?|viendo|ver|visto
a2_gerundio|La batería se está ___.|cargando|cargar|cargado
a2_por_para|Compré la tableta ___ mi hijo.|para|por|a
a2_por_para|Te mando la foto ___ WhatsApp.|por|para|a
a2_por_para|Uso el celular ___ trabajar.|para|por|a
a2_por_para|Pagué trescientos dólares ___ la computadora.|por|para|en
a2_por_para|Necesito el programa ___ el lunes.|para|por|a
a2_por_para|No pude trabajar ___ un problema con internet.|por|para|de
a2_por_para|Gracias ___ arreglar mi computadora.|por|para|de
a2_por_para|Esta aplicación es ___ aprender idiomas.|para|por|a
a2_por_para|Hablamos ___ videollamada todos los domingos.|por|para|a
a2_indefinidos|¿Hay ___ problema con tu cuenta?|algún|alguno|ningún
a2_indefinidos|No tengo ___ aplicación de mapas.|ninguna|alguna|ningún
a2_indefinidos|¿Sabes ___ de computadoras?|algo|nada|alguien
a2_indefinidos|No hay ___ en línea ahora.|nadie|alguien|nada
a2_indefinidos|¿Hay ___ que sepa arreglar la impresora?|alguien|nadie|algo
a2_indefinidos|No entiendo ___ de programación.|nada|algo|nadie
a2_indefinidos|No uso redes sociales. — Yo ___.|tampoco|también|nunca
a2_indefinidos|Me encanta la tecnología. — A mí ___.|también|tampoco|nunca
a2_indefinidos|___ comparto mi contraseña con nadie.|Nunca|Siempre|Nada
a2_imperativo|___ la computadora y vuelve a prenderla.|Apaga|Apagar|Apagas
a2_imperativo|___ tu contraseña aquí.|Escribe|Escribir|Escribes
a2_imperativo|Señora, ___ en el botón verde.|haga clic|hacer clic|hace clic
a2_imperativo|___ el celular en la mesa, por favor.|Pon|Poner|Pones
a2_imperativo|___ aquí y mira este video.|Ven|Venir|Vienes
a2_imperativo|___ la aplicación de nuevo.|Abre|Abrir|Abres
a2_imperativo|Chicos, ___ las computadoras.|apaguen|apagar|apagan
a2_imperativo|___ paciencia, el sistema es lento.|Ten|Tener|Tienes
a2_imperativo|Señor, ___ el formulario en línea.|llene|llenar|llena
# ── B1 ──
b1_subj_deseo|Quiero que me ___ a configurar el celular.|ayudes|ayudas|ayudar
b1_subj_deseo|Te pido que no ___ mis fotos.|compartas|compartes|compartir
b1_subj_deseo|Espero que el wifi ___ pronto.|funcione|funciona|funcionar
b1_subj_deseo|El técnico pide que ___ la computadora.|reiniciemos|reiniciamos|reiniciar
b1_subj_deseo|Mis padres quieren que ___ menos tiempo en el celular.|pase|paso|pasar
b1_subj_deseo|Necesito que me ___ la contraseña.|digas|dices|decir
b1_subj_deseo|Prefiero que me ___ por correo.|escribas|escribes|escribir
b1_subj_deseo|La empresa quiere que los empleados ___ contraseñas seguras.|usen|usan|usar
b1_subj_deseo|Espero que te ___ el regalo: una tableta.|guste|gusta|gustar
b1_subj_valor|Es importante que ___ tus datos.|protejas|proteges|proteger
b1_subj_valor|Me alegra que ___ la nueva aplicación.|uses|usas|usar
b1_subj_valor|Es mejor que ___ el sistema por la noche.|actualices|actualizas|actualizar
b1_subj_valor|Es una pena que la batería ___ tan poco.|dure|dura|durar
b1_subj_valor|Me molesta que el celular se ___ solo.|apague|apaga|apagar
b1_subj_valor|Es necesario que ___ una copia de seguridad.|hagas|haces|hacer
b1_subj_valor|Es raro que no ___ señal aquí.|haya|hay|haber
b1_subj_valor|Es normal que los programas ___ errores.|tengan|tienen|tener
b1_subj_valor|Me encanta que la aplicación ___ en español.|esté|está|estar
b1_cuando|Cuando ___ la actualización, avísame.|termine|terminará|termina
b1_cuando|Cuando ___ dinero, compraré una computadora nueva.|tenga|tendré|tengo
b1_cuando|Te aviso cuando ___ el archivo.|reciba|recibiré|recibo
b1_cuando|En cuanto ___ internet, te mando las fotos.|vuelva|volverá|vuelve
b1_cuando|No desconectes el cable hasta que ___ la carga.|termine|terminará|termina
b1_cuando|Cuando ___ el nuevo modelo, bajará el precio de este.|salga|saldrá|sale
b1_cuando|Llámame cuando ___ el programa instalado.|tengas|tendrás|tienes
b1_cuando|Cuando ___ programar, crearé mi propio juego.|sepa|sabré|sé
b1_cuando|Cuando ___ a la oficina, revisaré el servidor.|llegue|llegaré|llego
b1_futuro|El año que viene ___ coches autónomos en mi ciudad.|habrá|habría|haberá
b1_futuro|Mañana ___ la nueva versión.|saldrá|saldría|salirá
b1_futuro|¿Cuándo ___ el técnico?|vendrá|vendría|venirá
b1_futuro|No sé si ___ arreglar la impresora hoy.|podré|podría|poderé
b1_futuro|El nuevo celular ___ más memoria.|tendrá|tendría|tenerá
b1_futuro|Te prometo que ___ la página web esta semana.|haré|haría|haceré
b1_futuro|¿Cuánto ___ el nuevo modelo?|costará|costaría|costerá
b1_futuro|La empresa ___ los detalles en la conferencia.|dirá|diría|decirá
b1_futuro|En el futuro, las máquinas ___ muchas tareas.|harán|harían|hacerán
b1_condicional|Me ___ aprender a programar.|gustaría|gustará|guste
b1_condicional|Yo que tú, ___ la contraseña.|cambiaría|cambiaré|cambie
b1_condicional|¿Te ___ revisar mi computadora?|importaría|importará|importe
b1_condicional|Yo en tu lugar, no ___ esa aplicación.|descargaría|descargaré|descargue
b1_condicional|Nos ___ trabajar en una empresa de tecnología.|encantaría|encantará|encante
b1_condicional|Si tuviera más memoria, la computadora ___ mejor.|funcionaría|funcionará|funcione
b1_condicional|Yo que ustedes, ___ un antivirus.|instalaría|instalaré|instale
b1_condicional|¿Le ___ explicarme cómo funciona?|importaría|importará|importe
b1_condicional|Me ___ tener un celular con mejor cámara.|gustaría|gustará|guste
b1_contraste_pasado|Estaba escribiendo un correo cuando se ___ la luz.|fue|iba|va
b1_contraste_pasado|Mientras ___ la película, se cortó internet.|veía|vi|veo
b1_contraste_pasado|Cuando llegué, el técnico ya ___ trabajando.|estaba|estuvo|está
b1_contraste_pasado|La computadora ___ muy lenta, así que la llevé a arreglar.|estaba|estuvo|está
b1_contraste_pasado|De repente, la pantalla se ___ negra.|puso|ponía|pone
b1_contraste_pasado|Mientras yo ___, mi hermano jugaba videojuegos.|estudiaba|estudié|estudio
b1_contraste_pasado|Navegaba por internet cuando ___ un mensaje extraño.|recibí|recibía|recibo
b1_contraste_pasado|Eran las dos de la mañana cuando por fin ___ el programa.|terminé|terminaba|termino
b1_contraste_pasado|Cuando era niño, mi familia no ___ computadora.|tenía|tuvo|tiene
b1_relativos|La aplicación ___ descargué es gratis.|que|quien|donde
b1_relativos|Es la página ___ compro los boletos.|donde|que|quien
b1_relativos|No entiendo ___ dice el mensaje de error.|lo que|que|el que
b1_relativos|El técnico con ___ hablé fue muy amable.|quien|que|donde
b1_relativos|___ más me gusta de este celular es la cámara.|Lo que|Que|El que
b1_relativos|Es el programa ___ usamos en la oficina.|que|quien|lo que
b1_relativos|La tienda ___ compré la laptop está cerrada.|donde|que|quien
b1_relativos|Mis abuelos, ___ no usan internet, me llaman por teléfono.|quienes|lo que|donde
b1_relativos|El correo ___ me mandaste no llegó.|que|quien|donde
b1_imperativo_neg|No ___ tu contraseña a nadie.|des|da|dar
b1_imperativo_neg|No ___ en enlaces sospechosos.|hagas clic|haz clic|hacer clic
b1_imperativo_neg|Señor, no ___ la computadora mientras se actualiza.|apague|apaga|apagar
b1_imperativo_neg|No ___ el celular cerca del agua.|dejes|deja|dejar
b1_imperativo_neg|No ___ fotos privadas en internet.|subas|sube|subir
b1_imperativo_neg|Niños, no ___ las pantallas antes de dormir.|usen|usan|usar
b1_imperativo_neg|No ___ nervioso; recuperaremos los archivos.|estés|está|estar
b1_imperativo_neg|No ___ esa aplicación; tiene virus.|instales|instala|instalar
b1_imperativo_neg|No ___ de guardar el documento.|te olvides|olvídate|olvidarte
b1_imperativo_pron|¿El enlace? ___ por correo, por favor.|Mándamelo|Me lo manda|Mándamelole
b1_imperativo_pron|Si no funciona, ___ otra vez.|inténtalo|lo intentas|inténtale
b1_imperativo_pron|¿La aplicación? ___ desde la tienda oficial.|Descárgala|La descarga|Descárgale
b1_imperativo_pron|Señora, ___ aquí con su usuario.|regístrese|se registra|regístrate
b1_imperativo_pron|¿La contraseña? ___ ahora mismo.|Cámbiala|La cambia|Cámbiale
b1_imperativo_pron|¿Tienes el archivo? ___.|Pásamelo|Me lo pasa|Pásamelole
b1_imperativo_pron|Si te interesa el curso, ___.|inscríbete|te inscribes|inscríbate
b1_imperativo_pron|¿Las fotos? ___ en la nube.|Guárdalas|Las guarda|Guárdales
b1_imperativo_pron|Chicos, ___ a la reunión virtual.|conéctense|se conectan|conéctese
b1_pluscuamperfecto|Cuando quise guardar el archivo, la computadora ya se ___.|había apagado|apagó|había apagada
b1_pluscuamperfecto|Nunca ___ una computadora antes de la universidad.|había usado|usé|hube usado
b1_pluscuamperfecto|Cuando llamé al técnico, ya ___ el problema yo solo.|había resuelto|resolví|había resolvido
b1_pluscuamperfecto|Cuando abrí el correo, el enlace ya ___.|había caducado|caducó|había caducando
b1_pluscuamperfecto|Cuando llegué a clase, el profesor ya ___ la presentación.|había empezado|empezó|había empezada
b1_pluscuamperfecto|Antes de ese curso, nunca ___ una página web.|había hecho|hice|había hacido
b1_pluscuamperfecto|Cuando me di cuenta, ya ___ todas las fotos.|había borrado|borré|había borrando
b1_pluscuamperfecto|Cuando salió la actualización, ya ___ otro celular.|había comprado|compré|hube comprado
b1_pluscuamperfecto|Cuando encontré el cargador, la batería ya se ___.|había agotado|agotó|había agotando
b1_ser_estar_adj|El programa ya ___ listo para usar.|está|es|están
b1_ser_estar_adj|Mi hermana ___ muy lista con la tecnología.|es|está|son
b1_ser_estar_adj|Este juego ___ muy aburrido.|es|está|son
b1_ser_estar_adj|Los niños ___ aburridos sin internet.|están|son|está
b1_ser_estar_adj|La página ___ caída desde la mañana.|está|es|están
b1_ser_estar_adj|Este celular ___ muy delicado; se rompe fácilmente.|es|está|son
b1_ser_estar_adj|El archivo ___ abierto en otra ventana.|está|es|están
b1_ser_estar_adj|Mi computadora ___ vieja, pero funciona bien.|es|está|son
b1_ser_estar_adj|Hoy el servidor ___ muy lento.|está|es|están
b1_conectores|No pude conectarme ___ no había wifi.|porque|aunque|por eso
b1_conectores|El celular es caro; ___, tiene una cámara excelente.|sin embargo|porque|además
b1_conectores|Se me rompió la pantalla; ___, compré otro celular.|por eso|aunque|además
b1_conectores|___ es viejo, el celular funciona bien.|Aunque|Porque|Por eso
b1_conectores|La aplicación es gratis y, ___, no tiene publicidad.|además|sin embargo|aunque
b1_conectores|___ no tenía batería, no pude llamarte.|Como|Aunque|Sin embargo
b1_conectores|Sé usar la computadora, ___ no sé programar.|pero|porque|así que
b1_conectores|No había señal, ___ no pude mandar el mensaje.|así que|aunque|porque
b1_conectores|Yo uso Android; mi esposa, ___, prefiere iPhone.|en cambio|por eso|porque
b1_desde_hace|Tengo este celular ___ 2021.|desde|desde hace|hace
b1_desde_hace|Trabajo como programador ___ cinco años.|desde hace|desde|durante
b1_desde_hace|Compré la computadora ___ dos meses.|hace|desde|desde hace
b1_desde_hace|Usé esa aplicación ___ un año y luego la borré.|durante|desde|desde hace
b1_desde_hace|No uso redes sociales ___ el año pasado.|desde|hace|durante
b1_desde_hace|Estoy esperando el correo ___ una hora.|desde hace|desde|en
b1_desde_hace|Me escribió ___ tres días.|hace|desde|durante
b1_desde_hace|Estuve sin internet ___ todo el fin de semana.|durante|desde|hace
b1_desde_hace|El sistema no funciona ___ las nueve.|desde|desde hace|hace
# ── B2 ──
b2_imperf_subj|El técnico me pidió que ___ la computadora.|reiniciara|reinicie|reiniciaba
b2_imperf_subj|Mis padres no querían que ___ redes sociales.|tuviera|tenga|tenía
b2_imperf_subj|Sería útil que la aplicación ___ en varios idiomas.|estuviera|esté|estaba
b2_imperf_subj|No esperaba que el celular ___ tan caro.|fuera|sea|era
b2_imperf_subj|Me sorprendió que no ___ wifi en el hotel.|hubiera|haya|había
b2_imperf_subj|Le dije que no ___ ese enlace.|abriera|abra|abría
b2_imperf_subj|Nos recomendaron que ___ el antivirus.|actualizáramos|actualicemos|actualizábamos
b2_imperf_subj|Me gustaría que me ___ a programar.|enseñaras|enseñes|enseñabas
b2_imperf_subj|Era necesario que todos ___ la contraseña.|cambiaran|cambien|cambiaban
b2_si_hipotesis|Si ___ más memoria, la computadora sería más rápida.|tuviera|tendría|tenga
b2_si_hipotesis|Si ___ programador, crearía mi propia aplicación.|fuera|sería|sea
b2_si_hipotesis|Si el celular ___ más barato, lo compraría.|fuera|sería|sea
b2_si_hipotesis|Si ___ usar mejor la tecnología, trabajaría más rápido.|supiera|sabría|sepa
b2_si_hipotesis|Si ___ internet en el pueblo, los niños estudiarían en línea.|hubiera|habría|haya
b2_si_hipotesis|Si no ___ tanto tiempo en redes, leería más.|pasara|pasaría|pase
b2_si_hipotesis|Si la batería ___ más, no necesitaría el cargador.|durara|duraría|dure
b2_si_hipotesis|Si ___ elegir, trabajaría desde casa.|pudiera|podría|pueda
b2_si_hipotesis|Si las máquinas ___ todo, ¿qué haríamos nosotros?|hicieran|harían|hagan
b2_si_principal|Si tuviera dinero, ___ la última computadora.|compraría|compraré|comprara
b2_si_principal|Si no hubiera internet, la vida ___ muy diferente.|sería|será|fuera
b2_si_principal|Si supiera programar, ___ un videojuego.|crearía|crearé|creara
b2_si_principal|Si fuera tú, ___ una copia de seguridad.|haría|haré|hiciera
b2_si_principal|Si la empresa invirtiera en tecnología, ___ más.|vendería|venderá|vendiera
b2_si_principal|Si apagaras el celular, ___ mejor.|dormirías|dormirás|durmieras
b2_si_principal|Si tuviéramos mejor wifi, ___ ver películas sin cortes.|podríamos|podremos|pudiéramos
b2_si_principal|Si usaras una contraseña segura, nadie ___ entrar a tu cuenta.|podría|podrá|pudiera
b2_si_principal|Si viviera en el campo, ___ problemas de conexión.|tendría|tendré|tuviera
b2_subj_duda|No creo que ___ un virus.|sea|es|ser
b2_subj_duda|Dudo que el técnico ___ hoy.|venga|viene|venir
b2_subj_duda|Es posible que el servidor ___ caído.|esté|está|estar
b2_subj_duda|No pienso que la inteligencia artificial ___ a todos los trabajadores.|reemplace|reemplaza|reemplazar
b2_subj_duda|Puede que ___ que comprar otro cargador.|tengamos|tenemos|tener
b2_subj_duda|No estoy seguro de que la aplicación ___ segura.|sea|es|ser
b2_subj_duda|Es probable que la batería ___ dañada.|esté|está|estar
b2_subj_duda|No me parece que ___ necesario cambiar de computadora.|sea|es|ser
b2_subj_duda|Dudo que mis abuelos ___ usar videollamadas.|sepan|saben|saber
b2_subj_relativo|Busco una aplicación que ___ sin internet.|funcione|funciona|funcionar
b2_subj_relativo|¿Hay alguien aquí que ___ de computadoras?|sepa|sabe|saber
b2_subj_relativo|Necesitamos un programador que ___ experiencia en seguridad.|tenga|tiene|tener
b2_subj_relativo|No hay ningún celular que ___ una semana sin cargar.|dure|dura|durar
b2_subj_relativo|Quiero una laptop que no ___ mucho.|pese|pesa|pesar
b2_subj_relativo|No conozco a nadie que ___ ese programa.|use|usa|usar
b2_subj_relativo|Descarga la aplicación que más te ___.|guste|gusta|gustar
b2_subj_relativo|¿Conoces una tienda donde ___ arreglar pantallas?|sepan|saben|saber
b2_subj_relativo|Busco un curso que ___ en línea.|sea|es|ser
b2_finalidad|Te doy mi correo para que me ___ el archivo.|mandes|mandas|mandar
b2_finalidad|Guarda el documento antes de que se ___ la computadora.|apague|apaga|apagar
b2_finalidad|Cambié la contraseña para que nadie ___ entrar.|pudiera|podía|poder
b2_finalidad|Borró los mensajes sin que nadie lo ___.|supiera|supo|saber
b2_finalidad|Actualiza el sistema antes de que ___ problemas.|haya|hay|haber
b2_finalidad|Te lo explico para que no ___ errores.|cometas|cometes|cometer
b2_finalidad|Instalé un filtro para que los niños no ___ páginas peligrosas.|vieran|veían|ver
b2_finalidad|Salió de la reunión virtual sin que nadie se ___ cuenta.|diera|dio|dar
b2_finalidad|Te mando el enlace para que ___ la reunión.|sigas|sigues|seguir
b2_estilo_indirecto|El técnico dijo: "El disco está dañado". → Dijo que el disco ___ dañado.|estaba|está|estuvo
b2_estilo_indirecto|"Mañana arreglaré tu laptop", dijo Luis. → Luis dijo que al día siguiente ___ mi laptop.|arreglaría|arreglaré|arregla
b2_estilo_indirecto|"Perdí todos mis archivos", dijo Ana. → Ana dijo que ___ todos sus archivos.|había perdido|perdí|perdía
b2_estilo_indirecto|"No me gustan las redes sociales", dijo mi abuelo. → Dijo que no le ___ las redes sociales.|gustaban|gustan|gustarán
b2_estilo_indirecto|"Vamos a lanzar una nueva aplicación", anunciaron. → Anunciaron que ___ a lanzar una nueva aplicación.|iban|van|irán
b2_estilo_indirecto|"No puedo conectarme", escribió Marta. → Marta escribió que no ___ conectarse.|podía|puede|podrá
b2_estilo_indirecto|"Ya instalé el programa", me dijo. → Me dijo que ya ___ el programa.|había instalado|instaló|instala
b2_estilo_indirecto|"El sistema estará listo el lunes", explicó. → Explicó que el sistema ___ listo el lunes.|estaría|estará|está
b2_estilo_indirecto|"Hay un error en el código", dijo la programadora. → Dijo que ___ un error en el código.|había|hay|habría habido
b2_pasiva_se|En esta tienda ___ celulares usados.|se venden|se vende|venden se
b2_pasiva_se|___ técnicos en informática.|Se buscan|Se busca|Buscan se
b2_pasiva_se|Los datos ___ en servidores seguros.|se guardan|se guarda|guardan se
b2_pasiva_se|___ el error ayer.|Se corrigió|Se corrigieron|Corrigió se
b2_pasiva_se|Cada año ___ millones de computadoras.|se fabrican|se fabrica|fabrican se
b2_pasiva_se|En la conferencia ___ tres productos nuevos.|se presentaron|se presentó|presentaron se
b2_pasiva_se|Aquí ___ reparaciones en el día.|se hacen|se hace|hacen se
b2_pasiva_se|Todavía no ___ la fecha de lanzamiento.|se ha anunciado|se han anunciado|ha anunciado se
b2_pasiva_se|___ los cambios automáticamente.|Se guardan|Se guarda|Guardan se
b2_pasiva_ser|La empresa ___ en un garaje.|fue fundada|estuvo fundada|fue fundado
b2_pasiva_ser|El programa ___ por un equipo de jóvenes.|fue creado|estuvo creado|fue creada
b2_pasiva_ser|Los datos ___ por unos hackers.|fueron robados|estuvieron robados|fueron robadas
b2_pasiva_ser|La aplicación ___ millones de veces.|fue descargada|estuvo descargada|fue descargado
b2_pasiva_ser|Las primeras computadoras ___ para uso militar.|fueron diseñadas|estuvieron diseñadas|fueron diseñados
b2_pasiva_ser|El error ___ por un estudiante.|fue descubierto|estuvo descubierto|fue descubierta
b2_pasiva_ser|La página ___ por la mañana.|fue bloqueada|estuvo bloqueada|fue bloqueado
b2_pasiva_ser|Los nuevos modelos ___ en la feria de tecnología.|fueron presentados|estuvieron presentados|fueron presentadas
b2_pasiva_ser|La red ___ por un fallo eléctrico.|fue interrumpida|estuvo interrumpida|fue interrumpido
b2_perifrasis|¿Ya llegó tu celular nuevo? — Sí, ___ llegar.|acaba de|vuelve a|deja de
b2_perifrasis|La aplicación ___ fallar después de la actualización.|volvió a|acabó de|dejó de
b2_perifrasis|Mi hermano ___ usar redes sociales para concentrarse.|dejó de|volvió a|acabó de
b2_perifrasis|¿Todavía usas esa computadora? — Sí, ___ usándola.|sigo|dejo|acabo
b2_perifrasis|___ tres horas intentando arreglar el wifi.|Llevo|Sigo|Acabo
b2_perifrasis|Cuando se fue la luz, todos ___ buscar velas.|se pusieron a|dejaron de|acabaron de
b2_perifrasis|Lo siento, ___ borrar tu mensaje sin querer.|acabo de|vuelvo a|sigo
b2_perifrasis|El celular ___ funcionar cuando se mojó.|dejó de|volvió a|siguió
b2_perifrasis|Después de reiniciar, la impresora ___ imprimir.|volvió a|dejó de|acabó de
b2_a_pesar_de|A pesar de ___ viejo, el celular funciona bien.|ser|es|sea
b2_a_pesar_de|Después de ___ el programa, reinicia la computadora.|instalar|instalas|instales
b2_a_pesar_de|Antes de ___ el archivo, revisa que esté completo.|enviar|envías|envíes
b2_a_pesar_de|Se fue sin ___ la sesión.|cerrar|cerró|cerrara
b2_a_pesar_de|Al ___ la computadora, apareció un mensaje de error.|prender|prendí|prendiera
b2_a_pesar_de|En vez de ___ el celular, lee un libro.|usar|usas|uses
b2_a_pesar_de|A pesar de ___ el manual, no entendí nada.|leer|leí|leyera
b2_a_pesar_de|Gracias por ___ mi computadora.|arreglar|arreglaste|arreglaras
b2_a_pesar_de|Tras ___ dos horas, el sistema volvió a funcionar.|esperar|esperamos|esperáramos
b2_relativos_prep|La computadora ___ trabajo es muy rápida.|con la que|que|cuya
b2_relativos_prep|El ingeniero ___ desarrollé el proyecto es chileno.|con quien|que|quien
b2_relativos_prep|Es una empresa ___ productos son muy populares.|cuyos|cuyas|que
b2_relativos_prep|El programa ___ te hablé es gratuito.|del que|que|donde
b2_relativos_prep|La página ___ encontré la información es oficial.|en la que|que|cuya
b2_relativos_prep|Es una aplicación ___ diseño es muy sencillo.|cuyo|cuya|que
b2_relativos_prep|El técnico ___ llamé no contestó.|al que|que|quien
b2_relativos_prep|La red ___ me conecto es lenta.|a la que|que|cuya
b2_relativos_prep|Es un celular ___ cámaras son excelentes.|cuyas|cuyos|que
b2_probabilidad|El celular no prende; ___ sin batería.|estará|está|estaría
b2_probabilidad|¿Por qué no contesta Ana? — ___ apagado el celular.|Habrá|Ha|Habría
b2_probabilidad|¿Cuánta memoria tiene? — No sé, ___ unos 128 gigas.|tendrá|tiene|tendría
b2_probabilidad|Cuando se cortó internet, ___ las diez de la noche.|serían|eran|serán
b2_probabilidad|La página no carga; ___ un problema con el servidor.|habrá|hay|habría
b2_probabilidad|Ayer el técnico no vino; ___ mucho trabajo.|tendría|tenía|tendrá
b2_probabilidad|Hay mucha gente frente a la tienda; ___ el lanzamiento del nuevo celular.|será|es|sería
b2_probabilidad|Mis amigos no responden; ___ jugando en línea.|estarán|están|estarían
b2_probabilidad|El archivo no está; lo ___ borrado sin querer.|habré|he|habría
# ── C1 ──
c1_si_pasado|Si ___ una copia de seguridad, no habría perdido mis fotos.|hubiera hecho|habría hecho|había hecho
c1_si_pasado|Si ___ la contraseña, no te habrían robado la cuenta.|hubieras cambiado|habrías cambiado|habías cambiado
c1_si_pasado|Si ___ el manual, habríamos instalado todo bien.|hubiéramos leído|habríamos leído|habíamos leído
c1_si_pasado|Si me ___ antes, te habría ayudado con la computadora.|hubieras llamado|habrías llamado|habías llamado
c1_si_pasado|Si no ___ ese enlace, la computadora no tendría virus.|hubieras abierto|habrías abierto|habías abierto
c1_si_pasado|Si la empresa ___ en seguridad, no la habrían hackeado.|hubiera invertido|habría invertido|había invertido
c1_si_pasado|Si ___ el celular, no se habría mojado.|hubiera guardado|habría guardado|había guardado
c1_si_pasado|Si ___ programación en la escuela, ahora sería más fácil.|hubiera estudiado|habría estudiado|había estudiado
c1_si_pasado|Si no ___ tanto en redes, habrías terminado el trabajo.|hubieras estado|habrías estado|habías estado
c1_si_pasado|Si ___ cuidado, no se te habría caído el celular.|hubieras tenido|habrías tenido|habías tenido
c1_mixta|Si hubiera estudiado informática, ahora ___ programador.|sería|habría sido|fuera
c1_mixta|Si no hubiera perdido el cargador, ahora ___ batería.|tendría|habría tenido|tuviera
c1_mixta|Si fuera más cuidadoso, no ___ el celular ayer.|habría roto|rompería|rompiera
c1_mixta|Si hubieras guardado el archivo, ahora no ___ que empezar de cero.|tendrías|habrías tenido|tuvieras
c1_mixta|Si supiera inglés, ___ el curso en línea el año pasado.|habría hecho|haría|hiciera
c1_mixta|Si no hubiera comprado esa laptop, ahora ___ dinero para el viaje.|tendría|habría tenido|tuviera
c1_mixta|Si hubiéramos actualizado el sistema, ahora no ___ estos problemas.|tendríamos|habríamos tenido|tuviéramos
c1_mixta|Si no fuera tan desconfiado, ya ___ la aplicación hace meses.|habría descargado|descargaría|descargara
c1_mixta|Si hubiera dormido más, ahora no ___ tan cansado frente a la pantalla.|estaría|habría estado|estuviera
c1_mixta|Si fueras más organizado, no ___ el correo importante la semana pasada.|habrías perdido|perderías|perdieras
c1_ojala|Mañana sale el nuevo modelo. ¡Ojalá no ___ muy caro!|sea|hubiera sido|es
c1_ojala|Perdí mis fotos. ¡Ojalá ___ hecho una copia!|hubiera|haya|había
c1_ojala|No sé programar. ¡Ojalá ___ hacerlo!|supiera|sepa|sé
c1_ojala|¡Ojalá el wifi ___ pronto!|vuelva|hubiera vuelto|vuelve
c1_ojala|No compré ese celular cuando estaba barato. ¡Ojalá lo ___ comprado!|hubiera|haya|habría
c1_ojala|Mi computadora es muy lenta. ¡Ojalá ___ una mejor!|tuviera|haya tenido|tengo
c1_ojala|¡Ojalá la aplicación ___ en español pronto!|esté|hubiera estado|está
c1_ojala|Borré el mensaje. ¡Ojalá no lo ___ borrado!|hubiera|haya|habría
c1_ojala|Vivo en una zona sin señal. ¡Ojalá ___ mejor cobertura!|hubiera|hay|habría
c1_ojala|¡Ojalá te ___ bien mañana en la entrevista en la empresa de tecnología!|vaya|hubiera ido|va
c1_como_si|Habla de computadoras como si ___ ingeniero.|fuera|es|sea
c1_como_si|Usa el celular como si ___ parte de su cuerpo.|fuera|es|sea
c1_como_si|Me miró como si nunca ___ un teléfono antiguo.|hubiera visto|había visto|haya visto
c1_como_si|La computadora hace ruido como si ___ a explotar.|fuera|iba|vaya
c1_como_si|Escribe código como si ___ toda la vida haciéndolo.|llevara|llevaba|lleve
c1_como_si|Responde los mensajes como si ___ un robot.|fuera|es|sea
c1_como_si|Actúa como si no ___ el problema.|entendiera|entendía|entienda
c1_como_si|Me trató como si ___ un experto.|fuera|era|sea
c1_como_si|Siguió trabajando como si nada ___ pasado.|hubiera|había|haya
c1_como_si|Habla del futuro como si lo ___.|conociera|conocía|conozca
c1_concesivas|Por mucho que ___, no vas a recuperar esos archivos.|busques|buscas|buscar
c1_concesivas|Por más que ___ la computadora mañana, seguirá lenta.|reinicies|reinicias|reiniciar
c1_concesivas|Por mucho que me ___, no voy a compartir mi contraseña.|insistas|insistes|insistir
c1_concesivas|Por más que lo ___, el programa no funcionará sin licencia.|intentes|intentas|intentar
c1_concesivas|Aun cuando ___ dinero, no compraría ese celular.|tuviera|tenía|tener
c1_concesivas|Por mucho que ___ la tecnología, siempre habrá errores.|avance|avanza|avanzar
c1_concesivas|Por más que ___ actualizaciones, la batería dura poco.|instales|instalas|instalar
c1_concesivas|Por mucho que ___ las redes, no reemplazan a los amigos.|uses|usas|usar
c1_concesivas|Aun cuando ___ el mejor antivirus, ten cuidado.|tengas|tienes|tener
c1_concesivas|Por mucho que ___ estudiado, la programación es difícil.|hayas|has|haber
c1_condicion_alt|Puedes usar mi computadora siempre que no ___ nada.|borres|borras|borrarás
c1_condicion_alt|Te presto la tableta con tal de que la ___ mañana.|devuelvas|devuelves|devolverás
c1_condicion_alt|No funcionará a no ser que ___ el controlador.|instales|instalas|instalarás
c1_condicion_alt|En caso de que ___ problemas, llama a soporte.|tengas|tienes|tendrás
c1_condicion_alt|No podrás entrar a menos que ___ la contraseña.|recuerdes|recuerdas|recordarás
c1_condicion_alt|Los niños pueden usar el celular siempre que ___ las tareas.|terminen|terminan|terminarían
c1_condicion_alt|En caso de que se ___ la luz, guarda todo.|vaya|va|irá
c1_condicion_alt|Haremos la reunión en línea con tal de que todos ___ conexión.|tengan|tienen|tendrán
c1_condicion_alt|No abras el archivo a no ser que ___ quién lo envió.|sepas|sabes|sabrás
c1_condicion_alt|La garantía cubre la reparación siempre que el daño no ___ por agua.|sea|es|será
c1_se_involuntario|___ el celular en el taxi.|Se me olvidó|Se me olvidaron|Se olvidó
c1_se_involuntario|A Pedro ___ los archivos del proyecto.|se le borraron|se le borró|se borraron
c1_se_involuntario|A nosotros ___ la batería en plena reunión.|se nos acabó|se nos acabaron|se acabó
c1_se_involuntario|¿A ti ___ la contraseña otra vez?|se te olvidó|se te olvidaron|te olvidó se
c1_se_involuntario|A la profesora ___ la computadora en clase.|se le apagó|se le apagaron|se apagó
c1_se_involuntario|___ los audífonos en la oficina.|Se me quedaron|Se me quedó|Me quedaron se
c1_se_involuntario|A mi hijo ___ el celular al agua.|se le cayó|se le cayeron|se cayó
c1_se_involuntario|Al programador ___ una solución brillante.|se le ocurrió|se le ocurrieron|se ocurrió
c1_se_involuntario|A los estudiantes ___ las fechas de entrega.|se les pasaron|se les pasó|se pasaron
c1_se_involuntario|___ la pantalla al caer.|Se me rompió|Se me rompieron|Me rompió se
c1_lo_adj|No te imaginas ___ rápida que es esta computadora.|lo|qué|tan
c1_lo_adj|Me sorprendió ___ fácil que fue instalar el programa.|lo|qué|muy
c1_lo_adj|Nadie sabe ___ difícil que es programar bien.|lo|qué|tan
c1_lo_adj|Fíjate en ___ clara que es la pantalla.|lo|qué|muy
c1_lo_adj|Ya verás ___ útil que es esta aplicación.|lo|qué|tan
c1_lo_adj|No me di cuenta de ___ tarde que era por estar en el celular.|lo|qué|muy
c1_lo_adj|Todos hablan de ___ caros que son los nuevos modelos.|lo|qué|tan
c1_lo_adj|Me encanta ___ ligera que es esta laptop.|lo|qué|muy
c1_lo_adj|No sabes ___ lento que está el wifi hoy.|lo|qué|tan
c1_lo_adj|Con ___ cara que está la tecnología, mejor reparo el celular.|lo|qué|muy
c1_verbos_cambio|Cuando vio la factura del celular, ___ furioso.|se puso|se volvió|se hizo
c1_verbos_cambio|Con su aplicación, ___ millonario.|se hizo|se puso|se quedó
c1_verbos_cambio|La pequeña empresa ___ un gigante tecnológico.|se convirtió en|se puso|se volvió en
c1_verbos_cambio|Nos ___ sin internet todo el día.|quedamos|pusimos|hicimos
c1_verbos_cambio|Desde que usa tanto el celular, ___ muy distraído.|se ha vuelto|se ha puesto|se ha quedado
c1_verbos_cambio|Al ver la pantalla rota, ___ pálida.|se puso|se hizo|se convirtió
c1_verbos_cambio|Estudió mucho y ___ ingeniera de software.|se hizo|se puso|se quedó
c1_verbos_cambio|Cuando se apagó todo, ___ a oscuras.|nos quedamos|nos pusimos|nos hicimos
c1_verbos_cambio|Con los años, el celular ___ imprescindible.|se ha vuelto|se ha puesto|se ha quedado
c1_verbos_cambio|Su blog ___ una empresa de medios.|se convirtió en|se hizo en|se puso
c1_inf_compuesto|Después de ___ el programa, reinicié la computadora.|haber instalado|instalar ya|haber instalando
c1_inf_compuesto|Te agradezco ___ mi celular.|haber arreglado|arreglar ya|haber arreglando
c1_inf_compuesto|Me arrepiento de no ___ una copia de seguridad.|haber hecho|hacer ya|haber haciendo
c1_inf_compuesto|Tras ___ diez años en Silicon Valley, volvió a México.|haber trabajado|trabajar ya|haber trabajando
c1_inf_compuesto|Siento no ___ tu mensaje antes.|haber visto|ver ya|haber viendo
c1_inf_compuesto|Gracias por ___ tanta paciencia con mi computadora.|haber tenido|tener ya|haber teniendo
c1_inf_compuesto|Está orgullosa de ___ su propia aplicación.|haber creado|crear ya|haber creando
c1_inf_compuesto|Después de ___ el error, el programa funcionó.|haber corregido|corregir ya|haber corrigiendo
c1_inf_compuesto|Lo despidieron por ___ datos de clientes.|haber filtrado|filtrar ya|haber filtrando
c1_inf_compuesto|Me alegro de ___ ese curso de programación.|haber tomado|tomar ya|haber tomando
# ── C2 ──
c2_de_infinitivo|___, no habría comprado ese celular.|De haberlo sabido|De lo haber sabido|De haber sabiéndolo
c2_de_infinitivo|___ a tiempo, no habría perdido los datos.|De haberlos guardado|De los haber guardado|De haber guardándolos
c2_de_infinitivo|___ así, la batería durará más.|De usarlo|De lo usar|De usándolo
c2_de_infinitivo|___, te habría ayudado con el programa.|De habérmelo pedido|De me lo haber pedido|De haber pidiéndomelo
c2_de_infinitivo|___ bien, la aplicación funcionará sin problemas.|De configurarla|De la configurar|De configurándola
c2_de_infinitivo|___ antes, el sistema no habría fallado.|De haberlo actualizado|De lo haber actualizado|De haber actualizándolo
c2_de_infinitivo|___ esa contraseña, cualquiera entrará a tu cuenta.|De usarla|De la usar|De usándola
c2_de_infinitivo|___ el manual, habríamos evitado el error.|De haberlo leído|De lo haber leído|De haber leyéndolo
c2_de_infinitivo|___ en serio, el proyecto será un éxito.|De tomárnoslo|De nos lo tomar|De tomándonoslo
c2_de_infinitivo|___, habríamos llegado a la reunión virtual.|De habernos conectado|De nos haber conectado|De haber conectándonos
c2_reduplicadas|___, mañana lanzamos la aplicación.|Pase lo que pase|Pasa lo que pasa|Pase lo que pasa
c2_reduplicadas|___, la tecnología seguirá avanzando.|Queramos o no|Queremos o no|Queramos o no queremos
c2_reduplicadas|___, siempre aparece un error nuevo.|Hagamos lo que hagamos|Hacemos lo que hacemos|Hagamos lo que hacemos
c2_reduplicadas|___, necesitamos un buen servidor.|Cueste lo que cueste|Cuesta lo que cuesta|Cueste lo que cuesta
c2_reduplicadas|___, no voy a cambiar de celular.|Digan lo que digan|Dicen lo que dicen|Digan lo que dicen
c2_reduplicadas|___ el modelo, todos se rompen al caer.|Sea cual sea|Es cual es|Sea cual es
c2_reduplicadas|___, el programa debe estar listo el lunes.|Sea como sea|Es como es|Sea como es
c2_reduplicadas|___ el usuario, debe verificar su identidad.|Sea quien sea|Es quien es|Sea quien es
c2_reduplicadas|___, conéctate a la reunión.|Estés donde estés|Estás donde estás|Estés donde estás
c2_reduplicadas|___, avísame cuando termine la descarga.|Termine cuando termine|Termina cuando termina|Termine cuando termina
c2_por_adj_que|Por muy moderno que ___, el celular tiene fallas.|sea|es|ser
c2_por_adj_que|Por rápida que ___ la conexión, el video se corta.|sea|es|ser
c2_por_adj_que|Por mucho que ___ el celular, la batería no dura.|cuides|cuidas|cuidar
c2_por_adj_que|Por bien que ___, siempre hay errores en el código.|programes|programas|programar
c2_por_adj_que|Por segura que ___ la contraseña, cámbiala de vez en cuando.|parezca|parece|parecer
c2_por_adj_que|Por pequeña que ___ la empresa, necesita ciberseguridad.|sea|es|ser
c2_por_adj_que|Por mucha memoria que ___, la computadora se llena.|tenga|tiene|tener
c2_por_adj_que|Por temprano que ___, el servidor ya está saturado.|me conecte|me conecto|conectarme
c2_por_adj_que|Por claro que lo ___, mi abuelo no entiende la aplicación.|explique|explico|explicar
c2_por_adj_que|Por muy inteligente que ___ la máquina, no tiene sentimientos.|sea|es|ser
c2_ni_que|¿Tres celulares? ¡Ni que ___ tres vidas!|tuvieras|tienes|tengas
c2_ni_que|Habla como un hacker. ¡Ni que ___ ingeniero!|fuera|es|sea
c2_ni_que|¡Qué susto! ¡Ni que ___ un virus en la computadora!|hubieras visto|habías visto|hayas visto
c2_ni_que|¿Tanto drama por la batería? ¡Ni que se ___ a acabar el mundo!|fuera|va|vaya
c2_ni_que|Se cree un genio. ¡Ni que ___ inventado internet!|hubiera|había|haya
c2_ni_que|¿Por qué tanta prisa? ¡Ni que el celular ___ a desaparecer!|fuera|va|vaya
c2_ni_que|Gasta en tecnología sin parar. ¡Ni que ___ millonario!|fuera|es|sea
c2_ni_que|¡Qué orgulloso de su página! ¡Ni que la ___ hecho él solo!|hubiera|había|haya
c2_ni_que|¿Por qué no me contestas? ¡Ni que ___ tan ocupado!|estuvieras|estás|estés
c2_ni_que|¿Diez cargadores? ¡Ni que ___ una tienda!|tuviéramos|tenemos|tengamos
c2_conectores|El software es potente; ___, es difícil de usar.|no obstante|dado que|a fin de que
c2_conectores|Falló el servidor; ___, el sitio estuvo caído toda la tarde.|por ende|si bien|a fin de que
c2_conectores|___ la aplicación es útil, consume mucha batería.|Si bien|Por ende|A fin de que
c2_conectores|Le enviamos el código ___ lo revise antes del lanzamiento.|a fin de que|si bien|dado que
c2_conectores|Podrá usar el programa gratis ___ no lo use con fines comerciales.|siempre y cuando|si bien|no obstante
c2_conectores|___ los datos son sensibles, deben cifrarse.|Dado que|No obstante|A fin de que
c2_conectores|___ las advertencias, muchos usan contraseñas débiles.|Pese a|Si bien|Dado que
c2_conectores|Bajó el precio de los chips; ___, las computadoras son más baratas.|por consiguiente|si bien|pese a
c2_conectores|___ no había conexión, trabajamos sin internet.|Puesto que|No obstante|A fin de que
c2_conectores|El lanzamiento se retrasó ___ un fallo de seguridad.|debido a|puesto que|si bien
c2_cuanto_mas|Cuanto más ___, más rápido aprenderás a programar.|practiques|practicas|practicarás
c2_cuanto_mas|Cuanto antes ___ el sistema, menos riesgos tendrás.|actualices|actualizas|actualizarás
c2_cuanto_mas|Cuanto más ___ el celular, menos duermo.|uso|use|usaré
c2_cuanto_mas|Cuantas menos aplicaciones ___, más rápido irá el celular.|tengas|tienes|tendrás
c2_cuanto_mas|Cuanto más larga ___ la contraseña, más segura será.|sea|es|será
c2_cuanto_mas|Cuanto más ___ la tecnología, más dependemos de ella.|avanza|avance|avanzará
c2_cuanto_mas|Cuantos más usuarios ___, más lento será el servidor.|se conecten|se conectan|se conectarán
c2_cuanto_mas|Cuanto más ___ sobre seguridad, más protegido estarás.|sepas|sabes|sabrás
c2_cuanto_mas|Cuanto más ___ en redes sociales, peor me siento.|estoy|esté|estaré
c2_cuanto_mas|Cuanto antes ___ el problema, mejor.|lo resolvamos|lo resolvemos|lo resolveremos
c2_dequeismo|Creo ___ la computadora tiene un virus.|que|de que|en que
c2_dequeismo|Estoy seguro ___ guardé el archivo.|de que|que|en que
c2_dequeismo|Me di cuenta ___ alguien había entrado a mi cuenta.|de que|que|a que
c2_dequeismo|El técnico insistió ___ cambiáramos las contraseñas.|en que|de que|que
c2_dequeismo|Me alegro ___ hayas recuperado tus fotos.|de que|que|en que
c2_dequeismo|Pienso ___ deberíamos usar menos el celular.|que|de que|en que
c2_dequeismo|Dijeron ___ el sistema volvería a las ocho.|que|de que|en que
c2_dequeismo|El fallo se debe ___ el servidor se sobrecargó.|a que|de que|que
c2_dequeismo|Confiamos ___ la nueva versión funcionará mejor.|en que|de que|que
c2_dequeismo|Me parece ___ esta aplicación es muy útil.|que|de que|a que
c2_haber|El año pasado ___ muchos ataques informáticos.|hubo|hubieron|habían
c2_haber|En la conferencia ___ más de mil programadores.|había|habían|hubieron
c2_haber|Mañana ___ cortes de internet por mantenimiento.|habrá|habrán|hubieron
c2_haber|Este mes ___ varios fallos en el sistema.|ha habido|han habido|habían
c2_haber|En la oficina ___ demasiados cables en el piso.|había|habían|hubieron
c2_haber|Si actualizáramos el sistema, ___ menos errores.|habría|habrían|habrán
c2_haber|En la feria ___ robots de todo el mundo.|habrá|habrán|hubieron
c2_haber|Ayer ___ problemas con la red todo el día.|hubo|hubieron|habían
c2_haber|En el código ___ errores que aún no detectamos.|puede haber|pueden haber|habrán
c2_haber|En mi celular ___ tres aplicaciones que no uso.|hay|habían|hubieron
c2_quien|Quien ___ ayuda con la computadora, que llame a soporte.|necesite|necesita|necesitará
c2_quien|El que ___ el error primero recibirá un premio.|encuentre|encuentra|encontrará
c2_quien|Cualquiera que ___ este programa notará la diferencia.|use|usa|usará
c2_quien|Los que ___ el curso podrán trabajar como programadores.|terminen|terminan|terminarán
c2_quien|Quienes ___ problemas de conexión, avisen por chat.|tengan|tienen|tendrán
c2_quien|La que ___ la mejor aplicación ganará el concurso.|diseñe|diseña|diseñará
c2_quien|Quien ___ datos personales será sancionado.|comparta|comparte|compartirá
c2_quien|Contrataremos a quien ___ más experiencia en seguridad.|tenga|tiene|tendrá
c2_quien|El que ___ el código, que lo explique al equipo.|escriba|escribe|escribirá
c2_quien|Cualquiera que ___ a esta red podrá ver tus archivos.|se conecte|se conecta|se conectará
c2_sino|No es un virus, ___ un error del sistema.|sino|sino que|si no
c2_sino|No lo borró, ___ lo movió a otra carpeta.|sino que|sino|si no
c2_sino|___ actualizas el celular, algunas aplicaciones no funcionarán.|Si no|Sino|Sino que
c2_sino|La computadora no es nueva, ___ funciona perfectamente.|pero|sino|sino que
c2_sino|No quiero una tableta, ___ una laptop.|sino|sino que|pero
c2_sino|No solo es rápido, ___ también muy seguro.|sino|sino que|si no
c2_sino|No se perdió la información, ___ quedó guardada en la nube.|sino que|sino|si no
c2_sino|Guarda el documento; ___, perderás los cambios.|si no|sino|sino que
c2_sino|El problema no es el celular, ___ la red.|sino|si no|pero
c2_sino|No compramos un celular nuevo, ___ reparamos el viejo.|sino que|sino|si no
`;

const reading = `
R1|Mensaje en la pantalla: "Batería baja: 5 %. Conecte el cargador." ¿Qué debes hacer?|Cargar el celular|Apagar el wifi|Borrar aplicaciones|El mensaje pide conectar el cargador.|No menciona el wifi.|No habla de aplicaciones.
R1|Aviso en la biblioteca: "Wifi gratis. Contraseña en la recepción." ¿Dónde obtienes la contraseña?|En la recepción|En la pantalla|En internet|El aviso dice que está en la recepción.|No está en la pantalla.|Sin contraseña no hay internet.
R1|Cartel en la tienda: "Reparación de pantallas en 1 hora." ¿Qué ofrece la tienda?|Arreglar pantallas rápidamente|Vender pantallas nuevas|Clases de computación|Ofrece reparar pantallas en una hora.|No dice que venda pantallas.|No ofrece clases.
R1|Mensaje del sistema: "Actualización disponible. Reinicie para instalar." ¿Qué hay que hacer para instalar la actualización?|Reiniciar el equipo|Comprar el programa|Borrar archivos|El mensaje pide reiniciar.|No hay que comprar nada.|No pide borrar nada.
R1|Aviso en la sala: "Por favor, ponga su celular en silencio." ¿Qué pide el aviso?|No hacer ruido con el celular|Apagar las luces|No usar computadoras|Pide poner el celular en silencio.|No habla de luces.|No menciona computadoras.
R1|Etiqueta de la caja: "Garantía de 12 meses. Guarde el recibo." ¿Qué necesitas para usar la garantía?|El recibo|La caja original|Un año de uso|La etiqueta pide guardar el recibo.|No menciona la caja.|La garantía dura 12 meses; no es un requisito.
R1|Mensaje: "Su contraseña vence en 3 días. Cámbiela." ¿Qué debes hacer pronto?|Cambiar la contraseña|Borrar la cuenta|Comprar otra computadora|Debes cambiarla antes de 3 días.|No pide borrar la cuenta.|No tiene relación.
R1|Cartel en el aeropuerto: "Carga de celulares gratis en la puerta 5." ¿Dónde puedes cargar el celular?|En la puerta 5|En todas las puertas|En el avión|El cartel indica la puerta 5.|Solo en la puerta 5.|No habla del avión.
R1|Aviso en la oficina: "Servidor en mantenimiento de 22 a 24 h." ¿Cuándo no funciona el servidor?|De 22 a 24 h|Todo el día|Por la mañana|El mantenimiento es de 22 a 24 h.|Solo dos horas.|Es por la noche.
R1|Mensaje de error: "Sin conexión a internet. Revise su red." ¿Cuál es el problema?|No hay internet.|La batería está baja.|La pantalla está rota.|Dice "sin conexión a internet".|No habla de batería.|No habla de pantalla.
R2|Mensaje: "Hola, Juan. No me llega tu correo. ¿Me lo puedes mandar por WhatsApp? — Lucía" ¿Qué pide Lucía?|Que le envíe el archivo por WhatsApp|Que la llame|Que le mande otro correo|Pide que lo mande por WhatsApp.|No pide una llamada.|Justamente el correo no llega.
R2|Correo del banco: "Nunca le pediremos su contraseña por correo. Si recibe un mensaje así, no responda." ¿Qué advierte el banco?|Que no comparta su contraseña por correo|Que cambie de banco|Que responda todos los correos|Advierte que nunca la pedirán por correo.|No dice eso.|Dice que no responda.
R2|Mensaje del técnico: "Su computadora está lista. Puede pasar a buscarla después de las 4." ¿Cuándo puede recogerla?|Después de las 4|Antes de las 4|Mañana|El técnico dice después de las 4.|Antes no está disponible.|Dice que ya está lista.
R2|Nota del profesor: "La clase de mañana será en línea. El enlace está en el grupo." ¿Dónde está el enlace?|En el grupo|En el correo|En la escuela|La nota dice que está en el grupo.|No menciona correo.|La clase será en línea.
R2|Mensaje: "Se me rompió el celular. Si me necesitas, escríbeme al correo. — Pablo" ¿Cómo contactar a Pablo?|Por correo|Por celular|En persona|Pide que le escriban al correo.|Su celular está roto.|No menciona verse.
R2|Correo: "Su pedido fue enviado. Llegará en 3 a 5 días hábiles." ¿Cuándo llega el pedido?|En 3 a 5 días hábiles|Hoy|En un mes|El correo da ese plazo.|No llega hoy.|Es mucho menos de un mes.
R2|Mensaje en el grupo de la familia: "Mamá, para la videollamada solo toca el botón verde cuando suene. Te quiero. — Ana" ¿Qué tiene que hacer la mamá?|Tocar el botón verde cuando suene|Instalar una aplicación|Llamar a Ana|Solo tiene que tocar el botón verde.|No pide instalar nada.|Ana la va a llamar.
R2|Aviso de la aplicación: "Esta función es solo para usuarios Premium." ¿Quién puede usar la función?|Los usuarios Premium|Todos los usuarios|Nadie|Es solo para Premium.|No es para todos.|Los Premium sí pueden.
R2|Mensaje: "El wifi de la casa cambió. Nueva contraseña: luna2024. — Papá" ¿Qué informa el papá?|La nueva contraseña del wifi|Que no hay internet|Que compró un router|Informa la nueva contraseña.|No dice que no haya internet.|No menciona compras.
R2|Correo de la empresa: "A partir del lunes, todos deberán usar la autenticación en dos pasos." ¿Qué cambia el lunes?|Será obligatoria la autenticación en dos pasos.|Cambiarán las computadoras.|Se cerrará la empresa.|Todos deberán usarla desde el lunes.|No se cambian equipos.|No se cierra nada.
R3|"Mi abuela aprendió a usar el celular a los 75 años. Al principio le daba miedo, pero ahora manda fotos y audios a toda la familia." ¿Cómo cambió la abuela?|Perdió el miedo y ahora usa el celular.|Dejó de usar el celular.|Siempre supo usarlo.|Al principio tenía miedo y ahora lo usa mucho.|Es al revés.|Aprendió a los 75.
R3|"Andrés compró un celular barato en internet. Llegó rápido, pero a la semana la batería dejó de funcionar y el vendedor no respondió." ¿Qué problema tuvo Andrés?|El celular falló y el vendedor no respondió.|El celular no llegó.|Pagó demasiado.|La batería dejó de funcionar y no hubo respuesta.|Llegó rápido.|Era barato.
R3|"En la escuela de Camila prohibieron los celulares en clase. Los profesores dicen que los alumnos ahora participan más y se distraen menos." ¿Qué efecto tuvo la prohibición?|Más participación y menos distracciones|Los alumnos se quejaron|Las notas bajaron|Los profesores ven más participación.|No se mencionan quejas.|No habla de notas.
R3|"La empresa de Mario permite trabajar con cualquier computadora, pero exige una contraseña larga y cambiarla cada tres meses." ¿Qué exige la empresa?|Contraseñas largas que se cambien seguido|Usar solo computadoras de la empresa|Trabajar en la oficina|Exige contraseña larga y cambio cada tres meses.|Permite cualquier computadora.|No dice nada sobre la oficina.
R3|"Sofía recibió un mensaje que decía que había ganado un celular. Solo tenía que poner los datos de su tarjeta. Sospechó y borró el mensaje." ¿Por qué borró Sofía el mensaje?|Porque pensó que era una estafa|Porque ya tenía celular|Porque no tenía tarjeta|Le pidieron la tarjeta y sospechó.|No se menciona.|No se dice.
R3|"Desde que Luis desactivó las notificaciones, revisa el celular menos veces y se concentra mejor en el trabajo." ¿Qué ganó Luis?|Concentración|Más batería|Más amigos|Dice que se concentra mejor.|No se habla de batería.|No se habla de amigos.
R3|"El pueblo de Rosa no tenía internet hasta el año pasado. Ahora los jóvenes estudian en línea y los artesanos venden sus productos por redes sociales." ¿Qué cambió con la llegada de internet?|Nuevas oportunidades de estudio y venta|Los jóvenes se fueron del pueblo|Cerraron los talleres|Permite estudiar y vender en línea.|No dice que se fueran.|Al contrario, venden más.
R3|"Pedro guardaba todas sus fotos solo en el celular. Cuando se lo robaron, perdió diez años de recuerdos." ¿Qué debió hacer Pedro?|Guardar copias en otro lugar|Comprar un celular más caro|No sacar fotos|Si hubiera tenido copias, no las habría perdido.|El precio no evita el robo.|El problema no son las fotos.
R3|"La aplicación de idiomas de Clara le envía un recordatorio cada día. Gracias a eso, lleva 200 días seguidos practicando." ¿Qué ayudó a Clara a ser constante?|Los recordatorios diarios|Un profesor particular|Un examen|Gracias a los recordatorios lleva 200 días.|No se menciona profesor.|No se menciona examen.
R3|"El celular de Tomás se calentaba mucho. El técnico le explicó que tenía demasiadas aplicaciones abiertas al mismo tiempo." ¿Por qué se calentaba el celular?|Por tener muchas aplicaciones abiertas|Por un golpe|Por el cargador|El técnico lo atribuyó a demasiadas aplicaciones abiertas.|No hubo golpe.|No se culpa al cargador.
R4|"La inteligencia artificial puede escribir textos y crear imágenes en segundos. Sin embargo, todavía comete errores y puede inventar datos, por lo que es importante revisar lo que produce." ¿Qué recomienda el texto?|Revisar lo que produce la inteligencia artificial|No usar la inteligencia artificial|Confiar siempre en ella|Pide revisar porque puede inventar datos.|No propone dejar de usarla.|Advierte que comete errores.
R4|"El teletrabajo depende de una buena conexión. En muchas zonas rurales de América Latina, la falta de internet deja a millones de personas fuera de estas oportunidades." ¿Qué problema señala el texto?|La falta de internet en zonas rurales|El exceso de teletrabajo|El precio de las computadoras|Muchas zonas rurales no tienen buena conexión.|No critica el teletrabajo.|No habla del precio.
R4|"Las redes sociales conectan a personas de todo el mundo, pero también difunden noticias falsas con gran rapidez. Verificar la fuente antes de compartir es una responsabilidad de cada usuario." ¿Qué responsabilidad tienen los usuarios?|Verificar la fuente antes de compartir|Borrar sus cuentas|Compartir todo rápido|El texto dice que deben verificar la fuente.|No propone borrar cuentas.|Es lo contrario.
R4|"Los aparatos electrónicos que tiramos contienen metales valiosos y sustancias tóxicas. Reciclarlos correctamente protege el ambiente y permite reutilizar materiales." ¿Por qué es importante reciclar aparatos electrónicos?|Protege el ambiente y recupera materiales.|Es más barato que comprar.|Lo exige la garantía.|Menciona esos dos beneficios.|No se habla de costos.|No se menciona la garantía.
R4|"Muchos niños tienen celular antes de los diez años. Los expertos recomiendan acompañarlos, poner límites de tiempo y hablar con ellos sobre los riesgos de internet." ¿Qué recomiendan los expertos?|Acompañar y poner límites|Prohibir los celulares|No hablar de los riesgos|Recomiendan acompañar, limitar y hablar.|No proponen prohibir.|Al contrario, hablar de los riesgos.
R4|"Pagar con el celular es cada vez más común en la región. Es rápido y práctico, aunque algunas personas mayores todavía prefieren el efectivo por desconfianza." ¿Por qué algunas personas mayores prefieren el efectivo?|Por desconfianza|Porque es más rápido|Porque no tienen dinero|El texto dice que es por desconfianza.|Lo rápido es pagar con el celular.|No se dice que no tengan dinero.
R4|"Las empresas recogen enormes cantidades de datos de sus usuarios. Algunos países han aprobado leyes que obligan a pedir permiso y a explicar para qué se usan esos datos." ¿Qué exigen esas leyes?|Pedir permiso y explicar el uso de los datos|Prohibir la recolección de datos|Vender los datos|Obligan a pedir permiso y explicar.|No prohíben recolectar.|No dicen eso.
R4|"Los videojuegos tienen mala fama, pero algunos estudios muestran que pueden mejorar la coordinación y la resolución de problemas, siempre que se jueguen con moderación." ¿Qué condición pone el texto?|Jugar con moderación|Jugar solo de noche|Jugar solo con amigos|Los beneficios dependen de la moderación.|No habla de horarios.|No menciona amigos.
R4|"La ciberseguridad ya no es solo cosa de expertos. Un simple clic en un enlace falso puede dar acceso a toda la red de una empresa." ¿Qué idea transmite el texto?|Cualquier usuario puede causar un problema de seguridad.|Solo los expertos deben preocuparse.|Los enlaces siempre son seguros.|Un solo clic de cualquier persona puede ser peligroso.|Dice que ya no es solo cosa de expertos.|Habla de enlaces falsos.
R4|"Las ciudades inteligentes usan sensores para controlar el tráfico, la luz y la basura. Esto ahorra recursos, aunque también plantea preguntas sobre la vigilancia de los ciudadanos." ¿Qué preocupación menciona el texto?|La vigilancia de los ciudadanos|El costo de los sensores|La falta de luz|Plantea preguntas sobre vigilancia.|No se habla de costo.|Al contrario, controlan la luz.
R5|"Se dice que la tecnología nos acerca a quienes están lejos y nos aleja de quienes están cerca. Tal vez el problema no sea el aparato, sino la falta de reglas que nos ponemos al usarlo." ¿Qué propone el autor?|Ponernos límites en el uso|Dejar la tecnología|Usar más el celular|Dice que el problema es la falta de reglas.|No propone abandonarla.|Es lo contrario.
R5|"Muchas aplicaciones son 'gratis', pero se financian con nuestros datos. Como dice una frase conocida: si no pagas por el producto, el producto eres tú." ¿Qué quiere decir el autor?|Pagamos con nuestros datos.|Las aplicaciones gratis son mejores.|Todo en internet es caro.|Explica que se financian con nuestros datos.|No dice que sean mejores.|Dice que son gratis en dinero.
R5|"Prohibir la inteligencia artificial en las escuelas parece una solución fácil. Sin embargo, los estudiantes la usarán igual fuera del aula; sería más útil enseñarles a usarla con criterio." ¿Qué defiende el autor?|Enseñar a usar la IA con criterio|Prohibirla en las escuelas|Que los profesores no la conozcan|Propone enseñar en vez de prohibir.|Critica la prohibición.|No dice eso.
R5|"Cambiamos de celular cada dos años, aunque el anterior funcione. La industria nos convence de que necesitamos lo último, mientras los residuos electrónicos se acumulan." ¿Qué critica el autor?|El consumo innecesario de aparatos|Los celulares viejos|La falta de modelos nuevos|Critica cambiar de celular sin necesidad.|No critica los viejos.|Hay demasiados modelos.
R5|"Los algoritmos nos muestran lo que ya nos gusta. Así, cada uno vive en una burbuja donde rara vez encuentra opiniones distintas." ¿Qué riesgo señala el autor?|Encerrarnos en opiniones parecidas|Ver demasiadas opiniones distintas|Que los algoritmos fallen|Habla de una burbuja sin opiniones distintas.|Es lo contrario.|No dice que fallen.
R5|"Antes de culpar a los jóvenes por estar siempre conectados, conviene recordar que muchos adultos tampoco sueltan el celular en la mesa." ¿Qué sugiere el autor?|Los adultos también deberían dar el ejemplo.|Los jóvenes no usan el celular.|Hay que prohibir el celular en casa.|Señala que los adultos tienen el mismo hábito.|No dice eso.|No propone prohibirlo.
R5|"La automatización eliminará algunos empleos, como ya pasó con otras revoluciones tecnológicas. La pregunta no es si ocurrirá, sino cómo prepararemos a las personas para los nuevos trabajos." ¿Cuál es la pregunta importante para el autor?|Cómo preparar a las personas para los cambios|Si la automatización ocurrirá|Cómo detener la tecnología|Dice que la cuestión es la preparación.|Da por hecho que ocurrirá.|No propone detenerla.
R5|"Las contraseñas complicadas son seguras, pero tan difíciles de recordar que muchos las anotan en un papel junto a la computadora. A veces, el exceso de seguridad produce inseguridad." ¿Qué paradoja describe el texto?|Demasiada exigencia lleva a malas prácticas.|Las contraseñas simples son más seguras.|Anotar contraseñas es recomendable.|Contraseñas difíciles llevan a anotarlas: inseguridad.|No dice eso.|Lo presenta como un problema.
R5|"Internet prometía democratizar el conocimiento, y en parte lo logró. Pero el acceso no basta: sin capacidad de distinguir la información confiable, la abundancia se convierte en confusión." ¿Qué falta, según el autor?|Saber distinguir la información confiable|Más acceso a internet|Menos información|Dice que sin esa capacidad hay confusión.|Dice que el acceso no basta.|No pide menos información.
R5|"Llamamos 'nube' a lo que en realidad son enormes centros de datos que consumen mucha energía y agua. La palabra suena ligera; la realidad no lo es tanto." ¿Qué critica el autor?|Que la palabra "nube" esconda el impacto real|Que los datos se pierdan|Que la nube sea cara|Contrasta la palabra ligera con el consumo real.|No habla de pérdida de datos.|No habla de precio.
`;

export const TECNOLOGIA: ThemeBank = {
  id: 'tecnologia',
  title: 'Tecnologia',
  subtitle: 'Celular, internet, apps e segurança digital',
  icon: 'laptop-outline',
  grammar,
  reading,
};
