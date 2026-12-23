/* =====================================================================
   NEON LEGENDS — motor de juego
   RPG de colección · gacha · batallas automáticas · 5 mundos · Samil
   ===================================================================== */
(() => {
  'use strict';

  const ART = window.NeonArt;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
  const fmt = (n) => Math.round(n).toLocaleString('es-ES');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  /* ================================ DATOS ================================ */
  const RARITY_ORDER = { R: 0, SR: 1, SSR: 2, UR: 3, DIVINO: 4 };
  const RARITY_LABEL = { R: 'R', SR: 'SR', SSR: 'SSR', UR: 'UR', DIVINO: 'DIVINO' };
  const ELEMENT_COLOR = {
    Fuego: '#ff9a4d', Viento: '#8ef0b7', Vacío: '#b28aff', Agua: '#62d9f0',
    Acero: '#b4c7dc', Trueno: '#ffe36b', Mente: '#ff86c8', Hielo: '#8cecff',
    Luz: '#ffe08a', Tierra: '#f0a47c'
  };

  const HEROES = [
    {
      id: 'goku', name: 'Goku', title: 'Guerrero del Espíritu', series: 'Dragon Ball', rarity: 'SSR', element: 'Fuego',
      stars: 7, base: { hp: 920, atk: 98, def: 82 }, skill: { name: 'Kamehameha', desc: 'Onda de energía concentrada que arrasa al objetivo.' },
      ult: { name: 'Súper Kamehameha', desc: 'Libera todo su ki en un haz dorado devastador.' },
      lore: 'Criado en la Tierra, entrena sin descanso para superar sus propios límites. Su energía se vuelve llama cuando protege a sus amigos.',
      quote: '¡Vamos a superar nuestros límites!'
    },
    {
      id: 'naruto', name: 'Naruto Uzumaki', title: 'Remolino de Konoha', series: 'Naruto', rarity: 'SSR', element: 'Viento',
      stars: 7, base: { hp: 880, atk: 94, def: 78 }, skill: { name: 'Rasengan', desc: 'Esfera de chakra giratoria que perfora la defensa enemiga.' },
      ult: { name: 'Rasenshuriken', desc: 'Shuriken de viento que corta cada célula del enemigo.' },
      lore: 'Un ninja que nunca rompe su palabra. Su voluntad inquebrantable convierte el viento en un arma imparable.',
      quote: '¡Jamás romperé mi palabra!'
    },
    {
      id: 'gojo', name: 'Satoru Gojo', title: 'El Más Fuerte', series: 'Jujutsu Kaisen', rarity: 'SSR', element: 'Vacío',
      stars: 7, base: { hp: 840, atk: 106, def: 90 }, skill: { name: 'Vacío Azul', desc: 'Atrae y comprime todo lo que rodea al objetivo.' },
      ult: { name: 'Expansión de Dominio', desc: 'Ilimitado: el enemigo queda atrapado en un infinito de información.' },
      lore: 'Hechicero de grado especial. Su sonrisa oculta la técnica más temida de su era.',
      quote: 'No hay nadie más fuerte que yo.'
    },
    {
      id: 'tanjiro', name: 'Tanjiro Kamado', title: 'Cazador de Demonios', series: 'Demon Slayer', rarity: 'SR', element: 'Agua',
      stars: 6, base: { hp: 900, atk: 88, def: 84 }, skill: { name: 'Danza del Agua', desc: 'Corte fluido que sigue el ritmo del enemigo.' },
      ult: { name: 'Sol Ardiente', desc: 'Respiración del Sol: un tajo incandescente que purifica la oscuridad.' },
      lore: 'Su corazón bondadoso no conoce la rendición. La marca de su frente despierta cuando protege a Nezuko.',
      quote: 'La respiración del agua guiará mi espada.'
    },
    {
      id: 'levi', name: 'Levi Ackerman', title: 'Capitán de la Humanidad', series: 'Attack on Titan', rarity: 'SSR', element: 'Acero',
      stars: 6, base: { hp: 800, atk: 102, def: 72 }, skill: { name: 'Tormenta de Cuchillas', desc: 'Gira a velocidad imposible con sus hojas gemelas.' },
      ult: { name: 'Juicio Alado', desc: 'Un tajo perfecto desde el aire, tan limpio que apenas se ve.' },
      lore: 'El soldado más fuerte de la humanidad. Detrás de su frialdad hay una lealtad absoluta a sus compañeros.',
      quote: 'No importa cuántas veces caigas. Levántate.'
    },
    {
      id: 'luffy', name: 'Monkey D. Luffy', title: 'Futuro Rey de los Piratas', series: 'One Piece', rarity: 'UR', element: 'Trueno',
      stars: 7, base: { hp: 970, atk: 110, def: 86 }, skill: { name: 'Gear Second', desc: 'Acelera su sangre y multiplica la fuerza de sus golpes.' },
      ult: { name: 'Bajada del Emperador', desc: 'Un puñetazo cargado de haki que parte el cielo.' },
      lore: 'Flexible como el caucho, libre como el mar. Su sombrero de paja es la promesa de una aventura eterna.',
      quote: '¡Voy a ser el rey de los piratas!'
    },
    {
      id: 'anya', name: 'Anya Forger', title: 'La Pequeña Esper', series: 'Spy × Family', rarity: 'R', element: 'Mente',
      stars: 5, base: { hp: 720, atk: 66, def: 66 }, skill: { name: 'Lectura Mental', desc: 'Anticipa el siguiente movimiento del rival.' },
      ult: { name: 'Destello de Estrella', desc: 'Su determinación de salvar a su familia desata una luz inesperada.' },
      lore: 'Una niña con el poder de leer mentes. Le encantan los cacahuetes y los dibujos animados de espías.',
      quote: 'Waku waku... puedo leer tus pensamientos.'
    },
    {
      id: 'zero', name: 'Zero Kira', title: 'Emperador del Vacío', series: 'Neon Legends', rarity: 'UR', element: 'Vacío',
      stars: 7, base: { hp: 990, atk: 116, def: 92 }, skill: { name: 'Filo del Vacío', desc: 'Corta el espacio mismo con una hoja de luz negra.' },
      ult: { name: 'Nova Inversa', desc: 'Colapsa una estrella invertida sobre el campo de batalla.' },
      lore: 'Héroe original de Neon Legends. Nació en el borde de una grieta y camina entre estrellas muertas.',
      quote: 'El vacío no perdona. La nova tampoco.'
    },
    {
      id: 'yuki', name: 'Yuki Nova', title: 'Princesa de la Aurora', series: 'Neon Legends', rarity: 'SSR', element: 'Hielo',
      stars: 6, base: { hp: 910, atk: 96, def: 88 }, skill: { name: 'Aurora Fría', desc: 'Un manto polar que ralentiza y hiere al objetivo.' },
      ult: { name: 'Ventisca Eterna', desc: 'Congela el tiempo en una tormenta de cristales de hielo.' },
      lore: 'Guardiana original del cielo austral. Su bastón dibuja auroras que nunca se apagan.',
      quote: 'La aurora también puede congelar el miedo.'
    },
    {
      id: 'mikasa', name: 'Mikasa Ackerman', title: 'Ala de Acero', series: 'Attack on Titan', rarity: 'SSR', element: 'Acero',
      stars: 6, base: { hp: 860, atk: 100, def: 80 }, skill: { name: 'Danza de Cuchillas', desc: 'Cortes cruzados imposibles de seguir con la vista.' },
      ult: { name: 'Ala de Acero', desc: 'Se lanza en picado envuelta en su bufanda roja.' },
      lore: 'Su instinto de combate es tan afilado como sus hojas. El mundo es cruel, pero ella sigue luchando.',
      quote: 'Este mundo es cruel, pero también hermoso.'
    },
    {
      id: 'killua', name: 'Killua Zoldyck', title: 'Relámpago Fugaz', series: 'Hunter × Hunter', rarity: 'SSR', element: 'Trueno',
      stars: 6, base: { hp: 840, atk: 104, def: 74 }, skill: { name: 'Yo-Yo Relámpago', desc: 'Lanza sus yo-yos cargados con electricidad.' },
      ult: { name: 'Dios del Trueno', desc: 'Su cuerpo se convierte en pura corriente y golpea antes de que puedas verlo.' },
      lore: 'Exasesino de una familia temida. Ahora elige sus propias batallas y a sus propios amigos.',
      quote: 'La velocidad es mi territorio.'
    },
    {
      id: 'sakura', name: 'Sakura Haruno', title: 'Flor de Primavera', series: 'Naruto', rarity: 'SR', element: 'Tierra',
      stars: 5, base: { hp: 860, atk: 84, def: 80 }, skill: { name: 'Puño de Flor', desc: 'Un golpe concentrado que fractura el suelo.' },
      ult: { name: 'Fuerza de las Cien Flores', desc: 'Libera su sello y despierta una fuerza sobrehumana.' },
      lore: 'Kunoichi de voluntad férrea y corazón médico. Su fuerza puede partir montañas.',
      quote: 'Mi fuerza no necesita presentación.'
    },
    {
      id: 'nezuko', name: 'Nezuko Kamado', title: 'Llama Silenciosa', series: 'Demon Slayer', rarity: 'SR', element: 'Fuego',
      stars: 5, base: { hp: 900, atk: 88, def: 82 }, skill: { name: 'Patada Ardiente', desc: 'Una patada envuelta en llamas rosadas.' },
      ult: { name: 'Llamas de Sangre', desc: 'Su Sangre Demoníaca Explosiva consume todo lo que la amenaza.' },
      lore: 'La hermana de Tanjiro. Aunque ya no es humana, protege a los suyos con un cariño inmenso.',
      quote: 'Mmm... mmm!'
    },
    {
      id: 'astraea', name: 'Astraea', title: 'Emperatriz del Alba', series: 'Neon Legends', rarity: 'UR', element: 'Luz',
      stars: 7, base: { hp: 1020, atk: 118, def: 96 }, skill: { name: 'Edicto Solar', desc: 'Un sello dorado paraliza al objetivo entre columnas de luz.' },
      ult: { name: 'Corona del Amanecer', desc: 'Su armadura se enciende y el cielo entero se vuelve un juicio de sol.' },
      lore: 'Soberana original de Neon Legends. Su corona fue forjada con el primer amanecer del reino y su capa guarda el color de la noche que venció.',
      quote: 'Mi reino despierta con el primer rayo de sol.'
    },
    {
      id: 'ichigo', name: 'Ichigo', title: 'Segador de Almas', series: 'Bleach', rarity: 'UR', element: 'Vacío',
      stars: 7, base: { hp: 1030, atk: 122, def: 90 }, skill: { name: 'Onda Carmesí', desc: 'Concentra su energía espiritual y lanza un tajo creciente imparable.' },
      ult: { name: 'Corte del Vacío', desc: 'Su espada gigante parte el aire en dos y deja una grieta negra sobre el campo.' },
      lore: 'Un joven que heredó el poder de un segador. Su espada es demasiado grande para su cuerpo, pero nunca demasiado pesada para su voluntad.',
      quote: 'Si el destino me da una espada, la usaré para proteger a los míos.'
    },
    {
      id: 'erza', name: 'Erza', title: 'Reina de las Cien Armas', series: 'Fairy Tail', rarity: 'UR', element: 'Acero',
      stars: 7, base: { hp: 1010, atk: 116, def: 100 }, skill: { name: 'Armadura Escarlata', desc: 'Cambia de equipo al instante y desata un corte cruzado con su espada.' },
      ult: { name: 'Cien Espadas', desc: 'Invoca un arsenal completo que cae en abanico sobre todos sus enemigos.' },
      lore: 'La reina de las hadas. Detrás de su severidad hay una guerrera que ha llorado y se ha levantado tantas veces como ha luchado.',
      quote: 'Ninguno de mis compañeros caerá mientras yo empuñe esta hoja.'
    },
    {
      id: 'kitsune', name: 'Kitsune', title: 'Zorro de Nueve Colas', series: 'Neon Legends', rarity: 'UR', element: 'Fuego',
      stars: 7, base: { hp: 980, atk: 120, def: 88 }, skill: { name: 'Danza de Fuegos', desc: 'Sus abanicos dibujan llamas rosadas que persiguen al objetivo.' },
      ult: { name: 'Nueve Colas Solares', desc: 'Nueve lenguas de fuego sagrado rodean al enemigo y cierran el círculo.' },
      lore: 'Espíritu original del bosque neón. Cada cola representa una promesa antigua y cada llama, un recuerdo que se niega a apagarse.',
      quote: 'Nueve colas, nueve deseos: ninguno se rinde.'
    },
    {
      id: 'zoro', name: 'Zoro', title: 'Cazador de Piratas', series: 'One Piece', rarity: 'SSR', element: 'Acero',
      stars: 6, base: { hp: 900, atk: 104, def: 84 }, skill: { name: 'Onigiri', desc: 'Cruza los filos en diagonal para cortar y contraatacar.' },
      ult: { name: 'Tres Mil Mundos', desc: 'Un triple corte fantasma que ni siquiera el viento alcanza a seguir.' },
      lore: 'Espadachín de tres espadas y una convicción de hierro. Perderse en el mapa no le importa: siempre encuentra el camino hacia su sueño.',
      quote: 'Mi orgullo como espadachín no acepta derrotas.'
    },
    {
      id: 'sanji', name: 'Sanji', title: 'Pierna Negra', series: 'One Piece', rarity: 'SSR', element: 'Fuego',
      stars: 6, base: { hp: 860, atk: 100, def: 78 }, skill: { name: 'Patada Ígnea', desc: 'Gira sobre sí mismo y lanza una pierna envuelta en fuego.' },
      ult: { name: 'Asfixia Ardiente', desc: 'Una lluvia de patadas a velocidad imposible que quema hasta el aire.' },
      lore: 'Cocinero del barco y caballero de chaqueta negra. Jamás patea a una dama y jamás perdona a quien maltrata a un cocinero.',
      quote: 'Un golpe bien servido no necesita cubiertos.'
    },
    {
      id: 'hinata', name: 'Hinata', title: 'Princesa Byakugan', series: 'Naruto', rarity: 'SSR', element: 'Luz',
      stars: 6, base: { hp: 850, atk: 94, def: 82 }, skill: { name: 'Ocho Trigramas', desc: 'Cierra los puntos de chakra del enemigo con toques precisos.' },
      ult: { name: 'León de Chakra', desc: 'Un doble golpe luminoso que toma la forma de un león protector.' },
      lore: 'Heredera de un clan noble que convirtió su timidez en una fuerza serena. Sus ojos lo ven todo, incluso lo que el orgullo intenta ocultar.',
      quote: 'No lucho para ganar: lucho para no perder a nadie.'
    },
    {
      id: 'inosuke', name: 'Inosuke', title: 'Rey de la Montaña', series: 'Demon Slayer', rarity: 'SSR', element: 'Viento',
      stars: 6, base: { hp: 900, atk: 102, def: 80 }, skill: { name: 'Colmillo Bifurcado', desc: 'Carga con sus dos sables dentados y desgarra la guardia rival.' },
      ult: { name: 'Instinto Salvaje', desc: 'Sus sentidos se agudizan y ataca antes de que el enemigo pueda respirar.' },
      lore: 'Criado entre jabalíes, se puso una máscara de boar para desafiar al mundo. Su instinto es más rápido que cualquier estrategia.',
      quote: '¡El jefe de la montaña no se esconde tras una máscara!'
    },
    {
      id: 'zenitsu', name: 'Zenitsu', title: 'Relámpago Dormido', series: 'Demon Slayer', rarity: 'SSR', element: 'Trueno',
      stars: 6, base: { hp: 840, atk: 108, def: 72 }, skill: { name: 'Primer Aliento', desc: 'Un tajo relámpago lanzado desde una posición imposible.' },
      ult: { name: 'Dios del Trueno', desc: 'Se mueve como una corriente eléctrica y corta en el instante exacto.' },
      lore: 'Llora, grita y tiembla... hasta que cierra los ojos. Entonces su espada se convierte en el trueno más puro de la montaña.',
      quote: 'Aunque grite de miedo, mi espada nunca duda.'
    },
    {
      id: 'yuji', name: 'Yuji', title: 'Recipiente de Sukuna', series: 'Jujutsu Kaisen', rarity: 'SSR', element: 'Fuego',
      stars: 6, base: { hp: 920, atk: 104, def: 84 }, skill: { name: 'Puño Divergente', desc: 'Un golpe que lanza al rival hacia atrás con energía residual.' },
      ult: { name: 'Llama Negra', desc: 'Concentra su energía maldita en un puñetazo ardiente de doble impacto.' },
      lore: 'Un estudiante con un corazón enorme y una maldición terrible dentro. Lucha para que todos tengan una muerte digna, empezando por sí mismo.',
      quote: 'Una muerte digna empieza por salvar a quien tienes al lado.'
    },
    {
      id: 'megumi', name: 'Megumi', title: 'Invocador de Sombras', series: 'Jujutsu Kaisen', rarity: 'SSR', element: 'Vacío',
      stars: 6, base: { hp: 850, atk: 102, def: 78 }, skill: { name: 'Perro Divino', desc: 'Dos shikigami sombríos emergen para morder al enemigo.' },
      ult: { name: 'Jardín de Sombras', desc: 'El suelo se vuelve tinta negra y una jauría de sombras arrasa el campo.' },
      lore: 'Serio, callado y protector. No cree en el heroísmo vacío, pero siempre aparece cuando alguien necesita ayuda.',
      quote: 'No invoco sombras: les pido que luchen conmigo.'
    },
    {
      id: 'nobara', name: 'Nobara', title: 'Martillo de Clavos', series: 'Jujutsu Kaisen', rarity: 'SSR', element: 'Trueno',
      stars: 6, base: { hp: 830, atk: 100, def: 74 }, skill: { name: 'Clavo Carmesí', desc: 'Dispara un clavo maldito cargado de electricidad.' },
      ult: { name: 'Resonancia', desc: 'Un martillazo resonante hace estallar la energía desde dentro del objetivo.' },
      lore: 'Segura de sí misma y ferozmente leal. No necesita que nadie la defina: ella decide quién es y qué merece su tiempo.',
      quote: '¡Voy a demostrar que puedo volverme más fuerte a mi manera!'
    },
    {
      id: 'bakugo', name: 'Bakugo', title: 'Héroe Explosivo', series: 'My Hero Academia', rarity: 'SSR', element: 'Fuego',
      stars: 6, base: { hp: 880, atk: 110, def: 76 }, skill: { name: 'Stun Grenade', desc: 'Un destello de sudor nitroglicerina desorienta y quema.' },
      ult: { name: 'Howitzer Impact', desc: 'Gira en el aire y libera una explosión concentrada que despeja la zona.' },
      lore: 'Ambicioso hasta el límite y brutalmente honesto. Quiere ser el número uno, pero ya ha aprendido que ganar solo no basta.',
      quote: '¡No sigo a nadie! ¡Yo abro el camino!'
    },
    {
      id: 'deku', name: 'Deku', title: 'Símbolo de la Paz', series: 'My Hero Academia', rarity: 'SSR', element: 'Viento',
      stars: 6, base: { hp: 900, atk: 100, def: 82 }, skill: { name: 'Detroit Smash', desc: 'Un puñetazo de aire comprimido que barre la primera línea.' },
      ult: { name: 'Plus Ultra', desc: 'Sobrepasa su límite y libera todo su poder en una ráfaga verde.' },
      lore: 'Nació sin don, pero heredó el sueño más grande. Su cuaderno está lleno de héroes y su determinación no cabe en ninguna página.',
      quote: '¡Plus Ultra! Cada paso adelante es un héroe más salvado.'
    },
    {
      id: 'shoto', name: 'Shoto', title: 'Mitad Frío, Mitad Fuego', series: 'My Hero Academia', rarity: 'SSR', element: 'Hielo',
      stars: 6, base: { hp: 890, atk: 106, def: 80 }, skill: { name: 'Muro de Escarcha', desc: 'Levanta una ola de hielo que atrapa y ralentiza al objetivo.' },
      ult: { name: 'Tormenta Dual', desc: 'Alterna fuego y hielo en un torbellino térmico devastador.' },
      lore: 'Hijo de una promesa y una herida. Está aprendiendo que su poder no es una herencia prestada, sino algo que puede elegir usar en libertad.',
      quote: 'El hielo y el fuego son míos; yo decido cómo usarlos.'
    },
    {
      id: 'lucy', name: 'Lucy', title: 'Llave Celestial', series: 'Fairy Tail', rarity: 'SSR', element: 'Luz',
      stars: 6, base: { hp: 840, atk: 96, def: 84 }, skill: { name: 'Espíritu del Agua', desc: 'Una llave dorada llama a un espíritu que golpea con la marea.' },
      ult: { name: 'Puerta del León', desc: 'Abre una constelación de llaves y un espíritu estelar cae sobre el enemigo.' },
      lore: 'Escritora y maga de espíritus. Huyó de una jaula dorada para encontrar una familia que no la tratara como una posesión.',
      quote: 'Las llaves celestiales me abrirán camino.'
    },
    {
      id: 'kanao', name: 'Kanao', title: 'Mariposa Silenciosa', series: 'Demon Slayer', rarity: 'SR', element: 'Agua',
      stars: 5, base: { hp: 820, atk: 86, def: 78 }, skill: { name: 'Respiración de la Mariposa', desc: 'Un baile de estocadas ligeras que fluye como el agua.' },
      ult: { name: 'Danza de la Mariposa', desc: 'Atraviesa al enemigo con un corte delicado que florece en azul.' },
      lore: 'Aprendió a sonreír gracias a quienes la cuidaron. Ahora elige sus propias batallas y protege a sus hermanas con una calma absoluta.',
      quote: 'Ahora elijo con mi propio corazón.'
    },
    {
      id: 'momo', name: 'Momo', title: 'Creadora Química', series: 'My Hero Academia', rarity: 'SR', element: 'Mente',
      stars: 5, base: { hp: 800, atk: 88, def: 74 }, skill: { name: 'Bastón de Plasma', desc: 'Fabrica un arma de energía desde su propia grasa corporal.' },
      ult: { name: 'Cañón de Iones', desc: 'Construye un cañón improvisado y dispara un rayo de plasma concentrado.' },
      lore: 'Brillante, disciplinada y valiente. Su mente diseña soluciones imposibles a toda velocidad.',
      quote: 'La creación nace de una mente que nunca deja de imaginar.'
    },
    {
      id: 'ochaco', name: 'Ochaco', title: 'Gravedad Cero', series: 'My Hero Academia', rarity: 'SR', element: 'Viento',
      stars: 5, base: { hp: 840, atk: 84, def: 80 }, skill: { name: 'Toque Ingravitatorio', desc: 'Reduce el peso del enemigo y lo lanza contra el aire.' },
      ult: { name: 'Meteoro Cero', desc: 'Eleva escombros y los deja caer en una lluvia de gravedad cero.' },
      lore: 'Siempre optimista, siempre práctica. Quiere usar su poder para ayudar a su familia y demostrar que los héroes también pueden ser amables.',
      quote: 'Si puedo hacer que las cosas floten, puedo hacer que la esperanza no caiga.'
    },
    {
      id: 'kirito', name: 'Kirito', title: 'Espadachín Negro', series: 'Sword Art Online', rarity: 'SR', element: 'Acero',
      stars: 5, base: { hp: 860, atk: 94, def: 78 }, skill: { name: 'Doble Filo', desc: 'Encadena dos espadas en un tajo cruzado imposible de bloquear.' },
      ult: { name: 'Starburst Stream', desc: 'Dieciséis golpes relámpago ejecutados en un solo latido.' },
      lore: 'Un solitario que encontró en el filo de sus espadas el valor de confiar en otros. Juega para proteger, no para ganar.',
      quote: 'Mientras pueda empuñar dos espadas, no me rendiré.'
    },
    {
      id: 'nami', name: 'Nami', title: 'Navegante Tormenta', series: 'One Piece', rarity: 'SR', element: 'Trueno',
      stars: 5, base: { hp: 800, atk: 90, def: 70 }, skill: { name: 'Clima-Tact', desc: 'Agita su bastón y forma una nube eléctrica sobre el objetivo.' },
      ult: { name: 'Rayo del Paraíso', desc: 'Invoca una tempestad súbita y descarga un rayo sobre el campo.' },
      lore: 'Navegante insuperable y estratega del mar. Dibuja mapas que nadie ha visto y pelea por una libertad que no se negocia.',
      quote: 'Ningún mapa me detendrá: el mar es mi tesoro.'
    },
    {
      id: 'usopp', name: 'Usopp', title: 'Francotirador Valiente', series: 'One Piece', rarity: 'SR', element: 'Tierra',
      stars: 5, base: { hp: 780, atk: 92, def: 68 }, skill: { name: 'Tiro Certero', desc: 'Dispara desde la distancia con una precisión casi imposible.' },
      ult: { name: 'Bala de Fuego', desc: 'Una munición incendiaria y una lluvia de estrellas verdes.' },
      lore: 'Mentiroso legendario y tirador valiente. Cuando tiembla, apunta igual; cuando todos dudan, él imagina una victoria y la hace real.',
      quote: '¡El francotirador valiente nunca falla desde la retaguardia!'
    },
    {
      id: 'clara', name: 'Clara', title: 'Ingeniera Chispa', series: 'Neon Legends', rarity: 'SR', element: 'Trueno',
      stars: 5, base: { hp: 820, atk: 88, def: 76 }, skill: { name: 'Martillo Estático', desc: 'Golpea con un martillo cargado que electroshockea al enemigo.' },
      ult: { name: 'Sobrecarga Total', desc: 'Libera una descarga de su taller que ilumina todo el campo de batalla.' },
      lore: 'Mecánica original de Neon Legends. Sus gafas nunca se empañan porque siempre está mirando hacia el siguiente invento.',
      quote: '¡Chispa lista! La técnica siempre puede mejorar.'
    },
    {
      id: 'rowan', name: 'Rowan', title: 'Guardián de Hierro', series: 'Neon Legends', rarity: 'SR', element: 'Tierra',
      stars: 5, base: { hp: 900, atk: 82, def: 88 }, skill: { name: 'Muro de Acero', desc: 'Golpea con su escudo y reduce el impulso del ataque enemigo.' },
      ult: { name: 'Bastión Inquebrantable', desc: 'Se planta en el suelo y libera una onda que protege a su equipo.' },
      lore: 'Veterano original de Neon Legends. No busca gloria: busca que todos sus compañeros vuelvan a casa.',
      quote: 'Un escudo no es para esconderse: es para sostener al siguiente.'
    },
    {
      id: 'kenshin', name: 'Kenshin', title: 'Vagabundo de la Llama', series: 'Rurouni Kenshin', rarity: 'SR', element: 'Fuego',
      stars: 5, base: { hp: 850, atk: 92, def: 76 }, skill: { name: 'Sōryūsen', desc: 'Un tajo ascendente tan rápido que parece un dragón de fuego.' },
      ult: { name: 'Amakakeru Ryū no Hirameki', desc: 'El paso del dragón celeste: un corte que decide el combate en un instante.' },
      lore: 'Un espadachín que juró no volver a matar. Su hoja es inversa, pero su deseo de proteger a los demás sigue siendo afilado.',
      quote: 'Mi espada protege la sonrisa de este nuevo amanecer.'
    },
    {
      id: 'nina', name: 'Nina', title: 'Aprendiz de Brisa', series: 'Neon Legends', rarity: 'R', element: 'Viento',
      stars: 5, base: { hp: 760, atk: 68, def: 64 }, skill: { name: 'Ráfaga de Aprendiz', desc: 'Una corriente juguetona que empuja y desequilibra al rival.' },
      ult: { name: 'Torbellino de Colores', desc: 'Gira su bastón y llena el aire de hojas brillantes.' },
      lore: 'Estudiante original de la Academia de Neon Legends. Su bastón es demasiado grande, pero su entusiasmo no tiene límite.',
      quote: '¡Una brisa pequeña también puede mover montañas!'
    },
    {
      id: 'piko', name: 'Piko', title: 'Mascota Chispa', series: 'Neon Legends', rarity: 'R', element: 'Trueno',
      stars: 5, base: { hp: 740, atk: 70, def: 62 }, skill: { name: 'Puño Bzzzt', desc: 'Un golpe diminuto con una carga eléctrica sorprendente.' },
      ult: { name: 'Modo Batería Llena', desc: 'Sus auriculares brillan y descarga toda su energía de una vez.' },
      lore: 'Mascota eléctrica de Neon Legends. Corre detrás de las chispas y celebra cada batalla como si fuera una fiesta.',
      quote: '¡Bzzzt! ¡Piko está al máximo de carga!'
    },
    {
      id: 'luna', name: 'Luna', title: 'Vidente Lunar', series: 'Neon Legends', rarity: 'R', element: 'Mente',
      stars: 5, base: { hp: 720, atk: 74, def: 60 }, skill: { name: 'Orbe Sedante', desc: 'Un pequeño cosmos hipnótico que aturde la mente rival.' },
      ult: { name: 'Eclipse Interior', desc: 'La luna llena del orbe se apaga y libera un silencio radiante.' },
      lore: 'Oráculo original de Neon Legends. Habla con la luna como si fuera una vieja amiga y nunca se equivoca con los sueños ajenos.',
      quote: 'La luna conoce tus sueños antes que tú.'
    },
    {
      id: 'chiyo', name: 'Chiyo', title: 'Kunoichi del Río', series: 'Neon Legends', rarity: 'R', element: 'Agua',
      stars: 5, base: { hp: 750, atk: 72, def: 62 }, skill: { name: 'Kunai de Niebla', desc: 'Lanza una aguja oculta entre una cortina de vapor.' },
      ult: { name: 'Corriente Oculta', desc: 'Desaparece en el agua y reaparece detrás del enemigo con un corte limpio.' },
      lore: 'Ninja original de Neon Legends. Entrena junto al río y aprende de cada onda a moverse sin hacer ruido.',
      quote: 'Un buen ninja escucha al río antes de moverse.'
    },
    {
      id: 'ter', name: 'Ter', title: 'Sanador del Alba', series: 'Neon Legends', rarity: 'SR', element: 'Luz',
      stars: 6, base: { hp: 820, atk: 58, def: 72 }, support: true,
      skill: { name: 'Cura de Amanecer', desc: 'Invoca luz tibia para restaurar al aliado con menos vida.' },
      ult: { name: 'Renovación del Equipo', desc: 'Cubre al equipo con un aura que cura a todos los héroes vivos.' },
      lore: 'Sanador sereno que acompaña a Samil sin depender de fichas ni despertar divino.',
      quote: 'La luz también sabe cuidar.'
    },
    /* ---------- Evento: Demonios vs Ángeles (10 nuevos) ---------- */
    {
      id: 'micael', name: 'Micael', title: 'Capitán Celestial', series: 'Demonios vs Ángeles', rarity: 'UR', element: 'Luz',
      stars: 6, base: { hp: 1220, atk: 128, def: 104 },
      skill: { name: 'Lanza del Alba', desc: 'Atraviesa al enemigo con una lanza de luz que deja un sello sagrado.' },
      ult: { name: 'Tormenta de Plumas', desc: 'Cae desde el cielo con alas radiantes y golpea a todos los enemigos.' },
      lore: 'Comandante de las legiones celestes en la guerra contra el abismo.',
      quote: 'Ninguna sombra cruza mi guardia.'
    },
    {
      id: 'uriel', name: 'Uriel', title: 'Fuego del Cielo', series: 'Demonios vs Ángeles', rarity: 'SSR', element: 'Fuego',
      stars: 5, base: { hp: 1080, atk: 118, def: 86 },
      skill: { name: 'Espada Solar', desc: 'Un corte ígneo que quema a los demonios cercanos.' },
      ult: { name: 'Sol Purificador', desc: 'Invoca una llamarada sagrada que purifica la línea enemiga.' },
      lore: 'Ángel guerrero cuyo fuego no destruye: juzga.',
      quote: 'Arde la mentira, queda la verdad.'
    },
    {
      id: 'gabriela', name: 'Gabriela', title: 'Voz de la Aurora', series: 'Demonios vs Ángeles', rarity: 'SSR', element: 'Viento',
      stars: 5, base: { hp: 1040, atk: 112, def: 90 },
      skill: { name: 'Himno Veloz', desc: 'Ondas sonoras que impulsan al equipo y dañan al frente enemigo.' },
      ult: { name: 'Trompeta del Alba', desc: 'Un estallido celestial sacude a los enemigos y anima a los aliados.' },
      lore: 'Mensajera alada cuya voz rompe la moral demoníaca.',
      quote: 'Mi canto abre caminos.'
    },
    {
      id: 'rafaela', name: 'Rafaela', title: 'Guardiana de Vida', series: 'Demonios vs Ángeles', rarity: 'SR', element: 'Luz',
      stars: 4, base: { hp: 1120, atk: 82, def: 96 }, support: true,
      skill: { name: 'Brisa Curativa', desc: 'Cura ligera y un escudo breve para el aliado más herido.' },
      ult: { name: 'Bendición de Alas', desc: 'Restaura al equipo y limpia el cansancio de la batalla.' },
      lore: 'Sanadora angelical que mantiene en pie a los héroes en la guerra eterna.',
      quote: 'Mientras respires, hay esperanza.'
    },
    {
      id: 'cael', name: 'Cael', title: 'Centinela del Velo', series: 'Demonios vs Ángeles', rarity: 'SR', element: 'Hielo',
      stars: 4, base: { hp: 1000, atk: 96, def: 92 },
      skill: { name: 'Escudo de Escarcha', desc: 'Levanta hielo sagrado que frena el avance enemigo.' },
      ult: { name: 'Prisión Celeste', desc: 'Congela a los enemigos en un cristal de luz helada.' },
      lore: 'Vigila la frontera entre cielo y abismo sin cerrar los ojos.',
      quote: 'El frío también protege.'
    },
    {
      id: 'belzeth', name: 'Belzeth', title: 'General del Infierno', series: 'Demonios vs Ángeles', rarity: 'UR', element: 'Oscuridad',
      stars: 6, base: { hp: 1240, atk: 132, def: 98 },
      skill: { name: 'Hacha Carmesí', desc: 'Corte brutal que hace sangrar energía oscura.' },
      ult: { name: 'Colapso Infernal', desc: 'Golpea el suelo y libera una onda demoníaca devastadora.' },
      lore: 'General demoníaco que comanda las hordas contra las puertas del cielo.',
      quote: 'El abismo no pide permiso.'
    },
    {
      id: 'lilith', name: 'Lilith', title: 'Bruja Carmesí', series: 'Demonios vs Ángeles', rarity: 'SSR', element: 'Oscuridad',
      stars: 5, base: { hp: 1020, atk: 122, def: 82 },
      skill: { name: 'Aguja de Sombras', desc: 'Clava maldiciones que drenan la defensa enemiga.' },
      ult: { name: 'Rosa del Abismo', desc: 'Una explosión oscura florece y daña a todos los enemigos.' },
      lore: 'Hechicera demoníaca que convierte el dolor en poder.',
      quote: 'La oscuridad también es hermosa.'
    },
    {
      id: 'asmodeo', name: 'Asmodeo', title: 'Furia Encadenada', series: 'Demonios vs Ángeles', rarity: 'SSR', element: 'Fuego',
      stars: 5, base: { hp: 1140, atk: 120, def: 88 },
      skill: { name: 'Cadenas Ardientes', desc: 'Atrapa al enemigo en cadenas de fuego infernal.' },
      ult: { name: 'Ira del Averno', desc: 'Se libera por un instante y arrasa con golpes de fuego.' },
      lore: 'Demonio encerrado por ángeles que lucha por romper sus cadenas.',
      quote: 'Mis cadenas también queman.'
    },
    {
      id: 'mammon', name: 'Mammon', title: 'Devorador de Oro', series: 'Demonios vs Ángeles', rarity: 'SR', element: 'Oscuridad',
      stars: 4, base: { hp: 1060, atk: 98, def: 94 },
      skill: { name: 'Garra Avaricia', desc: 'Roba energía del enemigo y la convierte en daño.' },
      ult: { name: 'Lluvia de Pecado', desc: 'Lanza fragmentos malditos que golpean repetidamente.' },
      lore: 'Demonio codicioso que quiere reclamar hasta las gemas del cielo.',
      quote: 'Todo brillo me pertenece.'
    },
    {
      id: 'onyx', name: 'Onyx', title: 'Sabueso del Vacío', series: 'Demonios vs Ángeles', rarity: 'SR', element: 'Oscuridad',
      stars: 4, base: { hp: 980, atk: 104, def: 84 },
      skill: { name: 'Mordisco Umbrío', desc: 'Salta al objetivo más débil con una mordida veloz.' },
      ult: { name: 'Aullido del Vacío', desc: 'Aulla y desata ondas oscuras que aturden al frente enemigo.' },
      lore: 'Bestia demoníaca criada en las grietas entre mundos.',
      quote: 'La noche caza contigo.'
    },
    {
      id: 'samil', name: 'Samil', title: 'Primer Héroe Divino', series: 'Neon Legends', rarity: 'DIVINO', element: 'Luz',
      stars: 7, base: { hp: 1280, atk: 138, def: 112 }, divine: true,
      skill: { name: 'Llama Seráfica', desc: 'Fuego sagrado que bordea sus alas y quema toda sombra.' },
      ult: { name: 'Juicio del Alba', desc: 'Seis alas de fuego blanco descienden sobre el enemigo en un juicio radiante.' },
      awakenedSkill: { name: 'Zarpazo Carmesí', desc: 'Sus garras infernales rasgan el aire con estelas rojas y ascuas ardientes.' },
      awakenedUlt: { name: 'Juicio del Dios Demoníaco', desc: 'Las alas carmesí se despliegan y una tormenta de cuchillas rojas cae sobre el enemigo.' },
      lore: 'El primer ser divino de Neon Legends. Nació como un ángel de alas blancas y halo dorado; al despertar con la Ficha del Dios Samil, sus alas se tiñen de carmesí, brotan cuernos y su lanza se enciende con fuego demoníaco.',
      quote: 'La luz no juzga: solo recuerda a los valientes.'
    },
    /* ---------- Evento: Nubes (6 entidades) ---------- */
    {
      id: 'nubesita', name: 'Nubesita', title: 'Dama Alada del Cielo', series: 'Nubes', rarity: 'DIVINO', element: 'Viento',
      stars: 7, base: { hp: 1240, atk: 134, def: 108 }, divine: true,
      skill: { name: 'Alas de Algodón', desc: 'Desata una ráfaga celeste que eleva a sus aliados.' },
      ult: { name: 'Aurora en las Alturas', desc: 'Convoca una tormenta blanca que sacude a todos los enemigos.' },
      lore: 'Una dama alada nacida entre nubes brillantes. Guarda las rutas del cielo y conduce la luz hacia quienes nunca dejan de mirar arriba.',
      quote: 'Cuando el cielo llora, yo sostengo las estrellas.'
    },
    {
      id: 'aurelin', name: 'Aurelin', title: 'Guardián del Alba', series: 'Nubes', rarity: 'UR', element: 'Luz',
      stars: 6, base: { hp: 1200, atk: 126, def: 106 },
      skill: { name: 'Espada del Horizonte', desc: 'Corta la tormenta con una hoja de luz naciente.' }, ult: { name: 'Ocaso Dorado', desc: 'Invoca rayos dorados sobre toda la línea enemiga.' },
      lore: 'Centinela alado que vigila la frontera donde amanece sobre las nubes.', quote: 'La primera luz siempre encuentra un camino.'
    },
    {
      id: 'serenea', name: 'Serenea', title: 'Voz de la Tempestad', series: 'Nubes', rarity: 'SSR', element: 'Viento',
      stars: 5, base: { hp: 1040, atk: 116, def: 88 },
      skill: { name: 'Canto Eólico', desc: 'Una melodía veloz impulsa al equipo y hiere al objetivo.' }, ult: { name: 'Ciclón Sereno', desc: 'Invoca un torbellino que protege y desordena al enemigo.' },
      lore: 'Cantora de cielos grises que transforma el rugido del viento en esperanza.', quote: 'La tormenta no manda: yo decido hacia dónde sopla.'
    },
    {
      id: 'lumina', name: 'Lumina', title: 'Hija de la Bruma', series: 'Nubes', rarity: 'SSR', element: 'Luz',
      stars: 5, base: { hp: 1080, atk: 110, def: 92 }, support: true,
      skill: { name: 'Niebla Benevolente', desc: 'Cura al aliado más herido y deja una bruma protectora.' }, ult: { name: 'Día Después de la Nieve', desc: 'Restaura al equipo bajo una aurora plateada.' },
      lore: 'Sanadora que apareció cuando la niebla empezó a guardar nombres antiguos.', quote: 'Cada nube conserva una estrella.'
    },
    {
      id: 'cielor', name: 'Cielor', title: 'Caballero de la Altura', series: 'Nubes', rarity: 'SR', element: 'Hielo',
      stars: 4, base: { hp: 1020, atk: 100, def: 96 },
      skill: { name: 'Lanza Ventisca', desc: 'Golpea con hielo eterno desde las corrientes altas.' }, ult: { name: 'Fortaleza Celeste', desc: 'Levanta muros de escarcha sobre los aliados.' },
      lore: 'Caballero solitario que vive por encima de la última escalera del cielo.', quote: 'Ninguna caída alcanza a quien mira hacia arriba.'
    },
    {
      id: 'zephira', name: 'Zephira', title: 'Mensajera del Poniente', series: 'Nubes', rarity: 'SR', element: 'Viento',
      stars: 4, base: { hp: 960, atk: 104, def: 82 },
      skill: { name: 'Carta del Viento', desc: 'Envía una ráfaga veloz que golpea al objetivo más cercano.' }, ult: { name: 'Vuelos Cruzados', desc: 'Pasa entre los enemigos dejando estelas de viento.' },
      lore: 'Mensajera veloz que entrega cartas a pueblos que solo existen una vez al año.', quote: 'Una carta, una promesa, una corriente.'
    },
    /* ---------- Triple X ---------- */
    {
      id: 'nocthys', name: 'Nocthys', title: 'Soberano del Eclipse', series: 'Triple X', rarity: 'UR', element: 'Oscuridad',
      stars: 6, base: { hp: 1210, atk: 134, def: 100 },
      skill: { name: 'Filo del Eclipse', desc: 'Un tajo sombrío golpea a un enemigo con 170% de ataque.', mult: 1.7 },
      ult: { name: 'Noche Sin Fin', desc: 'Concentra la oscuridad en un golpe contra un enemigo con 280% de ataque.', mult: 2.8 },
      lore: 'Un guardián del crepúsculo que camina entre la luz y la sombra.', quote: 'Hasta la noche tiene un amanecer.'
    },
    {
      id: 'aurelia', name: 'Aurelia', title: 'Lanza del Alba', series: 'Triple X', rarity: 'UR', element: 'Luz',
      stars: 6, base: { hp: 1280, atk: 124, def: 110 },
      skill: { name: 'Estocada Solar', desc: 'Una lanza de luz golpea a un enemigo con 160% de ataque.', mult: 1.6 },
      ult: { name: 'Aurora Radiante', desc: 'Desata un golpe luminoso contra un enemigo con 270% de ataque.', mult: 2.7 },
      lore: 'Una protectora que lleva el primer resplandor a los lugares olvidados.', quote: 'Ninguna sombra dura para siempre.'
    },
    {
      id: 'scarlet', name: 'Scarlet', title: 'Furia Carmesí', series: 'Triple X', rarity: 'SSR', element: 'Fuego',
      stars: 5, base: { hp: 1060, atk: 128, def: 85 },
      skill: { name: 'Corte Incandescente', desc: 'Una hoja ardiente golpea a un enemigo con 175% de ataque.', mult: 1.75 },
      ult: { name: 'Marea Carmesí', desc: 'Concentra sus llamas en un golpe contra un enemigo con 275% de ataque.', mult: 2.75 },
      lore: 'Una guerrera impulsiva que convierte el fuego en una promesa de protección.', quote: 'Mi llama abre el camino.'
    },
    {
      id: 'nyx', name: 'Nyx', title: 'Velo de Medianoche', series: 'Triple X', rarity: 'SSR', element: 'Vacío',
      stars: 5, base: { hp: 1030, atk: 122, def: 90 },
      skill: { name: 'Paso Umbrío', desc: 'Ataca desde las sombras a un enemigo con 165% de ataque.', mult: 1.65 },
      ult: { name: 'Silencio del Vacío', desc: 'Libera la energía del vacío contra un enemigo con 290% de ataque.', mult: 2.9 },
      lore: 'Una exploradora de los confines que encuentra caminos donde nadie mira.', quote: 'El silencio también deja huellas.'
    }
  ];

  const HERO_BY_ID = Object.fromEntries(HEROES.map(h => [h.id, h]));
  const POOLS = {
    UR: ['luffy', 'zero', 'astraea', 'ichigo', 'erza', 'kitsune'],
    SSR: ['goku', 'naruto', 'gojo', 'levi', 'yuki', 'mikasa', 'killua', 'zoro', 'sanji', 'hinata', 'inosuke', 'zenitsu', 'yuji', 'megumi', 'nobara', 'bakugo', 'deku', 'shoto', 'lucy'],
    SR: ['tanjiro', 'sakura', 'nezuko', 'kanao', 'momo', 'ochaco', 'kirito', 'nami', 'usopp', 'clara', 'rowan', 'kenshin'],
    R: ['anya', 'nina', 'piko', 'luna', 'chiyo']
  };
  const EVENT_POOLS = {
    UR: ['micael', 'belzeth'],
    SSR: ['uriel', 'gabriela', 'lilith', 'asmodeo'],
    SR: ['rafaela', 'cael', 'mammon', 'onyx'],
    R: ['anya', 'nina', 'piko', 'luna', 'chiyo']
  };
  // Triple X es independiente: cada uno de sus cuatro héroes tiene la misma probabilidad.
  const TRIPLE_X_POOL = ['nocthys', 'aurelia', 'scarlet', 'nyx'];
  const TRIPLE_X_COST = 120;
  const STANDARD_RATES = { UR: 1.5, SSR: 8.5, SR: 25, R: 65 };
  const DIVINE_SAMI_RATE = 1;
  const DIVINE_NUBESITA_RATE = 2;
  const DIVINE_RATES = { DIVINO: 3, UR: 3, SSR: 15, SR: 35, R: 44 };
  const SAMIL_EVENT = {
    name: 'Nubes',
    subtitle: 'Danza entre cielo y viento',
    theme: 'sky',
    boss: { type: 'nubesBoss', name: 'Nube del Juicio', title: 'Titán del Cielo Tormentoso' },
    fichaName: 'Ficha del Dios Samil'
  };
  const EVENT_WORLD = {
    name: 'Nubes', region: 'Evento especial', desc: 'Las alturas despiertan bajo un cielo de tormenta y alas blancas.',
    theme: 'sky', minions: ['wisp', 'seraph'], elite: ['seraph', 'gargoyle'], scenes: ['sky', 'temple'],
    stageTitles: ['Cumbre de las Nubes'], boss: SAMIL_EVENT.boss, palette: '#a7d8ff'
  };
  const PRESTIGE_MAX = 10;
  const PRESTIGE_BONUS = 0.03;
  const PRESTIGE_LEVEL_REQ = 20;
  // Altura visual aproximada de cada sprite en unidades locales (para colocar su barra de vida)
  const ENEMY_BAR_H = {
    crab: 136, wolf: 180, tiki: 172, armor: 184, ghost: 156, butler: 212, sentinel: 206,
    chimera: 180, seraph: 198, drone: 160, hound: 168, mech: 174, demon: 200, gargoyle: 180,
    abyss: 206, wisp: 142, mushroom: 150, treant: 192, shark: 134, diosSamil: 218
  };

  const ENEMY_STATS = {
    crab: { hp: 150, atk: 22, def: 10 }, wolf: { hp: 180, atk: 26, def: 12 },
    tiki: { hp: 520, atk: 38, def: 22 }, armor: { hp: 190, atk: 24, def: 16 },
    ghost: { hp: 160, atk: 28, def: 8 }, butler: { hp: 460, atk: 40, def: 18 },
    sentinel: { hp: 230, atk: 32, def: 20 }, chimera: { hp: 480, atk: 44, def: 22 },
    seraph: { hp: 680, atk: 48, def: 26 }, drone: { hp: 170, atk: 26, def: 10 },
    hound: { hp: 200, atk: 30, def: 12 }, mech: { hp: 620, atk: 46, def: 28 },
    demon: { hp: 240, atk: 38, def: 16 }, gargoyle: { hp: 260, atk: 36, def: 20 },
    abyss: { hp: 820, atk: 58, def: 32 }, wisp: { hp: 150, atk: 24, def: 6 },
    mushroom: { hp: 180, atk: 20, def: 10 }, treant: { hp: 560, atk: 40, def: 24 },
    shark: { hp: 220, atk: 30, def: 12 }, diosSamil: { hp: 1050, atk: 48, def: 30 }
  };

  const WORLDS = [
    {
      id: 'alba', name: 'Valle del Alba', region: 'Islas del amanecer', theme: 'island', palette: '#ffb86b',
      scenes: ['island', 'house', 'temple'], minions: ['crab', 'wolf'], elite: ['armor'],
      boss: { type: 'tiki', name: 'Coloso Tiki', title: 'Guardián de la Isla' },
      desc: 'Playas doradas, casas de pescadores y un templo que guarda el primer despertar. Aquí comienza la leyenda.',
      stageTitles: ['La orilla dormida', 'El sendero de coral', 'El faro olvidado', 'La casa del guardián', 'El jardín de sal', 'La cala escondida', 'Las rocas gemelas', 'El puente de madera', 'El mirador dorado', 'El templo del alba']
    },
    {
      id: 'bosque', name: 'Bosque Neón', region: 'Selva de luces vivas', theme: 'forest', palette: '#63f0c0',
      scenes: ['forest', 'shrine', 'forest'], minions: ['mushroom', 'wisp'], elite: ['wisp', 'treant'],
      boss: { type: 'treant', name: 'Árbol Ancestral', title: 'Corazón del Bosque' },
      desc: 'Un bosque donde las hojas brillan en la oscuridad. Los espíritus del claro no permiten que nadie pase sin luchar.',
      stageTitles: ['Las raíces susurran', 'El claro de luciérnagas', 'El hongo gigante', 'El arroyo esmeralda', 'La arboleda viviente', 'El santuario neón', 'Las sombras verdes', 'El corazón del bosque', 'La flor de luna', 'El árbol ancestral']
    },
    {
      id: 'eclipse', name: 'Ciudad Eclipse', region: 'Metrópolis bajo la lluvia', theme: 'city', palette: '#ff6eb4',
      scenes: ['city', 'house', 'rooftop'], minions: ['drone', 'hound'], elite: ['butler', 'hound'],
      boss: { type: 'mech', name: 'Titán Eclipse', title: 'Núcleo de la Ciudad' },
      desc: 'Rascacielos, neones y lluvia eterna. La ciudad nunca duerme y sus máquinas tampoco perdonan.',
      stageTitles: ['Callejón de neón', 'Mercado de zumbidos', 'Azotea bajo la lluvia', 'La estación fantasma', 'El edificio espejo', 'Los túneles de cromo', 'Plaza del eclipse', 'La torre de datos', 'El puente magnético', 'El trono mecánico']
    },
    {
      id: 'ruinas', name: 'Ruinas Celestes', region: 'Islas suspendidas', theme: 'ruins', palette: '#b8a8ff',
      scenes: ['ruins', 'temple', 'sky'], minions: ['sentinel', 'armor'], elite: ['chimera', 'sentinel'],
      boss: { type: 'seraph', name: 'Serafín Caído', title: 'Señor de las Ruinas' },
      desc: 'Templos flotantes y estatuas de ángeles rotas. Algo antiguo sigue rezando entre las nubes.',
      stageTitles: ['La puerta del cielo', 'Escalera de nubes', 'El jardín suspendido', 'Las columnas rotas', 'El observatorio', 'El puente de estrellas', 'La biblioteca celeste', 'El coro de estatuas', 'El trono del serafín', 'El amanecer de los dioses']
    },
    {
      id: 'abismo', name: 'Abismo Carmesí', region: 'Corazón del volcán', theme: 'cave', palette: '#ff7a5c',
      scenes: ['cave', 'lava', 'abyss'], minions: ['demon', 'gargoyle'], elite: ['gargoyle', 'demon'],
      boss: { type: 'abyss', name: 'Ojo del Abismo', title: 'El Fin del Mundo' },
      desc: 'Lava, ceniza y un ojo enorme que observa desde la grieta. Aquí termina el mapa... o empieza otra historia.',
      stageTitles: ['La grieta carmesí', 'Ribera de magma', 'El puente de hueso', 'La catedral invertida', 'El pozo de ascuas', 'Las alas de piedra', 'El salón de los ojos', 'La corona del abismo', 'El corazón del volcán', 'El fin del mundo']
    }
  ];

  const ITEMS = {
    crystals: { name: 'Cristal de poder', icon: '✦', color: '#69e5e9', desc: 'Material esencial para ascender héroes y despertar a Samil.', action: 'Ver héroes' },
    essence: { name: 'Esencia elemental', icon: '◆', color: '#a88bff', desc: 'Energía pura que cae de los enemigos. Puede convertirse en oro.', action: 'Convertir +60 oro' },
    scrolls: { name: 'Pergamino épico', icon: '▤', color: '#ffcf69', desc: 'Reliquia de invocación. Un mercader la compra por 40 gemas.', action: 'Vender +40 gemas' },
    flame: { name: 'Llama divina', icon: '☀', color: '#ffe08a', desc: 'Una chispa del despertar de Samil. Reduce los cristales necesarios para su despertar.', action: 'Abrir despertar' },
    ficha: { name: 'Ficha del Dios Samil', icon: '❖', color: '#ff5a4d', desc: 'Sello carmesí que otorga el jefe del evento. Es la llave para despertar a Samil en su forma demoníaca.', action: 'Abrir despertar' }
  };

  const SHOP_ITEMS = [
    { id: 'daily', name: 'Cofre diario', desc: '50 gemas y 1 cristal de poder. Gratis una vez al día.', cost: 0, currency: 'free', icon: '✦', reward: { gems: 50, crystals: 1 }, limit: 'daily', tag: 'GRATIS' },
    { id: 'gem40', name: 'Bolsa de gemas', desc: '40 gemas a cambio de 500 de oro.', cost: 500, currency: 'gold', icon: '◆', reward: { gems: 40 }, limit: 3, tag: 'POPULAR' },
    { id: 'crystal', name: 'Cristal de poder', desc: 'Un cristal para ascender a tus héroes.', cost: 320, currency: 'gold', icon: '✦', reward: { crystals: 1 }, limit: 5 },
    { id: 'scroll', name: 'Pergamino épico', desc: 'Reliquia antigua para vender por gemas.', cost: 500, currency: 'gold', icon: '▤', reward: { scrolls: 1 }, limit: 5 },
    { id: 'gems120', name: 'Arca de gemas', desc: '120 gemas a cambio de 1.400 de oro.', cost: 1400, currency: 'gold', icon: '◆', reward: { gems: 120 }, limit: 2, tag: 'MEJOR VALOR' },
    { id: 'flame', name: 'Llama divina', desc: 'Reliquia rarísima para el despertar de Samil.', cost: 1500, currency: 'gems', icon: '☀', reward: { flame: 1 }, limit: 1, tag: 'DIVINO' }
  ];

  const MISSIONS = [
    { id: 'wins', key: 'wins', target: 3, title: 'Completa 3 batallas automáticas', desc: 'Gana 3 batallas en cualquier mundo.', icon: '⚔', reward: { gems: 80 } },
    { id: 'summons', key: 'summons', target: 5, title: 'Realiza 5 invocaciones', desc: 'Invoca en el gachapón estelar o en el divino.', icon: '✧', reward: { gems: 50 } },
    { id: 'stages', key: 'stages', target: 2, title: 'Supera 2 fases', desc: 'Avanza en la aventura principal.', icon: '▣', reward: { crystals: 1 } },
    { id: 'bosses', key: 'bosses', target: 1, title: 'Derrota a un jefe', desc: 'Completa la tercera oleada de una fase.', icon: '♛', reward: { gold: 180 } },
    { id: 'login', key: 'login', target: 1, title: 'Regalo de bienvenida', desc: 'Reclama tu ofrenda diaria.', icon: '✦', reward: { gems: 20 } }
  ];

  const HERO_MOTIFS = {
    goku: [392, 523, 659, 784, 659, 784], naruto: [440, 554, 659, 880, 784, 988],
    gojo: [330, 494, 659, 988, 740, 988], luffy: [392, 494, 587, 740, 659, 880],
    zero: [294, 440, 587, 880, 698, 1047], samil: [523, 659, 784, 1047, 988, 1319, 1568],
    astraea: [349, 523, 698, 1047, 880, 1319], ichigo: [294, 440, 622, 784, 622, 988],
    erza: [370, 466, 698, 932, 740, 1109], kitsune: [440, 523, 659, 880, 1047, 1319]
  };

  /* ================================ ESTADO ================================ */
  const SAVE_KEY = 'neonLegendsSave';
  const defaultOwned = {
    goku: { level: 58, xp: 20, stars: 7, ascension: 3, shards: 0, awakened: false },
    naruto: { level: 52, xp: 40, stars: 7, ascension: 2, shards: 0, awakened: false },
    tanjiro: { level: 44, xp: 10, stars: 6, ascension: 1, shards: 0, awakened: false },
    gojo: { level: 61, xp: 65, stars: 7, ascension: 3, shards: 0, awakened: false },
    anya: { level: 23, xp: 15, stars: 5, ascension: 0, shards: 0, awakened: false },
    nocthys: { level: 1, xp: 0, stars: 6, ascension: 0, shards: 0, awakened: false },
    aurelia: { level: 1, xp: 0, stars: 6, ascension: 0, shards: 0, awakened: false },
    scarlet: { level: 1, xp: 0, stars: 5, ascension: 0, shards: 0, awakened: false },
    nyx: { level: 1, xp: 0, stars: 5, ascension: 0, shards: 0, awakened: false }
  };

  const DEFAULT_STATE = {
    version: 2, gold: 2450, gems: 9999999, xp: 42, level: 12, stage: 1, world: 0, progress: [1, 0, 0, 0, 0],
    worldCleared: [false, false, false, false, false],
    clears: 0, wins: 0, prestige: 0, talents: 2,
    team: ['goku', 'naruto', 'tanjiro', 'gojo'],
    owned: structuredClone(defaultOwned),
    inventory: { crystals: 18, essence: 9, scrolls: 5, flame: 0, ficha: 0 },
    pity: 0, divinePulls: 0,
    samilEvent: { bossDefeated: false, clears: 0, pulls: 0 },
    daily: { date: '', login: 1, wins: 0, summons: 0, stages: 0, bosses: 0, claimed: {} },
    shop: { dailyClaimed: false, bought: {} },
    sound: true,
    artStyle: 'realistic'
  };

  let state = loadState();
  let currentView = 'adventure';
  let adventureFrame = 0;
  let adventureStart = 0;
  let battle = null;
  let cinematicTimers = [];
  let revealCounter = 0;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { raw = null; }
    if (!raw || typeof raw !== 'object') {
      const fresh = clone(DEFAULT_STATE);
      fresh.daily.date = todayKey();
      return fresh;
    }
    const s = Object.assign(clone(DEFAULT_STATE), raw);
    // migración de inventario antiguo (array)
    if (Array.isArray(raw.inventory)) {
      const names = raw.inventory.map(([n, q]) => [String(n).toLowerCase(), q]);
      const find = (needle) => names.find(([n]) => n.includes(needle))?.[1];
      s.inventory = {
        crystals: find('cristal') ?? DEFAULT_STATE.inventory.crystals,
        essence: find('esencia') ?? DEFAULT_STATE.inventory.essence,
        scrolls: find('pergamino') ?? DEFAULT_STATE.inventory.scrolls,
        flame: find('llama') ?? 0,
        ficha: find('ficha') ?? 0
      };
    } else {
      s.inventory = Object.assign({}, DEFAULT_STATE.inventory, raw.inventory || {});
    }
    s.inventory.ficha = Math.max(0, Number(s.inventory.ficha) || 0);
    s.inventory.flame = Math.max(0, Number(s.inventory.flame) || 0);
    // evento del Dios Samil (se conserva el progreso existente de Samil)
    s.samilEvent = Object.assign({ bossDefeated: false, clears: 0, pulls: 0 }, raw.samilEvent || {});
    s.samilEvent.bossDefeated = !!s.samilEvent.bossDefeated;
    s.samilEvent.clears = Math.max(0, Math.floor(Number(s.samilEvent.clears) || 0));
    s.samilEvent.pulls = Math.max(0, Math.floor(Number(s.samilEvent.pulls) || 0));
    // activos
    s.owned = raw.owned && typeof raw.owned === 'object' ? raw.owned : clone(defaultOwned);
    Object.keys(s.owned).forEach(id => {
      if (!HERO_BY_ID[id]) return;
      s.owned[id] = Object.assign({ level: 1, xp: 0, stars: HERO_BY_ID[id].stars, ascension: 0, shards: 0, awakened: false }, s.owned[id]);
    });
    // equipo
    s.team = Array.isArray(raw.team) ? raw.team.filter(id => HERO_BY_ID[id]) : clone(DEFAULT_STATE.team);
    if (!s.team.length) s.team = ['goku'];
    // progreso de mundos (se comprueba sobre el guardado bruto: Object.assign ya rellenó los valores por defecto)
    const legacyWorld = clamp(Math.floor(Number(raw.world) || 0), 0, WORLDS.length - 1);
    if (!Array.isArray(raw.progress) || raw.progress.length !== WORLDS.length) {
      s.progress = WORLDS.map((_, i) => (i < legacyWorld ? 10 : i === legacyWorld ? 1 : 0));
    } else {
      s.progress = raw.progress.map(n => clamp(Math.floor(Number(n) || 0), 0, 10));
    }
    if (!Array.isArray(raw.worldCleared) || raw.worldCleared.length !== WORLDS.length) {
      s.worldCleared = WORLDS.map((_, i) => i < legacyWorld);
    } else {
      s.worldCleared = raw.worldCleared.map(Boolean);
    }
    s.world = clamp(Math.floor(Number(s.world) || 0), 0, WORLDS.length - 1);
    s.stage = clamp(Math.floor(Number(s.stage) || 1), 1, 10);
    if (!s.progress[s.world]) s.progress[s.world] = 1;
    s.stage = Math.min(s.stage, Math.max(1, s.progress[s.world] || 1));
    s.pity = clamp(Number(s.pity) || 0, 0, 9);
    s.divinePulls = Math.max(0, Number(s.divinePulls) || 0);
    s.level = Math.max(1, Math.floor(Number(s.level) || 1));
    s.xp = clamp(Math.floor(Number(s.xp) || 0), 0, 99);
    s.prestige = clamp(Math.floor(Number(s.prestige) || 0), 0, PRESTIGE_MAX);
    s.daily = Object.assign({ date: '', login: 1, wins: 0, summons: 0, stages: 0, bosses: 0, claimed: {} }, raw.daily || {});
    s.shop = Object.assign({ dailyClaimed: false, bought: {} }, raw.shop || {});
    s.artStyle = 'realistic';
    return s;
  }

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* modo privado */ }
  }

  function ensureDaily() {
    const t = todayKey();
    if (!state.daily || state.daily.date !== t) {
      state.daily = { date: t, login: 1, wins: 0, summons: 0, stages: 0, bosses: 0, claimed: {} };
      state.shop = { dailyClaimed: false, bought: {} };
      save();
    }
  }
  ensureDaily();

  function migrateAll() {
    // guarda por si el archivo guardado está incompleto
    if (!Array.isArray(state.team) || !state.team.length) state.team = ['goku'];
    state.team.forEach(id => {
      if (!state.owned[id]) state.owned[id] = { level: 1, xp: 0, stars: HERO_BY_ID[id].stars, ascension: 0, shards: 0, awakened: false };
    });

    // Triple X y el saldo global se incluyen en la migración para partidas nuevas y existentes.
    ['nocthys', 'aurelia', 'scarlet', 'nyx'].forEach(id => {
      const hero = HERO_BY_ID[id];
      if (!hero) return;
      if (!state.owned[id]) {
        state.owned[id] = { level: 1, xp: 0, stars: hero.stars, ascension: 0, shards: 0, awakened: false };
      }
    });
    state.gems = 9999999;
    save();
  }
  migrateAll();

  /* ================================ UTILIDADES ================================ */
  function toast(msg, kind = '') {
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.innerHTML = `<span class="toast-dot"></span><span>${msg}</span>`;
    $('#toast-stack').append(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, 2700);
  }

  function openModal(html, className = '', _opts = {}) {
    const modal = $('#modal');
    modal.className = `modal ${className}`.trim();
    modal.innerHTML = html;
    modal.scrollTop = 0;
    $('#modal-backdrop').classList.add('open');
    $('#modal-backdrop').setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }


  function closeModal(fromNavigate = false) {
    $('#modal-backdrop').classList.remove('open');
    $('#modal-backdrop').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    // Nunca dejar una pantalla vacía tras cerrar un modal (p. ej. el evento tras una batalla).
    if (!fromNavigate && !battle?.active && !$('.view.active')) navigate('adventure');
  }

  function rarityClass(r) { return 'rarity-' + String(r).toLowerCase(); }
  function elementClass(el) { return 'el-' + String(el).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-'); }

  function elementColor(el) { return ELEMENT_COLOR[el] || '#ffcf69'; }

  function heroStats(hero, owned, opts = {}) {
    const o = owned || { level: 1, stars: hero.stars, ascension: 0, awakened: false };
    const level = clamp(o.level || 1, 1, 100);
    const stars = clamp(o.stars || hero.stars, 1, 10);
    const lv = 1 + (level - 1) * 0.014;
    const star = 1 + (stars - hero.stars) * 0.10 + Math.max(0, stars - 7) * 0.02;
    const awaken = (hero.id === 'samil' && o.awakened) ? 1.22 : 1;
    const ascBonus = 1 + clamp(o.ascension || 0, 0, 10) * 0.025;
    const prestige = 1 + clamp(state.prestige || 0, 0, PRESTIGE_MAX) * PRESTIGE_BONUS;
    const hp = Math.round(hero.base.hp * lv * star * awaken * ascBonus * prestige);
    const atk = Math.round(hero.base.atk * lv * star * awaken * ascBonus * prestige);
    const def = Math.round(hero.base.def * lv * star * awaken * ascBonus * prestige);
    const power = Math.round(hp * 0.16 + atk * 3.2 + def * 2.1);
    return { hp, atk, def, power, level, stars };
  }

  function teamPower() {
    return state.team.reduce((sum, id) => sum + heroStats(HERO_BY_ID[id], state.owned[id]).power, 0);
  }

  function rewardText(reward) {
    const bits = [];
    if (reward.gold) bits.push(`+${fmt(reward.gold)} ◈`);
    if (reward.gems) bits.push(`+${fmt(reward.gems)} ◆`);
    if (reward.crystals) bits.push(`+${reward.crystals} ✦`);
    if (reward.essence) bits.push(`+${reward.essence} ◆`);
    if (reward.scrolls) bits.push(`+${reward.scrolls} ▤`);
    if (reward.flame) bits.push(`+${reward.flame} ☀`);
    if (reward.ficha) bits.push(`+${reward.ficha} ❖ Ficha del Dios Samil`);
    if (reward.xp) bits.push(`+${fmt(reward.xp)} EXP`);
    return bits.join(' · ');
  }

  function giveReward(reward, silent = false) {
    if (!reward) return;
    if (reward.gold) state.gold += reward.gold;
    if (reward.gems) state.gems += reward.gems;
    if (reward.crystals) state.inventory.crystals += reward.crystals;
    if (reward.essence) state.inventory.essence += reward.essence;
    if (reward.scrolls) state.inventory.scrolls += reward.scrolls;
    if (reward.flame) state.inventory.flame += reward.flame;
    if (reward.ficha) state.inventory.ficha = (state.inventory.ficha || 0) + reward.ficha;
    if (reward.xp) {
      state.xp += reward.xp;
      while (state.xp >= 100) { state.xp -= 100; state.level++; state.talents++; }
    }
    if (!silent) {
      save(); updateChrome();
      toast(rewardText(reward), 'reward');
    }
  }

  function updateChrome() {
    const gold = $('#gold-count'), gems = $('#gem-count'), lvl = $('#account-level'), owned = $('#owned-count');
    if (gold) gold.textContent = fmt(state.gold);
    if (gems) gems.textContent = fmt(state.gems);
    if (lvl) lvl.textContent = state.level;
    const pChip = $('#prestige-chip');
    if (pChip) {
      const p = state.prestige || 0;
      pChip.hidden = p <= 0;
      pChip.textContent = `✦${p}`;
    }
    const playerChip = $('#player-chip');
    if (playerChip) playerChip.setAttribute('aria-label', `Prestigio del viajero: nivel ${state.level}, prestigio ${state.prestige || 0} de ${PRESTIGE_MAX}. Abrir renacer`);
    if (owned) owned.textContent = String(Object.keys(state.owned).filter(id => HERO_BY_ID[id]).length).padStart(2, '0');
    const dot = $('#mission-dot');
    if (dot) dot.classList.toggle('show', hasClaimableMission());
    const corner = $('#samil-event-corner');
    const cornerStatus = $('#event-corner-status');
    const cornerDot = $('#event-corner-status-dot');
    if (corner) {
      const ev = state.samilEvent || {};
      const ownedSamil = state.owned.samil;
      const hasFicha = (state.inventory.ficha || 0) > 0;
      let status = 'Derrota al jefe';
      if (ownedSamil && ownedSamil.awakened) status = 'Dios Demoníaco despierto';
      else if (hasFicha) status = 'Ficha lista · Despertar';
      else if (ev.bossDefeated) status = 'Jefe vencido · Gacha exclusiva';
      if (cornerStatus) cornerStatus.textContent = status;
      corner.classList.toggle('done', !!(ownedSamil && ownedSamil.awakened));
      corner.classList.toggle('ready', hasFicha && !(ownedSamil && ownedSamil.awakened));
      if (cornerDot) cornerDot.classList.toggle('ready', hasFicha || !!ev.bossDefeated);
      corner.title = 'Evento: Demonios vs Ángeles · ' + status;
    }
    const sound = $('#sound-toggle');
    if (sound) {
      sound.textContent = state.sound ? '♪' : '×';
      sound.classList.toggle('muted', !state.sound);
      sound.setAttribute('aria-pressed', String(!!state.sound));
    }
    $$('.nav-item, .mobile-nav button').forEach(b => {
      if (b.dataset.view) b.classList.toggle('active', b.dataset.view === currentView);
    });
  }

  function hasClaimableMission() {
    return MISSIONS.some(m => {
      const progress = state.daily[m.key] || 0;
      return progress >= m.target && !state.daily.claimed?.[m.id];
    });
  }

  /* ================================ AUDIO ================================ */
  const AudioEngine = (() => {
    let ctx = null;
    let master = null;
    function ensure() {
      if (!state.sound) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.11;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function tone(freq, start, dur, type = 'triangle', gain = 0.22) {
      const c = ensure(); if (!c) return;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, c.currentTime + start);
      g.gain.setValueAtTime(0, c.currentTime + start);
      g.gain.linearRampToValueAtTime(gain, c.currentTime + start + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
      o.connect(g); g.connect(master);
      o.start(c.currentTime + start);
      o.stop(c.currentTime + start + dur + 0.05);
    }
    function noise(start, dur, gain = 0.1, freq = 900) {
      const c = ensure(); if (!c) return;
      const len = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = c.createBufferSource(); src.buffer = buf;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
      const g = c.createGain(); g.gain.value = gain;
      src.connect(f); f.connect(g); g.connect(master);
      src.start(c.currentTime + start);
    }
    function sfx(kind) {
      if (!state.sound) return;
      switch (kind) {
        case 'click': tone(680, 0, 0.07, 'square', 0.1); break;
        case 'hit': noise(0, 0.12, 0.16, 700); tone(130, 0, 0.1, 'sine', 0.16); break;
        case 'crit': noise(0, 0.14, 0.2, 1200); tone(880, 0, 0.09, 'square', 0.13); tone(1320, 0.04, 0.2, 'triangle', 0.1); break;
        case 'skill': tone(440, 0, 0.12, 'triangle', 0.15); tone(660, 0.07, 0.22, 'triangle', 0.14); tone(990, 0.16, 0.3, 'sine', 0.1); break;
        case 'ult': [220, 330, 440, 660, 880, 1320].forEach((f, i) => tone(f, i * 0.055, 0.5, 'sawtooth', 0.09)); noise(0.1, 0.5, 0.14, 1600); break;
        case 'win': [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.55, 'triangle', 0.13)); break;
        case 'lose': [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.5, 'sine', 0.14)); break;
        case 'summon': [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.6, 'sine', 0.1)); break;
        case 'claim': [660, 880, 1320].forEach((f, i) => tone(f, i * 0.08, 0.4, 'triangle', 0.1)); break;
        case 'divine': [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * 0.13, 1.8, i % 2 ? 'sine' : 'triangle', 0.13)); noise(0, 1.6, 0.04, 3200); break;
        case 'awaken': [392, 523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.09, 1.2, i % 2 ? 'triangle' : 'sine', 0.11)); noise(0.2, 1.2, 0.08, 2200); break;
      }
    }
    function playHeroMotif(id) {
      if (!state.sound) return;
      const motif = HERO_MOTIFS[id] || HERO_MOTIFS.goku;
      const base = HERO_BY_ID[id]?.rarity === 'UR' ? 0.05 : 0.04;
      motif.forEach((f, i) => {
        tone(f, i * base, 0.5, i % 2 ? 'triangle' : 'square', 0.11);
        if (i === motif.length - 1) tone(f / 2, i * base, 1.4, 'sine', 0.1);
      });
      if (HERO_BY_ID[id]?.rarity === 'DIVINO') {
        [2093, 2637, 3136].forEach((f, i) => tone(f, 0.2 + i * 0.14, 1.2, 'sine', 0.05));
      }
    }
    return { sfx, playHeroMotif };
  })();

  /* ================================ TARJETAS Y RETRATOS ================================ */
  function paintPortraits(root = document) {
    $$('canvas[data-portrait]', root).forEach(c => {
      ART.paintPortrait(c, c.dataset.portrait, { awakened: c.dataset.awakened === '1', artStyle: state.artStyle });
    });
  }

  function heroCardHTML(hero, opts = {}) {
    const owned = state.owned[hero.id];
    const unowned = !owned;
    const stars = owned ? owned.stars : hero.stars;
    const inTeam = state.team.includes(hero.id);
    const level = owned ? owned.level : 1;
    const reveal = opts.reveal ? ' reveal' : '';
    const delay = opts.delay != null ? ` style="--delay:${opts.delay}ms"` : '';
    const cl = ['hero-card', rarityClass(hero.rarity), opts.className || '', unowned ? 'unowned' : '', inTeam ? 'in-team' : '', reveal].filter(Boolean).join(' ');
    const starsHtml = `<span class="stars-on">${'✦'.repeat(stars)}</span><span class="stars-off">${'✦'.repeat(Math.max(0, 10 - stars))}</span>`;
    let sub = '';
    if (unowned) {
      sub = hero.id === 'samil' ? 'Gacha Divina o evento' : 'Aún no invocado';
    } else {
      sub = `NIV. ${level}${owned.awakened ? ' · DESPIERTO' : ''}`;
    }
    const artExtras = opts.reveal ? `<span class="reveal-sheen"></span>` : '';
    return `<article class="${cl}" data-hero="${hero.id}" tabindex="0" role="button" aria-label="${hero.name}, ${hero.rarity}"${delay}>
      <div class="hero-art">
        <canvas class="portrait-canvas" data-portrait="${hero.id}" data-awakened="${owned?.awakened ? '1' : '0'}"></canvas>
        ${artExtras}
        <span class="rarity-tag">${RARITY_LABEL[hero.rarity]}</span>
        <span class="element-chip ${elementClass(hero.element)}" style="--el:${elementColor(hero.element)}">${hero.element}</span>
        ${inTeam && !opts.reveal ? '<span class="team-badge">EN EQUIPO</span>' : ''}
        ${unowned ? `<div class="lock-overlay"><span class="lock-icon">${hero.id === 'samil' ? '☀' : '✦'}</span><small>${hero.id === 'samil' ? 'DIVINO' : 'BLOQUEADO'}</small></div>` : ''}
        <div class="star-row">${starsHtml}</div>
      </div>
      <div class="hero-info">
        <div class="hero-name-row"><strong>${hero.name}</strong>${owned?.shards ? `<span class="shard-count">+${owned.shards}</span>` : ''}</div>
        <small class="hero-specialty">${hero.title}</small>
        <small class="hero-series">${hero.series}</small>
        <div class="hero-meta"><span>${sub}</span>${owned ? `<span>${owned.ascension ? 'ASC. ' + owned.ascension : hero.element}</span>` : `<span>${hero.element}</span>`}</div>
      </div>
    </article>`;
  }

  function paintMiniPortrait(canvas, id, awakened) {
    if (!canvas) return;
    ART.paintThumb(canvas, id, { awakened: !!awakened });
  }

  /* ================================ NAVEGACIÓN ================================ */
  const VIEW_RENDERERS = {
    adventure: renderAdventure, summon: renderSummon, collection: renderCollection,
    missions: renderMissions, inventory: renderInventory, worlds: renderWorlds,
    ranking: renderRanking, shop: renderShop
  };

  const VIEW_TITLES = {
    adventure: 'Aventura', summon: 'Invocación', collection: 'Colección', missions: 'Misiones',
    inventory: 'Inventario', worlds: 'Mundos', ranking: 'Clasificación', shop: 'Tienda'
  };

  function navigate(view) {
    if (!VIEW_RENDERERS[view]) return;
    closeModal(true);
    if (view === 'adventure') {
      // El mapa de fases pausa la batalla en vivo sin destruirla ni forzar un reinicio.
      pauseBattleForMap();
    } else {
      // El resto de pantallas se abren sobre la batalla, que continúa en segundo plano.
      stopAdventureLoop();
      document.body.classList.remove('battle-open');
    }
    currentView = view;
    $$('.view').forEach(v => v.classList.remove('active'));
    const section = $('#view-' + view);
    if (section) section.classList.add('active');
    $('#sidebar')?.classList.remove('open');
    $('#menu-toggle')?.setAttribute('aria-expanded', 'false');
    document.title = `${VIEW_TITLES[view]} · NEON LEGENDS`;
    VIEW_RENDERERS[view]();
    updateChrome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- batalla en vivo ↔ mapa de aventura ---------- */
  function showBattleScreen(eventMode = false) {
    closeModal(true);
    stopAdventureLoop();
    $$('.view').forEach(v => v.classList.remove('active'));
    currentView = 'adventure';
    document.body.classList.add('battle-open');
    const screen = $('#battle-screen');
    if (screen) {
      screen.classList.add('open');
      screen.classList.toggle('event-battle', !!eventMode);
      screen.setAttribute('aria-hidden', 'false');
    }
    updateChrome();
  }

  function pauseBattleForMap() {
    const b = battle;
    if (!b || !b.active) return;
    if (!b.mapPaused) b.pausedBeforeMap = !!b.paused;
    b.mapPaused = true;
    b.paused = true;
    if (b.raf) cancelAnimationFrame(b.raf);
    b.raf = 0;
    const screen = $('#battle-screen');
    if (screen) {
      screen.classList.remove('open');
      screen.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('battle-open');
  }

  function resumeBattle() {
    const b = battle;
    const destinationChanged = b && !b.event && (b.worldIdx !== state.world || b.stage !== state.stage);
    if (!b || !b.active || b.over || destinationChanged) { startBattle(); return; }
    b.mapPaused = false;
    b.paused = !!b.pausedBeforeMap;
    b.pausedBeforeMap = false;
    showBattleScreen(!!b.event);
    b.last = performance.now();
    if (!b.raf) b.raf = requestAnimationFrame(battleLoop);
    updateBattleDOM();
    const pauseBtn = $('#b-pause');
    if (pauseBtn) pauseBtn.textContent = b.paused ? '▶' : '❚❚';
  }

  function discardPausedBattle() {
    if (battle && battle.active && battle.mapPaused) closeBrowserBattle();
  }

  function bindViewButtons() {
    // los botones data-view se gestionan por delegación global
  }

  /* ================================ AVENTURA ================================ */
  function stageTheme(worldIndex, stage, offset = 0) {
    const w = WORLDS[clamp(worldIndex, 0, WORLDS.length - 1)];
    const idx = ((stage - 1) + offset) % w.scenes.length;
    return w.scenes[idx];
  }

  function stageRewards(worldIndex = state.world, stage = state.stage) {
    return {
      gold: 110 + worldIndex * 72 + stage * 16,
      gems: 8 + worldIndex * 3,
      xp: 30 + worldIndex * 14 + stage * 4,
      crystals: stage === 10 ? 1 : 0
    };
  }

  function awakenedMap() {
    const map = {};
    state.team.forEach(id => { if (state.owned[id]?.awakened) map[id] = true; });
    return map;
  }

  function stopAdventureLoop() {
    if (adventureFrame) cancelAnimationFrame(adventureFrame);
    adventureFrame = 0;
  }

  function startAdventureLoop() {
    stopAdventureLoop();
    const canvas = $('#adventure-canvas');
    if (!canvas) return;
    const t0 = performance.now();
    const draw = () => {
      if (currentView !== 'adventure' || !document.body.contains(canvas)) { adventureFrame = 0; return; }
      const t = (performance.now() - t0) / 1000;
      const w = WORLDS[state.world];
      const theme = stageTheme(state.world, state.stage, 0);
      const aw = awakenedMap();
      ART.drawAdventure(canvas, theme, state.team, {
        enemy: state.stage === 10 ? w.boss.type : w.minions[0],
        time: t, awakenedMap: aw,
        modifier: aw.samil ? ((state.owned.samil && state.owned.samil.awakened) ? 'samil-demon' : 'samil') : undefined
      });
      adventureFrame = requestAnimationFrame(draw);
    };
    adventureFrame = requestAnimationFrame(draw);
  }

  function renderAdventure() {
    const w = WORLDS[state.world];
    const stage = state.stage;
    const theme = stageTheme(state.world, stage, 0);
    const isBoss = stage === 10;
    const title = w.stageTitles[stage - 1];
    const rw = stageRewards();
    const enemyPreview = isBoss ? w.boss.name : (ART.ENEMY_ART[w.minions[stage % 2]]?.name || ART.ENEMY_ART[w.minions[0]].name);
    const maxStage = clamp(state.progress[state.world] || 1, 1, 10);
    const pausedBattle = battle && battle.active && !battle.over && !battle.event
      && battle.worldIdx === state.world && battle.stage === stage && battle.paused;
    const nodes = Array.from({ length: 10 }, (_, i) => {
      const unlocked = i + 1 <= maxStage;
      const cleared = i + 1 < maxStage || (i + 1 === 10 && !!state.worldCleared?.[state.world]);
      const done = cleared;
      const current = i === stage - 1;
      const boss = i === 9;
      return `<button class="stage-node ${done ? 'done' : ''} ${current ? 'current' : ''} ${boss ? 'boss' : ''} ${unlocked ? '' : 'locked'}" data-stage="${i + 1}" aria-label="Fase ${i + 1}" ${unlocked ? '' : 'disabled'}>
        <span class="node-num">${unlocked ? (boss ? '♛' : done ? '✓' : i + 1) : '🔒'}</span>
        <small>${i + 1 === 10 ? 'JEFE' : 'FASE ' + (i + 1)}</small>
      </button>`;
    }).join('');
    const teamCards = state.team.map(id => heroCardHTML(HERO_BY_ID[id], { compact: true })).join('');
    const emptySlots = Array.from({ length: Math.max(0, 4 - state.team.length) }, () => `<button class="empty-team-slot" data-view="collection"><span>+</span><small>Añadir héroe</small></button>`).join('');
    const themeLabel = ART.SCENE_LABELS[theme] || theme;

    $('#view-adventure').innerHTML = `
      <div class="page-head adventure-head">
        <div>
          <span class="eyebrow">AVENTURA · MUNDO ${state.world + 1} DE ${WORLDS.length} · NIVEL INFINITO ${(state.infinityLevel || 0) + 1}</span>
          <h1>${w.name}</h1>
          <p>${w.desc}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
          <button class="primary-btn" id="resume-battle">▶ ${pausedBattle ? 'REANUDAR BATALLA' : 'VOLVER A LA BATALLA'}</button>
          <button class="ghost-btn" id="world-select">MAPA DE MUNDOS <b>↗</b></button>
        </div>
      </div>

      <section class="adventure-stage">
        <canvas id="adventure-canvas" width="1200" height="460"></canvas>
        <div class="stage-shade"></div>
        <div class="stage-copy">
          <span class="eyebrow">${isBoss ? '♛ BATALLA DE JEFE' : 'MISIÓN PRINCIPAL'}</span>
          <h2>${title}</h2>
          <p>${isBoss ? `El ${w.boss.name} aguarda al final de las tres oleadas.` : `Avanza por la fase ${stage} de 10 y derrota a las criaturas de ${themeLabel.toLowerCase()}.`}</p>
        </div>
        <div class="stage-badge"><small>${isBoss ? 'JEFE FINAL' : 'FASE'}</small><strong>${stage}<span>/10</span></strong></div>
        <div class="stage-bottom">
          <div class="stage-progress">
            <div class="stage-progress-label"><span>PROGRESO DEL MUNDO</span><b>${maxStage * 10}%</b></div>
            <div class="progress-track"><i style="width:${maxStage * 10}%"></i></div>
          </div>
          <button class="primary-btn battle-cta" id="start-battle"><span class="btn-icon">${pausedBattle ? '▶' : '⚔'}</span> ${pausedBattle ? 'REANUDAR BATALLA EN PAUSA' : 'ENTRAR A LA BATALLA'} <small>AUTO</small></button>
        </div>
      </section>

      <div class="adventure-meta">
        <span class="meta-pill auto"><i class="pulse-dot"></i> ${pausedBattle ? 'BATALLA EN PAUSA · ELIGE FASE Y REANUDA' : 'BATALLA 100% AUTOMÁTICA · CICLO ' + ((state.infinityLevel || 0) + 1)}</span>
        <span class="meta-pill"><span class="muted">Próximo rival:</span> <b>${enemyPreview}</b></span>
        <span class="meta-pill"><span class="muted">Escenario:</span> <b>${themeLabel}</b></span>
        <span class="meta-pill rewards"><span class="muted">Recompensa:</span> <b>+${fmt(rw.gold)} ◈</b> · <b>+${rw.gems} ◆</b>${rw.crystals ? ` · <b>+${rw.crystals} ✦</b>` : ''}</span>
      </div>

      <div class="quick-stats">
        <div class="stat-card"><span class="stat-icon cyan">✧</span><div><small>PODER DEL EQUIPO</small><strong>${fmt(teamPower())}</strong></div></div>
        <div class="stat-card"><span class="stat-icon gold">◈</span><div><small>VICTORIAS</small><strong>${fmt(state.wins)}</strong></div></div>
        <div class="stat-card"><span class="stat-icon pink">▣</span><div><small>FASES SUPERADAS</small><strong>${fmt(state.clears)}</strong></div></div>
        <div class="stat-card"><span class="stat-icon violet">✦</span><div><small>GARANTÍA ESTELAR</small><strong>${10 - state.pity} <em>tiradas</em></strong></div></div>
      </div>

      <section class="panel route-panel">
        <div class="panel-head">
          <div><span class="eyebrow">RUTA DEL MUNDO</span><h3>10 fases hacia el jefe final</h3></div>
          <span class="route-count">${stage} / 10</span>
        </div>
        <div class="stage-path">${nodes}</div>
        <div class="route-labels"><span>Inicio</span><span>${w.boss.name}</span></div>
      </section>

      <section class="team-section">
        <div class="section-head">
          <div><span class="eyebrow">ESCUADRÓN</span><h3>Equipo activo</h3></div>
          <button class="ghost-btn" data-view="collection">EDITAR EQUIPO <b>↗</b></button>
        </div>
        <div class="team-grid">${teamCards}${emptySlots}</div>
      </section>
    `;
    paintPortraits($('#view-adventure'));
    $('#world-select').onclick = () => navigate('worlds');
    $('#resume-battle').onclick = () => resumeBattle();
    $('#start-battle').onclick = () => resumeBattle();
    $$('.stage-node', $('#view-adventure')).forEach(n => {
      n.onclick = () => {
        if (n.disabled) return;
        const target = Number(n.dataset.stage);
        if (target === state.stage) return;
        discardPausedBattle();
        state.stage = target;
        save();
        renderAdventure();
      };
    });
    startAdventureLoop();
  }

  /* ================================ INVOCACIÓN ================================ */
  function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function rollStandard() {
    if (state.pity >= 9) {
      state.pity = 0;
      const id = Math.random() < 0.18 ? randomFrom(POOLS.UR) : randomFrom(POOLS.SSR);
      return { hero: HERO_BY_ID[id], guaranteed: true };
    }
    const r = Math.random() * 100;
    let rarity = 'R';
    if (r < STANDARD_RATES.UR) rarity = 'UR';
    else if (r < STANDARD_RATES.UR + STANDARD_RATES.SSR) rarity = 'SSR';
    else if (r < STANDARD_RATES.UR + STANDARD_RATES.SSR + STANDARD_RATES.SR) rarity = 'SR';
    const id = randomFrom(POOLS[rarity]);
    if (rarity === 'UR' || rarity === 'SSR') state.pity = 0; else state.pity++;
    return { hero: HERO_BY_ID[id], guaranteed: false };
  }

  function rollDivine() {
    const r = Math.random() * 100;
    if (r < DIVINE_SAMI_RATE) return HERO_BY_ID.samil;
    if (r < DIVINE_SAMI_RATE + DIVINE_NUBESITA_RATE) return HERO_BY_ID.nubesita;
    const rarityRoll = Math.random() * 100;
    let rarity = 'R';
    if (rarityRoll < 3) rarity = 'UR';
    else if (rarityRoll < 18) rarity = 'SSR';
    else if (rarityRoll < 53) rarity = 'SR';
    return HERO_BY_ID[randomFrom(POOLS[rarity])];
  }

  function applyHeroResult(hero) {
    let owned = state.owned[hero.id];
    if (!owned) {
      state.owned[hero.id] = { level: 1, xp: 0, stars: hero.stars, ascension: 0, shards: 0, awakened: false };
      if (hero.id === 'samil') state.inventory.flame = (state.inventory.flame || 0) + 1;
      return { hero, isNew: true, shards: 0 };
    }
    owned.shards = (owned.shards || 0) + 1;
    if (owned.level < 100) owned.level++;
    return { hero, isNew: false, shards: 1 };
  }

  function rateRows(rates, divine = false) {
    const rows = divine
      ? [['DIVINO · Samil', rates.DIVINO, '#ffe08a'], ['UR', rates.UR, '#ffcf69'], ['SSR', rates.SSR, '#ff64ae'], ['SR', rates.SR, '#a88bff'], ['R', rates.R, '#73e0a4']]
      : [['UR', rates.UR, '#ffcf69'], ['SSR', rates.SSR, '#ff64ae'], ['SR', rates.SR, '#a88bff'], ['R', rates.R, '#73e0a4']];
    return rows.map(([name, val, color]) => `<div class="rate-row"><span><i class="rate-dot" style="background:${color}"></i>${name}</span><b>${val}%</b></div>`).join('');
  }

  function renderSummon() {
    const recentIds = state.recentPulls && state.recentPulls.length
      ? state.recentPulls.slice(-10).reverse()
      : ['goku', 'luffy', 'zero', 'tanjiro'];
    const lastCards = recentIds.map(id => heroCardHTML(HERO_BY_ID[id], { compact: true })).join('');
    const cheap = (cost) => state.gems >= cost ? '' : ' short';
    $('#view-summon').innerHTML = `
      <div class="page-head summon-head">
        <div>
          <span class="eyebrow">CENTRO DE INVOCACIÓN</span>
          <h1>Invoca a los elegidos</h1>
          <p>Elige tu portal: el Festival Estelar garantiza un SSR+ en cada décimo intento, la Gacha Divina ofrece a Samil y Nubesita, y Triple X reúne a cuatro campeones exclusivos.</p>
        </div>
        <div class="gem-wallet"><span class="gem-icon">◆</span><span><small>TUS GEMAS</small><b>${fmt(state.gems)}</b></span></div>
      </div>

      <div class="summon-grid">
        <section class="summon-card standard-card">
          <div class="summon-pattern"></div>
          <div class="summon-copy">
            <span class="eyebrow">BANNER ESTELAR</span>
            <h2>Festival de<br>Estrellas</h2>
            <p>Goku, Naruto, Gojo y Luffy brillan con más fuerza. Un heredero de leyenda espera al final de cada décimo intento.</p>
            <div class="rate-chips"><span>UR 1.5%</span><span>SSR 8.5%</span><span>SR 25%</span><span>R 65%</span></div>
            <div class="pity-block">
              <div class="pity-line"><span>Garantía SSR+</span><b>${10 - state.pity} / 10 tiradas</b></div>
              <div class="pity-bar"><i style="width:${state.pity * 10}%"></i></div>
            </div>
            <div class="pull-btns">
              <button class="primary-btn pull-btn${cheap(80)}" id="pull1">INVOCAR ×1 <small>80 ◆</small></button>
              <button class="secondary-btn pull-btn${cheap(800)}" id="pull10">INVOCAR ×10 <small>800 ◆</small></button>
            </div>
            <span class="summon-footnote">Fragmentos al repetir · +1 nivel por duplicado</span>
          </div>
          <div class="summon-featured">
            <canvas class="feat-canvas feat-goku" data-portrait="goku"></canvas>
            <canvas class="feat-canvas feat-luffy" data-portrait="luffy"></canvas>
          </div>
        </section>

        <section class="summon-card divine-card">
          <div class="divine-aura"></div>
          <div class="divine-rays"></div>
          <div class="summon-copy">
            <span class="divine-badge">☀ GACHA DIVINA · EXCLUSIVA</span>
            <h2 class="divine-title">Samil, el<br>Ángel Divino</h2>
            <p>El primer héroe divino: un ángel de alas blancas y halo dorado. Con la Ficha del Dios Samil despierta su forma demoníaca carmesí.</p>
            <div class="divine-rate">
              <small>PROBABILIDAD POR TIRADA</small>
              <strong>1<em>%</em></strong>
              <span>Samil exclusivo · Sin garantía · 1 entre 100 tiradas</span>
            </div>
            <div class="divine-mini-rates">Samil 1% · UR 3% · SSR 15% · SR 35% · R 46%</div>
            <div class="pull-btns">
              <button class="gold-btn pull-btn${cheap(300)}" id="divine1">INVOCAR ×1 <small>300 ◆</small></button>
              <button class="secondary-gold pull-btn${cheap(3000)}" id="divine10">INVOCAR ×10 <small>3,000 ◆</small></button>
            </div>
            <div class="divine-links">
              <button class="link-btn" id="samil-preview">VER A SAMIL <b>↗</b></button>
              <span class="pull-counter">Tiradas divinas: <b>${fmt(state.divinePulls)}</b></span>
            </div>
          </div>
          <div class="divine-feature">
            <div class="divine-halo"></div>
            <canvas class="divine-art-canvas" data-portrait="samil" data-awakened="0"></canvas>
          </div>
        </section>
      </div>

      <section class="triple-x-banner" aria-label="Gacha Triple X">
        <div class="triple-x-copy">
          <span class="eyebrow">✕ COLECCIÓN EXCLUSIVA</span>
          <h2>TRIPLE X</h2>
          <p>Cuatro campeones, un nuevo destino. Cada invocación entrega a uno de ellos.</p>
          <div class="rate-chips"><span>Nocthys 25%</span><span>Aurelia 25%</span><span>Scarlet 25%</span><span>Nyx 25%</span></div>
          <div class="pull-btns">
            <button class="primary-btn pull-btn${cheap(TRIPLE_X_COST)}" id="triple-x1">INVOCAR ×1 <small>120 ◆</small></button>
            <button class="secondary-btn pull-btn${cheap(TRIPLE_X_COST * 10)}" id="triple-x10">INVOCAR ×10 <small>1,200 ◆</small></button>
          </div>
          <span class="summon-footnote">Solo personajes Triple X · Sin garantía adicional · Duplicados: +1 fragmento y nivel</span>
        </div>
        <div class="triple-x-roster">
          ${TRIPLE_X_POOL.map(id => `<button type="button" class="triple-x-hero" data-triple-preview="${id}" aria-label="Ver a ${HERO_BY_ID[id].name}"><canvas data-portrait="${id}"></canvas><span>${HERO_BY_ID[id].name}</span></button>`).join('')}
        </div>
      </section>

      <div class="summon-bottom">
        <section class="panel pull-history-panel">
          <div class="panel-head">
            <div><span class="eyebrow">REGISTRO</span><h3>Últimas invocaciones</h3></div>
            <span class="muted small">Se guardan las 10 más recientes</span>
          </div>
          <div class="last-pulls">${lastCards}</div>
        </section>
        <aside class="panel rates-panel">
          <div class="panel-head"><div><span class="eyebrow">TRANSPARENCIA</span><h3>Probabilidades</h3></div></div>
          <div class="rates-cols">
            <div><h4>Estelar</h4>${rateRows(STANDARD_RATES)}</div>
            <div><h4>Divina</h4>${rateRows(DIVINE_RATES, true)}</div>
          </div>
          <p class="fine-print">La garantía estelar entrega un SSR o UR como máximo en la décima tirada sin alta rareza. Triple X tiene un 25% por personaje y no afecta a la garantía estelar. Samil aparece en la Gacha Divina compartida con el evento Nubes.</p>
        </aside>
      </div>
    `;
    paintPortraits($('#view-summon'));
    $('#pull1').onclick = () => pullStandard(1);
    $('#pull10').onclick = () => pullStandard(10);
    $('#divine1').onclick = () => pullDivine(1);
    $('#divine10').onclick = () => pullDivine(10);
    $('#triple-x1').onclick = () => pullTripleX(1);
    $('#triple-x10').onclick = () => pullTripleX(10);
    $$('[data-triple-preview]', $('#view-summon')).forEach(button => {
      button.onclick = () => { AudioEngine.sfx('click'); openHeroModal(button.dataset.triplePreview, { preview: true }); };
    });
    $('#samil-preview').onclick = () => { AudioEngine.sfx('click'); openHeroModal('samil', { preview: true }); };
  }

  function finishPulls(results, banner) {
    state.daily.summons = (state.daily.summons || 0) + results.length;
    state.recentPulls = results.map(r => r.hero.id).slice(-10);
    if (banner === 'event') {
      state.samilEvent = state.samilEvent || { bossDefeated: false, clears: 0, pulls: 0 };
      state.samilEvent.pulls = (state.samilEvent.pulls || 0) + results.length;
    }
    save();
    updateChrome();
    const gotSamil = results.some(r => r.hero.id === 'samil');
    renderSummon();
    if (gotSamil) {
      state.samilUnlocked = true;
      save();
      AudioEngine.sfx('divine');
      divineReveal(() => showPullResults(results, banner));
    } else {
      AudioEngine.sfx('summon');
      showPullResults(results, banner);
    }
  }

  function pullStandard(count) {
    const cost = count * 80;
    if (state.gems < cost) { toast('Gemas insuficientes. Necesitas ' + fmt(cost) + ' ◆', 'warn'); AudioEngine.sfx('click'); return; }
    state.gems -= cost;
    const results = [];
    for (let i = 0; i < count; i++) {
      const rolled = rollStandard();
      const applied = applyHeroResult(rolled.hero);
      results.push(Object.assign({ guaranteed: rolled.guaranteed }, applied));
    }
    finishPulls(results, 'standard');
  }

  function pullDivine(count) {
    const cost = count * 300;
    if (state.gems < cost) { toast('Gemas insuficientes. Necesitas ' + fmt(cost) + ' ◆', 'warn'); AudioEngine.sfx('click'); return; }
    state.gems -= cost;
    state.divinePulls = (state.divinePulls || 0) + count;
    const results = [];
    for (let i = 0; i < count; i++) {
      const hero = rollDivine();
      const applied = applyHeroResult(hero);
      results.push(applied);
    }
    finishPulls(results, 'divine');
  }

  function pullTripleX(count) {
    const cost = count * TRIPLE_X_COST;
    if (state.gems < cost) { toast('Gemas insuficientes. Necesitas ' + fmt(cost) + ' ◆', 'warn'); AudioEngine.sfx('click'); return; }
    state.gems -= cost;
    const results = [];
    for (let i = 0; i < count; i++) results.push(applyHeroResult(HERO_BY_ID[randomFrom(TRIPLE_X_POOL)]));
    finishPulls(results, 'triple-x');
  }

  /* ---------- gacha exclusiva cerrada (compatibilidad) ---------- */
  function rollEvent() {
    return rollDivine();
  }

  function pullEvent(count) {
    closeModal();
    renderSummon();
    setTimeout(() => {
      if (typeof pullDivine === 'function') pullDivine(count);
    }, 20);
  }

  function openSamilEvent() {
    // El evento puede abrirse mientras la batalla principal continúa en segundo plano.
    const ev = state.samilEvent || { bossDefeated: false, clears: 0, pulls: 0 };
    const owned = state.owned.samil;
    const awakened = !!(owned && owned.awakened);
    const fichas = state.inventory.ficha || 0;
    const cost = 300;
    const cheap = (c) => state.gems >= c ? '' : ' short';
    const bossLabel = ev.bossDefeated ? 'VOLVER A DESAFIAR A LA NUBE DEL JUICIO' : 'DESAFIAR A LA NUBE DEL JUICIO';
    openModal(`
      <div class="event-modal nubes-event ${ev.bossDefeated ? 'boss-down' : ''} ${awakened ? 'samil-awakened-ready' : ''}">
        <button class="modal-close" data-close-modal aria-label="Cerrar">×</button>
        <div class="event-hero">
          <div class="event-banner">
            <span class="event-ribbon">☁ EVENTO ESPECIAL · NUBES</span>
            <h2>NUBES</h2>
            <p class="event-sub">Danza entre cielo y viento</p>
            <p class="event-desc">Las alturas despiertan bajo un cielo de tormenta. Derrota a <b>Nube del Juicio</b> para obtener la <b>Ficha del Dios Samil ❖</b> y usa la <b>Gacha Divina</b> compartida.</p>
            <div class="event-stats">
              <span><small>JEFE</small><b>${ev.bossDefeated ? 'DERROTADO' : 'PENDIENTE'}</b></span>
              <span><small>VICTORIAS</small><b>${fmt(ev.clears || 0)}</b></span>
              <span><small>FICHAS</small><b>❖ ${fmt(fichas)}</b></span>
              <span><small>INVOCACIONES DIVINAS</small><b>${fmt(state.divinePulls || 0)}</b></span>
            </div>
          </div>
          <div class="event-art">
            <span class="event-art-glow" aria-hidden="true"></span>
            <canvas class="event-portrait" data-portrait="samil" data-awakened="${awakened ? '1' : '0'}" aria-hidden="true"></canvas>
            <span class="event-form-chip">${awakened ? '✦ FORMA DESPIERTA DE SAMIL' : 'SAMIL · FORMA CELESTIAL'}</span>
          </div>
        </div>

        <section class="event-roster" aria-label="Campeones de las Nubes">
          <div class="event-roster-heading">
            <span class="eyebrow">☁ CAMPEONES DE LAS ALTURAS</span>
            <small>Samil · Nubesita · Nube del Juicio</small>
          </div>
          <div class="event-roster-list" aria-hidden="true">
            <div class="event-roster-card cloud"><canvas data-portrait="samil" data-awakened="${awakened ? '1' : '0'}"></canvas><span>Samil</span></div>
            <div class="event-roster-card cloud"><canvas data-portrait="nubesita"></canvas><span>Nubesita</span></div>
            <div class="event-roster-card cloud boss"><canvas data-portrait="nubesBoss"></canvas><span>Nube del Juicio</span></div>
          </div>
        </section>

        <div class="event-grid">
          <section class="event-panel event-boss-panel">
            <span class="eyebrow">♛ JEFE PRINCIPAL</span>
            <h3>Nube del Juicio · Titán del Cielo Tormentoso</h3>
            <p>Combate automático en las alturas. La victoria conserva el progreso de Samil y concede la <b>Ficha del Dios Samil ❖</b> para su despertar.</p>
            <div class="event-reward">
              <span class="event-reward-icon">❖</span>
              <div><small>RECOMPENSA GARANTIZADA</small><b>Ficha del Dios Samil ×1</b></div>
            </div>
            <button class="gold-btn event-boss-btn" id="event-boss-btn">⚔ ${bossLabel}</button>
          </section>

          <section class="event-panel event-gacha-panel">
            <span class="eyebrow">✦ GACHA DIVINA COMPARTIDA</span>
            <h3>Invocaciones de las Nubes</h3>
            <div class="event-rate-box">
              <strong>1<em>% Samil</em></strong>
              <small>NUBESITA 2% · GACHA DIVINA COMPARTIDA</small>
            </div>
            <div class="event-rate-chips"><span>SAMIL 1%</span><span>NUBESITA 2%</span><span>DIVINO 3%</span><span>UR 3%</span><span>SSR 15%</span><span>SR 35%</span><span>R 44%</span></div>
            <div class="event-pull-row">
              <button class="gold-btn${cheap(cost)}" id="event-pull1">INVOCAR ×1 <small>${fmt(cost)} ◆</small></button>
              <button class="secondary-gold${cheap(cost * 10)}" id="event-pull10">INVOCAR ×10 <small>${fmt(cost * 10)} ◆</small></button>
            </div>
            <p class="event-gacha-note">Samil mantiene su ficha, su progreso y su forma despierta. Samil es exclusivo de esta invocación divina.</p>
          </section>
        </div>

        <div class="event-footer">
          ${owned ? `<button class="primary-btn" id="event-awaken">${awakened ? 'VER FORMA DESPIERTA' : (fichas > 0 ? 'IR AL DESPERTAR DE SAMIL' : 'VER A SAMIL')}</button>` : '<span class="event-owned-hint">Aún no has invocado a Samil. Consigue su ficha derrotando a la Nube del Juicio.</span>'}
          <span class="event-wallet">◆ ${fmt(state.gems)} gemas disponibles</span>
        </div>
      </div>
    `, 'wide event-modal-shell');
    paintPortraits($('#modal'));
    $$('[data-close-modal]', $('#modal')).forEach(b => b.onclick = () => closeModal());
    $('#event-boss-btn').onclick = () => { AudioEngine.sfx('click'); closeModal(); startEventBattle(); };
    $('#event-pull1').onclick = () => { AudioEngine.sfx('click'); pullEvent(1); };
    $('#event-pull10').onclick = () => { AudioEngine.sfx('click'); pullEvent(10); };
    const awakenBtn = $('#event-awaken');
    if (awakenBtn) awakenBtn.onclick = () => {
      AudioEngine.sfx('click');
      closeModal();
      navigate('collection');
      setTimeout(() => openHeroModal('samil', {}), 80);
    };
  }

  function showPullResults(results, banner) {
    const newCount = results.filter(r => r.isNew).length;
    const shardCount = results.filter(r => !r.isNew).length;
    const title = banner === 'divine' ? 'Invocación Divina' : banner === 'event' ? 'Gacha del Dios Samil' : banner === 'triple-x' ? 'Invocación Triple X' : 'Invocación Estelar';
    const subtitle = banner === 'divine'
      ? 'El cielo ha escuchado tu llamada.'
      : banner === 'event'
        ? 'El santuario carmesí responde a tu ofrenda.'
        : banner === 'triple-x' ? 'Los campeones de Triple X responden a tu llamada.' : 'Las estrellas han elegido a tus nuevos aliados.';
    const portalLabel = banner === 'divine' ? '☀ PORTAL DIVINO' : banner === 'event' ? '☠ EVENTO · DEMONIOS VS ÁNGELES' : banner === 'triple-x' ? '✕ PORTAL TRIPLE X' : '✦ PORTAL ESTELAR';
    const hasSamil = results.some(r => r.hero.id === 'samil');
    const cards = results.map((r, i) => {
      const cls = r.hero.id === 'samil' ? ' samil-result' : '';
      return `<div class="pull-result-wrap${cls}">${heroCardHTML(r.hero, { reveal: true, delay: i * 70, className: 'pull-card' })}<span class="pull-result-tag ${r.isNew ? 'new' : 'dup'}">${r.isNew ? 'NUEVO' : '+1 fragmento'}</span></div>`;
    }).join('');
    openModal(`
      <div class="pull-result-modal ${banner}">
        <button class="modal-close" data-close-modal aria-label="Cerrar">×</button>
        <div class="pull-result-head">
          <span class="eyebrow">${portalLabel}</span>
          <h2>${title}</h2>
          <p>${subtitle}</p>
        </div>
        <div class="pull-summary">
          <span><b>${results.length}</b> invocaciones</span>
          <span><b>${newCount}</b> nuevos</span>
          <span><b>${shardCount}</b> fragmentos</span>
          ${hasSamil ? `<span class="divine-flag">${banner === 'event' ? '☠ SAMIL HA RESPONDIDO' : '☀ SAMIL HA RESPONDIDO'}</span>` : ''}
        </div>
        ${hasSamil ? `<div class="pull-samil-showcase">
          <span class="pull-samil-icon">☀</span>
          <div><small>APARICIÓN ESPECIAL · 1%</small><strong>SAMIL, EL PRIMER HÉROE DIVINO</strong><p>Los angelitos descienden desde el cielo para anunciar su llegada.</p></div>
        </div>` : ''}
        <div class="pull-grid ${results.length > 5 ? 'many' : ''}${results.length === 1 ? ' single' : ''}">${cards}</div>
        <div class="pull-result-actions">
          <button class="primary-btn" data-close-modal>CONTINUAR</button>
          <button class="secondary-btn" id="go-collection">VER COLECCIÓN</button>
          <button class="ghost-btn" id="pull-again">${banner === 'event' ? 'VOLVER AL EVENTO' : 'VOLVER A INVOCAR'}</button>
        </div>
      </div>
    `, 'wide');
    paintPortraits($('#modal'));
    $$('[data-close-modal]', $('#modal')).forEach(b => b.onclick = () => closeModal());
    $('#go-collection').onclick = () => { closeModal(); navigate('collection'); };
    $('#pull-again').onclick = () => { closeModal(); if (banner === 'event') openSamilEvent(); else renderSummon(); };
  }

  /* ================================ COLECCIÓN ================================ */
  let collectionFilter = 'ALL';
  let collectionSort = 'rarity';
  let collectionQuery = '';

  function sortedCollection() {
    const list = HEROES.filter(h => {
      if (collectionFilter !== 'ALL' && h.rarity !== collectionFilter) return false;
      if (collectionQuery) {
        const q = collectionQuery.toLowerCase();
        return `${h.name} ${h.series} ${h.title} ${h.element}`.toLowerCase().includes(q);
      }
      return true;
    });
    const owned = id => state.owned[id];
    list.sort((a, b) => {
      if (collectionSort === 'rarity') {
        const r = (RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity]);
        if (r) return r;
        return (owned(b.id)?.level || 0) - (owned(a.id)?.level || 0);
      }
      if (collectionSort === 'level') return (owned(b.id)?.level || 0) - (owned(a.id)?.level || 0);
      if (collectionSort === 'power') {
        const pa = owned(a.id) ? heroStats(a, owned(a.id)).power : 0;
        const pb = owned(b.id) ? heroStats(b, owned(b.id)).power : 0;
        return pb - pa;
      }
      return a.name.localeCompare(b.name);
    });
    return list;
  }

  /* ================================ PRESTIGIO ================================ */
  function prestigeBonusPct() {
    return Math.round(clamp(state.prestige || 0, 0, PRESTIGE_MAX) * PRESTIGE_BONUS * 100);
  }

  function canPrestige() {
    return (state.prestige || 0) < PRESTIGE_MAX && state.level >= PRESTIGE_LEVEL_REQ;
  }

  function renderPrestigeModal() {
    const p = clamp(state.prestige || 0, 0, PRESTIGE_MAX);
    const pct = prestigeBonusPct();
    const nextPct = Math.round(Math.min(PRESTIGE_MAX, p + 1) * PRESTIGE_BONUS * 100);
    const ready = canPrestige();
    const maxed = p >= PRESTIGE_MAX;
    openModal(`
      <div class="prestige-modal">
        <button class="modal-close" data-close-modal aria-label="Cerrar">×</button>
        <span class="eyebrow">RENACER DEL VIAJERO</span>
        <h2>Prestigio <span class="prestige-stars">${'✦'.repeat(p)}<i>${'✧'.repeat(PRESTIGE_MAX - p)}</i></span></h2>
        <p class="prestige-lead">Renacer reinicia tu nivel de cuenta a 1 a cambio de un bonus permanente para todos tus héroes. Conservas héroes, estrellas, objetos, gemas y mundos conquistados.</p>
        <div class="prestige-grid">
          <div class="prestige-stat"><small>PRESTIGIO</small><strong>${p}<span>/${PRESTIGE_MAX}</span></strong></div>
          <div class="prestige-stat"><small>BONUS ACTUAL</small><strong>+${pct}%</strong></div>
          <div class="prestige-stat gold"><small>TRAS RENACER</small><strong>+${maxed ? pct : nextPct}%</strong></div>
        </div>
        <div class="prestige-req ${ready ? 'ok' : ''}">
          <span class="prestige-req-dot"></span>
          <div>
            <strong>${maxed ? 'Prestigio máximo alcanzado' : ready ? `Listo para renacer · Nivel de cuenta ${state.level}` : `Requiere nivel de cuenta ${PRESTIGE_LEVEL_REQ} · actual ${state.level}`}</strong>
            <small>${maxed ? 'Has completado los 10 renaceres. Tu escuadrón luce el poder máximo del prestigio.' : `Al renacer: nivel de cuenta 1, +${PRESTIGE_BONUS * 100}% permanente (total +${nextPct}%) y recompensa de 120 ◆ + 2 ✦.`}</small>
          </div>
        </div>
        <div class="prestige-actions">
          ${ready
            ? `<button class="gold-btn" id="prestige-confirm">RENACER <small>+${nextPct}% PODER</small></button>`
            : `<button class="primary-btn" disabled>${maxed ? 'PRESTIGIO MÁXIMO' : `NIVEL ${PRESTIGE_LEVEL_REQ} REQUERIDO`}</button>`}
          <button class="secondary-btn" data-close-modal>VOLVER</button>
        </div>
      </div>
    `, 'prestige-dialog');
    const btn = $('#prestige-confirm');
    if (btn) btn.onclick = () => { AudioEngine.sfx('click'); doPrestige(); };
  }

  function openPrestigeModal() { renderPrestigeModal(); }

  function doPrestige() {
    if (!canPrestige()) { toast('Aún no puedes renacer', 'warn'); return; }
    state.prestige = clamp((state.prestige || 0) + 1, 0, PRESTIGE_MAX);
    state.level = 1;
    state.xp = 0;
    giveReward({ gems: 120, crystals: 2 }, true);
    save();
    updateChrome();
    AudioEngine.sfx('claim');
    toast(`✦ Renacer ${state.prestige}: +${prestigeBonusPct()}% permanente para todos los héroes`, 'reward');
    const fn = VIEW_RENDERERS[currentView];
    if (fn) fn();
    updateChrome();
    renderPrestigeModal();
  }

  function setPersonalGems() {
    state.gems = 9999999;
    save();
    updateChrome();
    rerenderCurrentView();
    toast('✓ Gemas personales establecidas: 9.999.999', 'reward');
  }

  function unlockTripleXPersonal() {
    const ids = ['nocthys', 'aurelia', 'scarlet', 'nyx'];
    let added = 0;

    ids.forEach(id => {
      const hero = HERO_BY_ID[id];
      if (!hero) return;
      if (!state.owned[id]) {
        state.owned[id] = {
          level: 1,
          xp: 0,
          stars: hero.stars,
          ascension: 0,
          shards: 0,
          awakened: false
        };
        added++;
      }
    });

    save();
    updateChrome();
    rerenderCurrentView();

    toast(added
      ? `✓ Triple X desbloqueado: ${ids.map(id => HERO_BY_ID[id].name).join(', ')}`
      : '✓ Nocthys, Aurelia, Scarlet y Nyx ya están en tu colección', 'reward');
  }

  function renderCollection() {
    const ownedCount = Object.keys(state.owned).filter(id => HERO_BY_ID[id]).length;
    const divineOwned = state.owned.samil ? 1 : 0;
    const totalPower = Object.values(state.owned).reduce((sum, o, i) => sum + (HERO_BY_ID[Object.keys(state.owned)[i]] ? heroStats(HERO_BY_ID[Object.keys(state.owned)[i]], o).power : 0), 0);
    $('#view-collection').innerHTML = `
      <div class="page-head collection-head">
        <div>
          <span class="eyebrow">ARCHIVO DE HÉROES</span>
          <h1>Colección</h1>
          <p>Reúne héroes de todos los universos, súbelos al nivel 100, asciéndelos hasta 10 estrellas y descubre sus awakened.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="ghost-btn" id="unlock-triple-x">DESBLOQUEAR TRIPLE X</button>
          <button class="ghost-btn" id="set-personal-gems">DAR 9.999.999 GEMAS</button>
          <button class="ghost-btn" data-view="summon">IR A INVOCAR <b>✧</b></button>
        </div>
      </div>
      <div class="collection-stats">
        <div class="mini-stat"><small>HÉROES OBTENIDOS</small><strong>${ownedCount}<span>/${HEROES.length}</span></strong></div>
        <div class="mini-stat"><small>PODER TOTAL</small><strong>${fmt(totalPower)}</strong></div>
        <div class="mini-stat divine"><small>HÉROES DIVINOS</small><strong>${divineOwned}<span>/1</span></strong></div>
        <div class="mini-stat"><small>EQUIPO ACTIVO</small><strong>${state.team.length}<span>/4</span></strong></div>
      </div>
      <div class="prestige-strip ${canPrestige() ? 'ready' : ''}">
        <span class="prestige-emblem">✦</span>
        <div class="prestige-copy">
          <small>PRESTIGIO ${clamp(state.prestige || 0, 0, PRESTIGE_MAX)} / ${PRESTIGE_MAX}</small>
          <strong>+${prestigeBonusPct()}% de poder para todos los héroes</strong>
          <span>${(state.prestige || 0) >= PRESTIGE_MAX ? 'Has alcanzado el prestigio máximo.' : `Renacer otorga +${PRESTIGE_BONUS * 100}% permanente. Requiere nivel de cuenta ${PRESTIGE_LEVEL_REQ}.`}</span>
        </div>
        <button class="ghost-btn" id="open-prestige">${canPrestige() ? 'RENACER DISPONIBLE' : 'VER PRESTIGIO'}</button>
      </div>
      <div class="filter-row collection-filters">
        <div class="search-wrap"><span>⌕</span><input id="unit-search" type="search" placeholder="Buscar héroe, serie o elemento" value="${collectionQuery.replace(/"/g, '&quot;')}" aria-label="Buscar héroe"></div>
        <div class="pill-tabs" role="tablist" aria-label="Filtrar por rareza">
          ${['ALL', 'DIVINO', 'UR', 'SSR', 'SR', 'R'].map(f => `<button class="pill-tab ${collectionFilter === f ? 'active' : ''}" data-filter="${f}" role="tab">${f === 'ALL' ? 'TODOS' : f}</button>`).join('')}
        </div>
        <select id="collection-sort" class="sort-select" aria-label="Ordenar colección">
          <option value="rarity" ${collectionSort === 'rarity' ? 'selected' : ''}>Ordenar: rareza</option>
          <option value="level" ${collectionSort === 'level' ? 'selected' : ''}>Ordenar: nivel</option>
          <option value="power" ${collectionSort === 'power' ? 'selected' : ''}>Ordenar: poder</option>
          <option value="name" ${collectionSort === 'name' ? 'selected' : ''}>Ordenar: nombre</option>
        </select>
      </div>
      <div class="card-grid collection-grid" id="collection-grid"></div>
    `;
    const grid = $('#collection-grid');
    const renderGrid = () => {
      const list = sortedCollection();
      grid.innerHTML = list.length
        ? list.map(h => heroCardHTML(h)).join('')
        : `<div class="empty-state"><span>✦</span><h3>Sin resultados</h3><p>Prueba con otro nombre o rareza.</p></div>`;
      paintPortraits(grid);
    };
    renderGrid();
    $('#unit-search').oninput = (e) => { collectionQuery = e.target.value.trim(); renderGrid(); };
    $$('.pill-tab', $('#view-collection')).forEach(b => b.onclick = () => {
      collectionFilter = b.dataset.filter;
      $$('.pill-tab', $('#view-collection')).forEach(x => x.classList.toggle('active', x === b));
      renderGrid();
      AudioEngine.sfx('click');
    });
    $('#collection-sort').onchange = (e) => { collectionSort = e.target.value; renderGrid(); };
    const prestigeBtn = $('#open-prestige');
    if (prestigeBtn) prestigeBtn.onclick = () => { AudioEngine.sfx('click'); openPrestigeModal(); };

    const unlockTripleX = $('#unlock-triple-x');
    if (unlockTripleX) unlockTripleX.onclick = () => {
      AudioEngine.sfx('click');
      unlockTripleXPersonal();
    };

    const personalGems = $('#set-personal-gems');
    if (personalGems) personalGems.onclick = () => {
      AudioEngine.sfx('click');
      setPersonalGems();
    };
  }

  function rerenderCurrentView() {
    const fn = VIEW_RENDERERS[currentView];
    if (fn) fn();
    updateChrome();
  }

  function levelCost(owned) { return 25 + owned.level * 9; }
  function levelCostTotal(owned, times) {
    let lvl = owned.level, total = 0;
    for (let i = 0; i < times && lvl < 100; i++) { total += 25 + lvl * 9; lvl++; }
    return total;
  }

  function levelUpHero(id, times) {
    const hero = HERO_BY_ID[id], owned = state.owned[id];
    if (!owned) return;
    if (owned.level >= 100) { toast('Nivel máximo 100 alcanzado'); return; }
    let ups = 0, spent = 0;
    for (let i = 0; i < times; i++) {
      if (owned.level >= 100) break;
      const cost = levelCost(owned);
      if (state.gold < cost) { if (!ups) toast('Oro insuficiente', 'warn'); break; }
      state.gold -= cost;
      owned.level++;
      spent += cost;
      ups++;
    }
    if (!ups) return;
    save(); updateChrome(); AudioEngine.sfx('claim');
    toast(`${hero.name} sube a nivel ${owned.level} · -${fmt(spent)} ◈`, 'reward');
    rerenderCurrentView();
    openHeroModal(id);
  }

  function ascendCost(owned) {
    return { crystals: 2 + Math.max(0, owned.stars - 6), gold: 180 + owned.stars * 60, level: Math.min(100, owned.stars * 8) };
  }

  function ascendHero(id) {
    const hero = HERO_BY_ID[id], owned = state.owned[id];
    if (!owned) return;
    if (owned.stars >= 10) { toast('Ascensión máxima: 10 estrellas'); return; }
    const cost = ascendCost(owned);
    if (owned.level < cost.level) { toast(`Necesita nivel ${cost.level} para ascender`, 'warn'); return; }
    if (state.inventory.crystals < cost.crystals) { toast(`Faltan cristales de poder (${cost.crystals} ✦)`, 'warn'); return; }
    if (state.gold < cost.gold) { toast(`Faltan ${fmt(cost.gold)} de oro`, 'warn'); return; }
    state.inventory.crystals -= cost.crystals;
    state.gold -= cost.gold;
    owned.stars = Math.min(10, owned.stars + 1);
    owned.ascension = Math.min(10, (owned.ascension || 0) + 1);
    save(); updateChrome(); AudioEngine.sfx('win');
    toast(`¡${hero.name} asciende a ${owned.stars} estrellas!`, 'legend');
    rerenderCurrentView();
    openHeroModal(id);
  }

  function toggleTeam(id) {
    const hero = HERO_BY_ID[id];
    if (state.team.includes(id)) {
      if (state.team.length <= 1) { toast('Debe haber al menos un héroe en el equipo', 'warn'); return; }
      state.team = state.team.filter(x => x !== id);
      toast(`${hero.name} sale del equipo`);
    } else {
      if (state.team.length >= 4) { toast('El equipo solo admite 4 héroes', 'warn'); return; }
      state.team.push(id);
      toast(`${hero.name} se une al equipo`);
    }
    save(); updateChrome(); AudioEngine.sfx('click');
    rerenderCurrentView();
    if (state.owned[id]) openHeroModal(id);
  }

  function samilAwakenCost() {
    const hasFlame = (state.inventory.flame || 0) > 0;
    return { ficha: 1, crystals: hasFlame ? 1 : 3, gold: 800, flame: hasFlame ? 1 : 0, level: 20 };
  }

  function awakenSamil() {
    const owned = state.owned.samil;
    if (!owned) { toast('Primero debes invocar a Samil', 'warn'); return; }
    if (owned.awakened) { toast('Samil ya ha despertado'); return; }
    const cost = samilAwakenCost();
    if (owned.level < cost.level) { toast(`Samil necesita nivel ${cost.level} para despertar`, 'warn'); return; }
    if ((state.inventory.ficha || 0) < cost.ficha) { toast('Necesitas la Ficha del Dios Samil. Derrota al jefe del evento.', 'warn'); return; }
    if (state.inventory.crystals < cost.crystals) { toast(`Faltan cristales (${cost.crystals} ✦)`, 'warn'); return; }
    if (state.gold < cost.gold) { toast(`Faltan ${fmt(cost.gold)} de oro`, 'warn'); return; }
    state.inventory.ficha -= cost.ficha;
    state.inventory.crystals -= cost.crystals;
    if (cost.flame) state.inventory.flame -= cost.flame;
    state.gold -= cost.gold;
    owned.awakened = true;
    if (owned.stars < 10) owned.stars++;
    owned.ascension = Math.min(10, (owned.ascension || 0) + 1);
    save(); updateChrome();
    closeModal();
    divineAwakenCinematic(() => {
      rerenderCurrentView();
      openHeroModal('samil', { awakened: true });
      toast('☠ Samil ha despertado: Dios Demoníaco Carmesí', 'legend');
    });
  }

  function openHeroModal(id, opts = {}) {
    const hero = HERO_BY_ID[id];
    if (!hero) return;
    const owned = state.owned[id];
    const unowned = !owned;
    const actualAwakened = !!(owned && hero.id === 'samil' && owned.awakened);
    let viewAwakened = opts.awakened != null ? !!opts.awakened : actualAwakened;
    if (unowned && id !== 'samil') viewAwakened = false;
    const statsOwned = owned ? (hero.id === 'samil' ? Object.assign({}, owned, { awakened: viewAwakened }) : owned) : null;
    const stats = heroStats(hero, statsOwned || { level: 1, stars: hero.stars, ascension: 0, awakened: false });
    const stars = owned ? owned.stars : hero.stars;
    const lvl = owned ? owned.level : 1;
    const eliteTitle = viewAwakened ? 'Dios Demoníaco Carmesí' : hero.title;
    const subtitle = viewAwakened ? 'Forma demoníaca · Alas carmesí' : hero.title;
    const lc = owned ? levelCost(owned) : 0;
    const asc = owned ? ascendCost(owned) : null;
    const awakenCost = hero.id === 'samil' ? samilAwakenCost() : null;
    const hasFicha = (state.inventory.ficha || 0) >= (awakenCost ? awakenCost.ficha : 0);
    const inTeam = state.team.includes(id);

    const starRow = `<span class="stars-on">${'✦'.repeat(stars)}</span><span class="stars-off">${'✦'.repeat(Math.max(0, 10 - stars))}</span>`;

    let actions = '';
    if (owned) {
      actions = `
        <div class="detail-actions">
          <button class="primary-btn" id="lvl1" ${lvl >= 100 ? 'disabled' : ''}>SUBIR NIVEL ×1 <small>${lvl >= 100 ? 'MÁX.' : fmt(lc) + ' ◈'}</small></button>
          <button class="secondary-btn" id="lvl10" ${lvl >= 100 ? 'disabled' : ''}>SUBIR NIVEL ×10 <small>${lvl >= 100 ? 'MÁX.' : 'hasta +' + fmt(levelCostTotal(owned, 10)) + ' ◈'}</small></button>
        </div>
        <div class="detail-actions">
          <button class="secondary-btn ascend-btn" id="ascend-hero" ${stars >= 10 ? 'disabled' : ''}>ASCENDER ★ <small>${stars >= 10 ? '10/10' : `NIV. ${asc.level} · ${asc.crystals} ✦ · ${fmt(asc.gold)} ◈`}</small></button>
          ${inTeam ? `<button class="ghost-btn danger" id="team-toggle">QUITAR DEL EQUIPO</button>` : `<button class="ghost-btn" id="team-toggle">AÑADIR AL EQUIPO</button>`}
        </div>`;
      if (hero.id === 'samil') {
        actions += `<div class="awaken-box ${actualAwakened ? 'awake' : ''} ${!actualAwakened ? 'demon-awaken' : ''}">
          <div class="awaken-copy">
            <span class="eyebrow">${actualAwakened ? '☠ FORMA DEMONÍACA' : '☠ DESPERTAR DEMONÍACO'}</span>
            <strong>${actualAwakened ? 'Samil ha despertado' : 'Dios Demoníaco Carmesí'}</strong>
            <p>${actualAwakened ? 'Alas rojas, armadura carmesí y ataques infernales animados. La forma demoníaca potencia HP, ATK y DEF un 22%.' : `Nivel ${awakenCost.level} requerido. Necesitas la <b>Ficha del Dios Samil ❖</b> que concede el jefe del evento, ${awakenCost.crystals} ✦ + ${fmt(awakenCost.gold)} ◈${awakenCost.flame ? ' + 1 ☀ Llama divina (descuento aplicado)' : ''}.`}</p>
          </div>
          ${actualAwakened ? '<span class="awake-badge">☠ DESPIERTO</span>' : `<button class="gold-btn" id="awaken-hero">DESPERTAR <small>1 ❖ · ${awakenCost.crystals} ✦ · ${fmt(awakenCost.gold)} ◈</small></button>`}
        </div>`;
      }
    } else {
      if (hero.id === 'samil') {
        actions = `<div class="unowned-box divine">
          <span class="eyebrow">☠ HÉROE DIVINO</span>
          <p>Samil puede obtenerse en la <b>Gacha Divina</b> o en la colección especial <b>Cielo vs Infierno</b>, ambas con una probabilidad de <b>1%</b>. Derrota al jefe del evento para conseguir la ficha de su despertar demoníaco.</p>
          <div class="unowned-actions">
            <button class="gold-btn" id="go-event">EVENTO DEMONIOS VS ÁNGELES <b>↗</b></button>
            <button class="secondary-btn" id="go-divine">GACHA DIVINA <b>↗</b></button>
          </div>
        </div>`;
      } else {
        actions = `<div class="unowned-box">
          <span class="eyebrow">AÚN NO INVOCADO</span>
          <p>Invócalo en el portal estelar para añadirlo a tu colección.</p>
          <button class="primary-btn" id="go-summon">IR A INVOCAR <b>✧</b></button>
        </div>`;
      }
    }

    const activeSkill = (viewAwakened && hero.awakenedSkill) ? hero.awakenedSkill : hero.skill;
    const activeUlt = (viewAwakened && hero.awakenedUlt) ? hero.awakenedUlt : hero.ult;
    const formSwitch = hero.id === 'samil' ? `
      <div class="form-switch" role="tablist" aria-label="Forma de Samil">
        <button class="${!viewAwakened ? 'active' : ''}" id="form-base">☁ ÁNGEL</button>
        <button class="${viewAwakened ? 'active' : ''}" id="form-awake">☠ DEMONIO</button>
      </div>
      <p class="form-hint">${viewAwakened ? 'Evolución demoníaca: alas rojas, armadura carmesí y ataques animados.' : 'Forma base: alas blancas, halo dorado y armadura celestial.'}</p>` : '';

    openModal(`
      <div class="hero-detail-modal ${rarityClass(hero.rarity)} ${viewAwakened ? 'awakened' : ''}">
        <button class="modal-close" data-close-modal aria-label="Cerrar">×</button>
        <div class="hero-detail-grid">
          <div class="hero-detail-art ${rarityClass(hero.rarity)} ${viewAwakened ? 'is-awakened' : ''}">
            <canvas class="detail-portrait" data-portrait="${hero.id}" data-awakened="${viewAwakened ? '1' : '0'}"></canvas>
            <div class="detail-art-overlay">
              <span class="rarity-tag">${RARITY_LABEL[hero.rarity]}</span>
              <span class="element-chip" style="--el:${elementColor(hero.element)}">${hero.element}</span>
              <div class="detail-stars">${starRow}</div>
            </div>
            ${hero.id === 'samil' && viewAwakened ? '<span class="awakened-ribbon demon">☠ FORMA DEMONÍACA</span>' : ''}
            ${unowned ? '<span class="preview-ribbon">VISTA PREVIA</span>' : ''}
          </div>
          <div class="hero-detail-body">
            <div class="detail-heading">
              <div>
                <span class="eyebrow">${hero.series}${owned ? '' : ' · NO OBTENIDO'}</span>
                <h2>${hero.name}</h2>
                <p class="detail-title">${eliteTitle}</p>
              </div>
              <span class="detail-level">${owned ? `NIV. <b>${lvl}</b>` : 'NIV. <b>1</b>'}</span>
            </div>
            <div class="detail-tags">
              <span class="tag ${rarityClass(hero.rarity)}">${RARITY_LABEL[hero.rarity]}</span>
              <span class="tag">${stars} ★</span>
              <span class="tag">${hero.element}</span>
              <span class="tag">${subtitle}</span>
            </div>
            <div class="detail-xp">
              <div class="detail-xp-label"><span>EXPERIENCIA</span><b>${owned ? `${owned.xp || 0} / 100` : '—'}</b></div>
              <div class="progress-track"><i style="width:${owned ? Math.min(100, owned.xp || 0) : 0}%"></i></div>
            </div>
            <div class="stat-grid">
              <div class="stat-box hp"><small>VIDA</small><strong>${fmt(stats.hp)}</strong></div>
              <div class="stat-box atk"><small>ATAQUE</small><strong>${fmt(stats.atk)}</strong></div>
              <div class="stat-box def"><small>DEFENSA</small><strong>${fmt(stats.def)}</strong></div>
              <div class="stat-box pow"><small>PODER</small><strong>${fmt(stats.power)}</strong></div>
            </div>
            ${owned && (state.prestige || 0) > 0 ? `<p class="detail-prestige">✦ Prestigio ${state.prestige}: incluye +${prestigeBonusPct()}% permanente en todas las estadísticas.</p>` : ''}
            <div class="skill-grid">
              <article class="skill-card"><span class="skill-kind">HABILIDAD</span><strong>${activeSkill.name}</strong><p>${activeSkill.desc}</p></article>
              <article class="skill-card ult"><span class="skill-kind">DEFINITIVO</span><strong>${activeUlt.name}</strong><p>${activeUlt.desc}</p></article>
            </div>
            <p class="detail-lore">${hero.lore}</p>
            <blockquote class="detail-quote">“${hero.quote}”</blockquote>
            ${formSwitch}
            ${actions}
          </div>
        </div>
      </div>
    `, 'hero-modal');
    paintPortraits($('#modal'));
    $$('[data-close-modal]', $('#modal')).forEach(b => b.onclick = () => closeModal());
    const formBase = $('#form-base'), formAwake = $('#form-awake');
    if (formBase) formBase.onclick = () => { AudioEngine.sfx('click'); openHeroModal(id, { preview: unowned, awakened: false }); };
    if (formAwake) formAwake.onclick = () => { AudioEngine.sfx('click'); openHeroModal(id, { preview: unowned, awakened: true }); };
    if ($('#lvl1')) $('#lvl1').onclick = () => levelUpHero(id, 1);
    if ($('#lvl10')) $('#lvl10').onclick = () => levelUpHero(id, 10);
    if ($('#ascend-hero')) $('#ascend-hero').onclick = () => ascendHero(id);
    if ($('#team-toggle')) $('#team-toggle').onclick = () => toggleTeam(id);
    if ($('#awaken-hero')) $('#awaken-hero').onclick = () => awakenSamil();
    if ($('#go-divine')) $('#go-divine').onclick = () => { closeModal(); navigate('summon'); };
    if ($('#go-summon')) $('#go-summon').onclick = () => { closeModal(); navigate('summon'); };
    if ($('#go-event')) $('#go-event').onclick = () => { closeModal(); openSamilEvent(); };
  }

  /* ================================ MISIONES ================================ */
  function claimMission(id) {
    ensureDaily();
    const m = MISSIONS.find(x => x.id === id);
    if (!m) return;
    if ((state.daily[m.key] || 0) < m.target) { toast('Misión aún en curso', 'warn'); return; }
    if (state.daily.claimed?.[id]) { toast('Recompensa ya reclamada'); return; }
    state.daily.claimed = state.daily.claimed || {};
    state.daily.claimed[id] = true;
    giveReward(m.reward, true);
    save(); updateChrome();
    AudioEngine.sfx('claim');
    toast(`Misión completada: ${rewardText(m.reward)}`, 'reward');
    if (currentView === 'missions') renderMissions(); else updateChrome();
  }

  function renderMissions() {
    ensureDaily();
    const total = MISSIONS.length;
    const claimed = MISSIONS.filter(m => state.daily.claimed?.[m.id]).length;
    const done = MISSIONS.filter(m => (state.daily[m.key] || 0) >= m.target).length;
    const list = MISSIONS.map(m => {
      const prog = Math.min(state.daily[m.key] || 0, m.target);
      const complete = prog >= m.target;
      const isClaimed = !!state.daily.claimed?.[m.id];
      const pct = Math.round((prog / m.target) * 100);
      return `<article class="mission-page-item ${complete ? 'complete' : ''} ${isClaimed ? 'claimed' : ''}">
        <span class="mission-icon">${m.icon}</span>
        <div class="mission-copy">
          <strong>${m.title}</strong>
          <p>${m.desc}</p>
          <div class="mission-progress"><i style="width:${pct}%"></i></div>
          <div class="mission-progress-meta"><span>${prog} / ${m.target}</span><b>${rewardText(m.reward)}</b></div>
        </div>
        <button class="claim-btn ${complete && !isClaimed ? 'ready' : ''}" data-claim="${m.id}" ${!complete || isClaimed ? 'disabled' : ''}>
          ${isClaimed ? 'RECLAMADO' : complete ? 'RECLAMAR' : 'EN CURSO'}
        </button>
      </article>`;
    }).join('');
    $('#view-missions').innerHTML = `
      <div class="page-head">
        <div>
          <span class="eyebrow">TABLERO DE MISIONES · DIARIAS</span>
          <h1>Misiones</h1>
          <p>Completa objetivos diarios en la aventura y en los portales de invocación para ganar gemas, oro y cristales. Se renuevan cada día.</p>
        </div>
        <div class="mission-summary-pill"><span>☷</span><div><small>COMPLETADAS HOY</small><b>${done} / ${total}</b></div></div>
      </div>
      <div class="quick-stats mission-stats">
        <div class="stat-card"><span class="stat-icon cyan">✧</span><div><small>INVOCACIONES HOY</small><strong>${fmt(state.daily.summons || 0)}</strong></div></div>
        <div class="stat-card"><span class="stat-icon pink">⚔</span><div><small>VICTORIAS HOY</small><strong>${fmt(state.daily.wins || 0)}</strong></div></div>
        <div class="stat-card"><span class="stat-icon gold">▣</span><div><small>FASES SUPERADAS HOY</small><strong>${fmt(state.daily.stages || 0)}</strong></div></div>
        <div class="stat-card"><span class="stat-icon violet">♛</span><div><small>JEFES DERROTADOS HOY</small><strong>${fmt(state.daily.bosses || 0)}</strong></div></div>
      </div>
      <section class="panel mission-board">
        <div class="panel-head">
          <div><span class="eyebrow">RECOMPENSAS DIARIAS</span><h3>Objetivos de hoy</h3></div>
          <span class="route-count">${claimed} / ${total} reclamadas</span>
        </div>
        <div class="mission-page-list">${list}</div>
      </section>
    `;
    $$('[data-claim]', $('#view-missions')).forEach(b => b.onclick = () => claimMission(b.dataset.claim));
  }

  /* ================================ INVENTARIO ================================ */
  function useItem(key) {
    const item = ITEMS[key];
    if (!item) return;
    if (key === 'crystals') { navigate('collection'); return; }
    if (key === 'flame') {
      if (!state.owned.samil) { toast('Samil aún no ha sido invocado. La Llama divina aguarda en tu inventario.', 'legend'); return; }
      closeModal();
      navigate('collection');
      setTimeout(() => openHeroModal('samil', {}), 80);
      return;
    }
    if (key === 'ficha') {
      if (!state.owned.samil) { toast('Samil aún no ha sido invocado. La Ficha del Dios Samil aguarda en tu inventario.', 'legend'); return; }
      closeModal();
      navigate('collection');
      setTimeout(() => openHeroModal('samil', {}), 80);
      return;
    }
    if ((state.inventory[key] || 0) <= 0) { toast('No tienes unidades de este objeto', 'warn'); return; }
    if (key === 'essence') {
      state.inventory.essence--;
      state.gold += 60;
      toast('Esencia convertida: +60 ◈', 'reward');
    } else if (key === 'scrolls') {
      state.inventory.scrolls--;
      state.gems += 40;
      toast('Pergamino vendido: +40 ◆', 'reward');
    }
    save(); updateChrome(); AudioEngine.sfx('claim');
    renderInventory();
  }

  function renderInventory() {
    const inv = state.inventory;
    const totalItems = Object.values(inv).reduce((a, b) => a + (Number(b) || 0), 0);
    const cards = Object.entries(ITEMS).map(([key, it]) => {
      const count = inv[key] || 0;
      const label = key === 'essence' ? 'CONVERTIR EN ORO' : key === 'scrolls' ? 'VENDER POR GEMAS' : key === 'crystals' ? 'VER HÉROES' : key === 'flame' || key === 'ficha' ? 'ABRIR DESPERTAR' : 'USAR';
      return `<article class="item-card item-${key}">
        <span class="item-glow" style="--item:${it.color}"></span>
        <span class="item-symbol" style="color:${it.color}">${it.icon}</span>
        <span class="item-count">×${fmt(count)}</span>
        <strong>${it.name}</strong>
        <p>${it.desc}</p>
        <button class="item-action" data-use-item="${key}" ${count <= 0 && key !== 'crystals' ? 'disabled' : ''}>${label}</button>
      </article>`;
    }).join('');
    const shardHeroes = Object.keys(state.owned).filter(id => HERO_BY_ID[id] && (state.owned[id].shards || 0) > 0);
    const shardList = shardHeroes.length
      ? shardHeroes.map(id => {
          const h = HERO_BY_ID[id], o = state.owned[id];
          return `<div class="shard-row" data-hero="${id}">
            <canvas class="shard-avatar" data-portrait="${id}" data-awakened="0"></canvas>
            <div><strong>${h.name}</strong><small>${RARITY_LABEL[h.rarity]} · NIV. ${o.level}</small></div>
            <span class="shard-badge">✦ ${fmt(o.shards)} fragmentos</span>
          </div>`;
        }).join('')
      : `<div class="empty-state slim"><span>✦</span><p>Invoca héroes repetidos para reunir fragmentos; cada duplicado sube un nivel al héroe.</p></div>`;
    $('#view-inventory').innerHTML = `
      <div class="page-head">
        <div>
          <span class="eyebrow">ALFORJA DEL VIAJERO</span>
          <h1>Inventario</h1>
          <p>Los materiales que reúnes en la aventura y en los portales. Convierte excedentes en oro o gemas y prepárate para ascender.</p>
        </div>
        <div class="mission-summary-pill"><span>▧</span><div><small>OBJETOS TOTALES</small><b>${fmt(totalItems)}</b></div></div>
      </div>
      <div class="inventory-grid">${cards}</div>
      <div class="inventory-lower">
        <section class="panel">
          <div class="panel-head">
            <div><span class="eyebrow">COLECCIÓN DE FRAGMENTOS</span><h3>Fragmentos de héroes</h3></div>
            <span class="muted small">Los duplicados otorgan +1 fragmento y +1 nivel</span>
          </div>
          <div class="shard-list">${shardList}</div>
        </section>
        <aside class="panel inventory-help">
          <div class="panel-head"><div><span class="eyebrow">GUÍA RÁPIDA</span><h3>¿Para qué sirve todo?</h3></div></div>
          <ul class="help-list">
            <li><b>✦ Cristales de poder</b><span>Se gastan al ascender héroes (hasta 10 ★) y al despertar a Samil.</span></li>
            <li><b>◆ Esencia elemental</b><span>Cada unidad puede convertirse en 60 de oro desde esta pantalla.</span></li>
            <li><b>▤ Pergamino épico</b><span>Reliquia que un mercader compra por 40 gemas.</span></li>
            <li><b>☀ Llama divina</b><span>Reliquia exclusiva del despertar de Samil: reduce el coste de cristales de su despertar.</span></li>
            <li><b>❖ Ficha del Dios Samil</b><span>La concede el jefe del evento Demonios vs Ángeles. Es imprescindible para despertar la forma demoníaca roja de Samil.</span></li>
          </ul>
        </aside>
      </div>
    `;
    paintPortraits($('#view-inventory'));
    $$('[data-use-item]', $('#view-inventory')).forEach(b => b.onclick = () => { AudioEngine.sfx('click'); useItem(b.dataset.useItem); });
  }

  /* ================================ MUNDOS ================================ */
  function worldUnlocked(i) {
    if (i === 0) return true;
    if ((state.progress[i] || 0) > 0) return true;
    return (state.progress[i - 1] || 0) >= 10 || !!(state.worldCleared && state.worldCleared[i - 1]);
  }
  function worldCleared(i) {
    return !!(state.worldCleared && state.worldCleared[i]) || (state.progress[i] || 0) >= 10 && (i === WORLDS.length - 1 || (state.progress[i + 1] || 0) > 0);
  }
  function selectWorld(i) {
    if (!worldUnlocked(i)) { toast('Completa el mundo anterior para desbloquearlo', 'warn'); return; }
    const next = clamp(i, 0, WORLDS.length - 1);
    if (next !== state.world) discardPausedBattle();
    state.world = next;
    state.stage = clamp(state.progress[state.world] || 1, 1, 10);
    save(); updateChrome(); AudioEngine.sfx('click');
    navigate('adventure');
  }
  function renderWorlds() {
    const cards = WORLDS.map((w, i) => {
      const unlocked = worldUnlocked(i);
      const cleared = worldCleared(i);
      const prog = clamp(state.progress[i] || 0, 0, 10);
      const active = i === state.world;
      const bossName = w.boss.name;
      return `<article class="world-card theme-${w.theme} ${unlocked ? '' : 'locked'} ${cleared ? 'cleared' : ''} ${active ? 'active-world' : ''}" style="--palette:${w.palette}">
        <canvas class="world-preview" data-scene="${w.theme}"></canvas>
        <div class="world-shade"></div>
        <div class="world-content">
          <div class="world-topline">
            <span class="world-num">MUNDO ${String(i + 1).padStart(2, '0')}</span>
            <span class="world-status ${cleared ? 'cleared' : unlocked ? 'open' : 'locked'}">${cleared ? '✓ COMPLETADO' : unlocked ? (active ? '● EN CURSO' : 'DISPONIBLE') : '🔒 BLOQUEADO'}</span>
          </div>
          <div class="world-main">
            <h3>${w.name}</h3>
            <small class="world-region">${w.region}</small>
            <p>${w.desc}</p>
            <div class="world-boss"><span>♛ JEFE</span><b>${bossName}</b><em>${w.boss.title}</em></div>
            <div class="world-meter">
              <div class="world-meter-label"><span>Progreso</span><b>${prog} / 10 fases</b></div>
              <div class="progress-track"><i style="width:${prog * 10}%"></i></div>
            </div>
          </div>
          <button class="world-enter" data-world="${i}" ${unlocked ? '' : 'disabled'}>${cleared ? 'VOLVER A JUGAR' : unlocked ? 'EXPLORAR MUNDO' : 'BLOQUEADO'} <b>${unlocked ? '↗' : ''}</b></button>
        </div>
      </article>`;
    }).join('');
    const totalStages = WORLDS.reduce((sum, w, i) => sum + clamp(state.progress[i] || 0, 0, 10), 0);
    $('#view-worlds').innerHTML = `
      <div class="page-head">
        <div>
          <span class="eyebrow">MAPA DE NEON LEGENDS</span>
          <h1>Mundos</h1>
          <p>Cinco regiones, cincuenta fases, cinco jefes. Cada mundo tiene su propio escenario animado, enemigos y música de fondo visual. Derrota al jefe de la fase 10 para abrir el siguiente portal.</p>
        </div>
        <div class="mission-summary-pill"><span>◉</span><div><small>FASES EXPLORADAS</small><b>${totalStages} / 50</b></div></div>
      </div>
      <div class="world-grid">${cards}</div>
      <div class="world-footer panel">
        <span class="world-footer-icon">✦</span>
        <div><strong>Los héroes de 7 estrellas transforman el escenario</strong><p>Cuando Samil está en el equipo, el escenario se llena de rayos sagrados. Al despertar, las llamas doradas cubren su alrededor durante la aventura y el combate.</p></div>
      </div>
    `;
    $$('canvas[data-scene]', $('#view-worlds')).forEach(c => {
      const ctx = ART.paintScene ? null : null;
      ART.paintScene(c, c.dataset.scene, { width: 520, height: 300 });
    });
    $$('[data-world]', $('#view-worlds')).forEach(b => b.onclick = () => selectWorld(Number(b.dataset.world)));
  }

  /* ================================ CLASIFICACIÓN ================================ */
  const RANK_RIVALS = [
    ['Astraea', 'Emperatriz del Alba', 12840, 'samil'], ['Kitsune', 'Zorro de Nueve Colas', 11460, 'gojo'],
    ['Ryuujin', 'Dragón del Trueno', 10720, 'luffy'], ['Nox', 'Cazador del Vacío', 9980, 'zero'],
    ['Hikari', 'Lancera Celeste', 9430, 'yuki'], ['Vega', 'Hojabrillante', 8960, 'levi'],
    ['Kai', 'Puño del Alba', 8510, 'goku'], ['Mira', 'Susurro de las Hojas', 8120, 'mikasa'],
    ['Seraph', 'Guardián Carmesí', 7760, 'tanjiro'], ['Yoru', 'Relámpago Fugaz', 7380, 'killua'],
    ['Sora', 'Aliento de Dragón', 7020, 'naruto'], ['Echo', 'Bailarina de Cristal', 6640, 'sakura'],
    ['Rin', 'Llama Silenciosa', 6290, 'nezuko'], ['Zephyr', 'Viento del Este', 5900, 'killua'],
    ['Akari', 'Flor de Cerezo', 5540, 'sakura'], ['Cipher', 'Código Fantasma', 5210, 'zero']
  ];
  function renderRanking() {
    const myPower = teamPower();
    const rows = RANK_RIVALS.map(([name, title, power, hero]) => ({ name, title, power, hero, me: false }));
    rows.push({ name: 'Viajero', title: 'Tú · Comandante de Neon Legends', power: myPower, hero: state.team[0] || 'goku', me: true });
    rows.sort((a, b) => b.power - a.power);
    const myRank = rows.findIndex(r => r.me) + 1;
    const top3 = rows.slice(0, 3);
    const podium = top3.map((r, i) => `<div class="podium-card rank-${i + 1} ${r.me ? 'is-me' : ''}">
      <span class="podium-crown">${i === 0 ? '♛' : i === 1 ? '♜' : '♞'}</span>
      <canvas class="podium-avatar" data-portrait="${r.hero}" data-awakened="0"></canvas>
      <strong>${r.name}</strong>
      <small>${r.title}</small>
      <b>${fmt(r.power)} <em>PODER</em></b>
      <span class="podium-pos">#${i + 1}</span>
    </div>`).join('');
    const list = rows.map((r, i) => `<div class="rank-row ${r.me ? 'rank-you' : ''}">
      <span class="rank-num">#${String(i + 1).padStart(2, '0')}</span>
      <div class="rank-name">
        <canvas class="rank-avatar" data-portrait="${r.hero}" data-awakened="0"></canvas>
        <div><strong>${r.name}${r.me ? ' <em>· TÚ</em>' : ''}</strong><small>${r.title}</small></div>
      </div>
      <span class="rank-power">${fmt(r.power)} <small>PODER</small></span>
      <span class="rank-team">EQUIPO ${r.me ? state.team.length : 4}/4</span>
    </div>`).join('');
    $('#view-ranking').innerHTML = `
      <div class="page-head">
        <div>
          <span class="eyebrow">TABLA DE CAMPEONES · TEMPORADA 01</span>
          <h1>Clasificación</h1>
          <p>El poder de tu escuadrón compite contra los comandantes más fuertes del servidor. Sube niveles, asciende estrellas y despierta a Samil para escalar posiciones.</p>
        </div>
        <div class="rank-my-position"><span>♛</span><div><small>TU POSICIÓN</small><b>#${myRank}</b></div></div>
      </div>
      <div class="podium-grid">${podium}</div>
      <section class="panel ranking-panel">
        <div class="panel-head">
          <div><span class="eyebrow">CLASIFICACIÓN GLOBAL</span><h3>Top comandantes</h3></div>
          <div class="ranking-legend"><span><i class="dot me"></i>Tú</span><span><i class="dot rival"></i>Rivales</span></div>
        </div>
        <div class="rank-head"><span>#</span><span>COMANDANTE</span><span>PODER DE EQUIPO</span><span>ESCUADRÓN</span></div>
        <div class="rank-list">${list}</div>
      </section>
    `;
    paintPortraits($('#view-ranking'));
  }

  /* ================================ TIENDA ================================ */
  function shopLimitLeft(item) {
    if (item.limit === 'daily') return state.shop.dailyClaimed ? 0 : 1;
    const bought = Number(state.shop.bought?.[item.id]) || 0;
    return Math.max(0, item.limit - bought);
  }
  function buyShopItem(id) {
    ensureDaily();
    const item = SHOP_ITEMS.find(i => i.id === id);
    if (!item) return;
    const left = shopLimitLeft(item);
    if (left <= 0) { toast('Límite diario alcanzado', 'warn'); return; }
    if (item.cost > 0) {
      if (item.currency === 'gold') {
        if (state.gold < item.cost) { toast(`Faltan ${fmt(item.cost - state.gold)} de oro`, 'warn'); return; }
        state.gold -= item.cost;
      } else {
        if (state.gems < item.cost) { toast(`Faltan ${fmt(item.cost - state.gems)} gemas`, 'warn'); return; }
        state.gems -= item.cost;
      }
    }
    if (item.limit === 'daily') state.shop.dailyClaimed = true;
    else state.shop.bought = Object.assign({}, state.shop.bought, { [id]: (Number(state.shop.bought?.[id]) || 0) + 1 });
    giveReward(item.reward, true);
    save(); updateChrome(); AudioEngine.sfx('claim');
    toast(`${item.name} adquirido: ${rewardText(item.reward)}`, 'reward');
    renderShop();
  }
  function renderShop() {
    ensureDaily();
    const cards = SHOP_ITEMS.map(item => {
      const left = shopLimitLeft(item);
      const free = item.cost === 0;
      const costLabel = free ? 'GRATIS' : `${fmt(item.cost)} ${item.currency === 'gold' ? '◈' : '◆'}`;
      return `<article class="shop-card ${item.tag === 'DIVINO' ? 'shop-divine' : item.tag === 'GRATIS' ? 'shop-free' : ''}">
        ${item.tag ? `<span class="shop-tag">${item.tag}</span>` : ''}
        <span class="item-symbol" style="color:${item.id === 'flame' ? '#ffe08a' : item.id === 'gem40' || item.id === 'gems120' ? '#7acbff' : item.id === 'crystal' ? '#69e5e9' : '#ffcf69'}">${item.icon}</span>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="shop-meta"><span>Quedan <b>${left}</b> hoy</span><span class="shop-reward">${rewardText(item.reward)}</span></div>
        <button class="shop-buy ${free ? 'gold-btn' : 'primary-btn'}" data-buy="${item.id}" ${left <= 0 ? 'disabled' : ''}>${left <= 0 ? 'AGOTADO' : free ? 'RECLAMAR GRATIS' : `COMPRAR · ${costLabel}`}</button>
      </article>`;
    }).join('');
    $('#view-shop').innerHTML = `
      <div class="page-head">
        <div>
          <span class="eyebrow">MERCADO DEL VIAJERO</span>
          <h1>Tienda</h1>
          <p>Intercambia oro por gemas, consigue cristales para ascender y hazte con la rarísima Llama divina. Sin compras reales: todo se gana jugando.</p>
        </div>
        <div class="shop-wallet">
          <span class="wallet-pill"><i>◈</i><b>${fmt(state.gold)}</b><small>ORO</small></span>
          <span class="wallet-pill gem"><i>◆</i><b>${fmt(state.gems)}</b><small>GEMAS</small></span>
        </div>
      </div>
      <div class="shop-feature panel">
        <div class="shop-feature-copy"><span class="eyebrow">OFERTA DEL DÍA</span><h3>Cofre diario del viajero</h3><p>Reclama cada día 50 gemas y 1 cristal de poder. El límite se renueva a medianoche.</p></div>
        <button class="gold-btn" data-buy="daily" ${shopLimitLeft(SHOP_ITEMS[0]) <= 0 ? 'disabled' : ''}>${shopLimitLeft(SHOP_ITEMS[0]) <= 0 ? 'RECLAMADO HOY' : 'RECLAMAR COFRE GRATIS ✦'}</button>
      </div>
      <div class="shop-grid">${cards}</div>
      <p class="shop-note">Los límites de compra se renuevan cada día. La Llama divina solo puede comprarse una vez al día y se usa en el despertar de Samil.</p>
    `;
    $$('[data-buy]', $('#view-shop')).forEach(b => b.onclick = () => buyShopItem(b.dataset.buy));
  }

  /* ================================ CINEMÁTICAS ================================ */
  function clearCinematic() {
    cinematicTimers.forEach(t => clearTimeout(t));
    cinematicTimers = [];
    const el = $('#cinematic');
    if (!el) return;
    el.className = 'cinematic';
    el.innerHTML = '';
    el.onclick = null;
  }

  function runCinematic(html, ms, cb) {
    clearCinematic();
    const el = $('#cinematic');
    if (!el) { cb && cb(); return; }
    el.innerHTML = html;
    paintPortraits(el);
    el.classList.add('show');
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearCinematic();
      cb && cb();
    };
    el.onclick = finish;
    cinematicTimers.push(setTimeout(finish, ms));
  }

  function divineReveal(cb) {
    const angels = Array.from({ length: 8 }, (_, i) =>
      `<i class="cine-angel a${i + 1}"><b class="angel-halo"></b><b class="angel-head"></b><b class="angel-body"></b><b class="angel-wing left"></b><b class="angel-wing right"></b></i>`
    ).join('');
    runCinematic(`
      <div class="cine-rays"></div>
      <div class="cine-angels" aria-hidden="true">${angels}</div>
      <div class="cine-wing left"></div>
      <div class="cine-wing right"></div>
      <div class="cine-ring"></div>
      <div class="cine-core">☀</div>
      <canvas class="cine-samil" data-portrait="samil" data-awakened="0" aria-hidden="true"></canvas>
      <div class="cine-copy">
        <small>PORTAL DIVINO · 1% · APARICIÓN ESPECIAL</small>
        <h2>SAMIL HA RESPONDIDO</h2>
        <p>Los angelitos descienden del cielo y el Primer Héroe Divino aparece entre la llama sagrada.</p>
        <span>Haz clic para continuar</span>
      </div>
    `, 3600, cb);
  }

  function divineAwakenCinematic(cb) {
    runCinematic(`
      <div class="cine-rays demon"></div>
      <div class="cine-flames demon"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="cine-wing left demon"></div>
      <div class="cine-wing right demon"></div>
      <div class="cine-ring demon"></div>
      <div class="cine-core demon">☠</div>
      <div class="cine-slashes" aria-hidden="true"><i></i><i></i><i></i></div>
      <canvas class="cine-samil demon" data-portrait="samil" data-awakened="1" aria-hidden="true"></canvas>
      <div class="cine-copy">
        <small>DESPERTAR DEMONÍACO · FICHA DEL DIOS SAMIL</small>
        <h2>DIOS DEMONÍACO CARMESÍ</h2>
        <p>Sus alas se tiñen de rojo carmesí y su lanza infernal despierta. Samil ha despertado en su forma demoníaca.</p>
        <span>Haz clic para continuar</span>
      </div>
    `, 3600, cb);
  }

  /* ================================ BATALLA AUTOMÁTICA ================================ */
  const BATTLE_INTERVAL = { play: [1.08, 1.16] };

  function makeBattleHero(id, idx) {
    const hero = HERO_BY_ID[id];
    const owned = state.owned[id] || { level: 1, stars: hero.stars, ascension: 0, awakened: false };
    const stats = heroStats(hero, owned);
    const awakened = !!(hero.divine && owned.awakened);
    return {
      id, hero, name: hero.name, rarity: hero.rarity, element: hero.element, aura: (ART.HERO_ART[id] || ART.HERO_ART.goku).aura,
      skill: (awakened && hero.awakenedSkill) ? hero.awakenedSkill : hero.skill,
      ult: (awakened && hero.awakenedUlt) ? hero.awakenedUlt : hero.ult,
      awakened, maxHp: stats.hp, hp: stats.hp, atk: stats.atk, def: stats.def,
      interval: 1.02 + idx * 0.05, cd: 0.35 + idx * 0.2, act: 0, energy: 18 + idx * 4,
      anim: 0, dead: false
    };
  }

  function buildBattleWaves(worldIdx, stage) {
    const w = WORLDS[worldIdx];
    // Escalado ajustado para que el escuadrón inicial pueda avanzar desde la fase 1.
    const hpScale = 3.4 + worldIdx * 0.55 + stage * 0.14;
    const atkScale = 5.8 + worldIdx * 0.95 + stage * 0.28;
    const defScale = 1.1 + worldIdx * 0.22 + stage * 0.04;
    const m0 = w.minions[0], m1 = w.minions[1] || w.minions[0];
    const e0 = w.elite[0] || m0;
    return [
      {
        label: 'Oleada 1', boss: false,
        spawn: [
          { type: m0, hpScale: hpScale * 0.95, atkScale, defScale, firstCd: 1.4 },
          { type: stage % 3 === 0 ? m1 : m0, hpScale: hpScale * 0.95, atkScale, defScale, firstCd: 2.0 }
        ]
      },
      {
        label: 'Oleada 2', boss: false,
        spawn: [
          { type: m0, hpScale: hpScale * 1.08, atkScale: atkScale * 1.06, defScale, firstCd: 1.5 },
          { type: e0, hpScale: hpScale * 1.2, atkScale: atkScale * 1.12, defScale, firstCd: 2.1 },
          { type: m1, hpScale: hpScale * 1.08, atkScale: atkScale * 1.06, defScale, firstCd: 2.7 }
        ]
      },
      {
        label: 'Jefe final', boss: true,
        spawn: [
          { type: w.boss.type, boss: true, hpScale: hpScale * 1.55, atkScale: atkScale * 1.25, defScale: defScale * 1.35, firstCd: 1.7 }
        ]
      }
    ];
  }

  function makeBattleEnemy(cfg, idx) {
    const base = ENEMY_STATS[cfg.type] || ENEMY_STATS.crab;
    const visual = ART.ENEMY_ART[cfg.type] || ART.ENEMY_ART.crab;
    const boss = !!cfg.boss;
    const hp = Math.round(base.hp * cfg.hpScale * (boss ? 2.25 : 1));
    const atk = Math.round(base.atk * cfg.atkScale * (boss ? 1.05 : 1));
    return {
      type: cfg.type, name: visual.name, boss, maxHp: hp, hp, barH: ENEMY_BAR_H[cfg.type] || 175,
      atk, def: base.def * cfg.defScale * (boss ? 1.15 : 1),
      cd: cfg.firstCd, act: 0, anim: 0, dead: false, phase: idx * 1.3, spawnT: 0
    };
  }

  function resizeBattle() {
    if (!battle) return;
    const canvas = $('#battle-canvas');
    const screen = $('#battle-screen');
    if (!canvas || !screen) return;
    const rect = screen.getBoundingClientRect();
    const w = Math.max(320, rect.width || window.innerWidth);
    const h = Math.max(360, rect.height || window.innerHeight);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    battle.w = w; battle.h = h; battle.dpr = dpr;
  }

  function startBattle() {
    if (battle && battle.active) closeBrowserBattle({ keepOpen: true });
    ensureDaily();
    stopAdventureLoop();
    const worldIdx = state.world;
    const stage = state.stage;
    const w = WORLDS[worldIdx];
    const theme = stageTheme(worldIdx, stage, 0);
    const heroes = state.team.slice(0, 4).map((id, i) => makeBattleHero(id, i));
    const waves = buildBattleWaves(worldIdx, stage);
    battle = {
      active: true, event: false, over: false, victory: false, paused: false, speed: 1,
      worldIdx, stage, world: w, theme, heroes, waves, waveIndex: 0, enemies: [],
      time: 0, last: 0, raf: 0, w: window.innerWidth, h: window.innerHeight, dpr: 1,
      floats: [], fx: [], particles: [], logs: [], logVersion: 0,
      combo: 0, comboTimer: 0, shake: 0, flash: 0, flashColor: '#ffffff',
      banner: null, wavePause: 0, wavePauseReason: '', dmgDealt: 0, dmgTaken: 0,
      bossMax: 0, bossHp: 0, uiVersion: 0, maxCombo: 0, mapPaused: false, pausedBeforeMap: false,
      hasSamil: heroes.some(h => h.id === 'samil'),
      awakenedSamil: heroes.some(h => h.id === 'samil' && h.awakened),
      retry: { worldIdx, stage }
    };
    spawnWave(0, true);
    showBattleScreen(false);
    renderBattleUI();
    resizeBattle();
    window.addEventListener('resize', resizeBattle);
    battle.last = performance.now();
    battle.raf = requestAnimationFrame(battleLoop);
  }

  function buildEventWaves() {
    return [{
      label: 'Jefe del evento', boss: true,
      spawn: [{
        type: 'nubesBoss', boss: true,
        hpScale: 6.2, atkScale: 7.2, defScale: 1.6, firstCd: 1.4
      }]
    }];
  }

  function startEventBattle() {
    if (battle && battle.active) closeBrowserBattle({ keepOpen: true });
    ensureDaily();
    stopAdventureLoop();
    const heroes = state.team.slice(0, 4).map((id, i) => makeBattleHero(id, i));
    const w = EVENT_WORLD;
    battle = {
      active: true, event: true, over: false, victory: false, paused: false, speed: 1,
      worldIdx: state.world, stage: 10, world: w, theme: SAMIL_EVENT.theme, heroes,
      waves: buildEventWaves(), waveIndex: 0, enemies: [],
      time: 0, last: 0, raf: 0, w: window.innerWidth, h: window.innerHeight, dpr: 1,
      floats: [], fx: [], particles: [], logs: [], logVersion: 0,
      combo: 0, comboTimer: 0, shake: 0, flash: 0, flashColor: '#ffffff',
      banner: null, wavePause: 0, wavePauseReason: '', dmgDealt: 0, dmgTaken: 0,
      bossMax: 0, bossHp: 0, uiVersion: 0, maxCombo: 0, mapPaused: false, pausedBeforeMap: false,
      hasSamil: heroes.some(h => h.id === 'samil'),
      awakenedSamil: heroes.some(h => h.id === 'samil' && h.awakened),
      retry: { event: true }
    };
    spawnWave(0, true);
    showBattleScreen(true);
    renderBattleUI();
    resizeBattle();
    window.addEventListener('resize', resizeBattle);
    battle.last = performance.now();
    battle.raf = requestAnimationFrame(battleLoop);
  }

  function closeBrowserBattle(options = {}) {
    if (!battle) return;
    cancelAnimationFrame(battle.raf);
    window.removeEventListener('resize', resizeBattle);
    battle.active = false;
    battle = null;
    const keepOpen = !!options.keepOpen;
    const screen = $('#battle-screen');
    if (screen) {
      screen.classList.toggle('open', keepOpen);
      screen.classList.remove('event-battle');
      screen.setAttribute('aria-hidden', keepOpen ? 'false' : 'true');
    }
    document.body.classList.remove('battle-open');
    const ui = $('#battle-ui');
    if (ui && !keepOpen) ui.innerHTML = '';
    // No detener la aventura: la batalla es la pantalla principal.
    updateChrome();
  }

  function spawnWave(index, silent) {
    const b = battle;
    b.waveIndex = index;
    const wave = b.waves[index];
    b.enemies = wave.spawn.map((cfg, i) => makeBattleEnemy(cfg, i));
    b.wavePause = 0;
    b.wavePauseReason = '';
    b.combo = 0; b.comboTimer = 0;
    b.bossMax = wave.boss ? b.enemies[0].maxHp : 0;
    b.bossHp = wave.boss ? b.enemies[0].hp : 0;
    b.uiVersion++;
    if (!silent) {
      addLog(`⚔ ${wave.label}: ${wave.boss ? '¡' + b.enemies[0].name + ' aparece!' : b.enemies.map(e => e.name).join(', ')}`, 'wave');
      if (wave.boss) {
        b.banner = { text: b.enemies[0].name, sub: '♛ ' + b.world.boss.title, life: 1.5, maxLife: 1.5, color: '#ff7a6b' };
        AudioEngine.sfx('lose');
      }
    } else {
      addLog(`⚔ ${wave.label}: ${b.enemies.map(e => e.name).join(', ')}`, 'wave');
    }
  }

  function addLog(text, kind) {
    if (!battle) return;
    battle.logs.unshift({ text, kind: kind || '', id: ++battle.logVersion });
    if (battle.logs.length > 5) battle.logs.length = 5;
    battle.logVersion++;
  }

  function spawnFloat(x, y, text, color, size) {
    if (!battle) return;
    battle.floats.push({ x, y, vy: -62 - Math.random() * 25, life: 0.95, max: 0.95, text, color: color || '#ffffff', size: size || 16, drift: (Math.random() - 0.5) * 36 });
  }

  function spawnParticles(x, y, color, count, power) {
    if (!battle) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const sp = (0.35 + Math.random() * 0.9) * (power || 1);
      battle.particles.push({
        x, y, vx: Math.cos(a) * sp * 190, vy: Math.sin(a) * sp * 190 - 40,
        life: 0.45 + Math.random() * 0.45, max: 0.9, size: 2 + Math.random() * 4,
        color: i % 3 === 0 ? '#ffffff' : color, grav: 260
      });
    }
  }

  function addFx(type, target, hero) {
    if (!battle) return;
    const color = hero ? (hero.awakened ? '#ff4a3d' : (ELEMENT_COLOR[hero.element] || '#ffe08a')) : '#ffe08a';
    battle.fx.push({ type, target, hero, life: type === 'ult' ? 0.85 : 0.42, max: type === 'ult' ? 0.85 : 0.42, color, seed: Math.random() * 10, source: hero });
  }

  function getBattleLayout() {
    const w = battle.w || window.innerWidth;
    const h = battle.h || window.innerHeight;
    const base = Math.min(w, h);
    const compact = w < 760;
    return {
      w, h, compact,
      groundY: h * (compact ? 0.73 : 0.79),
      hscale: compact ? clamp(base / 600, 0.48, 1.02) : clamp(base / 600, 0.58, 1.42),
      escale: compact ? clamp(base / 540, 0.52, 1.02) : clamp(base / 560, 0.6, 1.5)
    };
  }

  function heroScreenPos(h) {
    const layout = getBattleLayout();
    const idx = battle.heroes.indexOf(h);
    const spread = layout.w * (layout.compact ? 0.125 : 0.098);
    return { x: layout.w * (layout.compact ? 0.105 : 0.15) + idx * spread, y: layout.groundY + (idx % 2) * layout.h * 0.014, scale: layout.hscale };
  }

  function enemyScreenPos(e) {
    const layout = getBattleLayout();
    const idx = battle.enemies.indexOf(e);
    const n = Math.max(1, battle.enemies.length);
    if (e.boss) {
      return { x: layout.w * 0.72, y: layout.groundY, scale: layout.escale * (layout.compact ? 1.12 : 1.3) };
    }
    const spread = (idx - (n - 1) / 2) * layout.w * (n >= 3 ? (layout.compact ? 0.088 : 0.092) : (layout.compact ? 0.1 : 0.105));
    return { x: layout.w * (layout.compact ? 0.72 : 0.73) + spread, y: layout.groundY + (idx % 2) * layout.h * 0.018, scale: layout.escale * (n >= 3 ? 0.86 : 1) };
  }

  function pickAliveEnemy() {
    const alive = battle.enemies.filter(e => !e.dead);
    return alive.length ? alive[Math.floor(Math.random() * alive.length)] : null;
  }

  function pickAliveHero() {
    const alive = battle.heroes.filter(h => !h.dead);
    return alive.length ? alive[Math.floor(Math.random() * alive.length)] : null;
  }

  function battleLoop(now) {
    if (!battle || !battle.active) return;
    const dtRaw = clamp((now - battle.last) / 1000 || 0.016, 0, 0.05);
    battle.last = now;
    if (!battle.over && !battle.paused) {
      let remaining = dtRaw * battle.speed;
      let guard = 0;
      while (remaining > 0.0001 && !battle.over && guard < 8) {
        const step = Math.min(remaining, 0.034);
        stepBattle(step);
        remaining -= step;
        guard++;
      }
    }
    battle.time += dtRaw;
    applyVisualTimers(dtRaw);
    updateBattleDOM();
    drawBattle(dtRaw);
    if (battle && battle.active) battle.raf = requestAnimationFrame(battleLoop);
  }

  function applyVisualTimers(dt) {
    const b = battle;
    if (!b) return;
    b.comboTimer = Math.max(0, b.comboTimer - dt * (b.over ? 1 : b.speed));
    if (b.comboTimer === 0 && !b.over) b.combo = 0;
    b.shake = Math.max(0, b.shake - dt * 42);
    b.flash = Math.max(0, b.flash - dt * 2.6);
    if (b.banner) {
      b.banner.life -= dt;
      if (b.banner.life <= 0) b.banner = null;
    }
    for (let i = b.fx.length - 1; i >= 0; i--) {
      const f = b.fx[i];
      f.life -= dt;
      if (f.life <= 0) b.fx.splice(i, 1);
    }
    for (let i = b.floats.length - 1; i >= 0; i--) {
      const fl = b.floats[i];
      fl.life -= dt;
      fl.y += fl.vy * dt;
      fl.x += fl.drift * dt;
      fl.vy += 30 * dt;
      if (fl.life <= 0) b.floats.splice(i, 1);
    }
    for (let i = b.particles.length - 1; i >= 0; i--) {
      const p = b.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.grav * dt;
      if (p.life <= 0) b.particles.splice(i, 1);
    }
    b.heroes.forEach(h => { h.anim = Math.max(0, h.anim - dt * (b.over ? 1 : b.speed)); });
    b.enemies.forEach(e => {
      e.anim = Math.max(0, e.anim - dt * (b.over ? 1 : b.speed));
      e.spawnT = Math.min(0.5, e.spawnT + dt);
    });
  }

  function stepBattle(dt) {
    const b = battle;
    if (!b || b.over) return;

    // pausa entre oleadas / fin
    if (b.wavePause > 0) {
      b.wavePause -= dt;
      if (b.wavePause <= 0) {
        if (b.wavePauseReason === 'next') {
          b.heroes.forEach(h => { if (!h.dead) h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.18); });
          spawnWave(b.waveIndex + 1);
        } else if (b.wavePauseReason === 'victory') {
          finishBattle(true);
        }
      }
      return;
    }

    // héroes
    for (const h of b.heroes) {
      if (h.dead) continue;
      h.cd -= dt;
      if (h.cd <= 0) {
        if (!pickAliveEnemy()) break;
        heroAct(h);
        h.cd = h.interval * (0.9 + Math.random() * 0.2);
        if (b.over) return;
      }
    }
    if (b.wavePause > 0 || b.over) return;

    // enemigos
    for (const e of b.enemies) {
      if (e.dead) continue;
      e.cd -= dt;
      if (e.cd <= 0) {
        if (!pickAliveHero()) { finishBattle(false); return; }
        enemyAct(e);
        e.cd = (e.boss ? 1.85 : 2.05) * (0.92 + Math.random() * 0.16);
        if (b.over) return;
      }
    }

    // comprobar final de oleada
    if (b.enemies.length && b.enemies.every(e => e.dead)) {
      if (b.waveIndex + 1 < b.waves.length) {
        b.wavePause = 1.0;
        b.wavePauseReason = 'next';
        b.banner = { text: 'OLEADA SUPERADA', sub: `Siguiente: ${b.waves[b.waveIndex + 1].label}`, life: 1.05, maxLife: 1.05, color: '#7de8ff' };
        addLog(`✦ ${b.waves[b.waveIndex].label} superada`, 'good');
        AudioEngine.sfx('claim');
      } else {
        b.wavePause = 0.85;
        b.wavePauseReason = 'victory';
        addLog(`✦ ¡${b.world.boss.name} derrotado!`, 'good');
        b.banner = { text: '¡VICTORIA!', sub: b.world.name, life: 1.2, maxLife: 1.2, color: '#ffe08a' };
      }
    }
    if (b.heroes.every(h => h.dead)) finishBattle(false);
  }

  function heroAct(h) {
    const b = battle;
    const target = pickAliveEnemy();
    if (!target) return;
    h.anim = 0.38;
    h.act++;
    h.energy = Math.min(100, h.energy + 27);
    let type = 'basic', mult = 1;
    if (h.energy >= 100 && h.act >= 2) { type = 'ult'; mult = 2.55; h.energy = 0; }
    else if (h.act % 3 === 0) { type = 'skill'; mult = 1.58; }
    if (type === 'skill' && h.skill.mult) mult = h.skill.mult;
    if (type === 'ult' && h.ult.mult) mult = h.ult.mult;
    h.lastAct = type;

    // Sinergia Samil–Ter: Samil gana 10% de ataque y Ter 35% de curación.
    const hasSamilTer = b.heroes.some(x => x.id === 'samil' && !x.dead) && b.heroes.some(x => x.id === 'ter' && !x.dead);
    if (h.id === 'ter') {
      h.energy = Math.min(100, h.energy + 27);
      const allies = b.heroes.filter(x => !x.dead);
      if (allies.length) {
        let targets = allies.sort((a, c) => (a.hp / a.maxHp) - (c.hp / c.maxHp));
        if (type === 'ult') targets = allies;
        else targets = targets.slice(0, 1);
        let healed = 0;
        targets.forEach(t => {
          const amount = Math.round(h.atk * (type === 'ult' ? 2.05 : 1.25) * (hasSamilTer ? 1.35 : 1));
          const before = t.hp;
          t.hp = Math.min(t.maxHp, t.hp + amount);
          healed += t.hp - before;
          if (healed) {
            const pos = heroScreenPos(t);
            spawnFloat(pos.x, pos.y - 30, `+${fmt(t.hp - before)}`, '#73ffc3', type === 'ult' ? 20 : 16);
          }
        });
        b.banner = type === 'ult'
          ? { text: h.ult.name, sub: `CURACIÓN EQUIPO · ${h.name}`, life: 1.15, maxLife: 1.15, color: '#73ffc3' }
          : { text: h.skill.name, sub: `CURA · ${h.name}`, life: 0.9, maxLife: 0.9, color: '#73ffc3' };
        addLog(`✚ ${h.name} cura ${fmt(healed)}${hasSamilTer ? ' · Sinergia' : ''}`, 'good');
        h.anim = 0.38;
        addFx(type === 'ult' ? 'ult' : 'skill', h, h);
      }
      return;
    }

    const crit = Math.random() < 0.18;
    let raw = h.atk * (hasSamilTer ? 1.10 : 1) * mult * (0.92 + Math.random() * 0.16);
    if (crit) raw *= 1.65;
    raw *= 1 + Math.min(10, b.combo) * 0.045;
    const dmg = Math.max(1, Math.round(raw * 100 / (100 + target.def * 2.6)));
    const pos = enemyScreenPos(target);
    const layout = getBattleLayout();
    const pop = Math.round(22 * layout.hscale);

    // combo
    b.combo = Math.min(30, b.combo + 1);
    b.comboTimer = 2.8;
    if (b.combo > (b.maxCombo || 0)) b.maxCombo = b.combo;

    target.hp = Math.max(0, target.hp - dmg);
    b.dmgDealt += dmg;
    if (target.boss) b.bossHp = target.hp;

    const dmgColor = type === 'ult' ? (h.awakened ? '#ff5a4d' : '#ffe08a') : type === 'skill' ? (ELEMENT_COLOR[h.element] || '#8cecff') : crit ? '#ff86c8' : '#ffffff';
    spawnFloat(pos.x + (Math.random() - 0.5) * 40, pos.y - pop - Math.random() * 24, `${crit ? '¡' : ''}${fmt(dmg)}${crit ? '!' : ''}`, dmgColor, type === 'ult' ? 27 : crit ? 22 : type === 'skill' ? 18 : 15);
    spawnParticles(pos.x, pos.y - pop, h.awakened ? '#ff4a3d' : (ELEMENT_COLOR[h.element] || '#ffe08a'), type === 'ult' ? 26 : type === 'skill' ? 12 : crit ? 10 : 5, type === 'ult' ? 1.5 : 1);

    b.flash = Math.max(b.flash, type === 'ult' ? 0.85 : type === 'skill' ? 0.26 : crit ? 0.18 : 0.06);
    b.flashColor = type === 'ult' ? (h.awakened ? '#ff6a55' : '#ffe9a8') : '#ffffff';
    b.shake = Math.max(b.shake, type === 'ult' ? 18 : type === 'skill' ? 8 : crit ? 5 : 1.6);
    addFx(type === 'basic' ? (crit ? 'crit' : 'hit') : type, target, h);

    if (type === 'ult') {
      b.banner = { text: h.ult.name, sub: `DEFINITIVO · ${h.name}`, life: 1.15, maxLife: 1.15, color: h.awakened ? '#ff5a4d' : (ELEMENT_COLOR[h.element] || '#ffe08a') };
      AudioEngine.sfx(h.id === 'samil' ? 'awaken' : 'ult');
      addLog(`★ ${h.name} desata ${h.ult.name} (${fmt(dmg)})`, 'ult');
    } else if (type === 'skill') {
      AudioEngine.sfx('skill');
      addLog(`✧ ${h.name} usa ${h.skill.name} (${fmt(dmg)})`, 'skill');
    } else {
      AudioEngine.sfx(crit ? 'crit' : 'hit');
    }

    if (target.hp <= 0) {
      target.dead = true;
      target.anim = 0;
      spawnParticles(pos.x, pos.y - pop, '#ffffff', 14, 1.3);
      AudioEngine.sfx('lose');
      addLog(`${target.boss ? '♛' : '✖'} ${target.name} ${target.boss ? 'ha caído' : 'derrotado'}`, target.boss ? 'good' : 'kill');
      if (target.boss) b.shake = Math.max(b.shake, 22);
    }
  }

  function enemyAct(e) {
    const b = battle;
    const pos = enemyScreenPos(e);
    const layout = getBattleLayout();
    const pop = Math.round(22 * layout.hscale);
    e.anim = 0.4;
    e.act++;
    const aoe = e.boss && e.act % 3 === 0;
    const targets = aoe ? b.heroes.filter(h => !h.dead) : [pickAliveHero()].filter(Boolean);
    if (!targets.length) return;
    const color = (ART.ENEMY_ART[e.type] || {}).eye || '#ff7a6b';
    if (aoe) {
      b.banner = { text: `${e.name} · Furia`, sub: 'Ataque a todo el equipo', life: 0.95, maxLife: 0.95, color: '#ff7a6b' };
      b.flash = Math.max(b.flash, 0.45);
      b.flashColor = '#ff5d5d';
      b.shake = Math.max(b.shake, 14);
    }
    targets.forEach(h => {
      if (h.dead) return;
      let raw = e.atk * (aoe ? 0.82 : 1) * (0.9 + Math.random() * 0.2);
      if (e.boss && e.hp / e.maxHp < 0.35) raw *= 1.15;
      const dmg = Math.max(1, Math.round(raw - h.def * 0.45));
      h.hp = Math.max(0, h.hp - dmg);
      h.energy = Math.min(100, h.energy + 14);
      b.dmgTaken += dmg;
      const hp = heroScreenPos(h);
      spawnFloat(hp.x + (Math.random() - 0.5) * 24, hp.y - pop - Math.random() * 18, `-${fmt(dmg)}`, '#ff6b7d', aoe ? 17 : 15);
      spawnParticles(hp.x, hp.y - pop, '#ff6b7d', aoe ? 9 : 5, 0.9);
      if (h.hp <= 0) {
        h.dead = true;
        addLog(`✖ ${h.name} ha caído`, 'bad');
        spawnParticles(hp.x, hp.y - pop, h.aura || '#ffffff', 14, 1.2);
      }
    });
    b.combo = 0; b.comboTimer = 0;
    AudioEngine.sfx(aoe ? 'crit' : 'hit');
    addLog(`${e.boss ? '♛' : '⚠'} ${e.name} ataca${aoe ? ' a todo el equipo' : ' a ' + targets[0].name}`, 'bad');
    if (b.heroes.every(h => h.dead)) finishBattle(false);
  }

  /* ---------- render de la batalla ---------- */
  function drawBattleBar(ctx, x, y, width, pct, color, opts) {
    opts = opts || {};
    const height = opts.height || 7;
    const bx = x - width / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(6,9,18,.8)';
    ctx.fillRect(bx - 3, y - 3, width + 6, height + 6);
    ctx.fillStyle = 'rgba(255,255,255,.14)';
    ctx.fillRect(bx, y, width, height);
    const g = ctx.createLinearGradient(bx, 0, bx + width, 0);
    g.addColorStop(0, color);
    g.addColorStop(1, opts.color2 || '#ffffff');
    ctx.fillStyle = g;
    ctx.fillRect(bx, y, Math.max(0, width * clamp(pct, 0, 1)), height);
    ctx.strokeStyle = 'rgba(255,255,255,.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx - 0.5, y - 0.5, width + 1, height + 1);
    if (opts.energy != null) {
      ctx.fillStyle = 'rgba(8,12,24,.85)';
      ctx.fillRect(bx, y + height + 3, width, 3);
      ctx.fillStyle = opts.energyColor || '#8ce8ff';
      ctx.fillRect(bx, y + height + 3, width * clamp(opts.energy, 0, 1), 3);
    }
    ctx.restore();
  }

  function drawBattle() {
    const b = battle;
    if (!b) return;
    const canvas = $('#battle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = b.w, h = b.h, dpr = b.dpr || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    if (b.shake > 0.2) {
      ctx.translate((Math.random() - 0.5) * b.shake, (Math.random() - 0.5) * b.shake * 0.7);
    }

    ART.drawScene(ctx, w, h, b.theme, b.time, { modifier: b.awakenedSamil ? 'samil-demon' : (b.hasSamil ? 'samil' : undefined) });

    const fl = ctx.createLinearGradient(0, h * 0.6, 0, h);
    fl.addColorStop(0, 'rgba(6,9,18,0)');
    fl.addColorStop(0.55, 'rgba(6,9,18,.14)');
    fl.addColorStop(1, 'rgba(6,9,18,.72)');
    ctx.fillStyle = fl;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);

    const layout = getBattleLayout();
    const pop = Math.round(22 * layout.hscale);

    // enemigos
    b.enemies.forEach(e => {
      if (e.dead) return;
      const pos = enemyScreenPos(e);
      const lunge = e.anim > 0 ? Math.sin((1 - e.anim / 0.4) * Math.PI) * w * -0.05 : 0;
      ctx.save();
      if (e.spawnT < 0.35) ctx.globalAlpha = clamp(e.spawnT / 0.35, 0.15, 1);
      ART.drawEnemy(ctx, e.type, pos.x + lunge, pos.y, pos.scale, b.time, -1, { boss: e.boss, phase: e.phase });
      ctx.restore();
      const topY = pos.y - (e.barH || 175) * pos.scale - 14;
      const bw = e.boss ? 190 * layout.escale * 0.8 : 76 * layout.escale * 0.88;
      drawBattleBar(ctx, pos.x, topY, bw, e.hp / e.maxHp, e.boss ? '#ff5f7a' : '#ff7d6b', { color2: e.boss ? '#ffb36b' : '#ffd08a', height: e.boss ? 9 : 6 });
      if (e.boss) {
        ctx.save();
        ctx.font = `700 ${Math.max(10, Math.round(12 * layout.escale * 0.82))}px "Space Grotesk", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(5,8,16,.8)';
        ctx.fillText(`♛ ${e.name}`, pos.x + 1, topY - 13);
        ctx.fillStyle = '#ffe6c0';
        ctx.fillText(`♛ ${e.name}`, pos.x, topY - 14);
        ctx.restore();
      }
    });

    // héroes
    b.heroes.forEach(h => {
      const pos = heroScreenPos(h);
      if (h.dead) {
        ctx.save();
        ctx.globalAlpha = 0.14;
        ART.drawChibi(ctx, h.id, pos.x, pos.y, pos.scale * 0.92, b.time, 1, { awakened: h.awakened });
        ctx.restore();
        return;
      }
      const atkProgress = h.anim > 0 ? clamp(1 - h.anim / 0.38, 0, 1) : 0;
      const lunge = h.anim > 0 ? Math.sin(atkProgress * Math.PI) * w * 0.05 : 0;
      const low = h.hp / h.maxHp < 0.3;
      ART.drawChibi(ctx, h.id, pos.x + lunge, pos.y, pos.scale, b.time, 1, {
        phase: pos.x * 0.01, aura: true, awakened: h.awakened,
        attack: atkProgress, action: h.lastAct || 'basic'
      });
      const topY = pos.y - 216 * pos.scale - 14;
      const bw = 74 * layout.hscale * (layout.compact ? 0.95 : 0.88);
      drawBattleBar(ctx, pos.x, topY, bw, h.hp / h.maxHp, low ? '#ff5f7a' : '#73e0a4', {
        color2: low ? '#ff9a8a' : '#b9ffd8', height: 6,
        energy: h.energy / 100,
        energyColor: h.energy >= 100 ? '#ffcf5c' : (ELEMENT_COLOR[h.element] || '#8ce8ff')
      });
    });

    // efectos
    b.fx.forEach(f => {
      const target = f.target;
      if (!target) return;
      const pos = b.enemies.includes(target) ? enemyScreenPos(target) : heroScreenPos(target);
      const cx = pos.x, cy = pos.y - pop;
      const prog = 1 - f.life / f.max;
      const alpha = clamp(f.life / f.max, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha;
      if (f.type === 'hit' || f.type === 'crit') {
        const r = (f.type === 'crit' ? 52 : 34) * layout.escale * (0.6 + prog * 0.9);
        ctx.strokeStyle = f.type === 'crit' ? '#ffe08a' : (f.color || '#ffffff');
        ctx.lineWidth = f.type === 'crit' ? 4 : 2.5;
        const rays = f.type === 'crit' ? 6 : 3;
        for (let k = 0; k < rays; k++) {
          const a = (k / rays) * TAU + f.seed;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r * 0.3, cy + Math.sin(a) * r * 0.3);
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
          ctx.stroke();
        }
      } else if (f.type === 'skill') {
        const r = 66 * layout.escale * (0.5 + prog * 0.85);
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 5 * (1 - prog) + 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, r, -0.6 + f.seed, 1.9 + f.seed); ctx.stroke();
        ctx.globalAlpha = alpha * 0.6;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.65, Math.PI - 0.5 + f.seed, Math.PI + 1.6 + f.seed); ctx.stroke();
      } else if (f.type === 'ult') {
        const src = f.source ? heroScreenPos(f.source) : { x: w * 0.3, y: layout.groundY };
        const r = (30 + prog * 200) * layout.escale;
        ctx.strokeStyle = f.color;
        ctx.lineWidth = Math.max(2, (1 - prog) * 16 * layout.escale);
        ctx.globalAlpha = alpha * 0.9;
        ctx.beginPath(); ctx.moveTo(src.x, src.y - pop * 1.2); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
        ctx.globalAlpha = alpha * 0.65;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 0, TAU); ctx.stroke();
        ctx.lineWidth = 3;
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * TAU + f.seed + prog;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r * 0.45, cy + Math.sin(a) * r * 0.45);
          ctx.lineTo(cx + Math.cos(a) * r * 1.18, cy + Math.sin(a) * r * 1.18);
          ctx.stroke();
        }
        if (f.source && f.source.awakened) {
          ctx.fillStyle = '#ff5a4d';
          for (let k = 0; k < 12; k++) {
            const a = k * 1.9 + prog * 4;
            const rr = r * (0.5 + (k % 3) * 0.25);
            ctx.fillStyle = k % 3 === 0 ? '#ffcf69' : '#ff4a3d';
            ctx.fillRect(cx + Math.cos(a) * rr - 3, cy + Math.sin(a) * rr * 0.7 - 3, 6, 6);
          }
        }
      }
      ctx.restore();
    });

    // partículas
    ctx.save();
    b.particles.forEach(p => {
      ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    });
    ctx.restore();

    // números de daño
    b.floats.forEach(d => {
      const a = clamp(d.life / d.max, 0, 1);
      ctx.save();
      ctx.globalAlpha = Math.min(1, a * 2.4);
      ctx.font = `700 ${Math.max(11, Math.round(d.size * (0.78 + layout.hscale * 0.34)))}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(6,9,18,.88)';
      ctx.strokeText(d.text, d.x, d.y);
      ctx.fillStyle = d.color;
      ctx.fillText(d.text, d.x, d.y);
      ctx.restore();
    });

    // banner de habilidad
    if (b.banner) {
      const bn = b.banner;
      const prog = 1 - bn.life / bn.maxLife;
      const a = prog < 0.15 ? prog / 0.15 : bn.life < 0.3 ? bn.life / 0.3 : 1;
      const scale = prog < 0.15 ? 0.86 + (prog / 0.15) * 0.14 : 1;
      ctx.save();
      ctx.globalAlpha = clamp(a, 0, 1);
      ctx.translate(w / 2, h * (layout.compact ? 0.27 : 0.24));
      ctx.scale(scale, scale);
      const titleSize = Math.round(clamp(w * 0.023, 13, 30) * 0.84);
      ctx.font = `700 ${titleSize}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      const tw = ctx.measureText(bn.text).width;
      const bw = tw + 80;
      const grad = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0);
      grad.addColorStop(0, 'rgba(8,11,22,0)');
      grad.addColorStop(0.16, 'rgba(8,11,22,.84)');
      grad.addColorStop(0.84, 'rgba(8,11,22,.84)');
      grad.addColorStop(1, 'rgba(8,11,22,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-bw / 2, -titleSize * 1.45, bw, titleSize * 2.55);
      ctx.fillStyle = bn.color;
      ctx.shadowColor = bn.color;
      ctx.shadowBlur = 18;
      ctx.fillText(bn.text, 0, 0);
      ctx.shadowBlur = 0;
      ctx.font = `600 ${Math.round(titleSize * 0.52)}px "Space Grotesk", sans-serif`;
      ctx.fillStyle = '#e8eef8';
      ctx.fillText(bn.sub || '', 0, titleSize * 0.98);
      ctx.restore();
    }

    // flash de pantalla
    if (b.flash > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp(b.flash * 0.55, 0, 0.6);
      ctx.fillStyle = b.flashColor;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // viñeta
    const vig = ctx.createRadialGradient(w / 2, h * 0.5, Math.min(w, h) * 0.28, w / 2, h * 0.5, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(4,7,14,.6)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  /* ---------- interfaz de batalla ---------- */
  function renderBattleUI() {
    const b = battle;
    if (!b) return;
    const w = b.world;
    $('#battle-ui').innerHTML = `
      <div class="b-top">
        <div class="b-wave-chip"><small>${b.event ? 'DEMONIOS VS ÁNGELES · COMBATE AUTOMÁTICO' : 'COMBATE AUTOMÁTICO'}</small><b id="b-wave-text">${b.event ? 'JEFE DEL EVENTO' : 'OLEADA 1 / 3'}</b></div>
        <div class="b-scene-chip"><span class="b-auto-tag">AUTO</span><div><small>${w.name} · ${b.event ? 'GUERRA CELESTIAL' : 'FASE ' + b.stage}</small><b>${b.event ? 'Cielo vs Infierno' : (ART.SCENE_LABELS[b.theme] || b.theme)}</b></div></div>
        <div class="b-controls">
          <button class="b-ctrl" id="b-speed" aria-label="Cambiar velocidad">×1</button>
          <button class="b-ctrl" id="b-pause" aria-label="Pausar">❚❚</button>
          <button class="b-ctrl map-btn" id="b-map" aria-label="Abrir mapa de aventura">▣ MAPA</button>
          ${b.event ? '<button class="b-ctrl map-btn" id="b-event-menu" aria-label="Abrir menú del evento">☠ EVENTO</button>' : ''}
        </div>
      </div>
      <div class="b-boss" id="b-boss">
        <div class="b-boss-info"><span>♛ ${w.boss.name}</span><small>${w.boss.title}</small><b id="b-boss-hp-text"></b></div>
        <div class="b-boss-track"><i id="b-boss-hp"></i></div>
      </div>
      <div class="b-team" id="b-team">
        ${b.heroes.map((h, i) => `<button type="button" class="b-hero-card ${rarityClass(h.rarity)}" data-bh="${i}" data-hero-id="${h.id}" aria-label="Abrir mejoras de ${h.name}">
          <div class="b-hero-top"><b>${h.name.split(' ')[0]}</b><span>${RARITY_LABEL[h.rarity]}</span></div>
          <div class="b-hp-track"><i data-bh-hp="${i}"></i></div>
          <div class="b-en-track"><i data-bh-en="${i}"></i></div>
        </button>`).join('')}
      </div>
      <div class="b-bottom">
        <div class="b-log" id="b-log"></div>
        <div class="b-combo" id="b-combo"></div>
      </div>
      <div class="b-pause-veil" id="b-pause-veil"><span>❚❚ PAUSA</span><small>Pulsa ▶ para continuar la batalla automática</small></div>
      <div class="b-result" id="b-result"></div>
    `;
    $$('[data-hero-id]', $('#battle-ui')).forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.dataset.heroId;
        if (!id) return;
        AudioEngine.sfx('click');
        openHeroModal(id);
      });
    });
    $('#b-speed').onclick = () => {
      if (!battle || battle.over) return;
      battle.speed = battle.speed === 1 ? 2 : battle.speed === 2 ? 3 : 1;
      $('#b-speed').textContent = '×' + battle.speed;
      AudioEngine.sfx('click');
    };
    $('#b-pause').onclick = () => {
      if (!battle || battle.over) return;
      battle.paused = !battle.paused;
      $('#b-pause').textContent = battle.paused ? '▶' : '❚❚';
      $('#b-pause-veil').classList.toggle('show', battle.paused);
      AudioEngine.sfx('click');
    };
    $('#b-map').onclick = () => {
      AudioEngine.sfx('click');
      navigate('adventure');
    };
    const eventMenu = $('#b-event-menu');
    if (eventMenu) eventMenu.onclick = () => {
      AudioEngine.sfx('click');
      openSamilEvent();
    };
  }

  function updateBattleDOM() {
    const b = battle;
    if (!b) return;
    const waveEl = $('#b-wave-text');
    if (waveEl) {
      const txt = b.over ? (b.victory ? '¡VICTORIA!' : 'DERROTA') : (b.event ? 'GUARDIÁN DEL ABISMO' : (b.waveIndex === 2 ? 'JEFE FINAL' : `OLEADA ${b.waveIndex + 1} / 3`));
      if (waveEl.textContent !== txt) waveEl.textContent = txt;
    }
    const bossWrap = $('#b-boss');
    const boss = b.enemies.find(e => e.boss);
    if (bossWrap) {
      if (boss) {
        bossWrap.classList.add('show');
        const pct = clamp(boss.hp / boss.maxHp, 0, 1);
        const fill = $('#b-boss-hp');
        if (fill) fill.style.width = (pct * 100).toFixed(1) + '%';
        const txt = $('#b-boss-hp-text');
        if (txt) txt.textContent = `${fmt(boss.hp)} / ${fmt(boss.maxHp)}`;
      } else {
        bossWrap.classList.remove('show');
      }
    }
    b.heroes.forEach((h, i) => {
      const card = document.querySelector(`[data-bh="${i}"]`);
      if (!card) return;
      const pct = h.hp / h.maxHp;
      const hp = card.querySelector('[data-bh-hp]');
      const en = card.querySelector('[data-bh-en]');
      if (hp) {
        hp.style.width = (pct * 100).toFixed(1) + '%';
        hp.style.background = pct < 0.3 ? 'linear-gradient(90deg,#ff5f7a,#ff9a8a)' : '';
      }
      if (en) en.style.width = clamp(h.energy, 0, 100).toFixed(0) + '%';
      card.classList.toggle('dead', h.dead);
      card.classList.toggle('ready', h.energy >= 100 && !h.dead);
      card.classList.toggle('acting', h.anim > 0 && !h.dead);
    });
    const logEl = $('#b-log');
    if (logEl) {
      const key = String(b.logs[0]?.id || 0);
      if (logEl.dataset.k !== key) {
        logEl.dataset.k = key;
        logEl.innerHTML = b.logs.slice(0, 4).map(l => `<span class="log-line ${l.kind}">${l.text}</span>`).join('');
      }
    }
    const comboEl = $('#b-combo');
    if (comboEl) {
      if (b.combo >= 2 && b.comboTimer > 0 && !b.over) {
        comboEl.classList.add('show');
        const bonus = Math.min(10, b.combo) * 4.5;
        const html = `<b>COMBO ×${b.combo}</b><small>+${bonus.toFixed(1).replace('.0', '')}% daño</small>`;
        if (comboEl.dataset.h !== html) { comboEl.dataset.h = html; comboEl.innerHTML = html; }
      } else {
        comboEl.classList.remove('show');
      }
    }
    const veil = $('#b-pause-veil');
    if (veil) veil.classList.toggle('show', !!b.paused && !b.over);
  }

  function processVictory() {
    const b = battle;
    const worldIdx = b.worldIdx, stage = b.stage;
    const wasCleared = !!(state.worldCleared && state.worldCleared[worldIdx]);
    const rw = stageRewards(worldIdx, stage);
    const infiniteCycle = Math.floor((stage + state.clears) / 10);
    if (stage === 10) {
      rw.gold += 180 + worldIdx * 90;
      rw.gems += 22 + worldIdx * 6;
      rw.crystals = (rw.crystals || 0) + 2;
    }
    rw.gold = Math.round(rw.gold * (1 + infiniteCycle * 0.035));
    giveReward(rw, true);
    b.heroes.forEach(h => {
      const o = state.owned[h.id];
      if (!o) return;
      if (o.level < 100) {
        o.xp = (o.xp || 0) + (stage === 10 ? 28 : 16);
        while (o.xp >= 100 && o.level < 100) { o.xp -= 100; o.level++; }
        if (o.level >= 100) o.xp = 0;
      }
    });
    state.clears++;
    state.wins++;
    state.daily.wins = (state.daily.wins || 0) + 1;
    state.daily.stages = (state.daily.stages || 0) + 1;
    if (stage === 10) state.daily.bosses = (state.daily.bosses || 0) + 1;
    let unlockedNext = null;
    if (stage < 10) {
      state.world = worldIdx;
      state.progress[worldIdx] = Math.min(10, Math.max(state.progress[worldIdx] || 1, stage + 1));
      state.stage = state.progress[worldIdx];
    } else {
      state.progress[worldIdx] = 10;
      state.worldCleared = state.worldCleared || WORLDS.map(() => false);
      state.worldCleared[worldIdx] = true;
      if (!wasCleared && worldIdx + 1 < WORLDS.length) {
        state.world = worldIdx + 1;
        state.progress[worldIdx + 1] = Math.max(state.progress[worldIdx + 1] || 0, 1);
        state.stage = 1;
        unlockedNext = WORLDS[worldIdx + 1].name;
      } else {
        // Batalla infinita: al terminar el mapa vuelve al Mundo 1, aumentando la etapa global.
        state.infinityLevel = (state.infinityLevel || 0) + 1;
        state.world = (worldIdx + 1) % WORLDS.length;
        state.stage = 1;
        state.progress[state.world] = Math.max(state.progress[state.world] || 1, 1);
        unlockedNext = `Ciclo infinito ${state.infinityLevel}`;
      }
    }
    save();
    updateChrome();
    rw.unlockedNext = unlockedNext;
    return rw;
  }

  function processEventVictory() {
    const b = battle;
    const ev = state.samilEvent = state.samilEvent || { bossDefeated: false, clears: 0, pulls: 0 };
    ev.bossDefeated = true;
    ev.clears = (ev.clears || 0) + 1;
    const reward = { gold: 1200, gems: 120, crystals: 2, ficha: 1, xp: 140 };
    giveReward(reward, true);
    b.heroes.forEach(h => {
      const o = state.owned[h.id];
      if (!o) return;
      if (o.level < 100) {
        o.xp = (o.xp || 0) + 35;
        while (o.xp >= 100 && o.level < 100) { o.xp -= 100; o.level++; }
        if (o.level >= 100) o.xp = 0;
      }
    });
    state.clears++;
    state.wins++;
    state.daily.wins = (state.daily.wins || 0) + 1;
    state.daily.bosses = (state.daily.bosses || 0) + 1;
    save();
    updateChrome();
    return reward;
  }

  function finishBattle(victory) {
    const b = battle;
    if (!b || b.over) return;
    b.over = true;
    b.victory = victory;
    b.wavePause = 0;
    if (b.enemies.every(e => e.dead) && victory) b.bossHp = 0;
    let reward = null;
    if (victory) reward = b.event ? processEventVictory() : processVictory();
    b.uiVersion++;
    updateBattleDOM();
    const box = $('#b-result');
    if (!box) return;
    const heroLines = b.heroes.map(h => `<span class="res-hero ${h.dead ? 'down' : ''}">${h.name.split(' ')[0]} <b>${fmt(Math.round(h.hp))}</b>/${fmt(h.maxHp)}</span>`).join('');
    if (victory && b.event) {
      const ownedSamil = state.owned.samil;
      box.innerHTML = `<div class="res-card victory event-victory">
        <span class="res-ribbon">☠ JEFE DEL EVENTO DERROTADO ☠</span>
        <h2>Nube del Juicio ha caído</h2>
        <p class="res-sub">Titán del Cielo Tormentoso · Nubes</p>
        <div class="res-ficha-showcase">
          <span class="res-ficha-icon">❖</span>
          <div><small>RECOMPENSA DEL EVENTO</small><strong>Ficha del Dios Samil ×${reward.ficha}</strong><p>La llave para conservar y completar el despertar de Samil.</p></div>
        </div>
        <div class="res-rewards">
          <span><i>◈</i><b>+${fmt(reward.gold)}</b><small>ORO</small></span>
          <span><i>◆</i><b>+${fmt(reward.gems)}</b><small>GEMAS</small></span>
          <span><i>✦</i><b>+${reward.crystals}</b><small>CRISTALES</small></span>
          <span><i>＋</i><b>+${fmt(reward.xp)}</b><small>EXP CUENTA</small></span>
        </div>
        <div class="res-stats">
          <span>Daño infligido <b>${fmt(b.dmgDealt)}</b></span>
          <span>Daño recibido <b>${fmt(b.dmgTaken)}</b></span>
          <span>Combo máximo <b>×${b.maxCombo || 0}</b></span>
        </div>
        <div class="res-heroes">${heroLines}</div>
        <p class="res-next">${ownedSamil ? `Tienes ${fmt(state.inventory.ficha || 0)} ❖ Ficha(s) del Dios Samil en el inventario.` : 'Aún no has invocado a Samil: la ficha te espera hasta que se una a tu colección.'}</p>
        <div class="res-actions">
          <button class="primary-btn" id="res-event">VOLVER AL EVENTO</button>
          <button class="secondary-btn" id="res-event-awaken">${ownedSamil ? 'DESPERTAR A SAMIL' : 'IR A LA GACHA DEL EVENTO'}</button>
        </div>
      </div>`;
      box.className = 'b-result show victory event';
      $('#res-event').onclick = () => { AudioEngine.sfx('click'); closeBrowserBattle(); openSamilEvent(); };
      $('#res-event-awaken').onclick = () => {
        AudioEngine.sfx('click');
        closeBrowserBattle();
        if (state.owned.samil) { navigate('collection'); setTimeout(() => openHeroModal('samil', {}), 80); }
        else openSamilEvent();
      };
      AudioEngine.sfx('win');
    } else if (victory) {
      const nextInfo = reward.unlockedNext
        ? `Nuevo mundo desbloqueado: <b>${reward.unlockedNext}</b>`
        : `Continúas en <b>${WORLDS[state.world].name}</b> · Fase ${state.stage} de 10`;
      box.innerHTML = `<div class="res-card victory">
        <span class="res-ribbon">✦ VICTORIA ✦</span>
        <h2>${b.world.name}</h2>
        <p class="res-sub">Fase ${b.stage} superada · ${ART.SCENE_LABELS[b.theme] || b.theme}</p>
        <div class="res-rewards">
          <span><i>◈</i><b>+${fmt(reward.gold)}</b><small>ORO</small></span>
          <span><i>◆</i><b>+${fmt(reward.gems)}</b><small>GEMAS</small></span>
          ${reward.crystals ? `<span><i>✦</i><b>+${reward.crystals}</b><small>CRISTALES</small></span>` : ''}
          <span><i>＋</i><b>+${fmt(reward.xp)}</b><small>EXP CUENTA</small></span>
        </div>
        <div class="res-stats">
          <span>Daño infligido <b>${fmt(b.dmgDealt)}</b></span>
          <span>Daño recibido <b>${fmt(b.dmgTaken)}</b></span>
          <span>Combo máximo <b>×${b.maxCombo || 0}</b></span>
        </div>
        <div class="res-heroes">${heroLines}</div>
        <p class="res-next">${nextInfo}</p>
        <div class="res-actions">
          <button class="primary-btn" id="res-map">▣ ELEGIR FASE · MAPA</button>
          <button class="secondary-btn" id="res-continue">⚔ SIGUIENTE BATALLA AUTO</button>
        </div>
      </div>`;
      box.className = 'b-result show victory';
      $('#res-map').onclick = () => {
        AudioEngine.sfx('click');
        closeBrowserBattle();
        navigate('adventure');
        toast('Elige una fase del mapa o pulsa VOLVER A LA BATALLA', 'reward');
      };
      $('#res-continue').onclick = () => { AudioEngine.sfx('click'); closeBrowserBattle(); startBattle(); };
      AudioEngine.sfx('win');
    } else {
      const eventDefeat = !!b.event;
      box.innerHTML = `<div class="res-card defeat">
        <span class="res-ribbon">✖ DERROTA ✖</span>
        <h2>El escuadrón ha caído</h2>
        <p class="res-sub">${eventDefeat ? 'Demonios vs Ángeles · Jefe del evento' : `${b.world.name} · Fase ${b.stage} de 10`}</p>
        <p class="res-tip">Las batallas son automáticas: el poder de tu escuadrón marca la diferencia. Sube niveles en la colección, asciende estrellas, mejora tu equipo o invoca nuevos héroes.</p>
        <div class="res-stats">
          <span>Daño infligido <b>${fmt(b.dmgDealt)}</b></span>
          <span>Oleada alcanzada <b>${eventDefeat ? 'Jefe del evento' : `${b.waveIndex + 1}/3`}</b></span>
        </div>
        <div class="res-actions">
          <button class="primary-btn" id="res-retry">REINTENTAR BATALLA</button>
          <button class="secondary-btn" id="res-back">${eventDefeat ? 'VOLVER AL EVENTO' : 'VOLVER A AVENTURA'}</button>
        </div>
      </div>`;
      box.className = 'b-result show defeat';
      $('#res-retry').onclick = () => {
        AudioEngine.sfx('click');
        const isEvent = !!b.event;
        const wi = b.worldIdx, st = b.stage;
        closeBrowserBattle();
        if (isEvent) { startEventBattle(); return; }
        state.world = wi; state.stage = st;
        startBattle();
      };
      $('#res-back').onclick = () => {
        AudioEngine.sfx('click');
        const isEvent = !!b.event;
        closeBrowserBattle();
        if (isEvent) openSamilEvent(); else navigate('adventure');
      };
      AudioEngine.sfx('lose');
    }
  }

  /* ================================ INICIO Y EVENTOS ================================ */
  let appBooted = false;

  function openSettings() {
    const s = state;
    openModal(`
      <div class="panel-modal settings-modal">
        <div class="panel-modal-head">
          <div><span class="eyebrow">AJUSTES</span><h2>Control del juego</h2></div>
          <button class="modal-close" data-close-modal aria-label="Cerrar">✕</button>
        </div>
        <div class="panel-modal-body" style="padding:18px;display:grid;gap:12px;">
          <div class="settings-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid rgba(140,175,240,.16);border-radius:14px;background:rgba(18,24,44,.72);">
            <div><b style="display:block;color:#fff;">Sonido</b><small style="color:#9fb1d4;">Activa o desactiva efectos y música.</small></div>
            <button class="secondary-gold" id="settings-sound" type="button">${s.sound ? '♪ Activado' : '× Silenciado'}</button>
          </div>
          <div class="settings-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid rgba(140,175,240,.16);border-radius:14px;background:rgba(18,24,44,.72);">
            <div><b style="display:block;color:#fff;">Diseño artístico</b><small style="color:#9fb1d4;">Retratos y batalla con personajes humanos realistas y proporciones naturales.</small></div>
            <div id="settings-art-style" style="flex:none;padding:8px 10px;border-radius:999px;border:1px solid rgba(125,240,250,.25);background:rgba(125,240,250,.08);color:#bdf8ff;font-size:11px;font-weight:800;">REALISTA</div>
          </div>
          <div class="settings-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid rgba(140,175,240,.16);border-radius:14px;background:rgba(18,24,44,.72);">
            <div><b style="display:block;color:#fff;">Tienda</b><small style="color:#9fb1d4;">Compras y recursos ocasionales.</small></div>
            <button class="primary-btn" id="settings-shop" type="button">Abrir tienda</button>
          </div>
          <div class="settings-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid rgba(140,175,240,.16);border-radius:14px;background:rgba(18,24,44,.72);">
            <div><b style="display:block;color:#fff;">Prestigio</b><small style="color:#9fb1d4;">Renace para ganar bonificación permanente.</small></div>
            <button class="ghost-btn" id="settings-prestige" type="button">Ver prestigio</button>
          </div>
          <div class="settings-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid rgba(140,175,240,.16);border-radius:14px;background:rgba(18,24,44,.72);">
            <div><b style="display:block;color:#fff;">Mundos</b><small style="color:#9fb1d4;">Consulta progreso y regiones.</small></div>
            <button class="ghost-btn" id="settings-worlds" type="button">Ver mundos</button>
          </div>
          <div style="padding:12px 4px;color:#8ea3c9;font-size:11px;line-height:1.6;">La batalla es automática e infinita. Pulsa <b>▣ MAPA</b> para elegir fase o mundo y pausar el combate sin reiniciarlo; usa los iconos laterales para mejorar héroes, abrir mochila, invocar o entrar al evento.</div>
        </div>
      </div>
    `);
    $('#settings-sound').onclick = () => { state.sound = !state.sound; save(); updateChrome(); openSettings(); if (state.sound) AudioEngine.sfx('click'); }; 
    state.artStyle = 'realistic';
    if (window.NeonArt?.setArtStyle) window.NeonArt.setArtStyle('realistic');
    $('#settings-shop').onclick = () => { closeModal(); navigate('shop'); AudioEngine.sfx('click'); };
    $('#settings-prestige').onclick = () => { closeModal(); openPrestigeModal(); AudioEngine.sfx('click'); };
    $('#settings-worlds').onclick = () => { closeModal(); navigate('worlds'); AudioEngine.sfx('click'); };
  }

  function initApp() {
    if (appBooted) return;
    appBooted = true;
    ensureDaily();
    updateChrome();

    document.addEventListener('click', (e) => {
      const cine = $('#cinematic');
      if (cine && cine.classList.contains('show')) return;
      if (e.target.closest('#battle-screen')) return;

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) { closeModal(); return; }

      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        e.preventDefault();
        AudioEngine.sfx('click');
        navigate(viewBtn.dataset.view);
        return;
      }
      const openBtn = e.target.closest('[data-open]');
      if (openBtn) {
        e.preventDefault();
        AudioEngine.sfx('click');
        navigate(openBtn.dataset.open);
        return;
      }
      const hidden = e.target.closest('[data-hidden-menu]');
      if (hidden) {
        const sb = $('#sidebar');
        sb.classList.toggle('open');
        $('#menu-toggle').setAttribute('aria-expanded', String(sb.classList.contains('open')));
        return;
      }
      const heroEl = e.target.closest('[data-hero]');
      if (heroEl && !e.target.closest('#modal')) {
        AudioEngine.sfx('click');
        openHeroModal(heroEl.dataset.hero);
        return;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const cine = $('#cinematic');
        if (cine && cine.classList.contains('show')) { cine.click(); return; }
        if ($('#modal-backdrop').classList.contains('open')) { closeModal(); return; }
        const sb = $('#sidebar');
        if (sb && sb.classList.contains('open')) { sb.classList.remove('open'); $('#menu-toggle').setAttribute('aria-expanded', 'false'); return; }
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-hero]') && !e.target.closest('#modal')) {
        e.preventDefault();
        AudioEngine.sfx('click');
        openHeroModal(e.target.dataset.hero);
      }
    });

    $('#brand-home').addEventListener('click', (e) => {
      e.preventDefault();
      AudioEngine.sfx('click');
      navigate('adventure');
    });
    $('#player-chip').addEventListener('click', () => {
      AudioEngine.sfx('click');
      openPrestigeModal();
    });
    $('#menu-toggle').addEventListener('click', () => {
      const sb = $('#sidebar');
      sb.classList.toggle('open');
      $('#menu-toggle').setAttribute('aria-expanded', String(sb.classList.contains('open')));
      AudioEngine.sfx('click');
    });
    $('#sound-toggle').addEventListener('click', () => {
      state.sound = !state.sound;
      save();
      if (state.sound) AudioEngine.sfx('click');
      updateChrome();
      toast(state.sound ? '♪ Sonido activado' : '♪ Sonido desactivado');
    });
    $('#modal-backdrop').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeModal();
    });
    // El evento puede abrirse durante la batalla infinita sin bloquear su combate.
    const cornerEvent = $('#samil-event-corner');
    if (cornerEvent) cornerEvent.addEventListener('click', () => {
      AudioEngine.sfx('click');
      openSamilEvent();
    });
    const sideEvent = $('#open-samil-event');
    if (sideEvent) sideEvent.addEventListener('click', () => {
      AudioEngine.sfx('click');
      openSamilEvent();
    });
    const cornerArt = $('.corner-event-art');
    if (cornerArt) ART.paintPortrait(cornerArt, 'samil', { awakened: true });

    const bindDock = (id, view) => { const el = $(id); if (el) el.addEventListener('click', () => { AudioEngine.sfx('click'); navigate(view); }); };
    bindDock('#dock-map', 'adventure');
    bindDock('#dock-heroes', 'collection');
    bindDock('#dock-inventory', 'inventory');
    bindDock('#dock-summon', 'summon');
    const dockBattle = $('#dock-battle');
    if (dockBattle) dockBattle.addEventListener('click', () => { AudioEngine.sfx('click'); resumeBattle(); });
    const dockSettings = $('#dock-settings');
    if (dockSettings) dockSettings.addEventListener('click', () => { AudioEngine.sfx('click'); openSettings(); });

    updateChrome();
    // La batalla es la pantalla principal; el mapa se abre desde ▣ MAPA o el dock.
    startBattle();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();

  window.NeonGame = {
    get state() { return state; },
    get battle() { return battle; },
    navigate, startBattle, startEventBattle, closeBrowserBattle, resumeBattle,
    pullStandard, pullDivine, pullEvent, rollEvent, openSamilEvent, awakenSamil,
    openHeroModal, openSettings, initApp, openPrestigeModal, doPrestige, canPrestige, prestigeBonusPct
  };
})();
