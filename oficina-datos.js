/* =========================================================
   FICHAS DA OFICINA (portada nova, oficina.html)
   As apps, enderezos, iconas e rankings seguen saíndo de APPS (index.html).
   Aquí só vai o que a oficina precisa de máis, polo nome da app:
     d: departamentos (o primeiro é o principal)   f: frase, sempre "fai algo"
     q: con quen (o que se le)                      s:1 pódese xogar só/a   g:1 pódese xogar en grupo
     t: canto dura unha vez, en minutos aproximados (0 = non aplica)
     e: que fai falta ("tele" ou "mobiles")         k: palabras para o buscador
   ========================================================= */
const DEPARTAMENTOS = [
  { id:"urxencias", nome:"Urxencias",         claro:"Un minuto e listo",      di:"Para cando non hai tempo. Partidas curtas dende o primeiro toque." },
  { id:"diarios",   nome:"Asuntos Diarios",   claro:"O reto de hoxe",         di:"Un encargo novo cada día, igual para todo o mundo." },
  { id:"longa",     nome:"Longa Permanencia", claro:"Con calma",              di:"Para quen sabe que vai tardar. Historias, carreiras e niveis." },
  { id:"convivencia", nome:"Convivencia",     claro:"Para xogar con xente",   di:"Na mesa, na tele ou cada quen dende a súa casa." },
  { id:"culturais", nome:"Asuntos Culturais", claro:"Música e escena",        di:"Ópera, oído, harmonía e instrumentos." },
  { id:"tecnica",   nome:"Oficina Técnica",   claro:"Ferramentas",            di:"Isto non son xogos: serven para algo." },
  { id:"arquivo",   nome:"Arquivo",           claro:"Tempada pasada",         di:"Expedientes pechados e cousas sen uso. Pódense consultar." },
  { id:"indice",    nome:"Índice xeral",      claro:"Todas, da A ao Z",       di:"Todo o que temos. Tamén podes ordenalo polo máis usado ou polo mellor valorado." }
];
const FICHAS = {
  "A chave":{d:["urxencias"],f:"Tira discos e derruba a chave",q:"1 ou máis",s:1,g:1,t:3,k:"tradicional galego punteria lanzar chave"},
  "Semaforitos":{d:["longa","diarios"],f:"Manda nos semáforos e que ninguén se pique",q:"Só ti",s:1,t:3,k:"trafico semaforo coches cidade cruce ambulancia policia niveis pixel"},
  "Axente KK":{d:["urxencias"],f:"Multa a quen non recolle as cacas",q:"Só ti",s:1,t:5,k:"policia can multa caca noite"},
  "En bólas!":{d:["urxencias","diarios"],f:"Bota a rolar a túa canica",q:"Só ti",s:1,t:2,k:"carreira canicas velocidade apostas"},
  "Epostracismo":{d:["urxencias","diarios"],f:"Fai botar pedras na auga",q:"Só ti",s:1,t:2,k:"pedra rio patitos lanzar natureza"},
  "Ese bicho son eu":{d:["urxencias"],f:"Descobre que bicho es",q:"Só ti",s:1,t:3,k:"test personalidade animal preguntas insecto"},
  "Larpeiras":{d:["urxencias","longa"],f:"Dálles de comer ás formigas",q:"Só ti",s:1,t:3,k:"puzzle formiga comida cores niveis quebracabezas"},
  "Penaltito":{d:["urxencias","diarios"],f:"Tira e para penaltis",q:"1 ou 2",s:1,g:1,t:2,k:"futbol gol porteiro deporte"},
  "Pipas!":{d:["urxencias","diarios"],f:"Come pipas a contrarreloxo",q:"1 ou máis",s:1,g:1,t:2,k:"pipas comer velocidade bolsa"},
  "Queixo Rodante":{d:["urxencias","diarios"],f:"Corre costa abaixo tras un queixo",q:"1 a 6",s:1,g:1,t:2,k:"carreira queixo outeiro caer"},
  "Refrankenstein":{d:["urxencias"],f:"Mestura refráns ata que non teñan sentido",q:"Só ti",s:1,t:1,k:"refran humor frases dicir"},
  "Terna":{d:["urxencias","convivencia"],f:"Atopa tres cartas que casen",q:"1 ou máis",s:1,g:1,t:5,k:"cartas set loxica reflexos vista"},
  "Chuletaria":{d:["urxencias","longa"],f:"Copia no exame sen que te vexan",q:"Só ti",s:1,t:5,k:"exame estudar preguntas escola instituto eso bacharelato profe"},

  "Calcetín":{d:["diarios"],f:"Busca o calcetín entre as estrelas",q:"Só ti",s:1,t:3,k:"ceo constelacions estrelas astronomia buscar"},
  "Concellos":{d:["diarios"],f:"Sitúa os 313 concellos no mapa",q:"1 a 4",s:1,g:1,t:5,k:"galicia mapa xeografia vacas concello"},
  "Dicotomías":{d:["diarios"],f:"Elixe bando no dilema de hoxe",q:"Só ti",s:1,t:1,k:"votar dilema opinion preguntas pelexa"},
  "División Imposible":{d:["diarios"],f:"Reparte as racións sen que ninguén proteste",q:"Só ti",s:1,t:3,k:"comida cortar restaurante amigos racions"},
  "Imperdible":{d:["diarios"],f:"Atopa o imperdible perdido polo mundo",q:"Só ti",s:1,t:3,k:"mapa mundo xeografia frio quente buscar viaxe"},
  "Matamiolos":{d:["diarios","longa"],f:"Descobre quen foi",q:"Só ti",s:1,t:10,k:"loxica crime detective misterio pensar"},
  "Rucurrú!":{d:["diarios","longa"],f:"Sé unha pomba e caga na praza",q:"Só ti",s:1,t:3,k:"pomba cagar migas cidade aves"},
  "ToupaFC":{d:["diarios","convivencia"],f:"Gaña o partido dende debaixo do céspede",q:"1 ou 2",s:1,g:1,t:4,k:"futbol toupa gol deporte topo"},

  "50 cuentos":{d:["longa"],f:"Sobrevive aos contos de sempre",q:"1 a 4",s:1,g:1,t:15,k:"contos terror medo carapuchiña lobo grimm accion"},
  "Avión de papel":{d:["longa","diarios"],f:"Dobra, lanza e chega ao campionato",q:"Só ti",s:1,t:10,k:"avion papel voar tenda torneo"},
  "Caldeiro":{d:["longa"],f:"Cura a clientela con pocións",q:"Só ti",s:1,t:10,k:"bruxa pocion receitas maxia herbas"},
  "Especula":{d:["longa"],f:"Faite rico coa vivenda ou chega a fin de mes",q:"Só ti",s:1,t:15,k:"vivenda aluguer diñeiro pisos satira economia"},
  "Kartografa":{d:["longa","diarios","convivencia"],f:"Corre en karts polas túas rúas",q:"1 ou máis",s:1,g:1,t:5,k:"coches carreira mapa karts rua patinete"},
  "Laberintoff":{d:["longa","diarios","convivencia"],f:"Sae do labirinto sen deixar de alumear",q:"1 ou máis",s:1,g:1,t:10,k:"medo estatuas lanterna labirinto escuridade"},
  "Mandato":{d:["longa"],f:"Decide e aguanta no poder",q:"Só ti",s:1,t:10,k:"politica cartas goberno eleccions historia"},
  "Marcotráfico":{d:["longa","convivencia"],f:"Move os marcos das leiras de noite",q:"1 ou máis",s:1,g:1,t:10,k:"aldea leira veciños rural sixilo"},
  "Mito Mito Gorgorito":{d:["longa","diarios"],f:"Vive vinte lendas da mitoloxía",q:"1 ou 2",s:1,g:1,t:10,k:"mitoloxia grecia heroes deuses pixel"},
  "Sinapse":{d:["longa"],f:"Leva o impulso do dedo ao músculo",q:"Só ti",s:1,t:5,k:"cerebro neurona ciencia nervio bioloxia corpo"},

  "Baralla":{d:["convivencia"],f:"Bota un mus, un tute ou unha brisca",q:"1 ou máis",s:1,g:1,t:15,k:"cartas mus tute brisca escoba chinchon baralla española"},
  "Barullo":{d:["convivencia"],f:"Xuntade os móbiles na mesa e armade barullo",q:"Ata 20",g:1,t:10,e:"mobiles",k:"festa amigos cea rapido minixogos"},
  "Cadáver exquisito":{d:["convivencia"],f:"Debuxa un anaco sen ver o resto",q:"En grupo",s:1,g:1,t:10,k:"debuxar arte colectivo pintar debuxo"},
  "Chamuscón":{d:["convivencia"],f:"Queima aldeas en equipo",q:"1 a 6",s:1,g:1,t:20,k:"dragon mesa cooperativo aldea lume"},
  "Converxencia":{d:["convivencia"],f:"Dicide palabras ata dicir a mesma",q:"2, por quendas",s:1,g:1,t:1,k:"palabras coincidir parella adiviñar"},
  "Cubiletes":{d:["convivencia"],f:"Axita o móbil e mente cos dados",q:"1 a 8",s:1,g:1,t:10,k:"dados mentireiro bar mesa azar cubilete"},
  "De quen vés sendo":{d:["convivencia"],f:"Poñede a tele e descubrídevos",q:"3 a 12",g:1,t:20,e:"tele",k:"festa familia preguntas coñecerse amigos television"},
  "Ferralla":{d:["convivencia","diarios"],f:"Monta un robot e esnaquiza os outros",q:"1 a 4",s:1,g:1,t:5,k:"robots loita combate torneo"},
  "Futbolas":{d:["convivencia","diarios"],f:"Bota un futbolín de bar",q:"1 a 4",s:1,g:1,t:5,k:"futbolin futbol gol bar"},
  "Gachapaint":{d:["convivencia"],f:"Saca un agasallo debuxado pola xente",q:"En comunidade",s:1,g:1,t:2,k:"debuxar coleccion gachapon regalo pintar"},
  "Red Flags":{d:["convivencia"],f:"Énchelle o taboleiro de trampas a alguén",q:"1 ou 2",s:1,g:1,t:10,k:"buscaminas minas bandeiras trampas"},
  "Roles Ocultos":{d:["convivencia"],f:"Mente ben e descobre quen mente",q:"En grupo",g:1,t:30,k:"lobo asasino mentir avalon festa roles"},
  "Tazos":{d:["convivencia"],f:"Debuxa, lanza e gaña tazos",q:"1 ou 2",s:1,g:1,t:5,k:"coleccion recreo patio debuxar noventa"},
  "Trangalladas":{d:["convivencia"],f:"Poñede a tele e facede o parvo",q:"2 a 16",g:1,t:15,e:"tele",k:"festa minixogos television amigos familia"},
  "Xadrez":{d:["convivencia"],f:"Alíate e traizoa nun xadrez de catro",q:"1 a 4",s:1,g:1,t:30,k:"xadrez schonberg taboleiro estratexia coalicions"},
  "Achanta":{d:["convivencia","longa"],f:"Conquista o mapa antes que o resto",q:"1 a 6",s:1,g:1,t:20,k:"risk conquista mapa mundo guerra taboleiro estratexia imperio galicia pixel"},
  "Foi o mordomo":{d:["convivencia"],f:"Descubride quen foi, onde e con que",q:"4 a 20",g:1,t:40,e:"tele",k:"misterio crime asasino cluedo deducion festa amigos casa rol mobiles contaxio sabotaxe supervivencia"},
  "Minigolfo":{d:["diarios","convivencia"],f:"Mete a bóla antes de que fuxa o burato",q:"1 a 4",s:1,g:1,t:15,k:"golf minigolf burato bola pixel putt reto diario ranking estratexia"},
  "Xaque á meta":{d:["convivencia","diarios"],f:"Corre coas pezas do xadrez",q:"1 ou máis",s:1,g:1,t:10,k:"xadrez carreira taboleiro circuito"},

  "Chis!":{d:["culturais","diarios","convivencia"],f:"Come caramelos no concerto sen facer ruído",q:"1 ou máis",s:1,g:1,t:5,k:"concerto orquestra musica sixilo auditorio"},
  "Gymstrument":{d:["culturais"],f:"Colle o teu instrumento e adestra",q:"1 ou máis",s:1,g:1,t:10,k:"instrumento trompeta lectura partitura practicar musica"},
  "Colocacions":{d:["tecnica","culturais"],f:"Coloca o coro ou a orquestra no escenario",q:"",s:1,t:0,k:"coro orquestra banda escenario gradas colocacion plano divisi atril musica director"},
  "Harmonicreques":{d:["culturais"],f:"Practica harmonía xogando",q:"Só ti",s:1,t:5,k:"harmonia acordes musica conservatorio estudar"},
  "In bocca al lupo":{d:["culturais","longa"],f:"Sobrevive a unha función de Tosca",q:"Só ti",s:1,t:20,k:"opera tosca puccini teatro escena cantar"},
  "Invasons":{d:["culturais","diarios"],f:"Defende a casa a base de oído",q:"Só ti",s:1,t:5,k:"oido notas intervalos acordes musica zombis"},
  "Musifraga":{d:["culturais","longa"],f:"Devólvelle a canción a unha fraga muda",q:"Só ti",s:1,t:15,k:"musica ritmo melodia harmonia intervalos animais aventura historia"},
  "Oído Fino":{d:["culturais"],f:"Adestra o oído con ditados",q:"Só ti",s:1,t:10,k:"ditado musical oido linguaxe musica clase"},
  "Opera Time":{d:["culturais","convivencia"],f:"Ordena as óperas polo ano de estrea",q:"1 a 8",s:1,g:1,t:10,k:"opera cartas historia anos musica"},
  "SATB":{d:["culturais","convivencia"],f:"Monta un coro e que non desafine",q:"1 ou máis",s:1,g:1,t:20,k:"coro cartas soprano contralto tenor baixo musica"},
  "¡Prevenidas!":{d:["culturais","tecnica"],f:"Leva a rexiduría dunha ópera",q:"En equipo",s:1,g:1,t:0,k:"opera teatro rexiduria chamadas escena regidora"},

  "Acordarche":{d:["tecnica","culturais"],f:"Pon unha base e improvisa",q:"",s:1,t:0,k:"acordes jazz base improvisar musica acompañamento"},
  "Escaleta":{d:["tecnica"],f:"Leva a escaleta e os tempos do show",q:"",s:1,t:0,k:"teatro impro cronometro show orde"},
  "Forxa":{d:["tecnica"],f:"Deseña o teu propio xogo de mesa",q:"",s:1,t:0,k:"deseño cartas mesa imprimir crear"},
  "Goboteca":{d:["tecnica"],f:"Proxecta gobos e luces no show",q:"",s:1,t:0,k:"luz proxector teatro escena impro"},
  "ImproApp":{d:["tecnica"],f:"Saca ideas para improvisar en escena",q:"",s:1,g:1,t:0,k:"teatro impro improvisacion escena estimulos"},
  "Libro de heroes":{d:["tecnica"],f:"Crea a túa folla de D&D",q:"",s:1,g:1,t:0,k:"rol dungeons dragons personaxe dados folla"},
  "O meu caos":{d:["tecnica"],f:"Pon orde nas túas rutinas",q:"",s:1,g:1,t:0,k:"rutinas tarefas habitos lista casa"},
  "Particol":{d:["tecnica","culturais"],f:"Escribe partituras a varias mans",q:"",s:1,g:1,t:0,k:"partitura musica editor notas compoñer"},
  "Pedeefe":{d:["tecnica"],f:"Une, separa e ordena PDF",q:"",s:1,t:0,k:"pdf documento unir separar xirar papel"},
  "Dedal":{d:["tecnica"],f:"Imprime patróns de costura á túa medida",q:"",s:1,t:0,k:"costura patron coser roupa vestido camiseta bolso coxin tea imprimir pdf"},
  "Que tipo!":{d:["tecnica"],f:"Crea a túa propia tipografía",q:"",s:1,t:0,k:"letra fonte tipografia deseño"},
  "Rastral":{d:["tecnica","culturais"],f:"Imprime papel pautado á túa medida",q:"",s:1,t:0,k:"pentagrama papel musica imprimir pdf"},
  "Son do show":{d:["tecnica"],f:"Lanza música e sons no show",q:"",s:1,t:0,k:"botoneira musica efectos teatro impro son"},
  "Ton e son":{d:["tecnica","culturais"],f:"Afina e non perdas o compás",q:"",s:1,t:0,k:"metronomo afinador musica instrumento tempo"},
  "Toxo":{d:["tecnica","culturais"],f:"Fabrica sons e bucles",q:"",s:1,t:0,k:"sintetizador bucle looper musica teclado electronica"},
  "Xogun":{d:["tecnica"],f:"Garda e comparte a túa ludoteca",q:"",s:1,g:1,t:0,k:"xogos mesa coleccion lista amigos"},

  "Badaladas":{d:["arquivo"],f:"Adestra coas uvas e brinda",q:"En comunidade",s:1,g:1,t:5,k:"nadal fin de ano uvas badaladas proposito"},
  "Mirra":{d:["arquivo"],f:"Acumula mirra",q:"Só ti",s:1,t:1,k:"reis nada inutil"},
  "Turbozorra":{d:["arquivo"],f:"Bate a marca mundial de trineo",q:"Só ti",s:1,t:15,k:"trineo neve carreira nadal"}
};
