'use strict';
/* Las 36 etapas repartidas en partes. Cada línea: escenario | nombre | clima | sucesos | lo que narra Fernando desde el Libro.
   Sucesos: o ola, O ola grande, j jaula con aldeanos, m minijefe, t tótems del bostezo, D defender la olla de Marite, H horda,
   P piñata, k el ladrón de la llave, i juntar ingredientes, x tramo con trampas. Partes especiales: R corre, B balsa.
   Clima: d día, a amanecer, t tarde, n noche, l lluvia, b niebla, v viento, h hielo (resbala), e gravedad baja. */
const REGION=['Metropolitana','Metropolitana',"O'Higgins","O'Higgins",'Biobío','La Araucanía','Los Ríos','Biobío','Biobío','Magallanes','Magallanes','Maule','Maule','Ñuble','Ñuble','Maule','Ñuble','Los Lagos','Los Lagos','Los Lagos','Valparaíso','Atacama','Atacama','Coquimbo','Coquimbo','Valparaíso','Antofagasta','Antofagasta','Tarapacá','Arica y Parinacota','Aysén','Aysén','Magallanes','Magallanes','Magallanes','Magallanes'];
const PARTES=[
/* 1 La Fiesta del Rey */[
 'fiesta|El salón de la torta|d|ooPojo|Los raptores entraron sin invitación. Y sin regalo.',
 'fiesta|La cocina del rey|t|oojiom|Marite pidió ayuda. También pidió que no le pisen el piso mojado.',
 'torre|Pasillo de los retratos|d|oxojtoP|Los retratos bostezaron. Uno se cayó de aburrido.',
 'fiesta|El patio de los globos|a|oDojoo|Quedaba un globo. Ya no queda.',
 'guerra|La puerta principal|t|ooHojm|Y nuestros héroes salieron. Eso era lo difícil, según el rey.'],
/* 2 La Torre del Castillo */[
 'torre|Los primeros mil escalones|d|ooxojo|El arquitecto cobraba por escalón.',
 'torre|El dormitorio de los guardias|n|otojoP|Los guardias dormían. Bueno, eso hacían siempre.',
 'techo|El techo de la torre|v|ooOjxm|Mucho viento. Un raptor llegó a otra comuna.',
 'torre|La sala de los relojes|b|okojDo|Todos los relojes marcaban la hora de almuerzo.',
 'cueva|La bodega secreta|n|oiojHo|Aquí guardaban las sopaipillas. Guardaban.',
 'techo|La campana mayor|t|ootjOm|Tocaron la campana. Nadie abrió.'],
/* 3 Guerra de Garrotes */[
 'guerra|El campo de batalla|d|ooxojO|La guerra empezó por quién lavaba la loza.',
 'fiesta|El campamento raptor|t|oiojoP|Olía a asado. Era un asado.',
 'guerra|Las catapultas|l|oxoxjom|Llovían piedras. También llovía agua.',
 'pampa|El trigal del sur|a|okojtoo|Alguien perdió una llave. Alguien siempre pierde una llave.',
 'guerra|Las trincheras|n|oDoHjo|De noche todos los garrotes son pardos.',
 'guerra|El carro del Cañonero|t|oojo|Ya viene el cañón. Se escucha porque le rechina una rueda.'],
/* 4 El Capitán Bostezo */[
 'guerra|Camino al cuartel|a|ootjoo|Mientras más cerca, más sueño daba.',
 'huesos|La cantina del cuartel|t|oPojim|El menú decía: sopa. La sopa decía: ayuda.',
 'torre|El cuartel dormido|n|otojtO|Roncaban a dos voces y con segunda guitarra.',
 'guerra|El patio de formación|b|ooDojm|Formar filas era el plan. Nadie llegó despierto.',
 'guerra|La siesta del Capitán|t|ooj|Shhh. Mejor despertarlo de un golpe.'],
/* 5 Entrada del Bosque */[
 'bosque|Las araucarias gigantes|d|oojxoP|Un árbol cayó. Esta vez todos escucharon.',
 'lenga|El sendero del copihue|a|okojoo|No pisar las flores. Pisar cuatreros sí se puede.',
 'bosque|La niebla del trauquito|b|ootjom|Algo se reía entre los árboles. Era el árbol.',
 'rio|El puente colgante|v|oxojxo|El puente aguanta a tres. Eran cuatro. Más la mochila.',
 'bosque|El aserradero escondido|t|oiojHo|Decía «no hay nadie». Con faltas de ortografía.',
 'lenga|La fogata cuatrera|n|oDojOm|Los cuatreros cantaban. Eso también era delito.'],
/* 6 Bosque de los Cuatreros */[
 'bosque|Emboscada con aviso|d|ooxjoO|Pusieron un letrero: «Emboscada a 100 metros».',
 'lenga|El mercado de lo ajeno|t|okojPo|Vendían tu propio casco. Con descuento.',
 'bosque|El nido de los compis|a|oHojom|Chiquititos, pero son hartos. Y muerden.',
 'humedal|El pantano pegote|l|oxotjo|Entraron cuatro pares de botas. Salió uno.',
 'bosque|La ruca abandonada|n|oDokjo|La casa estaba vacía. Entonces ¿quién tomaba mate?',
 'lenga|El corral de Veloz|t|ooj|El jefe de los cuatreros tiene un poncho nuevo. Era tuyo.'],
/* 7 El Molino Abandonado */[
 'pampa|El camino del trigo|d|oojxo|El molino no gira hace años. Dice que está cansado.',
 'lenga|¡Troncos sueltos!|t|R|Los troncos venían rodando. Los héroes, corriendo.',
 'lenga|El molino por dentro|n|ooktjom|Adentro crujía todo. Hasta los raptores.',
 'bosque|La cosecha robada|a|oiojDo|Devolvieron la harina. Con más harina encima.',
 'lenga|¡Más troncos!|l|R|El que cortó los troncos no pidió disculpas.',
 'pampa|La fiesta del molinero|t|oPojHo|El molinero invitó pan amasado. Todos se quedaron.'],
/* 8 Rápidos del Biobío */[
 'rio|La orilla del río|a|oojko|La balsa era de segunda mano. El agujero también.',
 'rio|Rápidos chicos|d|B|«Rápidos chicos», dijo el guía. Desde la orilla.',
 'bosque|La isla del medio|t|otojim|Una isla con vista al agua. Por todos lados.',
 'rio|Rápidos no tan chicos|l|B|El guía ya no contestaba.',
 'rio|El campamento balsero|n|oDojHo|Secaron la ropa. Llovió.'],
/* 9 El Monstruo del Río */[
 'rio|Los pescadores valientes|d|oojPo|Juraban que el monstruo era ASÍ de grande. Se quedaron cortos.',
 'humedal|El juncal inquieto|b|oxotjo|Los juncos se movían. No había viento.',
 'rio|La caleta tomada|t|okojOm|Los raptores pescaban sin permiso ni paciencia.',
 'rio|Aguas negras|n|B|El agua se puso oscura. Alguien apagó la luna.',
 'rio|Algo muy grande|l|J|Subió una burbuja. Después subió el resto.'],
/* 10 Pampa de Coirón */[
 'pampa|El viento de siempre|v|oojxo|El viento se llevó un sombrero, dos carpas y un tío.',
 'pampa|El rodeo de milodones|d|oHojom|Nadie sabía quién arreaba a quién.',
 'lenga|El bosque chascón|t|okotjo|Los árboles crecen de lado, para el lado del kiosco.',
 'pampa|La estancia del coirón|a|oDojPo|Hay mate caliente. Y milodones con la misma idea.',
 'nieve|La nevazón repentina|h|oxojiO|Amaneció con sol. A las nueve ya no.',
 'pampa|El baile del Megaterio|n|ooj|El chamán baila bien. Lástima que caiga encima.'],
/* 11 Cueva del Cerro Guido */[
 'pampa|La subida al cerro|v|ooxjo|El cerro se ve cerquita. Mentira.',
 'cueva|La boca de la cueva|d|oojtom|Tenía forma de boca. Mal augurio.',
 'cueva|Las pinturas que miran|n|okojHo|Había manos pintadas. Una saludó.',
 'cueva|El río subterráneo|b|oxojiO|Oscuro, húmedo y con goteras. Se arrienda.',
 'huesos|La sala de los fósiles|n|ootojm|Algunos huesos estaban más vivos que otros.',
 'cueva|El nido del Pterodáctilo|t|ooj|El nido era enorme. La mamá, más.'],
/* 12 Campo Florido */[
 'flores|El primer estornudo|a|oojPo|Llegó la primavera. Salud.',
 'flores|Las colmenas furiosas|d|oxojto|Las abejas trabajan. Los apicultores también, pero gritando.',
 'boda|El viñedo del tío|t|oiojom|Pisaron las uvas. Las uvas pidieron respeto.',
 'flores|El laberinto de girasoles|d|okojHo|Todos los girasoles miraban la pelea.',
 'pampa|La trilla a yegua suelta|v|oDojxo|No había yegua. Había un milodón con peluca.',
 'flores|La casa de la suegra|n|oOtjm|El desafío más temido de toda la región.'],
/* 13 La Boda Interrumpida */[
 'flores|El camino de pétalos|d|ooxjo|Todo era romántico hasta el primer garrotazo.',
 'boda|La iglesia repleta|a|oPojoo|El cura preguntó si alguien se oponía. Se paró la mitad.',
 'boda|La mesa del pellejo|t|oiojm|La mesa de los primos. Nadie sale igual.',
 'fiesta|La pista de baile|n|oHtjo|El DJ solo tenía una canción. Era larga.',
 'boda|El baño químico|b|oxoDjo|Hay cosas que un libro no debe narrar.',
 'boda|¡Que hable el novio!|t|ooj|El novio trae guitarra. Todavía están a tiempo de huir.'],
/* 14 Persecución en Carreta */[
 'flores|Se robaron la torta|d|oojko|¡La torta no! Todo menos la torta.',
 'flores|¡Barriles a la vista!|d|R|Eran barriles de chicha. Qué desperdicio.',
 'pampa|El peaje trucho|t|oxojom|«Son tres garrotazos», dijo el del peaje.',
 'flores|El cruce de carretas|a|oDojHo|Nadie respetó el ceda el paso. Ni el paso.',
 'pampa|El taco de carretas|t|otojO|Llevaban ahí desde el martes.',
 'flores|El Carnotauro al volante|n|R|Maneja como si no viera los espejos. No tiene.'],
/* 15 Cueva del Tuerto */[
 'pampa|La entrada con timbre|t|oojxo|Tocaron el timbre. Contestó un bostezo.',
 'cueva|El túnel que baja|n|otojoP|Bajaba. Bajaba. Y después bajaba.',
 'lava|Las piedras enojonas|d|oxojHo|Las piedras estaban de mal genio. Las despertaron.',
 'cueva|La mina sin luz|b|okojim|El último apagó la luz. El último fue un raptor.',
 'lava|El horno del Golem|t|ooj|Hacía calor. Alguien pidió un helado y lo miraron feo.'],
/* 16 La Puerta de Huesos */[
 'pampa|El cementerio de carretas|b|oojxo|Aquí descansan las carretas que no pasaron la revisión.',
 'huesos|Los guardias flacuchentos|d|oHojto|Puros huesos. Igual pegan.',
 'huesos|El foso con olor|t|oxokjo|El foso tenía cocodrilos. Se fueron por el olor.',
 'cueva|El pasadizo del chisme|n|oiojom|Las paredes escuchan. Y después cuentan.',
 'huesos|La muralla|l|oDojOo|Una muralla enorme, con una puerta chica y sin llave.',
 'huesos|La Puerta de Huesos|n|otojm|Decía «empuje». Había que tirar.'],
/* 17 Fortaleza del Tuerto */[
 'huesos|El patio de armas|t|ooxjoo|Los esgrimistas saludan antes de pinchar. Son educados.',
 'torre|La escuela de esgrima|d|oPojom|Lección uno: el lado con punta va hacia el otro.',
 'huesos|Las mazmorras|n|okojtj|Encerrados por reírse fuerte. Un delito grave.',
 'fiesta|El comedor del Tuerto|t|oiojHo|Siempre se le cae la sopa del mismo lado.',
 'huesos|La torre del ojo|v|oxoDjO|Dicen que lo ve todo. La mitad de todo.',
 'huesos|El trono del Tuerto|n|ooj|Atáquenlo por la derecha. Yo no dije nada.'],
/* 18 Mundo de Lava */[
 'pampa|Las faldas del volcán|t|oojxo|El volcán estaba dormido. Hablaron muy fuerte.',
 'lava|El río de lava|d|oxojHo|El piso es lava. Esta vez en serio.',
 'lava|Las termas calientitas|b|oDojPo|Agua a 38 grados. Los raptores, a 100.',
 'cueva|El tubo de lava|n|okotjm|Un túnel hecho por el volcán. Sin permiso municipal.',
 'lava|La lluvia de ceniza|n|oxojiO|Lavaron la ropa ayer. Cómo no.',
 'lava|La boca del volcán|t|ooj|Primero el volcán. Después el dueño del títere.'],
/* 19 La Fábrica de Ámbar */[
 'fabrica|La portería|d|oojko|Hay que marcar tarjeta. También para pelear.',
 'fabrica|La cinta transportadora|d|oxoxjom|La cinta va para allá. Los héroes, para acá.',
 'fabrica|El casino de los obreros|t|oiojHo|Lentejas. Otra vez lentejas.',
 'lava|Las calderas|n|otojDo|Si silba, corran. Si no silba, también.',
 'fabrica|Recursos Dinosaurios|b|oPtjO|Le pidieron un formulario para respirar.',
 'fabrica|La máquina de embotellar cuentos|n|ooj|Aquí guardan los cuentos en ámbar. Con fecha de vencimiento.'],
/* 20 El Muelle de los Palafitos */[
 'muelle|Las casas con patas|b|oojxo|Las casas tienen patas para salir arrancando.',
 'muelle|La feria del curanto|d|oiojPo|El curanto demora. La pelea, no.',
 'barco|La lancha de madrugada|a|oHojom|Se movía tanto que mareó a los peces.',
 'bosque|El bosque de la Pincoya|l|okotjo|Alguien bailaba en la orilla. Buena señal, dicen.',
 'muelle|El puente de tablas flojas|v|oxoDjo|Faltaba una tabla. Después faltaron cuatro.',
 'muelle|El embarcadero|t|oOtjm|El barco zarpa a las seis. Eran las seis y cinco.'],
/* 21 El Barco Pirata */[
 'muelle|El puerto de los cerros|d|oojxo|Todo queda en subida. También el puerto.',
 'barco|Polizones|n|okojto|Se escondieron en un barril. Había otro ahí.',
 'barco|La cubierta|v|oxojHo|¡Al abordaje! ¿De cuál? ¡De este mismo!',
 'cueva|La bodega de los tesoros|b|oPojim|Tesoro: tres monedas, un botón y una galleta.',
 'barco|La tormenta|l|oxoDjO|El capitán gritó algo. El viento contestó.',
 'barco|El mástil mayor|t|ootjm|Desde arriba se ve todo. Sobre todo la caída.'],
/* 22 Desierto de Atacama */[
 'desierto|Mil kilómetros de nada|d|oojxo|Al fondo hay una palmera. Es un cartel de una palmera.',
 'desierto|El espejismo|d|oPokjo|Vieron una piscina. Tenía hasta salvavidas.',
 'noche|El cielo con más estrellas|n|oHojom|Un raptor pidió un deseo. Pidió huir.',
 'desierto|El desierto florido|a|oiojto|Llovió una vez. Las flores no lo olvidan.',
 'huesos|El cementerio de ballenas|t|oxojDo|¿Ballenas en el desierto? Se pasaron de estación.',
 'desierto|La tormenta de arena|v|oOxjm|Arena en los ojos, en las botas y en la sopaipilla.'],
/* 23 La Nave Meteorito */[
 'desierto|El cráter humeante|n|oojxo|Cayó del cielo. Nadie lo pidió.',
 'nave|La compuerta|e|okojto|Adentro uno pesa menos. ¡Por fin una buena noticia!',
 'nave|El criadero de cabezones|e|oHojom|Muchos ojos. Ninguno pestañeaba.',
 'nave|El comedor espacial|e|oiojPo|Todo flotaba. También los porotos.',
 'nave|La sala de mandos|e|oxotjO|Un botón rojo. Obviamente lo apretaron.',
 'nave|La mamá de los cabezones|e|ooj|Vino por los niños. Está enojada.'],
/* 24 Persecución Nocturna */[
 'desierto|El escape|n|oojxo|Corran primero. Pregunten después.',
 'noche|¡Lluvia de meteoritos!|n|R|Pidieron un deseo por cada uno. No alcanzó el tiempo.',
 'noche|El observatorio|b|okojom|El astrónomo buscaba vida allá arriba. Estaba abajo, pegándose.',
 'desierto|El valle de las papayas|a|oiojto|Una papaya por héroe. Dos por aldeano.',
 'noche|¡Más meteoritos!|n|R|El cielo se estaba quedando sin estrellas.',
 'desierto|El campamento de las estrellas|n|oDojHo|La fogata, las estrellas y catorce raptores.'],
/* 25 El Castillo de Arena */[
 'desierto|La playa infinita|d|oojPo|Trajeron quitasol. No trajeron playa.',
 'arena|El portón que se desarma|v|oxojko|No soplen.',
 'arena|El salón dorado|t|oHojom|Todo brillaba. Hasta el que barría.',
 'arena|El jardín de cactus|d|oxotjo|El jardín más lindo que nadie ha abrazado.',
 'arena|La cocina del castillo|n|oDojio|Arroz con arena. La especialidad de la casa.',
 'arena|La escalera caracol|t|oOjtm|Un caracol la diseñó. Tardó bastante.'],
/* 26 El Techo del Castillo */[
 'arena|La salida de emergencia|t|oojxo|Emergencia: sí. Salida: veremos.',
 'techo|Las terrazas|v|okojHo|Ideal para tender ropa y tirar raptores.',
 'techo|Los volantines de guerra|v|oxojom|Se cortó un hilo. También dos bigotes.',
 'techo|La orquesta del techo|n|oPotjo|Un violinista en el tejado. Tocaba cueca.',
 'techo|El globo aerostático|a|oDojxO|Sube con aire caliente. Y con mucha fe.',
 'techo|La última cornisa|t|oOjm|Desde aquí se ve la casa. Y falta caleta.'],
/* 27 Humedal de Hornitos */[
 'humedal|Las patas en el barro|a|oojxo|El barro es bueno para la piel. Para las botas no.',
 'humedal|La nube de zancudos|t|oHojko|Se los comieron vivos. Con pebre.',
 'desierto|Los fósiles de la playa|d|oPojto|Aquí nadaban los abuelos de los abuelos.',
 'humedal|El criadero de ranas|l|oiojom|Cada rana croaba en su propio idioma.',
 'templo|La entrada hundida|b|oxoDjo|La puerta estaba abajo del agua. Como mi casa.',
 'humedal|El canto de los sapos|n|oOtjm|Concierto gratis. Nadie pidió otra.'],
/* 28 El Amonite Gigante */[
 'humedal|Un caracol sospechoso|d|oojto|Había un caracol del porte de una micro.',
 'muelle|Los pescadores de fósiles|a|oiojPo|Pescaban cosas de hace mil siglos. Fresquitas.',
 'humedal|La laguna quieta|b|oxojom|Demasiado quieta. Sospechosamente quieta.',
 'cueva|La concha vacía|n|okojHo|Se arrienda concha. Pequeño derrumbe incluido.',
 'humedal|La laguna inquieta|t|oj|Mejor no tocar ese caracol. ...Lo tocaron.'],
/* 29 El Templo Inundado */[
 'humedal|La escalera al agua|d|oojxo|El templo tenía piscina. Solo piscina.',
 'templo|El salón de los moáis|b|otojPo|Un moái guiñó un ojo. Nadie le creyó al que lo vio.',
 'templo|Los espejos de agua|d|okojom|Pelearon contra su reflejo. Empataron.',
 'cueva|El sifón|n|oxojiO|Contengan la respiración. Ya pueden soltarla. ¡Ya!',
 'templo|La biblioteca mojada|t|oDojHo|Los cuentos se secan al sol, con pinzas.',
 'templo|El altar de las culebras|n|oOtjm|Les gusta la flauta. No les gustan ustedes.'],
/* 30 Guarida de la Titanoboa */[
 'templo|El pasillo ondulado|b|oojxo|El pasillo se movía. No era un pasillo.',
 'templo|El jardín petrificado|d|okojto|Qué estatuas más realistas. Demasiado.',
 'cueva|El nido de huevos|n|oHojim|Había cien huevos. Hicieron tortilla con cero.',
 'templo|La piel abandonada|t|oxoDjo|Mudó de piel. Le queda grande el barrio.',
 'desierto|La puerta del altiplano|a|oPojO|A esta altura cansa hasta leer.',
 'templo|La reina Titanoboa|n|ooj|No la miren a los ojos. Ni a los colmillos.'],
/* 31 Luna Llena */[
 'lenga|El camino austral|l|oojxo|Camino en mantención desde el Jurásico.',
 'luna|La luna gigante|n|oHojto|La luna estaba tan cerca que daba vergüenza ajena.',
 'luna|El bosque de los aullidos|b|okojom|Aullaba un quiltro. Los demás hacían los coros.',
 'cueva|Las capillas de mármol|d|oxojPo|Mármol fino. No apoyar los codos.',
 'luna|La toma de las estufas|n|oDojiO|Las estufas se rebelaron. Pedían leña seca.',
 'luna|La montaña dormida|n|oOtjm|Roncaba despacito, para no hacer avalancha.'],
/* 32 Campos de Hielo */[
 'nieve|El primer resbalón|h|oojxo|El hielo resbala. Lo comprobaron los cuatro. Tres veces.',
 'nieve|La guerra de nieve|h|oHojPo|Regla única: no vale con piedra adentro.',
 'rio|El río congelado|h|oxojko|El río se detuvo a mirar la pelea.',
 'nieve|El iglú del mamutcito|h|oiojom|Pase, pero cierre la puerta. No hay puerta.',
 'cueva|La grieta azul|n|otoDjo|Un azul tan bonito que daba frío.',
 'nieve|La ventisca|v|oOxjm|No se veía nada. Fernando igual lo cuenta con detalle.'],
/* 33 El Castillo de Hielo */[
 'nieve|El foso congelado|h|oojxo|El foso ahora es pista de patinaje. Entrada: un diente.',
 'hielo|El salón de los candelabros|h|otojPo|Todo de hielo. También la sopa.',
 'hielo|La fábrica de helados|h|oiojHo|Los pusieron a probar. Se quejaron cero.',
 'cueva|La mazmorra helada|n|okojjm|A los prisioneros se les congeló la risa. Hay que soplarla.',
 'hielo|El puente de cristal|v|oxoDjO|No miren abajo. Ya miraron.',
 'hielo|El trono del Mamut|h|ooj|El rey los recibió con frialdad.'],
/* 34 Asalto al Castillo Fome */[
 'fomenoche|El pueblo sin color|b|ootjo|Aquí hasta el semáforo era gris.',
 'fomenoche|El desfile de los bostezos|n|oHojxo|Marchaban a un paso. Uno cada diez minutos.',
 'huesos|Las afueras fomes|l|okojtm|Un letrero decía «letrero».',
 'fomenoche|El jardín de plástico|t|oDojPO|Regaban flores falsas. Con agua falsa.',
 'fome|La galería del Pintor|d|oxojio|Cuadro uno: gris. Cuadro dos: gris con marco.',
 'fomenoche|El Pintor Fome|n|ooj|Pinta tan mal que los cuadros se escapan.'],
/* 35 El Castillo Fome por Dentro */[
 'fome|La sala de espera|d|ootjo|Tomen número. Van en el 4. Tienen el 9.800.',
 'fome|Las oficinas del Brujo|b|okojHo|Trámite para reírse: tres meses hábiles.',
 'fome|La biblioteca de cuentos cortos|n|oxojim|Todos decían «Había una vez… y fin».',
 'cueva|Las celdas de los cuentacuentos|n|oDjtjO|Encerró a todos los que contaban mejor que él.',
 'fome|El museo de los brazos largos|t|oPojxo|El museo más triste del Brujo. No dejen huellas.',
 'fome|La puerta doble|n|oo|Dos jefes por el precio de uno.'],
/* 36 La Batalla Final */[
 'fomenoche|El último recreo|t|oojPo|Respiren. Coman algo. Yo los espero. No me queda otra.',
 'fome|Todos contra todos|n|oOHjo|Vinieron todos los enemigos. Hasta el de la portería.',
 'fome|Los recuerdos grises|b|otjtmo|El Brujo borró los colores. Pero dejó uno olvidado.',
 'fomenoche|La marcha de los libres|a|oDojjO|Los aldeanos volvieron. Esta vez, a ayudar.',
 'fome|El cuento más fome|n|o|Había una vez un dino que no podía abrazar a nadie.'],
];
/* minijefes: nombre y especie, por mundo */
const MINIS=[null,
 [['Don Cobranza','raptor'],['Chuma el Porfiado','bruto'],['Raptorcio','arquero'],['La Jefa Tere','raptor']],
 [['El Manos Largas','ladron'],['Tronco Pérez','bruto'],['Compi Grande','compi'],['Flecha Chueca','arquero']],
 [['Milodón Machuca','milodon'],['Pterito Papá','fosil'],['Lana Brava','milodon']],
 [['El Tío del Trencito','invitado'],['Reina de la Colmena','apicultor'],['Hueso Santo','fosil'],['El Padrino','bruto']],
 [['Roca Rabiosa','lavita'],['Don Sindicato','obrero'],['Bigote Fino','esgrima'],['Turno de Noche','bruto']],
 [['Pata de Palo Santo','pirata'],['Sombra Silenciosa','ninja'],['Duna Brava','nortino'],['Guardia Dorado Jefe','guardia']],
 [['Lengua Doble','culebra'],['Barro Bravo','bruto'],['Escama Vieja','culebra']],
 [['Tiraje Forzado','estufa'],['Don Friolera','esquimal'],['Avalancha Soto','bruto']],
 [['Bostezo Mayor','cultista'],['Timbre y Firma','esgrima'],['Gris Marengo','cultista'],['Formulario Eterno','bruto']]];
/* aldeanos: nombres, qué dicen al salir y cómo son */
const ALD_N=['Doña Pepa','Don Lucho','Pancha','La Tita','Chela','Tito','La Yoli','Don Nano','Juanita','El Rucio','Carmencha','Beto','Doña Rosa','Lalo','La Coni','Pepe Grillo','Ñico','Mechita','Don Segundo','Tencha','El Flaco','Maruja','Cachito','La Nena','Don Eleuterio','Sonia','Quique','La Lela'];
const ALD_G=['¡Gracias, cabros!','¡Llevaba tres cuentos ahí adentro!','¡Aire! ¡Y sopaipillas!','¡Volvió mi color favorito!','¡Me debía la jaula dos meses de arriendo!','¡Un abrazo! Yo sí alcanzo','¡Le voy a contar a mi mamá!','¡Al fin me río de nuevo!','¡Tomen, lo tejí en la jaula!','¡Que viva la risa!','¿Ya es lunes? ¿No? ¡Mejor!','¡Los invito a tomar once!'];
const ALD_J=['¡Auxilio!','¡Por aquí, por aquí!','¡Sáquenme, que hierve la tetera!','Me encerraron por reírme…','¡Está fome acá adentro!','¡Rápido, que me aburro!'];
const VIVA=['¡Eso!','¡Dale, dale!','¡Pégale por mí!','¡Qué patada!','¡Ídolo!','¡Olé!','¡Otra, otra!'],SUSTO=['¡Ay, no!','¡Cuidado!','¡Uy, eso dolió!','¡Arriba, arriba!','¡No mires, Tito!'],MIEDO=['¡Detrás de ti!','¡Vienen más!','Yo miro desde acá nomás','¡Son hartos!'];
/* gemas del sabio, una por mundo terminado */
const GEMA_AT=[4,9,11,17,20,26,30,33,35];
const GEMAS=[['Gema de la Risa','#ffd24a','Tu voltereta golpea y levanta enemigos'],['Gema del Río','#5ad0ff','Doble voltereta en el aire'],['Gema del Viento','#e8fbff','Al correr y golpear sueltas un remolino'],['Gema de la Valentía','#ff7a5a','Un escudo a tiempo suelta una onda gigante'],['Gema del Volcán','#ff9a3a','Cada 12 golpes seguidos, una explosión'],['Gema de la Duna','#ffd98a','Mantén Salto en el aire para planear'],['Gema del Cariño','#ff9ac8','El humor se llena más rápido y los aldeanos te curan'],['Gema del Hielo','#bfeeff','Caer con golpe Fuerte congela'],['Gema de los Cuentos','#d8a0ff','El humor se llena mucho más rápido']];
const gemas=()=>{const p=top0('pr');return GEMA_AT.filter(n=>p>=n).length};
