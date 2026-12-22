/* NEON LEGENDS — motor de arte procedural.
   Retratos HD-2D, sprites de combate, enemigos y escenarios animados. */
(function () {
  'use strict';

  let ACTIVE_ART_STYLE = '25d';

  function setArtStyle(style) {
    ACTIVE_ART_STYLE = ['25d', 'side-gacha', 'big-head', 'small-head'].includes(style) ? style : '25d';
  }

  const HERO_ART = {
    goku: {
      name: 'Goku', element: 'Fuego', aura: '#ff9a3d', aura2: '#ffd166',
      skin: '#f2b78d', skinShade: '#c97e5d', hair: '#17141d', hairHi: '#3b3445',
      eye: '#2a1714', outfit: '#f08a2e', outfitDark: '#a94e16', outfit2: '#1e3f8f',
      trim: '#f6d38a', hairStyle: 'spiky', outfitStyle: 'gi', accessory: 'none', weapon: 'fists',
      scars: ['cheek'], quote: '¡Vamos a superar nuestros límites!'
    },
    naruto: {
      name: 'Naruto', element: 'Viento', aura: '#ff9d45', aura2: '#ffd166',
      skin: '#f2bb91', skinShade: '#c98261', hair: '#f4c84b', hairHi: '#ffe38a',
      eye: '#2b6cb0', outfit: '#e96f26', outfitDark: '#a33f14', outfit2: '#20233d',
      trim: '#f4d27a', hairStyle: 'blondSpiky', outfitStyle: 'jacket', accessory: 'headband', weapon: 'fists',
      scars: ['whiskers'], quote: '¡Jamás romperé mi palabra!'
    },
    gojo: {
      name: 'Satoru Gojo', element: 'Vacío', aura: '#62d9ff', aura2: '#a88bff',
      skin: '#f4c9ae', skinShade: '#d29477', hair: '#f1f2f6', hairHi: '#ffffff',
      eye: '#7fe7ff', outfit: '#1c2238', outfitDark: '#101426', outfit2: '#313b5c',
      trim: '#8be9ff', hairStyle: 'whiteSpiky', outfitStyle: 'uniform', accessory: 'blindfold', weapon: 'fists',
      scars: [], quote: 'No hay nadie más fuerte que yo.'
    },
    tanjiro: {
      name: 'Tanjiro', element: 'Agua', aura: '#56d6d2', aura2: '#8ef0d0',
      skin: '#efb18a', skinShade: '#c47a5a', hair: '#5b1f27', hairHi: '#9b3c38',
      eye: '#6f2d2a', outfit: '#1a1e2b', outfitDark: '#10131d', outfit2: '#2f6b4b',
      trim: '#e7d7a2', hairStyle: 'burgundy', outfitStyle: 'haori', accessory: 'earrings', weapon: 'sword',
      scars: ['forehead'], quote: 'La respiración del agua guiará mi espada.'
    },
    levi: {
      name: 'Levi', element: 'Acero', aura: '#9fb6cc', aura2: '#6be0d2',
      skin: '#ecc2a3', skinShade: '#c28e70', hair: '#15161d', hairHi: '#353947',
      eye: '#485a6b', outfit: '#4b3b2c', outfitDark: '#2b2119', outfit2: '#e8e8e2',
      trim: '#c9d4df', hairStyle: 'undercut', outfitStyle: 'survey', accessory: 'cravat', weapon: 'dualBlades',
      scars: [], quote: 'No importa cuántas veces caigas. Levántate.'
    },
    luffy: {
      name: 'Luffy', element: 'Trueno', aura: '#ffcf4d', aura2: '#ff7a3d',
      skin: '#eeb086', skinShade: '#c57a57', hair: '#16151a', hairHi: '#3d3a44',
      eye: '#3a2218', outfit: '#d84437', outfitDark: '#8e241d', outfit2: '#244d8a',
      trim: '#f3cf73', hairStyle: 'strawhat', outfitStyle: 'vest', accessory: 'strawhat', weapon: 'fists',
      scars: ['cheek'], quote: '¡Voy a ser el rey de los piratas!'
    },
    anya: {
      name: 'Anya', element: 'Mente', aura: '#ff85c8', aura2: '#ffd0e8',
      skin: '#f6c9b5', skinShade: '#d99a83', hair: '#f29ac7', hairHi: '#ffd2e6',
      eye: '#3a9c78', outfit: '#24202e', outfitDark: '#17131f', outfit2: '#f4e9df',
      trim: '#ffd8ec', hairStyle: 'buns', outfitStyle: 'dress', accessory: 'horns', weapon: 'none',
      scars: [], quote: 'Waku waku... puedo leer tus pensamientos.'
    },
    zero: {
      name: 'Zero Kira', element: 'Vacío', aura: '#9c7bff', aura2: '#62e6ff',
      skin: '#dfc1b4', skinShade: '#a88378', hair: '#cfd4e8', hairHi: '#f5f7ff',
      eye: '#a98bff', outfit: '#171827', outfitDark: '#0b0c15', outfit2: '#342c55',
      trim: '#8ce8ff', hairStyle: 'silverSlick', outfitStyle: 'coat', accessory: 'visor', weapon: 'voidBlade',
      scars: [], quote: 'El vacío no perdona. La nova tampoco.'
    },
    yuki: {
      name: 'Yuki Nova', element: 'Hielo', aura: '#7fe8ff', aura2: '#d8fbff',
      skin: '#f0d2c5', skinShade: '#c99a91', hair: '#a8e9ff', hairHi: '#e5fbff',
      eye: '#4bb9e8', outfit: '#e9f5ff', outfitDark: '#a6c8df', outfit2: '#3d8cb5',
      trim: '#8ff3ff', hairStyle: 'iceLong', outfitStyle: 'iceCoat', accessory: 'snowflake', weapon: 'staff',
      scars: [], quote: 'La aurora también puede congelar el miedo.'
    },
    samil: {
      name: 'Samil', element: 'Luz', aura: '#ffb347', aura2: '#ffe58a',
      skin: '#f2c6a2', skinShade: '#bd8161', hair: '#fff1c9', hairHi: '#fffbe8',
      eye: '#e99a22', outfit: '#fff3d1', outfitDark: '#9c6f27', outfit2: '#c8922c',
      trim: '#ffcf5c', hairStyle: 'divineLong', outfitStyle: 'divineArmor', accessory: 'halo', weapon: 'divineSpear',
      scars: [], quote: 'La luz no juzga: solo recuerda a los valientes.',
      divine: true
    },
    mikasa: {
      name: 'Mikasa', element: 'Acero', aura: '#d04b5d', aura2: '#9fb6cc',
      skin: '#efc4a8', skinShade: '#c58d70', hair: '#17171f', hairHi: '#3b3b4a',
      eye: '#3f4b5b', outfit: '#4b3b2c', outfitDark: '#2b2119', outfit2: '#e8e8e2',
      trim: '#d94f5f', hairStyle: 'blackBob', outfitStyle: 'scarf', accessory: 'scarf', weapon: 'dualBlades',
      scars: [], quote: 'Este mundo es cruel, pero también hermoso.'
    },
    killua: {
      name: 'Killua', element: 'Trueno', aura: '#77d8ff', aura2: '#e7f8ff',
      skin: '#f2c9b3', skinShade: '#cb9580', hair: '#eef2f8', hairHi: '#ffffff',
      eye: '#4aa8d8', outfit: '#e8eef8', outfitDark: '#8fa8c4', outfit2: '#2e6f9c',
      trim: '#7fe6ff', hairStyle: 'whiteSpiky', outfitStyle: 'hoodie', accessory: 'none', weapon: 'claws',
      scars: [], quote: 'La velocidad es mi territorio.'
    },
    sakura: {
      name: 'Sakura', element: 'Tierra', aura: '#ff9ac6', aura2: '#9be8a8',
      skin: '#f3c2ac', skinShade: '#cd9279', hair: '#f3a2c4', hairHi: '#ffd3e5',
      eye: '#5da77f', outfit: '#c84458', outfitDark: '#8b2438', outfit2: '#24202e',
      trim: '#ffd4e6', hairStyle: 'pinkLong', outfitStyle: 'ninja', accessory: 'diamond', weapon: 'staff',
      scars: [], quote: 'Mi fuerza no necesita presentación.'
    },
    nezuko: {
      name: 'Nezuko', element: 'Fuego', aura: '#ff86b2', aura2: '#ffb26b',
      skin: '#f5cbb8', skinShade: '#d29b83', hair: '#3d2528', hairHi: '#8c4b5e',
      eye: '#e77d99', outfit: '#d96a86', outfitDark: '#9b3d55', outfit2: '#f4d3bd',
      trim: '#ffd0de', hairStyle: 'nezukoLong', outfitStyle: 'kimono', accessory: 'bamboo', weapon: 'fists',
      scars: [], quote: 'Mmm... mmm!'
    },
    astraea: {
      name: 'Astraea', element: 'Luz', aura: '#ffd36b', aura2: '#fff3c4',
      skin: '#f5d4be', skinShade: '#d5a98c', hair: '#f7e2b0', hairHi: '#fff8de',
      eye: '#ffb347', outfit: '#f3e4bd', outfitDark: '#b6904a', outfit2: '#8f4fb5',
      trim: '#ffe8a3', hairStyle: 'longStraight', outfitStyle: 'armor', accessory: 'crown', weapon: 'staff',
      cape: '#6d3b9e', capeDark: '#3f2163', scars: [], quote: 'Mi reino despierta con el primer rayo de sol.'
    },
    ichigo: {
      name: 'Ichigo', element: 'Vacío', aura: '#ff7a3d', aura2: '#7fdcff',
      skin: '#f0bc98', skinShade: '#c48a68', hair: '#ff7b2e', hairHi: '#ffc266',
      eye: '#7b3a24', outfit: '#1a1d29', outfitDark: '#0c0e15', outfit2: '#e9edf5',
      trim: '#ff9a4d', hairStyle: 'spiky', outfitStyle: 'robe', accessory: 'none', weapon: 'greatBlade',
      scars: [], quote: 'Si el destino me da una espada, la usaré para proteger a los míos.'
    },
    erza: {
      name: 'Erza', element: 'Acero', aura: '#ff5e6c', aura2: '#ffd1d6',
      skin: '#f4c6ad', skinShade: '#cc9278', hair: '#c93b4b', hairHi: '#ff8d77',
      eye: '#6d402e', outfit: '#b33b4e', outfitDark: '#6e2332', outfit2: '#dfe6f2',
      trim: '#f3d08a', hairStyle: 'longStraight', outfitStyle: 'armor', accessory: 'ribbon', weapon: 'sword',
      scars: [], quote: 'Ninguno de mis compañeros caerá mientras yo empuñe esta hoja.'
    },
    kitsune: {
      name: 'Kitsune', element: 'Fuego', aura: '#ff8a5c', aura2: '#ffe0a3',
      skin: '#f5cdb6', skinShade: '#d39d84', hair: '#f4f1ea', hairHi: '#ffffff',
      eye: '#ffb347', outfit: '#f6efe2', outfitDark: '#b24b58', outfit2: '#d6455a',
      trim: '#ffcf6b', hairStyle: 'longStraight', outfitStyle: 'kimono', accessory: 'foxEars', weapon: 'fan',
      scars: [], quote: 'Nueve colas, nueve deseos: ninguno se rinde.'
    },
    zoro: {
      name: 'Zoro', element: 'Acero', aura: '#77e08a', aura2: '#d6ffd8',
      skin: '#e8b48c', skinShade: '#bf8562', hair: '#4b9b5e', hairHi: '#8fd69b',
      eye: '#34231c', outfit: '#2e5d3a', outfitDark: '#17361f', outfit2: '#b83232',
      trim: '#2b3a2e', hairStyle: 'messy', outfitStyle: 'robe', accessory: 'bandana', weapon: 'katana',
      scars: ['cheek'], quote: 'Mi orgullo como espadachín no acepta derrotas.'
    },
    sanji: {
      name: 'Sanji', element: 'Fuego', aura: '#ffcb5c', aura2: '#ff7b3d',
      skin: '#f0c09a', skinShade: '#c9926e', hair: '#f2cf58', hairHi: '#ffe89a',
      eye: '#3d2b24', outfit: '#22252f', outfitDark: '#11131a', outfit2: '#3b4050',
      trim: '#f0c85a', hairStyle: 'silverSlick', outfitStyle: 'suit', accessory: 'none', weapon: 'fists',
      scars: [], quote: 'Un golpe bien servido no necesita cubiertos.'
    },
    hinata: {
      name: 'Hinata', element: 'Luz', aura: '#c8b5ff', aura2: '#f3e8ff',
      skin: '#f6d2c0', skinShade: '#d1a48f', hair: '#2b2b4a', hairHi: '#6363a0',
      eye: '#d9c6f5', outfit: '#2b2d4a', outfitDark: '#17182b', outfit2: '#e8dff5',
      trim: '#c7b7ff', hairStyle: 'longStraight', outfitStyle: 'jacket', accessory: 'none', weapon: 'fists',
      scars: [], quote: 'No lucho para ganar: lucho para no perder a nadie.'
    },
    inosuke: {
      name: 'Inosuke', element: 'Viento', aura: '#7fe0b0', aura2: '#d7ffe8',
      skin: '#eab592', skinShade: '#c28a68', hair: '#3a4250', hairHi: '#78879c',
      eye: '#5d7b46', outfit: '#526b52', outfitDark: '#2f4132', outfit2: '#d4b07a',
      trim: '#9ed6b4', hairStyle: 'spiky', outfitStyle: 'vest', accessory: 'boarMask', weapon: 'dualBlades',
      scars: [], quote: '¡El jefe de la montaña no se esconde tras una máscara!'
    },
    zenitsu: {
      name: 'Zenitsu', element: 'Trueno', aura: '#ffe66b', aura2: '#ffa94d',
      skin: '#f3c6a6', skinShade: '#c99978', hair: '#f1c56a', hairHi: '#ffe9a3',
      eye: '#6b442e', outfit: '#e59b32', outfitDark: '#a6621c', outfit2: '#e8b43f',
      trim: '#fff0bb', hairStyle: 'blondSpiky', outfitStyle: 'haori', accessory: 'none', weapon: 'katana',
      haoriDark: '#8a5a1c', scars: [], quote: 'Aunque grite de miedo, mi espada nunca duda.'
    },
    yuji: {
      name: 'Yuji', element: 'Fuego', aura: '#ff5d7a', aura2: '#ffc1d1',
      skin: '#eab594', skinShade: '#c48b69', hair: '#5b2b35', hairHi: '#ff7d8f',
      eye: '#4a2d24', outfit: '#1b2238', outfitDark: '#0d1120', outfit2: '#f0a8b6',
      trim: '#ff7d8f', hairStyle: 'undercut', outfitStyle: 'uniform', accessory: 'none', weapon: 'fists',
      scars: [], quote: 'Una muerte digna empieza por salvar a quien tienes al lado.'
    },
    megumi: {
      name: 'Megumi', element: 'Vacío', aura: '#6d7dff', aura2: '#b8c1ff',
      skin: '#f0c8ad', skinShade: '#c79a7e', hair: '#181c2c', hairHi: '#3e4a70',
      eye: '#3b5b8a', outfit: '#1b2238', outfitDark: '#0d1120', outfit2: '#2a3452',
      trim: '#7f8fff', hairStyle: 'spiky', outfitStyle: 'uniform', accessory: 'none', weapon: 'sword',
      scars: [], quote: 'No invoco sombras: les pido que luchen conmigo.'
    },
    nobara: {
      name: 'Nobara', element: 'Trueno', aura: '#ff9d4d', aura2: '#ffe18c',
      skin: '#f3cab0', skinShade: '#cc9a7f', hair: '#d9773b', hairHi: '#ffb674',
      eye: '#6a4a32', outfit: '#1b2238', outfitDark: '#0d1120', outfit2: '#3a4468',
      trim: '#ffd05c', hairStyle: 'blackBob', outfitStyle: 'uniform', accessory: 'none', weapon: 'hammer',
      scars: [], quote: '¡Voy a demostrar que puedo volverme más fuerte a mi manera!'
    },
    bakugo: {
      name: 'Bakugo', element: 'Fuego', aura: '#ff9e3d', aura2: '#ffe46b',
      skin: '#edbf9e', skinShade: '#c48e6b', hair: '#e7d78c', hairHi: '#fff3bf',
      eye: '#b6402f', outfit: '#2a3b45', outfitDark: '#142128', outfit2: '#f28c28',
      trim: '#5fe0d0', hairStyle: 'spiky', outfitStyle: 'heroSuit', accessory: 'goggles', weapon: 'gauntlets',
      scars: [], quote: '¡No sigo a nadie! ¡Yo abro el camino!'
    },
    deku: {
      name: 'Deku', element: 'Viento', aura: '#64d98f', aura2: '#d7ffe4',
      skin: '#efc3a3', skinShade: '#c59778', hair: '#2f6b4f', hairHi: '#62b083',
      eye: '#3e7a58', outfit: '#2e6b55', outfitDark: '#173b30', outfit2: '#e7f0e3',
      trim: '#f5d26b', hairStyle: 'messy', outfitStyle: 'heroSuit', accessory: 'none', weapon: 'fists',
      scars: [], quote: '¡Plus Ultra! Cada paso adelante es un héroe más salvado.'
    },
    shoto: {
      name: 'Shoto', element: 'Hielo', aura: '#78dcff', aura2: '#ffb08a',
      skin: '#f1c8ad', skinShade: '#c99b80', hair: '#dfe4ee', hairHi: '#ffffff', hair2: '#c93f3f',
      eye: '#5a7c96', outfit: '#2b3a5a', outfitDark: '#142038', outfit2: '#e8edf5',
      trim: '#ff8a5a', hairStyle: 'twoTone', outfitStyle: 'heroSuit', accessory: 'none', weapon: 'fists',
      scars: [], quote: 'El hielo y el fuego son míos; yo decido cómo usarlos.'
    },
    lucy: {
      name: 'Lucy', element: 'Luz', aura: '#ffd56b', aura2: '#ffe9b3',
      skin: '#f6cfb6', skinShade: '#d1a086', hair: '#f3cf5a', hairHi: '#fff0a3',
      eye: '#6f5a3a', outfit: '#f4f1ea', outfitDark: '#345c9a', outfit2: '#d64545',
      trim: '#ffd66b', hairStyle: 'twintails', outfitStyle: 'battleDress', accessory: 'ribbon', weapon: 'staff',
      scars: [], quote: 'Las llaves celestiales me abrirán camino.'
    },
    kanao: {
      name: 'Kanao', element: 'Agua', aura: '#ff9ecb', aura2: '#c9f4ff',
      skin: '#f4ccb8', skinShade: '#cf9f88', hair: '#262b3b', hairHi: '#5e6b88',
      eye: '#8a6aa8', outfit: '#3a3550', outfitDark: '#1e1b2d', outfit2: '#f0edf6',
      trim: '#ff9ecb', hairStyle: 'ponytail', outfitStyle: 'haori', accessory: 'butterfly', weapon: 'katana',
      haoriDark: '#cdc4dd', scars: [], quote: 'Ahora elijo con mi propio corazón.'
    },
    momo: {
      name: 'Momo', element: 'Mente', aura: '#ff7d9c', aura2: '#ffe0e8',
      skin: '#f0c6aa', skinShade: '#ca9a80', hair: '#3f2d2c', hairHi: '#8a5d55',
      eye: '#4a342d', outfit: '#a83f58', outfitDark: '#5f2032', outfit2: '#f0d7d9',
      trim: '#ffd76b', hairStyle: 'ponytail', outfitStyle: 'heroSuit', accessory: 'none', weapon: 'staff',
      scars: [], quote: 'La creación nace de una mente que nunca deja de imaginar.'
    },
    ochaco: {
      name: 'Ochaco', element: 'Viento', aura: '#ffb3d1', aura2: '#ffe6f1',
      skin: '#f1c7ad', skinShade: '#ca9c82', hair: '#5b3d32', hairHi: '#a3745c',
      eye: '#5a3c2f', outfit: '#2f5a7d', outfitDark: '#172f45', outfit2: '#f0e6da',
      trim: '#ffd76b', hairStyle: 'blackBob', outfitStyle: 'heroSuit', accessory: 'none', weapon: 'fists',
      scars: [], quote: 'Si puedo hacer que las cosas floten, puedo hacer que la esperanza no caiga.'
    },
    kirito: {
      name: 'Kirito', element: 'Acero', aura: '#6fc7ff', aura2: '#c8efff',
      skin: '#edc0a3', skinShade: '#c59275', hair: '#1b1e2c', hairHi: '#495273',
      eye: '#3d465c', outfit: '#161b27', outfitDark: '#0a0d15', outfit2: '#2a3449',
      trim: '#6fc7ff', hairStyle: 'messy', outfitStyle: 'coat', accessory: 'none', weapon: 'dualBlades',
      scars: [], quote: 'Mientras pueda empuñar dos espadas, no me rendiré.'
    },
    nami: {
      name: 'Nami', element: 'Trueno', aura: '#ffb45c', aura2: '#fff0a8',
      skin: '#f0bd98', skinShade: '#c8916c', hair: '#f08b35', hairHi: '#ffc273',
      eye: '#6b442a', outfit: '#e86f3d', outfitDark: '#9d3a1d', outfit2: '#f6f0e4',
      trim: '#ffd66b', hairStyle: 'longStraight', outfitStyle: 'battleDress', accessory: 'none', weapon: 'staff',
      scars: [], quote: 'Ningún mapa me detendrá: el mar es mi tesoro.'
    },
    usopp: {
      name: 'Usopp', element: 'Tierra', aura: '#d8a35c', aura2: '#ffe0a3',
      skin: '#b97754', skinShade: '#8e5639', hair: '#2a2027', hairHi: '#5e4653',
      eye: '#3a2922', outfit: '#3f5a3a', outfitDark: '#263a25', outfit2: '#d9b170',
      trim: '#f0d08a', hairStyle: 'curly', outfitStyle: 'vest', accessory: 'cap', weapon: 'bow',
      scars: [], quote: '¡El francotirador valiente nunca falla desde la retaguardia!'
    },
    clara: {
      name: 'Clara', element: 'Trueno', aura: '#ffe066', aura2: '#ff9d3d',
      skin: '#f3c6ab', skinShade: '#ce997c', hair: '#8ce8ff', hairHi: '#d8fbff',
      eye: '#ffb347', outfit: '#2b3752', outfitDark: '#151c2e', outfit2: '#f2c14e',
      trim: '#8ce8ff', hairStyle: 'buns', outfitStyle: 'hoodie', accessory: 'goggles', weapon: 'hammer',
      scars: [], quote: '¡Chispa lista! La técnica siempre puede mejorar.'
    },
    rowan: {
      name: 'Rowan', element: 'Tierra', aura: '#e0a35c', aura2: '#ffe2a8',
      skin: '#d9a27d', skinShade: '#b07b5b', hair: '#5b422f', hairHi: '#9c7452',
      eye: '#5b6b3c', outfit: '#6f7c8f', outfitDark: '#3e4758', outfit2: '#b08a52',
      trim: '#ffd77a', hairStyle: 'undercut', outfitStyle: 'armor', accessory: 'none', weapon: 'shield',
      cape: '#8a5c36', capeDark: '#5b3b22', scars: ['cheek'], quote: 'Un escudo no es para esconderse: es para sostener al siguiente.'
    },
    kenshin: {
      name: 'Kenshin', element: 'Fuego', aura: '#ff8a6a', aura2: '#ffd7b5',
      skin: '#f1c1a1', skinShade: '#ca9475', hair: '#b84a3a', hairHi: '#ff8b6d',
      eye: '#68432e', outfit: '#7a2b33', outfitDark: '#48161e', outfit2: '#efe3cf',
      trim: '#ffd28a', hairStyle: 'ponytail', outfitStyle: 'kimono', accessory: 'none', weapon: 'katana',
      scars: ['cheek'], quote: 'Mi espada protege la sonrisa de este nuevo amanecer.'
    },
    nina: {
      name: 'Nina', element: 'Viento', aura: '#7de8ca', aura2: '#c8fff0',
      skin: '#f4c9b1', skinShade: '#cf9e87', hair: '#52c7c0', hairHi: '#a9fff4',
      eye: '#3e7d7a', outfit: '#f4efe2', outfitDark: '#b8a88f', outfit2: '#5fb8a8',
      trim: '#ffd77a', hairStyle: 'twintails', outfitStyle: 'dress', accessory: 'ribbon', weapon: 'staff',
      scars: [], quote: '¡Una brisa pequeña también puede mover montañas!'
    },
    piko: {
      name: 'Piko', element: 'Trueno', aura: '#ffe36b', aura2: '#fff7c2',
      skin: '#f4caa8', skinShade: '#cf9d7c', hair: '#f0b43f', hairHi: '#ffe58f',
      eye: '#4c3422', outfit: '#f0b43f', outfitDark: '#a86b1d', outfit2: '#3a4158',
      trim: '#fff2b8', hairStyle: 'messy', outfitStyle: 'hoodie', accessory: 'headphones', weapon: 'fists',
      scars: [], quote: '¡Bzzzt! ¡Piko está al máximo de carga!'
    },
    luna: {
      name: 'Luna', element: 'Mente', aura: '#b58cff', aura2: '#ffe0ff',
      skin: '#eec9bc', skinShade: '#cba096', hair: '#6a4a9c', hairHi: '#b898ff',
      eye: '#c2a3ff', outfit: '#3a2a5c', outfitDark: '#211639', outfit2: '#ffe0fa',
      trim: '#ffd66b', hairStyle: 'twintails', outfitStyle: 'mage', accessory: 'ribbon', weapon: 'orb',
      scars: [], quote: 'La luna conoce tus sueños antes que tú.'
    },
    chiyo: {
      name: 'Chiyo', element: 'Agua', aura: '#62d9f0', aura2: '#c8f7ff',
      skin: '#f1c8ae', skinShade: '#cb9b81', hair: '#2c3146', hairHi: '#66739c',
      eye: '#3c6f8a', outfit: '#232a3e', outfitDark: '#111622', outfit2: '#5bc7d9',
      trim: '#b8ecf5', hairStyle: 'ponytail', outfitStyle: 'ninja', accessory: 'none', weapon: 'kunai',
      scars: [], quote: 'Un buen ninja escucha al río antes de moverse.'
    },
    /* ---------- Aventura + evento: Demonios vs Ángeles ---------- */
    ter: {
      name: 'Ter', element: 'Luz', aura: '#ffe9a8', aura2: '#fff8dc',
      skin: '#f5cdb2', skinShade: '#cfa085', hair: '#f5e4b8', hairHi: '#fff8de',
      eye: '#66a89a', outfit: '#f8f4e8', outfitDark: '#cdb98c', outfit2: '#7ecbb5',
      trim: '#ffd76b', hairStyle: 'longStraight', outfitStyle: 'robe', accessory: 'halo', weapon: 'staff',
      scars: [], quote: 'La luz también sabe cuidar.'
    },
    micael: {
      name: 'Micael', element: 'Luz', aura: '#8fd8ff', aura2: '#ffe9a8',
      skin: '#f2c8ad', skinShade: '#c99477', hair: '#e8ecf8', hairHi: '#ffffff',
      eye: '#4a9fd6', outfit: '#eef4ff', outfitDark: '#9db2d9', outfit2: '#3c68b8',
      trim: '#ffd76b', hairStyle: 'silverSlick', outfitStyle: 'divineArmor', accessory: 'halo', weapon: 'divineSpear',
      scars: [], quote: 'Ninguna sombra cruza mi guardia.'
    },
    uriel: {
      name: 'Uriel', element: 'Fuego', aura: '#ff9d47', aura2: '#ffe27a',
      skin: '#eec0a0', skinShade: '#c58c6a', hair: '#e85d3c', hairHi: '#ffb06b',
      eye: '#ffcf5c', outfit: '#c93a33', outfitDark: '#741c22', outfit2: '#f6dfae',
      trim: '#ffd166', hairStyle: 'spiky', outfitStyle: 'armor', accessory: 'halo', weapon: 'sword',
      scars: ['cheek'], quote: 'Arde la mentira, queda la verdad.'
    },
    gabriela: {
      name: 'Gabriela', element: 'Viento', aura: '#9be8ff', aura2: '#fff6cf',
      skin: '#f3cab2', skinShade: '#cd9d82', hair: '#cfe9f7', hairHi: '#ffffff',
      eye: '#5fa9c9', outfit: '#eaf6ff', outfitDark: '#7ba7cc', outfit2: '#66d3c4',
      trim: '#ffe29a', hairStyle: 'ponytail', outfitStyle: 'battleDress', accessory: 'halo', weapon: 'bow',
      scars: [], quote: 'Mi canto abre caminos.'
    },
    rafaela: {
      name: 'Rafaela', element: 'Luz', aura: '#ffc4dc', aura2: '#fff4e2',
      skin: '#f5ccb6', skinShade: '#d0a08b', hair: '#f2b5c7', hairHi: '#ffe1ea',
      eye: '#7fb4a3', outfit: '#fff3f2', outfitDark: '#cda6b4', outfit2: '#8cd9bd',
      trim: '#ffd976', hairStyle: 'buns', outfitStyle: 'dress', accessory: 'halo', weapon: 'orb',
      scars: [], quote: 'Mientras respires, hay esperanza.'
    },
    cael: {
      name: 'Cael', element: 'Hielo', aura: '#8fd6ff', aura2: '#e8f9ff',
      skin: '#edc4ad', skinShade: '#c5977f', hair: '#b8d9ec', hairHi: '#f0fbff',
      eye: '#4f86a8', outfit: '#3e6288', outfitDark: '#20374f', outfit2: '#d6f0ff',
      trim: '#b8f2ff', hairStyle: 'silverSlick', outfitStyle: 'iceCoat', accessory: 'snowflake', weapon: 'shield',
      scars: [], quote: 'El frío también protege.'
    },
    belzeth: {
      name: 'Belzeth', element: 'Oscuridad', aura: '#ff5a4d', aura2: '#ffb066',
      skin: '#dda98d', skinShade: '#ae7861', hair: '#341a26', hairHi: '#8a3b4b',
      eye: '#ff6b52', outfit: '#3b1624', outfitDark: '#1e0a13', outfit2: '#8f2335',
      trim: '#ff9a4a', hairStyle: 'undercut', outfitStyle: 'armor', accessory: 'horns', weapon: 'greatBlade',
      scars: ['forehead'], quote: 'El abismo no pide permiso.'
    },
    lilith: {
      name: 'Lilith', element: 'Oscuridad', aura: '#c45cff', aura2: '#ff7da8',
      skin: '#eec0b6', skinShade: '#c38d8f', hair: '#5b2352', hairHi: '#c46bd1',
      eye: '#ff85bd', outfit: '#4a1b3d', outfitDark: '#260d21', outfit2: '#b33c76',
      trim: '#ff9ecb', hairStyle: 'longStraight', outfitStyle: 'mage', accessory: 'horns', weapon: 'orb',
      scars: [], quote: 'La oscuridad también es hermosa.'
    },
    asmodeo: {
      name: 'Asmodeo', element: 'Fuego', aura: '#ff6b3d', aura2: '#ffd166',
      skin: '#d9a183', skinShade: '#a86e56', hair: '#7a1e26', hairHi: '#e0523c',
      eye: '#ffb84d', outfit: '#5c1c24', outfitDark: '#2e0d15', outfit2: '#d95b37',
      trim: '#ffcf5c', hairStyle: 'spiky', outfitStyle: 'coat', accessory: 'horns', weapon: 'gauntlets',
      scars: ['cheek'], quote: 'Mis cadenas también queman.'
    },
    mammon: {
      name: 'Mammon', element: 'Oscuridad', aura: '#ffcf5c', aura2: '#c97bff',
      skin: '#d9ad90', skinShade: '#ad7d61', hair: '#4b3350', hairHi: '#9670a8',
      eye: '#ffd166', outfit: '#3b2947', outfitDark: '#201629', outfit2: '#d9a83c',
      trim: '#ffe080', hairStyle: 'curly', outfitStyle: 'suit', accessory: 'crown', weapon: 'orb',
      scars: [], quote: 'Todo brillo me pertenece.'
    },
    onyx: {
      name: 'Onyx', element: 'Oscuridad', aura: '#9b7dff', aura2: '#62d9f0',
      skin: '#c69f8d', skinShade: '#9a7264', hair: '#222437', hairHi: '#6b6b9e',
      eye: '#a78bff', outfit: '#26283c', outfitDark: '#121424', outfit2: '#5a4d8f',
      trim: '#8ce8ff', hairStyle: 'whiteSpiky', outfitStyle: 'ninja', accessory: 'horns', weapon: 'claws',
      scars: ['cheek'], quote: 'La noche caza contigo.'
    },
    nubesita: {
      name: 'Nubesita', element: 'Viento', aura: '#fff4b8', aura2: '#bdeaff',
      skin: '#f4c9b0', skinShade: '#ca8f73', hair: '#d8edf5', hairHi: '#ffffff',
      eye: '#62b7df', outfit: '#d8a72f', outfitDark: '#89611e', outfit2: '#f8e7a0',
      trim: '#fff1b5', hairStyle: 'ponytail', outfitStyle: 'battleDress', accessory: 'halo', weapon: 'staff',
      scars: [], quote: 'Cuando el cielo llora, yo sostengo las estrellas.'
    },
    aurelin: {
      name: 'Aurelin', element: 'Luz', aura: '#ffd66b', aura2: '#fff6d1',
      skin: '#efc7a8', skinShade: '#bd8e72', hair: '#d8b36a', hairHi: '#fff0ad',
      eye: '#82b9df', outfit: '#f1e5b6', outfitDark: '#9f7b3d', outfit2: '#75b7d8',
      trim: '#ffe79a', hairStyle: 'silverSlick', outfitStyle: 'divineArmor', accessory: 'halo', weapon: 'divineSpear',
      scars: [], quote: 'La primera luz siempre encuentra un camino.'
    },
    serenea: {
      name: 'Serenea', element: 'Viento', aura: '#9edcff', aura2: '#edfaff',
      skin: '#efc8b2', skinShade: '#c9957a', hair: '#829bc3', hairHi: '#d6edff',
      eye: '#66aee0', outfit: '#b6dff1', outfitDark: '#657fa5', outfit2: '#effcff',
      trim: '#d8fbff', hairStyle: 'longStraight', outfitStyle: 'robe', accessory: 'halo', weapon: 'orb',
      scars: [], quote: 'La tormenta no manda: yo decido hacia dónde sopla.'
    },
    lumina: {
      name: 'Lumina', element: 'Luz', aura: '#d7efff', aura2: '#fffbe7',
      skin: '#f2cbb6', skinShade: '#cda18b', hair: '#aebfd1', hairHi: '#edfaff',
      eye: '#86c6c2', outfit: '#eef7f7', outfitDark: '#9ab9c3', outfit2: '#cde9dd',
      trim: '#fff5bd', hairStyle: 'buns', outfitStyle: 'dress', accessory: 'halo', weapon: 'orb',
      scars: [], quote: 'Cada nube conserva una estrella.'
    },
    cielor: {
      name: 'Cielor', element: 'Hielo', aura: '#98dffc', aura2: '#ecfbff',
      skin: '#ecc8ad', skinShade: '#c4987d', hair: '#b6d7e8', hairHi: '#f2fbff',
      eye: '#568dad', outfit: '#537b9c', outfitDark: '#2e4d68', outfit2: '#d4f1ff',
      trim: '#baf4ff', hairStyle: 'silverSlick', outfitStyle: 'iceCoat', accessory: 'snowflake', weapon: 'shield',
      scars: [], quote: 'Ninguna caída alcanza a quien mira hacia arriba.'
    },
    zephira: {
      name: 'Zephira', element: 'Viento', aura: '#b8e8ff', aura2: '#fff2b8',
      skin: '#efc4a8', skinShade: '#c78f72', hair: '#91bad1', hairHi: '#d9f5ff',
      eye: '#5aa4c8', outfit: '#79b5d2', outfitDark: '#466f91', outfit2: '#f4dba2',
      trim: '#ffe6a0', hairStyle: 'ponytail', outfitStyle: 'battleDress', accessory: 'none', weapon: 'bow',
      scars: [], quote: 'Una carta, una promesa, una corriente.'
    }
  };

  const ENEMY_ART = {
    crab: { name: 'Cangrejo Coral', type: 'crab', color: '#d9564d', color2: '#ff9b6b', eye: '#ffe28a' },
    wolf: { name: 'Lobo de Marea', type: 'wolf', color: '#486a86', color2: '#9ac9d9', eye: '#8ff5ff' },
    tiki: { name: 'Coloso Tiki', type: 'tiki', color: '#7b6b4f', color2: '#d6a84f', eye: '#ffb64d' },
    armor: { name: 'Armadura Vacía', type: 'armor', color: '#6d7488', color2: '#b8c4d8', eye: '#8ff0ff' },
    ghost: { name: 'Espectro de Casa', type: 'ghost', color: '#a7d9df', color2: '#e8ffff', eye: '#69e5e9' },
    butler: { name: 'Mayordomo Sombra', type: 'butler', color: '#2b2338', color2: '#7d4d7f', eye: '#ff5f8f' },
    sentinel: { name: 'Centinela Dorado', type: 'sentinel', color: '#c49b3e', color2: '#ffe29a', eye: '#fff3b0' },
    chimera: { name: 'Quimera Celeste', type: 'chimera', color: '#8c6bb5', color2: '#e0c7ff', eye: '#ffce6b' },
    seraph: { name: 'Serafín Caído', type: 'seraph', color: '#5b4a70', color2: '#b58ae0', eye: '#ff8ac8' },
    drone: { name: 'Dron Neón', type: 'drone', color: '#3a5b73', color2: '#6be8ff', eye: '#ff5d8f' },
    hound: { name: 'Sabueso de Chrome', type: 'hound', color: '#4a4f66', color2: '#ff6bc7', eye: '#7ff5ff' },
    mech: { name: 'Titán Eclipse', type: 'mech', color: '#3c4357', color2: '#8a9bb5', eye: '#ff4d7d' },
    demon: { name: 'Demonio de Ceniza', type: 'demon', color: '#7b2b35', color2: '#ff6b4a', eye: '#ffd166' },
    gargoyle: { name: 'Gárgola Carmesí', type: 'gargoyle', color: '#6d3f43', color2: '#b56a6a', eye: '#ff5f5f' },
    abyss: { name: 'Ojo del Abismo', type: 'abyss', color: '#2d1f3d', color2: '#9a4d8f', eye: '#ffcf69' },
    wisp: { name: 'Fuego Fatuo', type: 'wisp', color: '#6be8ff', color2: '#d6ffff', eye: '#ffffff' },
    mushroom: { name: 'Micelio Neón', type: 'mushroom', color: '#5f4a9b', color2: '#c77dff', eye: '#ffe28a' },
    treant: { name: 'Árbol Ancestral', type: 'treant', color: '#4a3b2e', color2: '#79d68a', eye: '#ffcf69' },
    shark: { name: 'Tiburón de Marea', type: 'shark', color: '#3b5b7a', color2: '#8ad6e8', eye: '#ff5f6b' },
    diosSamil: { name: 'Dios Samil', type: 'diosSamil', color: '#7a1120', color2: '#ff4d3d', eye: '#ffd166' },
    nubesBoss: { name: 'Nube del Juicio', type: 'nubesBoss', color: '#5b83a4', color2: '#d9efff', eye: '#fff4a8' }
  };

  const SCENE_LABELS = {
    island: 'Isla del Alba', house: 'Casa del Guardián', temple: 'Templo Celestial',
    forest: 'Bosque Neón', ruins: 'Ruinas Celestes', city: 'Ciudad Eclipse',
    cave: 'Caverna de Ceniza', abyss: 'Abismo Carmesí', sky: 'Mar de Nubes',
    rooftop: 'Azotea Eclipse', lava: 'Río de Magma', shrine: 'Santuario del Bosque'
  };

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (seed) => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  function fitCanvas(canvas, w, h) {
    if (!canvas) return null;
    const safeW = Math.max(1, Math.floor(Number(w) || 1));
    const safeH = Math.max(1, Math.floor(Number(h) || 1));
    canvas.width = safeW;
    canvas.height = safeH;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = false;
    return ctx;
  }

  function poly(ctx, ox, oy, S, points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([x, y], i) => {
      const px = ox + x * S, py = oy + y * S;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
  }

  function line(ctx, ox, oy, S, x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, (width || 1) * S);
    ctx.beginPath();
    ctx.moveTo(ox + x1 * S, oy + y1 * S);
    ctx.lineTo(ox + x2 * S, oy + y2 * S);
    ctx.stroke();
  }

  function circle(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  function glow(ctx, x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    ctx.globalAlpha = alpha == null ? 0.7 : alpha;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function makePx(ctx, ox, oy, S) {
    return (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(ox + x * S, oy + y * S, w * S, h * S);
    };
  }

  /* ---------- cabello ---------- */
  function hairBack(ctx, ox, oy, S, cfg, awakened) {
    const h = cfg.hair, hi = cfg.hairHi, style = cfg.hairStyle;
    const P = (pts, c) => poly(ctx, ox, oy, S, pts, c || h);
    switch (style) {
      case 'spiky':
        P([[27,25],[21,16],[28,18],[24,8],[32,15],[35,5],[41,14],[47,6],[47,16],[56,12],[52,25],[49,38],[45,29],[40,35],[35,28],[30,37],[27,29]]);
        P([[25,29],[23,42],[28,44],[31,32]]); P([[52,29],[55,44],[50,44],[48,31]]);
        break;
      case 'blondSpiky':
        P([[26,25],[20,17],[27,19],[23,9],[31,16],[34,6],[40,15],[46,7],[47,17],[55,13],[51,26],[49,37],[45,29],[40,34],[34,28],[29,37],[26,30]]);
        P([[24,29],[22,41],[27,43],[30,32]]); P([[53,29],[56,42],[51,43],[49,31]]);
        break;
      case 'whiteSpiky':
        P([[25,25],[19,13],[27,18],[22,6],[31,15],[34,3],[40,14],[45,4],[47,16],[56,9],[51,24],[50,38],[46,29],[40,35],[34,28],[29,37],[25,29]]);
        break;
      case 'burgundy':
        P([[26,23],[28,16],[33,20],[37,14],[42,19],[48,14],[53,21],[54,31],[50,41],[46,33],[40,37],[34,31],[29,40],[26,31]]);
        P([[24,30],[23,45],[28,46],[31,34]]); P([[53,30],[55,45],[50,46],[48,33]]);
        break;
      case 'undercut':
        P([[28,22],[25,17],[31,19],[33,12],[40,17],[47,12],[49,19],[55,17],[52,27],[49,34],[45,27],[40,32],[35,26],[31,33]]);
        P([[27,26],[26,34],[30,34],[31,28]]); P([[53,26],[54,34],[50,34],[49,28]]);
        break;
      case 'strawhat':
        P([[26,24],[21,17],[28,18],[25,9],[33,15],[36,7],[42,14],[48,8],[48,17],[56,13],[53,25],[50,38],[46,30],[40,36],[34,29],[29,38],[26,30]]);
        break;
      case 'buns':
        P([[27,22],[24,15],[30,18],[33,11],[40,16],[47,11],[50,18],[56,15],[53,24],[53,38],[49,42],[46,32],[40,36],[34,31],[30,42],[27,36]]);
        circle(ctx, ox + 25 * S, oy + 15 * S, 4.6 * S, h);
        circle(ctx, ox + 55 * S, oy + 15 * S, 4.6 * S, h);
        circle(ctx, ox + 25 * S, oy + 15 * S, 2.4 * S, hi);
        circle(ctx, ox + 55 * S, oy + 15 * S, 2.4 * S, hi);
        break;
      case 'silverSlick':
        P([[27,23],[22,17],[29,18],[27,9],[35,15],[40,7],[46,15],[53,9],[52,19],[57,17],[52,27],[50,35],[46,28],[40,33],[34,27],[30,34]]);
        break;
      case 'iceLong':
        P([[25,22],[21,14],[28,17],[32,8],[40,14],[48,8],[52,17],[58,14],[54,25],[56,54],[49,49],[46,34],[40,38],[34,31],[30,48],[24,54],[25,32]]);
        break;
      case 'divineLong':
        P([[24,20],[20,11],[28,16],[31,6],[40,13],[49,6],[52,16],[60,11],[56,24],[60,57],[53,70],[47,51],[44,33],[40,38],[36,32],[33,50],[27,70],[21,56],[25,31]]);
        P([[19,30],[16,62],[22,67],[25,38]], cfg.trim);
        P([[61,30],[64,62],[58,67],[55,38]], cfg.trim);
        break;
      case 'blackBob':
        P([[25,22],[22,15],[29,18],[33,11],[40,16],[47,11],[51,18],[57,15],[54,26],[55,45],[49,47],[46,33],[40,37],[34,32],[30,47],[24,45],[25,31]]);
        break;
      case 'pinkLong':
        P([[25,22],[21,14],[28,17],[32,8],[40,14],[48,8],[52,17],[58,14],[55,26],[57,58],[50,54],[47,35],[40,39],[33,33],[30,53],[23,58],[25,31]]);
        break;
      case 'nezukoLong':
        P([[25,22],[21,14],[28,17],[32,8],[40,14],[48,8],[52,17],[58,14],[55,26],[57,62],[51,58],[47,35],[40,39],[33,33],[29,58],[23,62],[25,31]]);
        P([[24,50],[22,63],[28,59],[29,45]], '#b85c76');
        P([[53,50],[56,63],[50,59],[49,45]], '#b85c76');
        break;
      case 'longStraight':
        P([[25,22],[21,14],[28,17],[32,8],[40,14],[48,8],[52,17],[58,14],[56,26],[58,63],[51,67],[47,38],[40,39],[33,38],[29,67],[22,63],[24,31]]);
        break;
      case 'ponytail':
        P([[26,22],[22,15],[29,17],[33,9],[40,14],[47,9],[51,17],[57,15],[53,28],[49,37],[44,30],[40,35],[35,29],[29,37],[26,29]]);
        P([[52,22],[64,26],[70,44],[66,58],[59,48],[56,34],[50,30]]);
        P([[55,27],[64,31],[67,44],[63,49]], hi);
        break;
      case 'twintails':
        P([[26,22],[22,15],[29,18],[33,10],[40,15],[47,10],[51,18],[57,15],[54,28],[51,37],[46,31],[40,36],[34,31],[29,37],[26,29]]);
        P([[26,24],[16,32],[11,50],[14,63],[22,57],[27,42],[29,31]]);
        P([[54,24],[64,32],[69,50],[66,63],[58,57],[53,42],[51,31]]);
        P([[18,38],[14,52],[18,56],[23,43]], hi);
        P([[62,38],[66,52],[62,56],[57,43]], hi);
        break;
      case 'curly':
        circle(ctx, ox + 40 * S, oy + 16 * S, 18 * S, h);
        circle(ctx, ox + 27 * S, oy + 20 * S, 9 * S, h);
        circle(ctx, ox + 53 * S, oy + 20 * S, 9 * S, h);
        circle(ctx, ox + 31 * S, oy + 11 * S, 8 * S, h);
        circle(ctx, ox + 49 * S, oy + 11 * S, 8 * S, h);
        circle(ctx, ox + 29 * S, oy + 18 * S, 3 * S, hi);
        circle(ctx, ox + 45 * S, oy + 9 * S, 3 * S, hi);
        break;
      case 'messy':
        P([[26,23],[22,14],[29,18],[27,8],[34,15],[38,7],[42,16],[48,8],[49,18],[56,13],[52,26],[50,38],[46,30],[40,35],[35,29],[29,38],[26,30]]);
        P([[25,28],[23,40],[28,42],[31,32]]); P([[52,27],[55,40],[50,42],[48,31]]);
        break;
      case 'twoTone':
        P([[25,25],[19,13],[27,18],[22,6],[31,15],[34,3],[40,14],[45,4],[47,16],[56,9],[51,24],[50,38],[46,29],[40,35],[34,28],[29,37],[25,29]]);
        P([[40,3],[45,4],[47,16],[56,9],[51,24],[50,38],[46,29],[40,35]], cfg.hair2 || '#c93f3f');
        break;
      default:
        P([[26,22],[22,15],[30,17],[35,10],[42,15],[49,10],[53,18],[57,16],[53,30],[49,38],[44,31],[40,36],[35,30],[29,38],[26,30]]);
    }
    if (style !== 'divineLong' && style !== 'iceLong' && style !== 'pinkLong' && style !== 'nezukoLong' && style !== 'longStraight' && style !== 'twintails' && style !== 'curly') {
      line(ctx, ox, oy, S, 34, 18, 39, 27, hi, 1);
      line(ctx, ox, oy, S, 44, 17, 42, 28, hi, 1);
    }
    if (awakened && cfg.divine) {
      P([[22,23],[17,12],[26,18],[29,7],[37,16],[42,5],[47,16],[55,8],[54,19],[61,14],[56,27]], '#ff7a5c');
      P([[29,7],[37,16],[42,5],[47,16],[42,18],[36,14]], '#ffd0a0');
    }
  }

  function hairFront(ctx, ox, oy, S, cfg) {
    const h = cfg.hair, hi = cfg.hairHi, style = cfg.hairStyle;
    const P = (pts, c) => poly(ctx, ox, oy, S, pts, c || h);
    switch (style) {
      case 'spiky':
        P([[29,20],[35,27],[37,19],[41,28],[44,19],[49,26],[51,21],[50,29],[31,30]]);
        P([[30,27],[31,36],[34,31]]); P([[50,26],[49,35],[46,30]]);
        break;
      case 'blondSpiky':
        P([[29,20],[34,28],[37,19],[41,29],[45,20],[49,27],[51,21],[50,30],[31,30]]);
        P([[30,27],[31,36],[34,31]]); P([[50,26],[49,35],[46,30]]);
        break;
      case 'whiteSpiky':
        P([[28,19],[35,26],[37,17],[41,27],[45,17],[50,25],[52,20],[51,30],[30,30]]);
        P([[29,27],[30,36],[34,30]]); P([[51,25],[50,35],[46,30]]);
        break;
      case 'burgundy':
        P([[28,21],[33,28],[37,19],[41,28],[46,19],[50,27],[52,22],[50,31],[31,31]]);
        P([[30,29],[31,38],[35,32]]); P([[50,28],[49,37],[46,31]]);
        break;
      case 'undercut':
        P([[31,20],[36,26],[40,19],[45,27],[49,20],[51,26],[48,29],[33,29]]);
        break;
      case 'strawhat':
        P([[28,20],[34,28],[37,19],[41,28],[46,19],[50,27],[52,21],[50,31],[31,31]]);
        break;
      case 'buns':
        P([[30,21],[35,28],[40,20],[45,28],[50,21],[51,28],[49,30],[31,30]]);
        break;
      case 'silverSlick':
        P([[30,19],[37,24],[41,18],[46,24],[50,19],[51,26],[47,28],[33,28]]);
        break;
      case 'iceLong':
        P([[29,20],[35,27],[38,19],[42,28],[47,20],[51,27],[52,22],[50,31],[31,31]]);
        P([[30,29],[31,41],[35,34]]); P([[50,28],[49,41],[46,33]]);
        break;
      case 'divineLong':
        P([[29,19],[35,26],[38,18],[42,27],[47,19],[51,26],[52,21],[50,31],[31,31]]);
        P([[29,29],[27,45],[33,36]]); P([[51,28],[53,45],[47,36]]);
        break;
      case 'blackBob':
        P([[29,21],[35,28],[40,20],[45,28],[50,21],[51,29],[49,31],[31,31]]);
        break;
      case 'pinkLong':
        P([[29,20],[35,28],[38,19],[42,28],[47,20],[51,27],[52,22],[50,31],[31,31]]);
        P([[29,29],[28,42],[34,34]]); P([[51,28],[52,42],[46,34]]);
        break;
      case 'nezukoLong':
        P([[29,20],[35,28],[38,19],[42,28],[47,20],[51,27],[52,22],[50,31],[31,31]]);
        P([[29,29],[27,44],[34,35]]); P([[51,28],[53,44],[46,35]]);
        break;
      case 'longStraight':
        P([[29,20],[35,28],[38,19],[42,28],[47,20],[51,27],[52,22],[50,32],[31,32]]);
        P([[29,29],[28,46],[34,38]]); P([[51,28],[52,46],[46,38]]);
        break;
      case 'ponytail':
        P([[29,20],[35,28],[38,19],[42,28],[47,20],[51,26],[52,21],[50,31],[31,31]]);
        break;
      case 'twintails':
        P([[29,20],[35,28],[38,19],[42,28],[47,20],[51,27],[52,22],[50,31],[31,31]]);
        P([[29,29],[27,41],[33,35]]); P([[51,28],[53,41],[47,35]]);
        break;
      case 'curly':
        P([[29,22],[34,28],[38,21],[42,28],[47,22],[50,28],[34,31],[46,31]]);
        break;
      case 'messy':
        P([[29,19],[35,27],[38,18],[42,28],[46,18],[50,26],[52,21],[50,31],[31,31]]);
        P([[30,27],[31,37],[35,31]]); P([[50,26],[49,36],[45,30]]);
        break;
      case 'twoTone':
        P([[28,19],[35,26],[37,17],[41,27],[45,17],[50,25],[52,20],[51,30],[30,30]]);
        P([[41,17],[45,17],[50,25],[52,20],[51,30],[42,30],[40,27]], cfg.hair2 || '#c93f3f');
        break;
    }
    if (style !== 'silverSlick' && style !== 'curly') {
      line(ctx, ox, oy, S, 34, 19, 39, 26, hi, 1);
      line(ctx, ox, oy, S, 45, 18, 42, 27, hi, 1);
    }
  }

  /* ---------- rostro ---------- */
  function drawFace(ctx, ox, oy, S, cfg, opts) {
    const px = makePx(ctx, ox, oy, S);
    const skin = cfg.skin, shade = cfg.skinShade, eye = cfg.eye;
    // cabeza redondeada
    px(33, 20, 14, 2, skin);
    px(31, 22, 18, 3, skin);
    px(29, 25, 22, 15, skin);
    px(31, 40, 18, 4, skin);
    px(34, 44, 12, 2, skin);
    px(27, 31, 2, 7, skin); px(51, 31, 2, 7, skin);
    px(28, 34, 1, 3, shade); px(51, 34, 1, 3, shade);
    // sombra de mandíbula y cuello
    px(34, 43, 12, 1, shade);
    px(37, 45, 6, 7, shade);
    // mejillas
    px(31, 38, 4, 1, '#e8998e'); px(45, 38, 4, 1, '#e8998e');
    // ojos
    if (cfg.accessory !== 'blindfold') {
      const big = cfg.hairStyle === 'buns' || cfg.hairStyle === 'nezukoLong';
      const ey = big ? 32 : 33, eh = big ? 5 : 4;
      px(33, ey, 6, eh, '#f8f6f2'); px(42, ey, 6, eh, '#f8f6f2');
      px(35, ey + 1, 3, eh - 1, eye); px(43, ey + 1, 3, eh - 1, eye);
      px(36, ey + 1, 1, 2, '#10131d'); px(44, ey + 1, 1, 2, '#10131d');
      px(34, ey, 2, 1, '#ffffff'); px(42, ey, 2, 1, '#ffffff');
      if (big) {
        px(34, ey + 4, 4, 1, shade); px(42, ey + 4, 4, 1, shade);
      }
    }
    // cejas suaves y rasgos mínimos, sin boca visible
    px(33, 31, 5, 1, cfg.hair); px(42, 31, 5, 1, cfg.hair);
    px(40, 38, 1, 1, shade);
    // marcas
    if (cfg.scars.includes('forehead')) {
      px(35, 24, 5, 1, '#a95043'); px(37, 25, 1, 4, '#a95043'); px(36, 27, 3, 1, '#a95043');
    }
    if (cfg.scars.includes('cheek')) {
      px(46, 37, 3, 1, '#b66a58'); px(47, 38, 2, 1, '#b66a58');
    }
    if (cfg.scars.includes('whiskers')) {
      for (let i = 0; i < 3; i++) {
        px(30, 36 + i * 2, 3, 1, '#b66a58');
        px(47, 36 + i * 2, 3, 1, '#b66a58');
      }
    }
    if (cfg.divine) {
      px(39, 27, 2, 3, cfg.trim);
      px(40, 26, 1, 1, '#fff8cf');
    }
  }

  /* ---------- accesorios ---------- */
  function drawAccessory(ctx, ox, oy, S, cfg, awakened) {
    const px = makePx(ctx, ox, oy, S);
    const P = (pts, c) => poly(ctx, ox, oy, S, pts, c);
    switch (cfg.accessory) {
      case 'headband':
        px(27, 21, 26, 5, '#243b63');
        px(33, 21, 14, 5, '#aab6c8');
        px(39, 22, 2, 3, '#4e5d72');
        px(36, 23, 2, 2, '#4e5d72'); px(42, 23, 2, 2, '#4e5d72');
        px(27, 25, 5, 5, '#243b63'); px(48, 25, 5, 5, '#243b63');
        break;
      case 'blindfold':
        px(27, 31, 26, 6, '#121522');
        px(28, 33, 24, 1, '#7e5dff');
        px(29, 32, 22, 1, '#2b2148');
        break;
      case 'earrings':
        px(27, 37, 2, 6, '#e7c05d'); px(51, 37, 2, 6, '#e7c05d');
        px(26, 41, 3, 3, '#d9584b'); px(51, 41, 3, 3, '#d9584b');
        px(27, 42, 1, 1, '#ffe6a1'); px(52, 42, 1, 1, '#ffe6a1');
        break;
      case 'cravat':
        px(35, 49, 10, 3, '#e8e8e2'); px(37, 52, 6, 8, '#d9d9d2'); px(39, 53, 2, 6, '#bfc3c8');
        break;
      case 'strawhat':
        px(24, 17, 32, 3, '#d8b46a');
        px(21, 20, 38, 3, '#c89b4e');
        px(28, 8, 24, 10, '#e0c07a');
        px(30, 9, 20, 2, '#efd79a');
        px(28, 15, 24, 3, '#b83f38');
        px(22, 21, 36, 1, '#8d6b35');
        break;
      case 'horns':
        poly(ctx, ox, oy, S, [[31, 18], [27, 8], [34, 15]], '#e977a9');
        poly(ctx, ox, oy, S, [[49, 18], [53, 8], [46, 15]], '#e977a9');
        px(27, 8, 2, 2, '#ffd0e4'); px(51, 8, 2, 2, '#ffd0e4');
        break;
      case 'visor':
        px(27, 31, 26, 6, '#141523');
        px(29, 33, 22, 2, '#8ce8ff');
        px(31, 34, 18, 1, '#d8fbff');
        px(25, 30, 3, 8, '#2c2b46'); px(52, 30, 3, 8, '#2c2b46');
        break;
      case 'halo':
        ctx.save();
        ctx.strokeStyle = awakened ? '#ff5a4d' : '#ffdf8a';
        ctx.lineWidth = 2.5 * S;
        ctx.shadowColor = awakened ? '#ff3b30' : '#ffd15c';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.ellipse(ox + 40 * S, oy + 12 * S, 15 * S, 3.4 * S, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
        if (awakened) {
          ctx.save();
          ctx.strokeStyle = '#ffd0a0';
          ctx.lineWidth = 1 * S;
          ctx.beginPath();
          ctx.ellipse(ox + 40 * S, oy + 12 * S, 20 * S, 5 * S, 0, 0, TAU);
          ctx.stroke();
          ctx.restore();
          // cuernos demoníacos
          P([[32, 22], [26, 6], [37, 18]], '#2a0810');
          P([[48, 22], [54, 6], [43, 18]], '#2a0810');
          P([[29, 10], [26, 6], [32, 12]], '#ff8a6a');
          P([[51, 10], [54, 6], [48, 12]], '#ff8a6a');
        }
        break;
      case 'scarf':
        px(31, 48, 18, 5, '#b8323f');
        px(33, 52, 6, 12, '#c9404d'); px(36, 53, 3, 8, '#8f2431');
        px(47, 50, 5, 9, '#a52b38');
        break;
      case 'bamboo':
        px(35, 39, 12, 5, '#7fb06b');
        px(34, 40, 2, 3, '#4e7a48'); px(47, 40, 2, 3, '#4e7a48');
        px(38, 40, 1, 3, '#c4e0a5'); px(43, 40, 1, 3, '#c4e0a5');
        break;
      case 'snowflake':
        px(52, 24, 1, 5, '#bff8ff'); px(50, 26, 5, 1, '#bff8ff');
        px(51, 25, 3, 1, '#eaffff'); px(52, 24, 1, 3, '#eaffff');
        break;
      case 'diamond':
        px(39, 25, 3, 3, '#e96b9e');
        px(40, 24, 1, 1, '#ffd2e4');
        break;
      case 'foxEars':
        poly(ctx, ox, oy, S, [[27, 20], [29, 4], [37, 16]], cfg.hair);
        poly(ctx, ox, oy, S, [[53, 20], [51, 4], [43, 16]], cfg.hair);
        poly(ctx, ox, oy, S, [[29, 17], [30, 9], [34, 16]], cfg.trim);
        poly(ctx, ox, oy, S, [[51, 17], [50, 9], [46, 16]], cfg.trim);
        px(29, 15, 2, 2, cfg.aura2); px(49, 15, 2, 2, cfg.aura2);
        break;
      case 'glasses':
        px(31, 32, 8, 1, '#dfe8f5'); px(41, 32, 8, 1, '#dfe8f5');
        px(31, 37, 8, 1, '#dfe8f5'); px(41, 37, 8, 1, '#dfe8f5');
        px(31, 32, 1, 6, '#dfe8f5'); px(38, 32, 1, 6, '#dfe8f5');
        px(41, 32, 1, 6, '#dfe8f5'); px(48, 32, 1, 6, '#dfe8f5');
        px(39, 34, 2, 1, '#dfe8f5');
        px(32, 33, 6, 4, '#bfe9ff33');
        px(42, 33, 6, 4, '#bfe9ff33');
        break;
      case 'eyepatch':
        px(31, 30, 9, 7, '#14161f');
        circle(ctx, ox + 35.5 * S, oy + 33.5 * S, 3.2 * S, '#202331');
        px(27, 27, 3, 1, '#14161f'); px(48, 37, 3, 1, '#14161f');
        px(29, 28, 21, 1, '#14161f');
        break;
      case 'crown':
        P([[31, 15], [33, 7], [37, 12], [40, 5], [43, 12], [47, 7], [49, 15]], '#ffd66b');
        P([[32, 13], [47, 13], [48, 16], [31, 16]], '#e8ae3f');
        px(39, 9, 2, 2, '#ff7d7d'); px(33, 12, 2, 2, '#8ce8ff'); px(45, 12, 2, 2, '#8ce8ff');
        px(40, 5, 1, 2, '#fff5c4');
        break;
      case 'bandana':
        px(27, 20, 26, 5, cfg.trim);
        px(28, 21, 24, 1, '#ffffff33');
        px(52, 23, 7, 2, cfg.trim); px(54, 25, 5, 3, cfg.trim);
        break;
      case 'headphones':
        ctx.save();
        ctx.strokeStyle = '#2f3550';
        ctx.lineWidth = 4 * S;
        ctx.beginPath();
        ctx.arc(ox + 40 * S, oy + 30 * S, 21 * S, Math.PI * 1.08, Math.PI * 1.92);
        ctx.stroke();
        ctx.restore();
        px(21, 27, 6, 12, '#2f3550'); px(53, 27, 6, 12, '#2f3550');
        px(22, 29, 4, 8, cfg.aura); px(54, 29, 4, 8, cfg.aura);
        px(23, 31, 2, 4, '#ffffff88'); px(55, 31, 2, 4, '#ffffff88');
        break;
      case 'ribbon':
        P([[47, 14], [53, 8], [55, 15], [61, 12], [57, 21], [49, 20]], '#ff6f95');
        px(52, 15, 4, 4, '#ff9fbd');
        px(54, 18, 2, 4, '#c93f66');
        break;
      case 'boarMask':
        P([[28, 20], [32, 15], [39, 18], [41, 18], [48, 15], [52, 20], [55, 30], [52, 42], [46, 47], [34, 47], [28, 42], [25, 30]], '#6f7d90');
        P([[28, 20], [23, 13], [32, 17]], '#8d9bb0');
        P([[52, 20], [57, 13], [48, 17]], '#8d9bb0');
        P([[33, 25], [38, 22], [39, 28], [34, 29]], '#3b4454');
        P([[42, 22], [47, 25], [46, 29], [41, 28]], '#3b4454');
        P([[34, 36], [46, 36], [48, 42], [40, 45], [32, 42]], '#c98c7d');
        px(37, 39, 2, 2, '#5b3330'); px(42, 39, 2, 2, '#5b3330');
        P([[31, 41], [32, 42], [34, 48]], '#f4ecd8');
        P([[49, 41], [48, 42], [46, 48]], '#f4ecd8');
        px(39, 20, 2, 14, '#8d9bb0');
        break;
      case 'butterfly':
        P([[53, 20], [59, 15], [61, 21], [56, 24]], '#ff9ecb');
        P([[53, 22], [60, 25], [57, 29], [52, 25]], '#b8f3ff');
        px(52, 20, 2, 8, '#f3e8ff');
        px(54, 18, 2, 2, '#ffd0e8'); px(59, 18, 1, 1, '#ffd0e8');
        break;
      case 'cap':
        P([[27, 21], [29, 13], [39, 9], [50, 13], [53, 21]], '#3f5a3a');
        P([[29, 15], [39, 11], [48, 14], [40, 17], [31, 18]], '#567a4e');
        P([[50, 21], [60, 23], [59, 27], [49, 25]], '#263a25');
        px(38, 12, 4, 2, '#f0d08a');
        break;
      case 'goggles':
        px(27, 20, 26, 5, '#3b2c21');
        circle(ctx, ox + 34 * S, oy + 23 * S, 5 * S, '#ffcf5c');
        circle(ctx, ox + 46 * S, oy + 23 * S, 5 * S, '#ffcf5c');
        circle(ctx, ox + 34 * S, oy + 23 * S, 3 * S, '#8ce8ff');
        circle(ctx, ox + 46 * S, oy + 23 * S, 3 * S, '#8ce8ff');
        px(35, 21, 2, 2, '#ffffff'); px(47, 21, 2, 2, '#ffffff');
        px(39, 22, 2, 2, '#3b2c21');
        break;
    }
  }

  /* ---------- capa ---------- */
  function drawCape(ctx, ox, oy, S, cfg) {
    if (!cfg.cape) return;
    const px = makePx(ctx, ox, oy, S);
    const c = cfg.cape, cd = cfg.capeDark || cfg.outfitDark;
    poly(ctx, ox, oy, S, [[25, 51], [55, 51], [69, 99], [57, 100], [40, 76], [23, 100], [11, 99]], cd);
    poly(ctx, ox, oy, S, [[25, 51], [55, 51], [66, 94], [57, 97], [40, 72], [23, 97], [14, 94]], c);
    line(ctx, ox, oy, S, 25, 53, 14, 94, cfg.trim, 1.2);
    line(ctx, ox, oy, S, 55, 53, 66, 94, cfg.trim, 1.2);
    px(19, 82, 6, 2, cfg.trim); px(55, 82, 6, 2, cfg.trim);
  }

  /* ---------- alas divinas ---------- */
  function drawWings(ctx, ox, oy, S, cfg, awakened) {
    if (!cfg.divine) return;
    const base = awakened ? '#d92b38' : '#f9fbff';
    const edge = awakened ? '#5d0b19' : '#e7d7a6';
    const flame = awakened ? '#ff4a3d' : null;
    const wings = [
      [[38, 40], [22, 26], [8, 18], [13, 31], [4, 38], [18, 43], [14, 55], [27, 48], [34, 52]],
      [[42, 40], [58, 26], [72, 18], [67, 31], [76, 38], [62, 43], [66, 55], [53, 48], [46, 52]]
    ];
    wings.forEach((pts, i) => {
      poly(ctx, ox, oy, S, pts, base);
      const edgePts = i === 0 ? [[38, 40], [22, 26], [8, 18], [13, 31], [4, 38]] : [[42, 40], [58, 26], [72, 18], [67, 31], [76, 38]];
      poly(ctx, ox, oy, S, edgePts, edge);
      for (let k = 0; k < 4; k++) {
        const t = k / 4;
        line(ctx, ox, oy, S, 38 - (i === 0 ? 28 : -28) * t, 40 - 18 * t, 38 - (i === 0 ? 34 : -34) * t, 52 - 20 * t, awakened ? '#ffd0a8' : '#d9cfae', 1);
      }
      if (flame) {
        poly(ctx, ox, oy, S, i === 0
          ? [[8, 18], [4, 38], [14, 55], [12, 44], [18, 48], [13, 32]]
          : [[72, 18], [76, 38], [66, 55], [68, 44], [62, 48], [67, 32]], flame);
        poly(ctx, ox, oy, S, i === 0
          ? [[4, 38], [0, 47], [9, 43], [7, 51], [17, 44]]
          : [[76, 38], [80, 47], [71, 43], [73, 51], [63, 44]], '#ffcf69');
      }
    });
    if (awakened) {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + 0.4;
        const x = 40 + Math.cos(a) * (34 + (i % 3) * 3);
        const y = 42 + Math.sin(a) * (20 + (i % 4) * 2);
        circle(ctx, ox + x * S, oy + y * S, (0.7 + (i % 3) * 0.35) * S, i % 2 ? '#ffcf69' : '#ff4a3d');
      }
    }
  }

  /* ---------- armas ---------- */
  function drawWeaponBack(ctx, ox, oy, S, cfg) {
    const px = makePx(ctx, ox, oy, S);
    switch (cfg.weapon) {
      case 'sword':
        poly(ctx, ox, oy, S, [[63, 92], [70, 95], [55, 42], [50, 40]], '#d9e2ec');
        poly(ctx, ox, oy, S, [[63, 92], [67, 93], [54, 46], [51, 44]], '#f5fbff');
        poly(ctx, ox, oy, S, [[52, 45], [60, 48], [62, 44], [54, 41]], '#d6a84f');
        px(66, 91, 4, 8, '#50342a'); px(67, 92, 1, 5, '#8a5a3c');
        break;
      case 'dualBlades':
        poly(ctx, ox, oy, S, [[60, 94], [66, 96], [54, 42], [49, 40]], '#dce7f2');
        poly(ctx, ox, oy, S, [[20, 94], [14, 96], [26, 42], [31, 40]], '#dce7f2');
        poly(ctx, ox, oy, S, [[50, 45], [58, 47], [59, 43], [51, 41]], '#9aa8b8');
        poly(ctx, ox, oy, S, [[30, 45], [22, 47], [21, 43], [29, 41]], '#9aa8b8');
        break;
      case 'voidBlade':
        poly(ctx, ox, oy, S, [[64, 94], [71, 96], [56, 38], [50, 36]], '#2a1f43');
        poly(ctx, ox, oy, S, [[64, 94], [68, 95], [54, 41], [51, 39]], '#b28aff');
        line(ctx, ox, oy, S, 53, 39, 68, 93, '#8ce8ff', 1);
        px(66, 92, 5, 8, '#171827');
        break;
      case 'staff':
        px(68, 22, 3, 78, '#8a6a3d');
        px(67, 20, 5, 4, '#c9a45e');
        circle(ctx, ox + 69.5 * S, oy + 17 * S, 6 * S, '#bff8ff');
        circle(ctx, ox + 69.5 * S, oy + 17 * S, 4 * S, '#5bc9e8');
        circle(ctx, ox + 68 * S, oy + 15 * S, 1.4 * S, '#ffffff');
        line(ctx, ox, oy, S, 69, 23, 69, 30, '#eaffff', 1);
        break;
      case 'divineSpear':
        px(68, 20, 2, 80, '#e4c77b');
        poly(ctx, ox, oy, S, [[69, 8], [64, 21], [69, 27], [74, 21]], '#fff3c4');
        poly(ctx, ox, oy, S, [[69, 11], [66, 21], [69, 24], [72, 21]], '#ffcf5c');
        px(65, 20, 9, 2, '#c9972e');
        circle(ctx, ox + 69 * S, oy + 18 * S, 3.5 * S, '#fff8d8');
        break;
      case 'claws':
        px(17, 82, 7, 6, '#d9e2ec'); px(56, 82, 7, 6, '#d9e2ec');
        poly(ctx, ox, oy, S, [[17, 88], [15, 96], [19, 88]], '#e8f8ff');
        poly(ctx, ox, oy, S, [[22, 88], [21, 96], [25, 88]], '#e8f8ff');
        poly(ctx, ox, oy, S, [[56, 88], [55, 96], [59, 88]], '#e8f8ff');
        poly(ctx, ox, oy, S, [[61, 88], [62, 96], [65, 88]], '#e8f8ff');
        break;
      case 'greatBlade':
        poly(ctx, ox, oy, S, [[63, 99], [76, 97], [70, 56], [63, 31], [53, 34], [51, 50], [58, 89]], '#2b2f3d');
        poly(ctx, ox, oy, S, [[63, 99], [73, 97], [68, 58], [62, 37], [56, 38], [54, 51], [60, 88]], '#e4ecf5');
        poly(ctx, ox, oy, S, [[63, 82], [67, 86], [62, 46], [58, 43]], '#ffffff');
        poly(ctx, ox, oy, S, [[52, 48], [64, 45], [65, 51], [53, 54]], '#2a2f3d');
        px(62, 54, 4, 5, '#ff9a4d');
        px(58, 92, 4, 12, '#e5e9f0'); px(61, 92, 2, 12, '#aeb8c8');
        px(56, 100, 9, 2, '#ff9a4d');
        break;
      case 'katana':
        poly(ctx, ox, oy, S, [[63, 96], [68, 94], [58, 36], [54, 34], [55, 46]], '#dce7f2');
        poly(ctx, ox, oy, S, [[65, 95], [68, 94], [58, 36], [56, 35]], '#ffffff');
        poly(ctx, ox, oy, S, [[52, 34], [57, 30], [60, 34], [55, 38]], '#c9a45e');
        poly(ctx, ox, oy, S, [[53, 35], [59, 33], [60, 36], [54, 38]], cfg.trim);
        px(64, 95, 4, 8, '#272b3a'); px(65, 96, 1, 6, cfg.trim);
        break;
      case 'hammer':
        px(66, 28, 4, 74, '#7a5a3d');
        px(67, 28, 1, 72, '#b48a5e');
        px(58, 14, 20, 18, '#c9d4df');
        px(60, 16, 16, 5, '#f1f6ff');
        px(58, 27, 20, 5, '#8794a6');
        px(62, 21, 12, 4, cfg.trim);
        px(64, 22, 8, 2, cfg.aura2);
        px(66, 100, 4, 2, '#4d3525');
        break;
      case 'bow':
        ctx.save();
        ctx.strokeStyle = cfg.trim;
        ctx.lineWidth = 3 * S;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ox + 59 * S, oy + 30 * S);
        ctx.quadraticCurveTo(ox + 79 * S, oy + 38 * S, ox + 64 * S, oy + 62 * S);
        ctx.stroke();
        ctx.strokeStyle = '#f4f7ff';
        ctx.lineWidth = 1 * S;
        ctx.beginPath();
        ctx.moveTo(ox + 59 * S, oy + 30 * S);
        ctx.lineTo(ox + 64 * S, oy + 62 * S);
        ctx.stroke();
        ctx.restore();
        poly(ctx, ox, oy, S, [[60, 28], [66, 31], [64, 36], [59, 33]], cfg.outfit2);
        poly(ctx, ox, oy, S, [[62, 59], [67, 59], [65, 65], [61, 64]], cfg.outfit2);
        line(ctx, ox, oy, S, 62, 34, 63, 58, '#d9c37a', 1.5);
        poly(ctx, ox, oy, S, [[63, 30], [67, 22], [65, 31]], '#e4ecf5');
        break;
      case 'shield':
        poly(ctx, ox, oy, S, [[12, 52], [29, 49], [32, 68], [29, 88], [19, 97], [9, 88], [6, 68]], '#3e4758');
        poly(ctx, ox, oy, S, [[12, 54], [27, 52], [29, 68], [27, 86], [19, 93], [11, 86], [9, 68]], cfg.outfit2);
        poly(ctx, ox, oy, S, [[13, 58], [26, 56], [27, 68], [13, 70]], cfg.trim);
        px(18, 62, 4, 20, '#fff3c4');
        px(11, 68, 18, 4, '#fff3c4');
        px(18, 70, 4, 4, cfg.aura);
        break;
      case 'fan':
        poly(ctx, ox, oy, S, [[57, 43], [48, 23], [62, 16], [78, 24], [72, 45]], cfg.outfit2);
        poly(ctx, ox, oy, S, [[58, 41], [52, 27], [62, 21], [74, 27], [69, 42]], cfg.outfit);
        for (let i = 0; i < 4; i++) {
          const a = i / 3;
          line(ctx, ox, oy, S, 59, 41, 52 + a * 20, 25 - Math.sin(a * Math.PI) * 3, cfg.trim, 1);
        }
        px(57, 41, 10, 2, '#4d3525');
        circle(ctx, ox + 59 * S, oy + 43 * S, 2 * S, cfg.trim);
        break;
      case 'orb':
        glow(ctx, ox + 67 * S, oy + 43 * S, 13 * S, cfg.aura, 0.6);
        circle(ctx, ox + 67 * S, oy + 43 * S, 7 * S, cfg.outfit2);
        circle(ctx, ox + 67 * S, oy + 43 * S, 5 * S, cfg.aura);
        circle(ctx, ox + 65 * S, oy + 41 * S, 2 * S, '#ffffff');
        ctx.save();
        ctx.strokeStyle = cfg.trim;
        ctx.lineWidth = 1.5 * S;
        ctx.beginPath();
        ctx.ellipse(ox + 67 * S, oy + 43 * S, 11 * S, 4 * S, -0.45, 0, TAU);
        ctx.stroke();
        ctx.restore();
        circle(ctx, ox + 56 * S, oy + 28 * S, 1.4 * S, cfg.aura2);
        circle(ctx, ox + 76 * S, oy + 58 * S, 1.8 * S, cfg.trim);
        break;
      case 'kunai':
        poly(ctx, ox, oy, S, [[64, 86], [70, 90], [66, 70], [61, 72]], '#dce7f2');
        poly(ctx, ox, oy, S, [[64, 86], [67, 88], [65, 74], [63, 75]], '#ffffff');
        px(63, 90, 4, 8, '#2b3146');
        circle(ctx, ox + 65 * S, oy + 99 * S, 2 * S, cfg.trim);
        break;
    }
  }

  function drawArm(ctx, ox, oy, S, cfg, side) {
    const px = makePx(ctx, ox, oy, S);
    const x = side === 'left' ? 16 : 57;
    const dir = side === 'left' ? -1 : 1;
    px(x, 56, 8, 25, cfg.outfit);
    px(x + (dir < 0 ? 0 : 5), 56, 3, 25, cfg.outfitDark);
    px(x + 1, 79, 6, 7, cfg.skin);
    px(x + 1, 84, 6, 2, cfg.skinShade);
    if (cfg.outfitStyle === 'gi') {
      px(x, 78, 8, 4, cfg.outfit2);
      px(x + 1, 82, 6, 3, '#e7e2d0');
    }
    if (cfg.outfitStyle === 'survey' || cfg.outfitStyle === 'scarf') {
      px(x, 56, 8, 8, cfg.outfit2);
    }
    if (cfg.outfitStyle === 'divineArmor') {
      px(x, 56, 8, 8, '#f7e8b8'); px(x, 63, 8, 3, '#c9972e');
      px(x + 2, 58, 3, 2, '#fff8dc');
    }
    if (cfg.outfitStyle === 'ninja' || cfg.outfitStyle === 'hoodie') {
      px(x, 78, 8, 5, cfg.outfit2);
    }
    if (cfg.outfitStyle === 'armor') {
      px(x, 56, 8, 9, cfg.outfit2); px(x + 2, 58, 4, 2, cfg.trim); px(x, 64, 8, 2, cfg.outfitDark);
    }
    if (cfg.outfitStyle === 'heroSuit') {
      px(x, 56, 8, 8, cfg.outfit2); px(x + 1, 64, 6, 2, cfg.trim); px(x, 78, 8, 5, cfg.outfitDark);
    }
    if (cfg.outfitStyle === 'mage') {
      px(x, 56, 8, 16, cfg.outfit); px(x, 70, 8, 3, cfg.trim); px(x, 78, 8, 5, cfg.outfitDark);
    }
    if (cfg.weapon === 'gauntlets') {
      px(x - 1, 73, 10, 12, cfg.outfitDark);
      px(x, 74, 8, 5, cfg.outfit2);
      px(x + 2, 75, 3, 2, cfg.aura);
      px(x, 81, 8, 2, cfg.trim);
    }
  }

  /* ---------- cuerpo y ropa ---------- */
  function drawBody(ctx, ox, oy, S, cfg, awakened) {
    const px = makePx(ctx, ox, oy, S);
    const P = (pts, c) => poly(ctx, ox, oy, S, pts, c);
    const o = cfg.outfit, od = cfg.outfitDark, o2 = cfg.outfit2, tr = cfg.trim;

    // silueta base
    P([[24, 51], [56, 51], [61, 78], [64, 100], [16, 100], [19, 78]], o);
    px(20, 53, 7, 11, od); px(53, 53, 7, 11, od);
    px(24, 52, 32, 4, o2);
    px(30, 56, 20, 3, od);

    switch (cfg.outfitStyle) {
      case 'gi':
        P([[33, 51], [40, 64], [47, 51], [43, 51], [40, 57], [37, 51]], o2);
        px(28, 57, 24, 5, o);
        px(20, 66, 40, 4, od);
        px(27, 76, 26, 6, o2);
        px(38, 77, 4, 4, tr);
        px(23, 82, 34, 3, od);
        break;
      case 'jacket':
        P([[32, 51], [40, 68], [48, 51], [44, 51], [40, 60], [36, 51]], '#20233d');
        px(24, 56, 32, 4, od);
        px(38, 60, 2, 36, '#d9a441');
        px(22, 78, 36, 4, '#20233d');
        px(26, 84, 28, 3, od);
        break;
      case 'uniform':
        px(30, 51, 20, 7, od);
        px(33, 55, 14, 4, '#e8eef7');
        px(39, 58, 2, 20, tr);
        px(24, 62, 32, 3, '#2c3450');
        px(27, 76, 26, 3, '#0f1320');
        break;
      case 'haori':
        px(24, 51, 32, 49, '#1a1e2b');
        // paneles del haori a cuadros
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ox + 24 * S, oy + 51 * S);
        ctx.lineTo(ox + 34 * S, oy + 51 * S);
        ctx.lineTo(ox + 30 * S, oy + 100 * S);
        ctx.lineTo(ox + 18 * S, oy + 100 * S);
        ctx.closePath();
        ctx.clip();
        for (let yy = 50; yy < 102; yy += 4) {
          for (let xx = 16; xx < 36; xx += 4) {
            px(xx, yy, 4, 4, ((xx + yy) / 4) % 2 ? o2 : (cfg.haoriDark || '#16231d'));
          }
        }
        ctx.restore();
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ox + 46 * S, oy + 51 * S);
        ctx.lineTo(ox + 56 * S, oy + 51 * S);
        ctx.lineTo(ox + 62 * S, oy + 100 * S);
        ctx.lineTo(ox + 50 * S, oy + 100 * S);
        ctx.closePath();
        ctx.clip();
        for (let yy = 50; yy < 102; yy += 4) {
          for (let xx = 48; xx < 64; xx += 4) {
            px(xx, yy, 4, 4, ((xx + yy) / 4) % 2 ? o2 : (cfg.haoriDark || '#16231d'));
          }
        }
        ctx.restore();
        px(37, 58, 6, 30, '#11141d');
        px(36, 74, 8, 4, '#c9a45e');
        break;
      case 'survey':
        px(24, 51, 32, 49, '#4b3b2c');
        px(33, 51, 14, 8, '#e8e8e2');
        P([[22, 53], [14, 62], [12, 100], [24, 100]], '#3f5a3a');
        P([[58, 53], [66, 62], [68, 100], [56, 100]], '#3f5a3a');
        px(24, 66, 32, 3, '#2b2119');
        px(30, 76, 20, 3, '#2b2119');
        px(37, 58, 6, 8, '#d9d9d2');
        break;
      case 'scarf':
        px(24, 51, 32, 49, '#4b3b2c');
        px(33, 51, 14, 8, '#e8e8e2');
        P([[21, 53], [14, 64], [13, 100], [24, 100]], '#3f5a3a');
        P([[59, 53], [66, 64], [67, 100], [56, 100]], '#3f5a3a');
        px(31, 48, 18, 5, '#b8323f');
        px(33, 52, 6, 12, '#c9404d');
        break;
      case 'vest':
        px(24, 51, 32, 49, cfg.skin);
        P([[24, 51], [32, 53], [30, 100], [18, 100]], o);
        P([[56, 51], [48, 53], [50, 100], [62, 100]], o);
        px(31, 58, 18, 3, o2);
        px(23, 78, 34, 5, o2);
        px(38, 78, 4, 5, tr);
        px(32, 63, 16, 2, '#a33a2d');
        break;
      case 'dress':
        px(24, 51, 32, 49, o);
        px(33, 51, 14, 5, o2);
        px(36, 55, 8, 3, '#e96b9e');
        px(29, 60, 22, 3, od);
        px(26, 72, 28, 3, od);
        px(24, 90, 32, 10, o);
        break;
      case 'coat':
        px(24, 51, 32, 49, o);
        P([[22, 53], [16, 60], [14, 100], [24, 100]], o);
        P([[58, 53], [64, 60], [66, 100], [56, 100]], o);
        px(31, 52, 18, 6, o2);
        px(39, 57, 2, 40, '#8ce8ff');
        px(28, 67, 24, 2, o2);
        px(26, 77, 28, 2, '#2a2247');
        px(22, 56, 4, 12, '#8ce8ff');
        px(54, 56, 4, 12, '#8ce8ff');
        break;
      case 'iceCoat':
        px(24, 51, 32, 49, o);
        P([[22, 53], [15, 61], [14, 100], [24, 100]], o);
        P([[58, 53], [65, 61], [66, 100], [56, 100]], o);
        px(31, 51, 18, 6, o2);
        px(38, 56, 4, 44, tr);
        px(26, 68, 28, 2, '#b8e8f5');
        px(24, 80, 32, 2, '#b8e8f5');
        for (let i = 0; i < 8; i++) circle(ctx, ox + (23 + i * 4.4) * S, oy + 54 * S, 2 * S, '#ffffff');
        break;
      case 'divineArmor':
        px(24, 51, 32, 49, o);
        P([[22, 53], [15, 59], [14, 100], [24, 100]], o);
        P([[58, 53], [65, 59], [66, 100], [56, 100]], o);
        px(31, 51, 18, 5, tr);
        px(35, 56, 10, 10, '#fff8e6');
        px(37, 57, 6, 6, '#ffcf5c');
        px(39, 58, 2, 3, '#ff6b4a');
        px(28, 67, 24, 3, '#d8b76a');
        px(26, 73, 28, 8, '#f7e8b8');
        px(31, 75, 18, 3, '#c9972e');
        px(38, 74, 4, 5, '#ff6b4a');
        px(20, 56, 6, 8, '#f7e8b8'); px(54, 56, 6, 8, '#f7e8b8');
        px(21, 57, 4, 2, '#fff8dc'); px(55, 57, 4, 2, '#fff8dc');
        px(24, 86, 32, 3, '#d8b76a');
        px(34, 90, 12, 8, '#f7e8b8');
        px(36, 91, 8, 2, '#c9972e');
        if (awakened) {
          px(20, 66, 2, 22, '#ff9a4a'); px(58, 66, 2, 22, '#ff9a4a');
          px(30, 82, 20, 2, '#ff8b4a');
        }
        break;
      case 'hoodie':
        px(24, 51, 32, 49, o);
        P([[22, 53], [16, 60], [15, 100], [24, 100]], o);
        P([[58, 53], [64, 60], [65, 100], [56, 100]], o);
        px(31, 51, 18, 7, o2);
        px(37, 58, 6, 4, '#ffffff');
        px(33, 66, 14, 2, o2);
        px(26, 78, 28, 3, o2);
        break;
      case 'ninja':
        px(24, 51, 32, 49, o);
        px(31, 51, 18, 5, o2);
        px(35, 56, 10, 4, '#f3c2ac');
        px(27, 68, 26, 4, o2);
        px(30, 78, 20, 3, '#24202e');
        px(24, 56, 6, 8, '#24202e'); px(50, 56, 6, 8, '#24202e');
        break;
      case 'kimono':
        px(24, 51, 32, 49, o);
        P([[31, 51], [40, 65], [49, 51], [45, 51], [40, 58], [35, 51]], o2);
        px(27, 70, 26, 5, '#6b3d55');
        px(29, 75, 22, 2, '#f4d3bd');
        for (let i = 0; i < 5; i++) {
          const fx = 26 + (i * 7) % 26, fy = 56 + (i * 11) % 32;
          circle(ctx, ox + fx * S, oy + fy * S, 1.4 * S, '#ffd0de');
        }
        break;
      case 'armor':
        px(24, 51, 32, 49, o);
        px(31, 51, 18, 6, o2);
        px(35, 56, 10, 11, o2);
        px(37, 58, 6, 7, tr);
        px(39, 60, 2, 3, cfg.aura);
        px(28, 67, 24, 3, od);
        px(26, 73, 28, 8, o2);
        px(30, 75, 20, 3, tr);
        px(38, 74, 4, 6, cfg.aura);
        px(20, 55, 8, 10, o2); px(52, 55, 8, 10, o2);
        px(22, 57, 4, 3, tr); px(54, 57, 4, 3, tr);
        px(24, 86, 32, 3, od);
        px(34, 90, 12, 8, o2);
        px(37, 91, 6, 2, tr);
        break;
      case 'robe':
        px(24, 51, 32, 49, o);
        P([[31, 51], [40, 68], [49, 51], [45, 51], [40, 60], [35, 51]], o2);
        px(26, 62, 28, 3, od);
        px(27, 68, 26, 4, o2);
        px(43, 68, 5, 9, o2);
        px(27, 86, 26, 6, od);
        px(29, 88, 22, 2, o2);
        px(36, 88, 8, 5, o2);
        break;
      case 'suit':
        px(24, 51, 32, 49, o);
        P([[34, 51], [40, 66], [46, 51], [43, 51], [40, 58], [37, 51]], '#f1f4f8');
        px(39, 55, 2, 19, tr);
        px(28, 55, 8, 3, od); px(44, 55, 8, 3, od);
        px(31, 78, 18, 2, od);
        px(38, 72, 4, 2, tr);
        px(23, 84, 34, 3, od);
        break;
      case 'mage':
        px(24, 51, 32, 49, o);
        P([[23, 53], [15, 64], [10, 100], [24, 100]], o2);
        P([[57, 53], [65, 64], [70, 100], [56, 100]], o2);
        px(31, 51, 18, 6, o2);
        px(39, 57, 2, 38, tr);
        px(27, 76, 26, 2, tr);
        px(26, 87, 28, 3, o2);
        for (let i = 0; i < 5; i++) {
          const sx = 27 + (i * 9) % 26, sy = 64 + (i * 13) % 32;
          px(sx, sy, 2, 2, i % 2 ? cfg.aura : cfg.aura2);
        }
        break;
      case 'battleDress':
        px(24, 51, 32, 49, o);
        P([[32, 51], [40, 64], [48, 51], [45, 51], [40, 57], [35, 51]], o2);
        px(28, 63, 24, 3, od);
        px(31, 68, 18, 4, tr);
        px(35, 70, 10, 2, cfg.aura);
        P([[24, 80], [12, 100], [68, 100], [56, 80]], o);
        P([[24, 80], [17, 92], [63, 92], [56, 80]], o2);
        px(24, 78, 32, 3, tr);
        px(27, 94, 26, 2, o2);
        break;
      case 'heroSuit':
        px(24, 51, 32, 49, o);
        px(31, 51, 18, 6, o2);
        px(35, 57, 10, 9, o2);
        px(38, 59, 4, 5, tr);
        px(26, 65, 28, 3, od);
        px(24, 70, 32, 4, o2);
        px(37, 70, 6, 8, tr);
        px(21, 54, 7, 9, o2); px(52, 54, 7, 9, o2);
        px(25, 80, 30, 3, od);
        px(30, 86, 20, 2, o2);
        px(31, 56, 4, 2, tr); px(45, 56, 4, 2, tr);
        break;
      default:
        px(30, 58, 20, 3, od);
    }

    // hombros y luces
    px(24, 51, 8, 2, '#ffffff22');
    px(48, 51, 8, 2, '#ffffff22');
    px(30, 96, 20, 4, od);
    drawArm(ctx, ox, oy, S, cfg, 'left');
    drawArm(ctx, ox, oy, S, cfg, 'right');
  }

  function drawBust(ctx, ox, oy, S, cfg, awakened, opts) {
    drawWings(ctx, ox, oy, S, cfg, awakened);
    drawCape(ctx, ox, oy, S, cfg);
    drawWeaponBack(ctx, ox, oy, S, cfg);
    hairBack(ctx, ox, oy, S, cfg, awakened);
    drawBody(ctx, ox, oy, S, cfg, awakened);
    drawFace(ctx, ox, oy, S, cfg, opts);
    hairFront(ctx, ox, oy, S, cfg);
    drawAccessory(ctx, ox, oy, S, cfg, awakened);
    // partículas de energía delante
    for (let i = 0; i < 9; i++) {
      const a = i * 2.1 + 0.5;
      const x = 40 + Math.cos(a) * (30 + (i % 3) * 4);
      const y = 60 + Math.sin(a) * (32 + (i % 4) * 3);
      circle(ctx, ox + x * S, oy + y * S, (0.5 + (i % 3) * 0.35) * S, i % 2 ? cfg.aura : cfg.trim);
    }
  }

  /* ---------- retrato HD-2D (legado) ---------- */
  function drawLegacyPortrait(ctx, w, h, id, opts) {
    opts = opts || {};
    const cfg = HERO_ART[id] || HERO_ART.goku;
    const awakened = !!opts.awakened && !!cfg.divine;
    const S = Math.min(w / 80, h / 100);
    const ox = (w - 80 * S) / 2;
    const oy = (h - 100 * S) / 2;
    const cx = w * 0.5, cy = h * 0.36;

    // fondo base
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0d1424');
    bg.addColorStop(0.52, '#171d34');
    bg.addColorStop(1, '#090d18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // aura
    glow(ctx, cx, cy, Math.max(w, h) * 0.55, cfg.aura, 0.26);
    glow(ctx, cx, cy + h * 0.14, Math.max(w, h) * 0.34, cfg.aura2, 0.18);
    if (awakened) {
      glow(ctx, w * 0.2, h * 0.62, w * 0.28, '#ff3b30', 0.34);
      glow(ctx, w * 0.8, h * 0.62, w * 0.28, '#ff8a5c', 0.28);
    }

    // rayos
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(TAU / 12);
      ctx.fillStyle = i % 2 ? cfg.aura + '0d' : cfg.aura2 + '08';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w * 0.8, -w * 0.045);
      ctx.lineTo(w * 0.8, w * 0.045);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // anillos
    ctx.save();
    ctx.strokeStyle = cfg.aura + '38';
    ctx.lineWidth = Math.max(1, w * 0.004);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy + h * 0.03, w * (0.27 + i * 0.1), h * (0.16 + i * 0.075), -0.18, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();

    // símbolo elemental de fondo
    ctx.save();
    ctx.globalAlpha = 0.13;
    ctx.strokeStyle = cfg.aura2;
    ctx.lineWidth = Math.max(2, w * 0.012);
    ctx.translate(cx, cy + h * 0.02);
    ctx.rotate(0.35);
    if (cfg.divine) {
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.22, 0, TAU);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        ctx.rotate(TAU / 6);
        ctx.beginPath();
        ctx.moveTo(0, -w * 0.15);
        ctx.lineTo(0, -w * 0.29);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + i * TAU / 6;
        const r = w * 0.19;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();

    // partículas
    for (let i = 0; i < 30; i++) {
      const x = rand(i + 3) * w;
      const y = rand(i + 31) * h;
      const r = (0.6 + rand(i + 11) * 2.2) * (w / 320);
      ctx.globalAlpha = 0.16 + rand(i + 8) * 0.55;
      circle(ctx, x, y, r, i % 4 === 0 ? cfg.trim : cfg.aura2);
    }
    ctx.globalAlpha = 1;

    // personaje
    drawBust(ctx, ox, oy, S, cfg, awakened, opts);

    // plataforma de luz
    const floor = ctx.createLinearGradient(0, h * 0.78, 0, h);
    floor.addColorStop(0, 'transparent');
    floor.addColorStop(1, cfg.aura + '33');
    ctx.fillStyle = floor;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);

    // viñeta
    const vig = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.25, cx, cy, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'transparent');
    vig.addColorStop(0.72, 'rgba(5,8,16,.18)');
    vig.addColorStop(1, 'rgba(5,8,16,.78)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // línea de escaneo sutil
    ctx.save();
    ctx.globalAlpha = 0.045;
    ctx.fillStyle = '#ffffff';
    for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    ctx.restore();
  }

  function drawPortrait(ctx, w, h, id, opts) {
    if (window.NeonPixel && window.NeonPixel.drawPortrait) return window.NeonPixel.drawPortrait(ctx, w, h, id, opts || {});
    return drawLegacyPortrait(ctx, w, h, id, opts || {});
  }

  function drawChibi(ctx, id, x, y, scale, t, facing, opts) {
    if (window.NeonPixel && window.NeonPixel.drawChibi) return window.NeonPixel.drawChibi(ctx, id, x, y, scale, t, facing, opts || {});
    return drawLegacyChibi(ctx, id, x, y, scale, t, facing, opts || {});
  }

  function paintPortrait(canvas, id, opts) {
    if (!canvas) return;
    const w = (opts && opts.width) || 320;
    const h = (opts && opts.height) || 400;
    const ctx = fitCanvas(canvas, w, h);
    if (!ctx) return;
    drawPortrait(ctx, w, h, id, opts || {});
  }

  function paintThumb(canvas, id, opts) {
    paintPortrait(canvas, id, Object.assign({}, opts || {}, { width: 160, height: 200 }));
  }

  /* ---------- sprites de combate ---------- */
  function chibiHairBack(px, P, cfg, awakened) {
    const h = cfg.hair, style = cfg.hairStyle;
    switch (style) {
      case 'spiky': case 'blondSpiky': case 'whiteSpiky': case 'strawhat':
        P([[12, 8], [8, 4], [12, 5], [10, 0], [15, 4], [17, -2], [20, 4], [23, 0], [24, 5], [28, 3], [26, 10], [24, 16], [21, 11], [18, 15], [15, 10], [12, 16]], h);
        break;
      case 'burgundy':
        P([[12, 7], [9, 3], [13, 5], [14, 0], [18, 4], [22, 0], [23, 5], [27, 3], [26, 11], [24, 17], [21, 12], [18, 16], [15, 11], [12, 17]], h);
        break;
      case 'undercut':
        P([[12, 6], [10, 2], [14, 4], [16, 0], [20, 3], [24, 1], [27, 4], [26, 10], [23, 13], [20, 9], [17, 13], [13, 10]], h);
        break;
      case 'buns':
        P([[12, 8], [10, 4], [14, 6], [16, 2], [20, 6], [24, 2], [26, 6], [30, 4], [28, 10], [26, 17], [23, 12], [20, 16], [17, 11], [14, 17]], h);
        px(9, 4, 5, 6, h); px(10, 3, 3, 8, h); px(26, 4, 5, 6, h); px(27, 3, 3, 8, h);
        px(10, 5, 2, 2, cfg.hairHi); px(28, 5, 2, 2, cfg.hairHi);
        break;
      case 'silverSlick':
        P([[12, 7], [9, 2], [14, 4], [17, 0], [21, 4], [26, 1], [27, 5], [30, 3], [26, 10], [24, 14], [21, 10], [18, 14], [14, 10]], h);
        break;
      case 'iceLong': case 'divineLong': case 'pinkLong': case 'nezukoLong':
        P([[11, 7], [8, 2], [13, 4], [15, 0], [20, 3], [25, 0], [27, 4], [31, 2], [28, 8], [30, 26], [25, 23], [23, 14], [20, 17], [17, 12], [14, 23], [10, 26], [12, 12]], h);
        if (style === 'divineLong') {
          P([[8, 15], [6, 27], [10, 24], [12, 18]], cfg.trim);
          P([[32, 15], [34, 27], [30, 24], [28, 18]], cfg.trim);
        }
        break;
      case 'blackBob':
        P([[11, 7], [9, 2], [14, 4], [17, 0], [21, 4], [26, 1], [27, 5], [30, 3], [27, 10], [27, 18], [23, 15], [20, 18], [16, 13], [13, 18], [11, 10]], h);
        break;
      case 'longStraight':
        P([[11, 7], [8, 2], [13, 4], [15, 0], [20, 3], [25, 0], [27, 4], [31, 2], [28, 8], [30, 28], [25, 25], [23, 14], [20, 17], [17, 12], [14, 25], [10, 28], [12, 12]], h);
        break;
      case 'ponytail':
        P([[12, 7], [9, 3], [14, 5], [16, 0], [21, 4], [26, 2], [27, 6], [30, 4], [27, 11], [24, 16], [20, 12], [16, 16], [13, 11]], h);
        P([[24, 7], [33, 8], [36, 19], [34, 29], [29, 24], [27, 13]], h);
        P([[29, 11], [33, 13], [34, 22], [32, 23]], cfg.hairHi);
        break;
      case 'twintails':
        P([[12, 7], [9, 3], [14, 5], [16, 0], [21, 4], [26, 2], [27, 6], [30, 4], [27, 11], [24, 16], [20, 12], [16, 16], [13, 11]], h);
        P([[11, 9], [4, 14], [1, 26], [5, 30], [11, 22], [13, 13]], h);
        P([[29, 9], [36, 14], [39, 26], [35, 30], [29, 22], [27, 13]], h);
        P([[5, 16], [3, 25], [5, 26], [8, 18]], cfg.hairHi);
        P([[35, 16], [37, 25], [35, 26], [32, 18]], cfg.hairHi);
        break;
      case 'curly':
        px(11, 2, 18, 10, h); px(9, 4, 22, 8, h); px(13, 1, 14, 4, h); px(7, 8, 26, 6, h);
        px(10, 12, 4, 5, h); px(26, 12, 4, 5, h);
        px(12, 3, 2, 2, cfg.hairHi); px(18, 2, 2, 2, cfg.hairHi); px(24, 5, 2, 2, cfg.hairHi);
        break;
      case 'messy':
        P([[11, 8], [9, 2], [14, 5], [16, 0], [20, 4], [24, 0], [26, 5], [31, 3], [28, 10], [26, 17], [23, 13], [20, 17], [17, 12], [13, 18], [12, 11]], h);
        break;
      case 'twoTone':
        P([[12, 7], [8, 2], [13, 4], [15, 0], [20, 3], [25, 0], [27, 4], [31, 2], [28, 8], [30, 18], [25, 14], [23, 8], [18, 10], [14, 17], [11, 10]], h);
        P([[20, 2], [25, 0], [27, 4], [31, 2], [28, 8], [30, 18], [25, 14], [23, 8], [20, 8]], cfg.hair2 || '#c93f3f');
        break;
      default:
        P([[12, 7], [9, 3], [14, 5], [16, 0], [21, 4], [26, 2], [27, 6], [30, 4], [27, 11], [24, 16], [20, 12], [16, 16], [13, 11]], h);
    }
  }

  function chibiFace(px, cfg, opts) {
    const skin = cfg.skin, shade = cfg.skinShade, eye = cfg.eye;
    px(13, 7, 14, 2, skin); px(12, 9, 16, 11, skin); px(14, 20, 12, 2, skin);
    px(12, 13, 1, 4, skin); px(27, 13, 1, 4, skin);
    if (cfg.accessory !== 'blindfold') {
      px(15, 12, 4, 4, '#f8f6f2'); px(21, 12, 4, 4, '#f8f6f2');
      px(16, 13, 2, 2, eye); px(22, 13, 2, 2, eye);
      px(16, 13, 1, 1, '#11131d'); px(22, 13, 1, 1, '#11131d');
    }
    px(15, 10, 4, 1, cfg.hair); px(21, 10, 4, 1, cfg.hair);
    px(19, 16, 1, 1, shade);
    if (cfg.divine) { px(18, 5, 3, 1, cfg.trim); }
  }

  function chibiHairFront(px, cfg) {
    const h = cfg.hair;
    switch (cfg.hairStyle) {
      case 'spiky': case 'blondSpiky': case 'whiteSpiky': case 'strawhat':
        px(13, 6, 6, 4, h); px(18, 6, 3, 5, h); px(21, 6, 5, 4, h);
        px(13, 9, 3, 2, h); px(24, 9, 3, 2, h);
        break;
      case 'burgundy':
        px(13, 6, 5, 4, h); px(18, 6, 3, 5, h); px(22, 6, 4, 4, h);
        px(13, 9, 3, 3, h); px(24, 9, 2, 3, h);
        break;
      case 'undercut':
        px(14, 5, 5, 3, h); px(19, 5, 5, 4, h); px(24, 6, 2, 3, h);
        break;
      case 'buns':
        px(13, 7, 6, 3, h); px(20, 7, 6, 3, h); px(16, 9, 3, 2, h);
        break;
      case 'silverSlick':
        px(14, 5, 6, 3, h); px(20, 5, 5, 3, h);
        break;
      case 'iceLong': case 'divineLong': case 'pinkLong': case 'nezukoLong':
        px(13, 6, 5, 4, h); px(18, 6, 3, 5, h); px(21, 6, 5, 4, h);
        px(13, 9, 3, 4, h); px(24, 9, 2, 4, h);
        break;
      case 'blackBob':
        px(13, 6, 5, 4, h); px(18, 6, 4, 4, h); px(22, 6, 4, 4, h);
        break;
      case 'longStraight':
        px(13, 6, 5, 4, h); px(18, 6, 3, 5, h); px(21, 6, 5, 4, h);
        px(13, 9, 3, 6, h); px(24, 9, 2, 6, h);
        break;
      case 'ponytail':
        px(13, 6, 5, 4, h); px(18, 6, 3, 5, h); px(21, 6, 5, 4, h);
        px(13, 9, 3, 3, h); px(24, 9, 2, 3, h);
        break;
      case 'twintails':
        px(13, 6, 5, 4, h); px(18, 6, 3, 5, h); px(21, 6, 5, 4, h);
        px(13, 9, 3, 4, h); px(24, 9, 2, 4, h);
        break;
      case 'curly':
        px(13, 7, 6, 4, h); px(18, 7, 4, 4, h); px(22, 7, 4, 4, h);
        px(16, 10, 3, 2, h); px(22, 10, 2, 2, h);
        break;
      case 'messy':
        px(13, 6, 5, 4, h); px(18, 6, 4, 5, h); px(22, 6, 4, 4, h);
        px(13, 9, 3, 3, h); px(24, 9, 2, 3, h);
        break;
      case 'twoTone':
        px(13, 6, 6, 4, h); px(19, 6, 4, 5, h); px(23, 6, 4, 4, h);
        px(20, 5, 4, 4, cfg.hair2 || '#c93f3f');
        px(24, 9, 2, 2, cfg.hair2 || '#c93f3f');
        break;
      default:
        px(13, 6, 5, 4, h); px(18, 6, 4, 4, h); px(22, 6, 4, 4, h);
    }
  }

  function chibiAccessory(px, cfg, awakened, ring) {
    switch (cfg.accessory) {
      case 'headband': px(12, 6, 16, 3, '#243b63'); px(16, 6, 8, 3, '#aab6c8'); break;
      case 'blindfold': px(12, 11, 16, 4, '#121522'); px(13, 12, 14, 1, '#7e5dff'); break;
      case 'earrings': px(11, 14, 1, 4, '#e7c05d'); px(28, 14, 1, 4, '#e7c05d'); break;
      case 'cravat': px(16, 21, 8, 2, '#e8e8e2'); px(18, 23, 4, 5, '#d9d9d2'); break;
      case 'strawhat': px(10, 2, 20, 2, '#d8b46a'); px(7, 4, 26, 2, '#c89b4e'); px(13, -3, 14, 6, '#e0c07a'); px(13, 2, 14, 2, '#b83f38'); break;
      case 'horns':
        px(13, 3, 2, 5, '#e977a9'); px(26, 3, 2, 5, '#e977a9');
        px(12, 2, 2, 2, '#ffd0e4'); px(27, 2, 2, 2, '#ffd0e4');
        break;
      case 'visor': px(12, 11, 16, 4, '#141523'); px(14, 12, 12, 2, '#8ce8ff'); break;
      case 'halo':
        if (ring) ring(20, 2, 9, 2.2, '#ffdf8a', true);
        if (awakened && ring) ring(20, 2, 12, 3, '#fff4c8', true);
        break;
      case 'scarf': px(14, 20, 12, 3, '#b8323f'); px(15, 23, 4, 6, '#c9404d'); break;
      case 'bamboo': px(16, 17, 8, 3, '#7fb06b'); break;
      case 'snowflake': px(27, 6, 1, 4, '#bff8ff'); px(25, 8, 5, 1, '#bff8ff'); break;
      case 'diamond': px(19, 6, 2, 2, '#e96b9e'); break;
      case 'foxEars':
        px(11, 2, 4, 6, cfg.hair); px(13, 1, 2, 2, cfg.hair);
        px(25, 2, 4, 6, cfg.hair); px(25, 1, 2, 2, cfg.hair);
        px(12, 3, 2, 3, cfg.trim); px(26, 3, 2, 3, cfg.trim);
        px(12, 3, 1, 1, cfg.aura2); px(27, 3, 1, 1, cfg.aura2);
        break;
      case 'glasses':
        px(14, 12, 5, 1, '#dfe8f5'); px(21, 12, 5, 1, '#dfe8f5');
        px(14, 16, 5, 1, '#dfe8f5'); px(21, 16, 5, 1, '#dfe8f5');
        px(14, 12, 1, 5, '#dfe8f5'); px(18, 12, 1, 5, '#dfe8f5');
        px(21, 12, 1, 5, '#dfe8f5'); px(25, 12, 1, 5, '#dfe8f5');
        px(19, 13, 2, 1, '#dfe8f5');
        px(15, 13, 3, 3, '#bfe9ff55'); px(22, 13, 3, 3, '#bfe9ff55');
        break;
      case 'eyepatch':
        px(14, 11, 6, 5, '#14161f'); px(16, 12, 2, 3, '#202331');
        px(11, 10, 2, 1, '#14161f'); px(26, 14, 2, 1, '#14161f');
        px(11, 11, 17, 1, '#14161f');
        break;
      case 'crown':
        px(13, 2, 3, 4, '#ffd66b'); px(18, 1, 4, 5, '#ffd66b'); px(24, 2, 3, 4, '#ffd66b');
        px(12, 5, 16, 2, '#e8ae3f');
        px(19, 2, 1, 2, '#ff7d7d'); px(14, 4, 1, 1, '#8ce8ff'); px(25, 4, 1, 1, '#8ce8ff');
        break;
      case 'bandana':
        px(12, 5, 16, 3, cfg.trim); px(27, 6, 4, 1, cfg.trim); px(28, 7, 3, 2, cfg.trim);
        px(13, 6, 14, 1, '#ffffff33');
        break;
      case 'headphones':
        px(11, 8, 2, 7, '#2f3550'); px(27, 8, 2, 7, '#2f3550');
        px(12, 9, 1, 5, cfg.aura); px(27, 9, 1, 5, cfg.aura);
        px(12, 3, 16, 2, '#2f3550'); px(13, 2, 3, 1, '#2f3550'); px(24, 2, 3, 1, '#2f3550');
        break;
      case 'ribbon':
        px(23, 2, 4, 2, '#ff6f95'); px(27, 2, 4, 2, '#ff6f95');
        px(26, 4, 2, 3, '#ff6f95'); px(24, 3, 2, 2, '#ff9fbd');
        break;
      case 'boarMask':
        px(11, 7, 18, 12, '#6f7d90'); px(10, 5, 4, 4, '#8d9bb0'); px(26, 5, 4, 4, '#8d9bb0');
        px(15, 11, 3, 3, '#3b4454'); px(22, 11, 3, 3, '#3b4454');
        px(16, 17, 8, 4, '#c98c7d'); px(17, 18, 1, 2, '#5b3330'); px(22, 18, 1, 2, '#5b3330');
        px(13, 20, 2, 3, '#f4ecd8'); px(25, 20, 2, 3, '#f4ecd8');
        px(19, 8, 2, 7, '#8d9bb0');
        break;
      case 'butterfly':
        px(25, 4, 3, 2, '#ff9ecb'); px(27, 6, 2, 3, '#b8f3ff'); px(24, 5, 2, 2, '#ffd0e8');
        break;
      case 'cap':
        px(12, 5, 15, 5, '#3f5a3a'); px(11, 3, 12, 3, '#567a4e');
        px(26, 8, 6, 2, '#263a25'); px(18, 5, 3, 2, '#f0d08a');
        break;
      case 'goggles':
        px(12, 5, 16, 3, '#3b2c21');
        px(14, 5, 4, 4, '#ffcf5c'); px(22, 5, 4, 4, '#ffcf5c');
        px(15, 6, 2, 2, '#8ce8ff'); px(23, 6, 2, 2, '#8ce8ff');
        break;
    }
  }

  function chibiWeapon(px, cfg, awakened, dot) {
    switch (cfg.weapon) {
      case 'sword':
        px(29, 23, 2, 18, '#d9e2ec'); px(28, 39, 4, 3, '#c9a45e'); px(29, 41, 2, 5, '#50342a');
        break;
      case 'dualBlades':
        px(8, 24, 2, 16, '#dce7f2'); px(30, 24, 2, 16, '#dce7f2');
        px(7, 39, 4, 2, '#9aa8b8'); px(29, 39, 4, 2, '#9aa8b8');
        break;
      case 'voidBlade':
        px(30, 22, 2, 20, '#b28aff'); px(29, 40, 4, 2, '#171827'); px(30, 42, 2, 4, '#171827');
        break;
      case 'staff':
        px(31, 10, 2, 36, '#8a6a3d');
        if (dot) { dot(32, 9, 4, '#bff8ff'); dot(32, 9, 2.4, '#5bc9e8'); }
        break;
      case 'divineSpear':
        px(31, 8, 2, 40, '#e4c77b');
        px(30, 4, 5, 5, '#fff3c4'); px(31, 3, 3, 3, '#ffcf5c');
        break;
      case 'claws':
        px(8, 31, 3, 3, '#d9e2ec'); px(29, 31, 3, 3, '#d9e2ec');
        break;
      case 'greatBlade':
        px(30, 4, 6, 36, '#e4ecf5'); px(30, 4, 2, 36, '#2b2f3d');
        px(34, 6, 2, 30, '#ffffff'); px(32, 6, 2, 5, '#ff9a4d');
        px(28, 40, 9, 2, '#2a2f3d'); px(30, 42, 5, 10, '#e5e9f0');
        px(32, 44, 1, 7, '#aeb8c8');
        break;
      case 'katana':
        px(32, 8, 2, 30, '#dce7f2'); px(33, 9, 1, 28, '#ffffff');
        px(30, 38, 6, 2, cfg.trim); px(32, 40, 2, 9, '#272b3a');
        px(33, 41, 1, 6, cfg.trim);
        break;
      case 'hammer':
        px(31, 14, 2, 34, '#7a5a3d'); px(31, 14, 1, 32, '#b48a5e');
        px(24, 5, 16, 12, '#c9d4df'); px(25, 6, 14, 3, '#f1f6ff');
        px(24, 14, 16, 3, '#8794a6'); px(27, 9, 10, 3, cfg.trim);
        px(30, 10, 4, 1, cfg.aura2);
        break;
      case 'bow':
        px(31, 6, 2, 3, cfg.trim); px(33, 9, 2, 4, cfg.trim);
        px(34, 13, 2, 8, cfg.trim); px(33, 21, 2, 4, cfg.trim);
        px(31, 25, 2, 3, cfg.trim); px(30, 8, 1, 18, '#f4f7ff');
        px(31, 13, 1, 9, '#d9c37a'); px(30, 12, 2, 2, '#e4ecf5');
        break;
      case 'shield':
        px(3, 20, 11, 18, '#3e4758'); px(5, 18, 7, 2, '#3e4758');
        px(5, 22, 7, 14, cfg.outfit2); px(6, 24, 5, 7, cfg.trim);
        px(7, 25, 3, 12, '#fff3c4'); px(6, 29, 5, 2, '#fff3c4');
        px(8, 30, 1, 2, cfg.aura);
        break;
      case 'fan':
        px(29, 28, 2, 8, '#4d3525');
        px(27, 24, 9, 5, cfg.outfit2); px(29, 19, 7, 6, cfg.outfit2);
        px(31, 16, 5, 4, cfg.outfit); px(28, 25, 8, 2, cfg.outfit);
        px(31, 17, 1, 6, cfg.trim); px(34, 19, 1, 6, cfg.trim);
        break;
      case 'gauntlets':
        px(6, 31, 8, 10, cfg.outfitDark); px(27, 31, 8, 10, cfg.outfitDark);
        px(7, 32, 6, 4, cfg.outfit2); px(28, 32, 6, 4, cfg.outfit2);
        px(9, 34, 2, 2, cfg.aura); px(30, 34, 2, 2, cfg.aura);
        px(7, 38, 6, 2, cfg.trim); px(28, 38, 6, 2, cfg.trim);
        break;
      case 'orb':
        if (dot) {
          dot(34, 18, 6, cfg.outfit2); dot(34, 18, 4, cfg.aura); dot(32.5, 16.5, 1.5, '#ffffff');
          dot(27, 10, 1.2, cfg.aura2); dot(37, 28, 1.4, cfg.trim);
        }
        break;
      case 'kunai':
        px(30, 27, 2, 10, '#dce7f2'); px(30, 27, 1, 9, '#ffffff');
        px(30, 37, 2, 5, '#2b3146'); px(29, 41, 4, 2, cfg.trim);
        break;
    }
  }

  function drawLegacyChibi(ctx, id, x, y, scale, t, facing, opts) {
    opts = opts || {};
    const cfg = HERO_ART[id] || HERO_ART.goku;
    const awakened = !!opts.awakened && !!cfg.divine;
    const bob = Math.sin(t * 3.2 + (opts.phase || 0)) * 0.9;
    const S = 4;
    ctx.save();
    // sombra
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#04070e';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 22 * scale, 5 * scale, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
    // aura de 7 estrellas
    if (opts.aura) {
      const g = ctx.createRadialGradient(x, y - 30 * scale, 0, x, y - 30 * scale, 40 * scale);
      g.addColorStop(0, cfg.aura + '44');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(x, y - 28 * scale, 32 * scale, 38 * scale, 0, 0, TAU); ctx.fill();
    }
    ctx.translate(x, y + bob * scale);
    ctx.scale(facing * scale, scale);
    const px = (xx, yy, ww, hh, c) => { ctx.fillStyle = c; ctx.fillRect((xx - 20) * S, (yy - 54) * S, ww * S, hh * S); };
    const P = (pts, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      pts.forEach(([xx, yy], i) => {
        const ax = (xx - 20) * S, ay = (yy - 54) * S;
        if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
      });
      ctx.closePath(); ctx.fill();
    };
    // alas divinas
    if (cfg.divine) {
      const wing = awakened ? '#d92b38' : '#f4f8ff';
      const flame = awakened ? '#5d0b19' : '#e7d7a6';
      P([[-2, 36], [-16, 24], [-25, 18], [-20, 30], [-28, 35], [-16, 38], [-18, 47], [-8, 42]], wing);
      P([[2, 36], [16, 24], [25, 18], [20, 30], [28, 35], [16, 38], [18, 47], [8, 42]], wing);
      P([[-25, 18], [-28, 35], [-18, 47], [-20, 39], [-14, 42], [-18, 30]], flame);
      P([[25, 18], [28, 35], [18, 47], [20, 39], [14, 42], [18, 30]], flame);
      if (awakened) {
        P([[-28, 35], [-32, 44], [-22, 40], [-24, 49], [-13, 42]], '#ff4a3d');
        P([[28, 35], [32, 44], [22, 40], [24, 49], [13, 42]], '#ff4a3d');
        P([[-25, 18], [-16, 24], [-12, 30], [-20, 28]], '#ffb199');
        P([[25, 18], [16, 24], [12, 30], [20, 28]], '#ffb199');
      }
    }
    chibiHairBack(px, P, cfg, awakened);
    if (cfg.cape) {
      P([[12, 25], [7, 40], [3, 53], [37, 53], [33, 40], [28, 25]], cfg.capeDark || cfg.outfitDark);
      P([[13, 25], [9, 39], [6, 51], [34, 51], [31, 39], [27, 25]], cfg.cape);
      px(8, 48, 24, 2, cfg.trim);
    }
    // piernas
    px(14, 38, 5, 13, cfg.outfitDark); px(21, 38, 5, 13, cfg.outfitDark);
    px(13, 49, 7, 3, '#1a1c28'); px(20, 49, 7, 3, '#1a1c28');
    // torso
    px(13, 24, 14, 16, cfg.outfit);
    px(12, 25, 2, 12, cfg.outfitDark); px(26, 25, 2, 12, cfg.outfitDark);
    px(15, 26, 10, 2, cfg.trim);
    if (cfg.outfitStyle === 'divineArmor') {
      px(15, 27, 10, 5, awakened ? '#7a1120' : '#f7e8b8');
      px(18, 29, 4, 3, awakened ? '#ff3b30' : '#ffcf5c');
      px(19, 30, 2, 1, awakened ? '#ffe0b0' : '#ff6b4a');
      px(13, 35, 14, 2, awakened ? '#c42030' : '#d8b76a');
    } else if (cfg.outfitStyle === 'gi') {
      px(15, 27, 10, 2, cfg.outfit2); px(18, 30, 4, 2, cfg.outfit2); px(15, 37, 10, 2, cfg.outfit2);
    } else if (cfg.outfitStyle === 'vest') {
      px(16, 27, 8, 2, cfg.skin); px(16, 29, 8, 1, cfg.outfit2);
    } else if (cfg.outfitStyle === 'haori' || cfg.outfitStyle === 'survey' || cfg.outfitStyle === 'scarf') {
      const panel = cfg.outfitStyle === 'haori' ? cfg.outfit2 : '#3f5a3a';
      px(13, 26, 3, 14, panel);
      px(24, 26, 3, 14, panel);
      if (cfg.outfitStyle === 'haori') { px(13, 30, 3, 1, cfg.haoriDark || '#16231d'); px(24, 34, 3, 1, cfg.haoriDark || '#16231d'); }
    } else if (cfg.outfitStyle === 'dress' || cfg.outfitStyle === 'kimono') {
      px(14, 36, 12, 5, cfg.outfitDark); px(18, 37, 4, 2, cfg.trim);
    } else if (cfg.outfitStyle === 'armor') {
      px(15, 25, 10, 7, cfg.outfit2); px(18, 27, 4, 4, cfg.trim); px(19, 28, 2, 2, cfg.aura);
      px(11, 25, 4, 5, cfg.outfit2); px(25, 25, 4, 5, cfg.outfit2);
      px(13, 36, 14, 3, cfg.outfit2); px(18, 37, 4, 1, cfg.trim);
    } else if (cfg.outfitStyle === 'robe') {
      px(17, 24, 6, 4, cfg.outfit2); px(16, 32, 8, 2, cfg.outfit2);
      px(14, 38, 12, 3, cfg.outfitDark); px(18, 39, 4, 2, cfg.outfit2);
    } else if (cfg.outfitStyle === 'suit') {
      px(18, 25, 4, 7, '#f1f4f8'); px(19, 26, 2, 6, cfg.trim);
      px(15, 34, 10, 1, cfg.outfitDark);
    } else if (cfg.outfitStyle === 'mage') {
      px(14, 26, 12, 2, cfg.trim); px(18, 28, 4, 10, cfg.outfit2);
      px(13, 38, 14, 2, cfg.trim); px(15, 30, 2, 2, cfg.aura); px(23, 34, 2, 2, cfg.aura2);
    } else if (cfg.outfitStyle === 'battleDress') {
      px(15, 28, 10, 4, cfg.outfit2); px(18, 30, 4, 2, cfg.trim);
      px(11, 40, 18, 5, cfg.outfit); px(13, 42, 14, 2, cfg.outfit2);
      px(14, 38, 12, 2, cfg.trim);
    } else if (cfg.outfitStyle === 'heroSuit') {
      px(15, 26, 10, 5, cfg.outfit2); px(18, 28, 4, 3, cfg.trim);
      px(13, 33, 14, 2, cfg.outfit2); px(18, 33, 4, 3, cfg.aura);
      px(10, 25, 4, 5, cfg.outfit2); px(26, 25, 4, 5, cfg.outfit2);
    }
    // brazos
    px(9, 26, 4, 11, cfg.outfit); px(27, 26, 4, 11, cfg.outfit);
    px(9, 35, 4, 4, cfg.skin); px(27, 35, 4, 4, cfg.skin);
    if (cfg.outfitStyle === 'ninja' || cfg.outfitStyle === 'hoodie') { px(9, 35, 4, 4, cfg.outfit2); px(27, 35, 4, 4, cfg.outfit2); }
    // cabeza
    px(13, 7, 14, 2, cfg.skin); px(12, 9, 16, 11, cfg.skin); px(14, 20, 12, 2, cfg.skin);
    chibiFace(px, cfg, opts);
    chibiHairFront(px, cfg);
    const ring = (xx, yy, rx, ry, color, stroke) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5 * S;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.ellipse((xx - 20) * S, (yy - 54) * S, rx * S, ry * S, 0, 0, TAU);
      ctx.stroke();
      ctx.restore();
    };
    const dot = (xx, yy, rr, color) => circle(ctx, (xx - 20) * S, (yy - 54) * S, rr * S, color);
    chibiAccessory(px, cfg, awakened, ring);
    chibiWeapon(px, cfg, awakened, dot);
    // destello divino
    if (awakened) {
      for (let i = 0; i < 6; i++) {
        const a = i * 1.7 + t;
        ctx.globalAlpha = 0.7;
        dot(20 + Math.cos(a) * 22, 34 + Math.sin(a) * 14, 1.5, i % 2 ? '#ffcf5c' : '#ff8b4a');
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  /* ---------- enemigos ---------- */
  function drawEnemy(ctx, type, x, y, scale, t, facing, opts) {
    opts = opts || {};
    const cfg = ENEMY_ART[type] || ENEMY_ART.crab;
    const bob = Math.sin(t * 2.4 + (opts.phase || 0)) * 1.1;
    const S = 4;
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#04070e';
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 26 * scale, 6 * scale, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.translate(x, y + bob * scale);
    ctx.scale(facing * scale, scale);
    const px = (xx, yy, ww, hh, c) => { ctx.fillStyle = c; ctx.fillRect((xx - 24) * S, (yy - 54) * S, ww * S, hh * S); };
    const P = (pts, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      pts.forEach(([xx, yy], i) => {
        const ax = (xx - 24) * S, ay = (yy - 54) * S;
        if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
      });
      ctx.closePath(); ctx.fill();
    };
    const E = (xx, yy, r) => {
      glow(ctx, (xx - 24) * S, (yy - 54) * S, r * 2.2 * S, cfg.eye, 0.7);
      circle(ctx, (xx - 24) * S, (yy - 54) * S, r * S, cfg.eye);
      circle(ctx, (xx - 24) * S, (yy - 54) * S, r * 0.45 * S, '#ffffff');
    };
    const c1 = cfg.color, c2 = cfg.color2;

    switch (cfg.type) {
      case 'crab':
        px(13, 30, 22, 13, c1); px(15, 28, 18, 4, c2); px(11, 33, 4, 8, c1); px(33, 33, 4, 8, c1);
        P([[11, 35], [2, 29], [4, 38], [11, 41]], c1); P([[37, 35], [46, 29], [44, 38], [37, 41]], c1);
        P([[2, 29], [0, 35], [4, 34]], c2); P([[46, 29], [48, 35], [44, 34]], c2);
        px(15, 42, 3, 10, c1); px(21, 42, 3, 10, c1); px(28, 42, 3, 10, c1); px(33, 42, 3, 10, c1);
        px(18, 24, 2, 6, c1); px(29, 24, 2, 6, c1); E(19, 23, 2.2); E(30, 23, 2.2);
        P([[17, 28], [15, 21], [19, 25]], c2); P([[31, 28], [33, 21], [29, 25]], c2);
        px(18, 33, 12, 3, '#ff9b6b'); px(21, 36, 6, 2, '#ffd1a8');
        break;
      case 'wolf':
        px(11, 29, 22, 13, c1); px(12, 27, 19, 4, c2);
        px(14, 40, 3, 12, c1); px(20, 40, 3, 12, c1); px(28, 40, 3, 12, c1); px(33, 40, 3, 12, c1);
        px(30, 20, 13, 12, c1); px(32, 18, 9, 4, c2); P([[31, 20], [30, 10], [35, 19]], c1); P([[41, 20], [43, 11], [38, 19]], c1);
        px(41, 26, 5, 4, c2); px(40, 30, 6, 2, c1); px(41, 31, 2, 2, '#ffffff');
        E(35, 24, 1.8); E(42, 24, 1.8);
        P([[11, 31], [2, 24], [5, 32], [1, 36], [10, 38]], c1); px(6, 34, 4, 2, c2);
        px(15, 33, 3, 4, c2); px(22, 33, 3, 4, c2); px(29, 33, 3, 4, c2);
        break;
      case 'tiki':
        px(15, 22, 18, 28, c1); px(12, 27, 3, 14, c1); px(33, 27, 3, 14, c1);
        px(13, 20, 22, 15, c1); px(15, 22, 18, 11, c2); px(17, 24, 14, 6, '#3d3528');
        px(19, 25, 3, 3, cfg.eye); px(27, 25, 3, 3, cfg.eye); px(21, 30, 6, 2, '#3d3528');
        P([[17, 20], [15, 12], [21, 18]], c2); P([[31, 20], [33, 12], [27, 18]], c2);
        px(12, 42, 5, 11, c1); px(31, 42, 5, 11, c1);
        px(18, 34, 12, 3, c2); px(20, 38, 8, 2, '#3d3528');
        glow(ctx, 0, (18 - 54) * S, 12 * S, cfg.eye, 0.5);
        break;
      case 'armor':
        px(16, 24, 16, 18, c1); px(13, 27, 4, 10, c2); px(31, 27, 4, 10, c2);
        px(18, 15, 12, 10, c2); px(20, 18, 8, 3, '#202634'); px(21, 19, 2, 1, cfg.eye); px(26, 19, 2, 1, cfg.eye);
        P([[18, 16], [15, 9], [21, 14]], c2); P([[30, 16], [33, 9], [27, 14]], c2);
        px(17, 42, 4, 10, c1); px(27, 42, 4, 10, c1);
        px(33, 22, 2, 24, '#d9e2ec'); px(32, 44, 4, 3, '#c9a45e');
        P([[15, 23], [8, 18], [11, 33], [17, 35]], c1); P([[33, 23], [40, 18], [37, 33], [31, 35]], c1);
        E(21, 19, 1.5); E(26, 19, 1.5);
        break;
      case 'ghost':
        P([[14, 20], [12, 34], [14, 46], [18, 42], [22, 48], [26, 42], [31, 48], [34, 40], [34, 24], [30, 16], [18, 16]], c1);
        px(15, 19, 18, 5, c2); px(17, 24, 14, 4, '#3b5b73');
        E(20, 27, 2); E(28, 27, 2);
        px(22, 34, 4, 2, '#3b5b73');
        P([[14, 28], [6, 24], [8, 34], [15, 36]], c1); P([[34, 28], [42, 24], [40, 34], [33, 36]], c1);
        px(36, 12, 4, 9, '#f4e3b2'); glow(ctx, (38 - 24) * S, (10 - 54) * S, 10 * S, '#ffcf69', 0.5);
        dot(ctx, (38 - 24) * S, (10 - 54) * S, 2.6 * S, '#ffcf69');
        break;
      case 'butler':
        px(17, 22, 14, 28, c1); px(15, 24, 3, 12, c2); px(30, 24, 3, 12, c2);
        px(16, 12, 16, 11, c1); px(18, 14, 12, 5, '#17131f');
        px(18, 17, 3, 1, cfg.eye); px(27, 17, 3, 1, cfg.eye);
        px(17, 8, 14, 4, '#17131f'); px(21, 2, 6, 7, '#17131f'); px(18, 8, 12, 2, '#3b2b47');
        px(18, 50, 4, 3, '#0b0c12'); px(26, 50, 4, 3, '#0b0c12');
        P([[14, 24], [6, 30], [8, 40], [15, 38]], c1); P([[34, 24], [42, 30], [40, 40], [33, 38]], c1);
        px(40, 35, 7, 2, '#d9c9a5'); px(41, 32, 5, 3, '#7d4d7f');
        E(19, 18, 1.4); E(28, 18, 1.4);
        break;
      case 'sentinel':
        px(16, 22, 16, 22, c1); px(18, 14, 12, 11, c2); px(19, 17, 10, 3, '#3b3322');
        E(21, 18, 1.5); E(26, 18, 1.5);
        P([[16, 24], [5, 12], [9, 28], [2, 34], [14, 36]], c2); P([[32, 24], [43, 12], [39, 28], [46, 34], [34, 36]], c2);
        px(17, 44, 5, 9, c1); px(26, 44, 5, 9, c1);
        px(36, 12, 2, 38, '#ffe29a'); P([[37, 4], [33, 13], [37, 17], [41, 13]], '#fff3b0');
        px(17, 32, 14, 3, '#ffe29a'); px(20, 38, 8, 2, '#b88b32');
        break;
      case 'chimera':
        px(10, 30, 24, 13, c1); px(12, 42, 3, 10, c1); px(19, 42, 3, 10, c1); px(28, 42, 3, 10, c1); px(34, 42, 3, 10, c1);
        px(30, 20, 13, 12, c1); px(32, 17, 9, 4, c2); P([[31, 20], [30, 10], [35, 19]], c1); P([[41, 20], [43, 11], [38, 19]], c1);
        E(35, 24, 1.8); E(42, 24, 1.8); px(41, 30, 5, 2, '#ffffff');
        P([[10, 32], [1, 24], [4, 34], [0, 38], [9, 40]], c1);
        P([[14, 28], [9, 17], [19, 25]], c2); E(13, 24, 1.3);
        P([[24, 27], [26, 17], [30, 25]], c2); E(27, 22, 1.3);
        px(15, 34, 3, 4, c2); px(23, 34, 3, 4, c2); px(31, 34, 3, 4, c2);
        break;
      case 'seraph':
        px(17, 22, 14, 24, c1); px(18, 14, 12, 11, c2); px(20, 17, 8, 3, '#241b31');
        E(22, 18, 1.5); E(27, 18, 1.5);
        P([[17, 24], [3, 10], [8, 26], [0, 31], [13, 35]], c1); P([[31, 24], [45, 10], [40, 26], [48, 31], [35, 35]], c1);
        P([[17, 24], [7, 16], [12, 28], [5, 33], [16, 34]], c2); P([[31, 24], [41, 16], [36, 28], [43, 33], [32, 34]], c2);
        px(17, 44, 5, 9, c1); px(26, 44, 5, 9, c1);
        px(35, 14, 2, 34, '#e0c7ff'); P([[36, 6], [32, 15], [36, 19], [40, 15]], '#fff3c4');
        break;
      case 'drone':
        px(17, 20, 14, 14, c1); px(19, 18, 10, 4, c2); px(15, 24, 18, 3, '#2a3346');
        E(24, 26, 3); px(21, 30, 6, 2, '#1a2231');
        px(8, 18, 6, 2, c2); px(34, 18, 6, 2, c2); px(10, 15, 2, 4, c1); px(36, 15, 2, 4, c1);
        ctx.save(); ctx.strokeStyle = c2 + '99'; ctx.lineWidth = 1.5 * S; ctx.beginPath(); ctx.ellipse(0, (16 - 54) * S, 16 * S, 4 * S, 0, 0, TAU); ctx.stroke(); ctx.restore();
        px(23, 34, 2, 8, c2); P([[24, 42], [21, 48], [27, 48]], c1);
        break;
      case 'hound':
        px(10, 30, 24, 12, c1); px(12, 27, 20, 4, c2);
        px(14, 40, 3, 11, c1); px(21, 40, 3, 11, c1); px(28, 40, 3, 11, c1); px(34, 40, 3, 11, c1);
        px(30, 22, 13, 11, c1); px(33, 20, 8, 4, c2); P([[31, 22], [29, 13], [36, 21]], c1); P([[42, 22], [44, 14], [39, 21]], c1);
        E(35, 26, 1.7); E(42, 26, 1.7); px(41, 31, 5, 2, '#ffffff');
        px(16, 32, 6, 2, c2); px(25, 32, 6, 2, c2); px(13, 34, 3, 2, '#ff6bc7');
        P([[10, 32], [2, 26], [5, 34], [1, 38], [10, 40]], c1);
        break;
      case 'mech':
        px(13, 20, 22, 25, c1); px(10, 24, 4, 16, c2); px(34, 24, 4, 16, c2);
        px(16, 12, 16, 11, c2); px(18, 15, 12, 3, '#1b2130'); E(21, 16, 1.5); E(28, 16, 1.5);
        px(16, 45, 6, 8, c1); px(26, 45, 6, 8, c1);
        px(18, 28, 12, 9, '#1a2130'); glow(ctx, 0, (32 - 54) * S, 14 * S, cfg.eye, 0.7); circle(ctx, 0, (32 - 54) * S, 4 * S, cfg.eye);
        px(36, 22, 7, 5, c2); px(38, 22, 4, 12, c2); px(39, 33, 2, 2, cfg.eye);
        px(11, 36, 5, 3, '#8a9bb5'); px(32, 36, 5, 3, '#8a9bb5');
        break;
      case 'demon':
        px(16, 22, 16, 25, c1); px(18, 14, 12, 10, c2); px(19, 17, 10, 3, '#2d1118');
        E(22, 18, 1.6); E(27, 18, 1.6);
        P([[17, 16], [12, 5], [22, 13]], '#2d1118'); P([[31, 16], [36, 5], [26, 13]], '#2d1118');
        px(15, 24, 4, 14, c1); px(29, 24, 4, 14, c1); P([[15, 38], [11, 44], [18, 42]], c2); P([[33, 38], [37, 44], [30, 42]], c2);
        px(17, 45, 5, 8, c1); px(26, 45, 5, 8, c1);
        P([[20, 27], [24, 30], [28, 27]], '#2d1118'); px(22, 30, 4, 2, '#ffcf69');
        px(18, 34, 12, 2, '#ff6b4a');
        break;
      case 'gargoyle':
        px(15, 26, 18, 18, c1); px(17, 18, 14, 10, c2); px(19, 21, 10, 3, '#2c1a1c');
        E(21, 22, 1.5); E(27, 22, 1.5);
        P([[16, 20], [12, 10], [22, 17]], c1); P([[32, 20], [36, 10], [26, 17]], c1);
        P([[15, 27], [2, 18], [6, 33], [0, 38], [13, 40]], c1); P([[33, 27], [46, 18], [42, 33], [48, 38], [35, 40]], c2);
        px(14, 44, 5, 9, c1); px(29, 44, 5, 9, c1);
        px(19, 34, 10, 2, '#8a5a5a'); px(21, 37, 6, 2, '#3a2022');
        break;
      case 'abyss':
        ctx.save();
        ctx.globalAlpha = 0.5;
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05 + t * 0.2;
          ctx.strokeStyle = c2;
          ctx.lineWidth = 3 * S;
          ctx.beginPath();
          ctx.moveTo(0, (34 - 54) * S);
          ctx.quadraticCurveTo(Math.cos(a) * 20 * S, (34 + Math.sin(a) * 12 - 54) * S, Math.cos(a) * 28 * S, (50 + Math.sin(a) * 8 - 54) * S);
          ctx.stroke();
        }
        ctx.restore();
        circle(ctx, 0, (32 - 54) * S, 16 * S, c1);
        circle(ctx, 0, (32 - 54) * S, 12 * S, '#1a1026');
        glow(ctx, 0, (32 - 54) * S, 20 * S, cfg.eye, 0.7);
        circle(ctx, 0, (32 - 54) * S, 7 * S, cfg.eye);
        circle(ctx, 0, (32 - 54) * S, 3 * S, '#1a1026');
        circle(ctx, -4 * S, (27 - 54) * S, 1.5 * S, '#ffffff');
        break;
      case 'wisp':
        glow(ctx, 0, (28 - 54) * S, 18 * S, c2, 0.6);
        P([[24, 12], [16, 28], [20, 40], [24, 46], [28, 40], [32, 28]], c1);
        P([[24, 20], [20, 32], [24, 38], [28, 32]], c2);
        E(24, 30, 2);
        break;
      case 'mushroom':
        px(18, 30, 12, 18, c1); px(14, 18, 20, 13, c2); px(12, 22, 24, 5, c1);
        px(17, 20, 4, 4, '#e8d8ff'); px(25, 19, 5, 5, '#e8d8ff'); px(22, 24, 3, 3, '#e8d8ff');
        E(21, 35, 1.4); E(27, 35, 1.4); px(22, 39, 4, 1, '#3d2a4d');
        px(15, 46, 5, 7, c1); px(28, 46, 5, 7, c1);
        break;
      case 'treant':
        px(18, 20, 12, 30, c1); px(12, 24, 6, 18, c1); px(30, 24, 6, 18, c1);
        px(16, 12, 16, 12, c1); px(18, 15, 12, 5, '#2f241d');
        E(21, 17, 1.4); E(27, 17, 1.4); px(22, 22, 4, 1, '#2f241d');
        P([[16, 14], [8, 4], [20, 10]], c2); P([[32, 14], [40, 4], [28, 10]], c2);
        P([[20, 12], [24, 2], [28, 12]], c2); px(14, 36, 3, 3, c2); px(31, 32, 3, 3, c2);
        px(17, 50, 5, 4, c1); px(26, 50, 5, 4, c1);
        break;
      case 'shark':
        P([[8, 30], [30, 22], [44, 32], [34, 40], [14, 42]], c1);
        P([[30, 24], [22, 14], [20, 30]], c2); P([[40, 34], [46, 42], [34, 38]], c2);
        px(12, 28, 3, 12, c1); px(18, 27, 3, 13, c1); px(26, 27, 3, 13, c1);
        px(30, 32, 10, 5, '#e8f8ff'); px(33, 33, 2, 2, '#ffffff'); px(38, 33, 2, 2, '#ffffff');
        E(36, 30, 1.5); px(14, 38, 10, 2, c2);
        break;
      case 'diosSamil': {
        // Jefe del evento: Samil en su forma demoníaca roja, con alas animadas.
        const flap = Math.sin(t * 3.4) * 3.2;
        const ember = 0.65 + 0.35 * Math.sin(t * 4.2);
        glow(ctx, 0, (30 - 54) * S, 30 * S, '#ff3b30', 0.55 * ember);
        // alas superiores e inferiores
        P([[18, 25], [7, 15 + flap * .4], [10, 9 + flap], [4, 8 + flap], [7, 17], [1, 19 + flap * .5], [6, 25], [0, 30], [10, 31], [15, 36]], '#ff4a3d');
        P([[30, 25], [41, 15 + flap * .4], [38, 9 + flap], [44, 8 + flap], [41, 17], [47, 19 + flap * .5], [42, 25], [48, 30], [38, 31], [33, 36]], '#ff4a3d');
        P([[18, 27], [11, 21 + flap * .4], [7, 25], [9, 31], [4, 35], [12, 36], [16, 41], [20, 35]], '#b3172b');
        P([[30, 27], [37, 21 + flap * .4], [41, 25], [39, 31], [44, 35], [36, 36], [32, 41], [28, 35]], '#b3172b');
        P([[15, 14], [9, 9 + flap], [14, 20]], '#ffb199');
        P([[33, 14], [39, 9 + flap], [34, 20]], '#ffb199');
        // cuerpo y armadura carmesí
        px(17, 24, 14, 24, c1);
        px(19, 15, 10, 12, '#f2c6a2');
        px(19, 14, 10, 3, '#ffe9c4');
        px(21, 11, 2, 5, '#fff1c9'); px(26, 11, 2, 5, '#fff1c9');
        px(16, 8, 2, 6, '#ff4a3d'); px(30, 8, 2, 6, '#ff4a3d');
        // cuernos
        P([[19, 15], [15, 4], [22, 13]], '#2a0810');
        P([[29, 15], [33, 4], [26, 13]], '#2a0810');
        // ojos llameantes
        E(22, 19, 1.6); E(27, 19, 1.6);
        px(21, 17, 8, 2, '#2d1118');
        // armadura y núcleo rojo
        px(20, 26, 8, 9, '#c42030'); px(22, 27, 4, 5, '#ff3b30'); px(23, 28, 2, 2, '#ffe0b0');
        px(16, 30, 3, 10, '#ff6a55'); px(29, 30, 3, 10, '#ff6a55');
        px(17, 40, 14, 2, '#4d0a17'); px(18, 34, 12, 2, '#ffb347');
        // piernas y botas
        px(17, 46, 5, 9, '#4d0a17'); px(26, 46, 5, 9, '#4d0a17');
        px(15, 52, 7, 3, '#7a1120'); px(26, 52, 7, 3, '#7a1120');
        // lanza infernal
        px(35, 14, 2, 38, '#ff5a3c');
        P([[36, 2], [40, 11], [36, 17], [32, 11]], '#ff3b30');
        P([[36, 5], [38, 11], [36, 15], [34, 11]], '#ffe0b0');
        // ascuas
        for (let i = 0; i < 6; i++) {
          const a = t * 1.7 + i * 1.05;
          const ex = 24 + Math.cos(a) * (15 + (i % 2) * 4);
          const ey = 34 + Math.sin(a * 1.4) * 16;
          circle(ctx, (ex - 24) * S, (ey - 54) * S, (1.2 + (i % 2) * 0.5) * S, i % 2 ? '#ffcf69' : '#ff3b30');
        }
        break;
      }
      default:
        px(16, 24, 16, 24, c1); E(21, 30, 2); E(27, 30, 2);
    }
    if (opts.boss) {
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = cfg.eye;
      ctx.lineWidth = 1.5 * S;
      ctx.beginPath();
      ctx.ellipse(0, (38 - 54) * S, 22 * S, 8 * S, 0, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function dot(ctx, x, y, r, c) { circle(ctx, x, y, r, c); }

  function paintEnemy(canvas, type, opts) {
    if (!canvas) return;
    const w = Math.max(1, (opts && opts.width) || 180);
    const h = Math.max(1, (opts && opts.height) || 180);
    const ctx = fitCanvas(canvas, w, h);
    if (!ctx) return;
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, '#1b2338');
    g.addColorStop(1, '#0a0e18');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    drawEnemy(ctx, type, w / 2, h * 0.9, Math.min(w, h) / 150, 0, 1, opts || {});
  }

  /* ---------- escenarios animados ---------- */
  function vgrad(ctx, x, y, w, h, stops) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  function cloud(ctx, x, y, s, alpha, color) {
    ctx.save();
    ctx.globalAlpha = alpha == null ? 0.7 : alpha;
    ctx.fillStyle = color || '#fff3e2';
    ctx.beginPath();
    ctx.ellipse(x, y, 52 * s, 17 * s, 0, 0, TAU);
    ctx.ellipse(x - 30 * s, y + 4 * s, 34 * s, 13 * s, 0, 0, TAU);
    ctx.ellipse(x + 34 * s, y + 3 * s, 38 * s, 14 * s, 0, 0, TAU);
    ctx.ellipse(x + 8 * s, y - 11 * s, 28 * s, 15 * s, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function stars(ctx, w, h, t, count, color) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const x = rand(i + 7) * w;
      const y = rand(i + 44) * h * 0.62;
      const a = 0.25 + 0.55 * Math.abs(Math.sin(t * (0.6 + rand(i) * 1.4) + i));
      ctx.globalAlpha = a;
      ctx.fillStyle = color || '#fff4d8';
      const r = 1 + rand(i + 2) * 1.8;
      ctx.fillRect(x, y, r, r);
    }
    ctx.restore();
  }

  function motes(ctx, w, h, t, color, count, speed) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const baseX = rand(i + 5) * w;
      const baseY = rand(i + 19) * h;
      const x = (baseX + Math.sin(t * 0.45 + i * 1.7) * 26 + t * (speed || 8)) % (w + 40);
      const y = (baseY + Math.cos(t * 0.6 + i) * 18 - t * (speed || 8) * 0.35 + h * 4) % (h + 30);
      ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 1.2 + i * 2.1));
      glow(ctx, x, y, 9 + (i % 4) * 3, color, 0.5);
      circle(ctx, x, y, 1.2 + (i % 3) * 0.5, color);
    }
    ctx.restore();
  }

  function palm(ctx, x, y, s, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(t * 0.8 + x * 0.01) * 0.018);
    ctx.fillStyle = '#3a2b2d';
    ctx.beginPath();
    ctx.moveTo(-5 * s, 0);
    ctx.quadraticCurveTo(-14 * s, -65 * s, -2 * s, -130 * s);
    ctx.lineTo(7 * s, -128 * s);
    ctx.quadraticCurveTo(-2 * s, -62 * s, 6 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5b4037';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect((-4 - i * 0.6) * s, (-12 - i * 21) * s, 10 * s, 2.4 * s);
    }
    for (let i = 0; i < 7; i++) {
      const a = -2.85 + i * 0.8 + Math.sin(t * 1.1 + i) * 0.06;
      const fx = Math.cos(a), fy = Math.sin(a);
      ctx.strokeStyle = i % 2 ? '#1e6b56' : '#2b8a67';
      ctx.lineWidth = 7 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(2 * s, -128 * s);
      ctx.quadraticCurveTo((2 + fx * 38) * s, (-134 + fy * 30) * s, (2 + fx * 74) * s, (-120 + fy * 54) * s);
      ctx.stroke();
    }
    ctx.fillStyle = '#d8a24a';
    for (let i = 0; i < 3; i++) circle(ctx, (-6 + i * 6) * s, -122 * s, 4 * s, '#d8a24a');
    ctx.restore();
  }

  function littleHouse(ctx, x, y, s, night) {
    ctx.save();
    ctx.translate(x, y);
    // paredes
    ctx.fillStyle = '#e8c59a';
    ctx.fillRect(-42 * s, -42 * s, 84 * s, 42 * s);
    ctx.fillStyle = '#c69a6f';
    ctx.fillRect(-42 * s, -42 * s, 10 * s, 42 * s);
    for (let i = 0; i < 6; i++) ctx.fillRect((-38 + i * 14) * s, -40 * s, 1.5 * s, 38 * s);
    // techo
    ctx.fillStyle = '#a64c3c';
    ctx.beginPath();
    ctx.moveTo(-54 * s, -40 * s);
    ctx.lineTo(-36 * s, -74 * s);
    ctx.lineTo(36 * s, -74 * s);
    ctx.lineTo(54 * s, -40 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7b3029';
    ctx.fillRect(-37 * s, -74 * s, 74 * s, 5 * s);
    for (let i = 0; i < 5; i++) ctx.fillRect((-34 + i * 16) * s, -69 * s, 1.5 * s, 29 * s);
    // puerta
    ctx.fillStyle = '#5b3529';
    ctx.fillRect(-10 * s, -30 * s, 20 * s, 30 * s);
    ctx.fillStyle = '#d6a04b';
    circle(ctx, 5 * s, -15 * s, 1.8 * s, '#d6a04b');
    // ventanas
    ctx.fillStyle = night ? '#ffd36a' : '#8fd8e8';
    ctx.fillRect(-33 * s, -28 * s, 15 * s, 14 * s);
    ctx.fillRect(18 * s, -28 * s, 15 * s, 14 * s);
    ctx.fillStyle = '#5b3529';
    ctx.fillRect(-26 * s, -28 * s, 1.6 * s, 14 * s); ctx.fillRect(-33 * s, -21 * s, 15 * s, 1.6 * s);
    ctx.fillRect(25 * s, -28 * s, 1.6 * s, 14 * s); ctx.fillRect(18 * s, -21 * s, 15 * s, 1.6 * s);
    // chimenea
    ctx.fillStyle = '#7b5a4b';
    ctx.fillRect(22 * s, -86 * s, 10 * s, 28 * s);
    ctx.fillStyle = '#60443a';
    ctx.fillRect(20 * s, -88 * s, 14 * s, 4 * s);
    ctx.restore();
  }

  function treeGlow(ctx, x, y, s, t, col, col2, seed) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#2b2533';
    ctx.beginPath();
    ctx.moveTo(-8 * s, 0);
    ctx.lineTo(-4 * s, -74 * s);
    ctx.lineTo(5 * s, -74 * s);
    ctx.lineTo(9 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#40334b';
    ctx.fillRect(-3 * s, -50 * s, 8 * s, 50 * s);
    for (let i = 0; i < 4; i++) {
      const a = -1.2 + i * 0.8;
      ctx.strokeStyle = '#3a2e45';
      ctx.lineWidth = 5 * s;
      ctx.beginPath();
      ctx.moveTo(0, -58 * s);
      ctx.lineTo(Math.cos(a) * 34 * s, (-74 + Math.sin(a) * 18) * s);
      ctx.stroke();
    }
    const pal = [col, col2];
    for (let i = 0; i < 9; i++) {
      const a = i * 2.1 + seed;
      const r = 28 + (i % 3) * 9;
      const cx = Math.cos(a) * 34 * s + Math.sin(t * 0.7 + i + seed) * 3 * s;
      const cy = (-108 + Math.sin(a) * 20) * s;
      glow(ctx, cx, cy, r * 1.25 * s, pal[i % 2], 0.35);
      ctx.globalAlpha = 0.9;
      circle(ctx, cx, cy, r * 0.68 * s, i % 2 ? col : col2);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function pillar(ctx, x, y, w, h, c1, c2) {
    ctx.fillStyle = c1;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = c2;
    ctx.fillRect(x - w * 0.12, y, w * 1.24, w * 0.28);
    ctx.fillRect(x - w * 0.12, y + h - w * 0.28, w * 1.24, w * 0.28);
    ctx.fillStyle = c1;
    ctx.fillRect(x + w * 0.2, y + w * 0.28, w * 0.14, h - w * 0.56);
    ctx.fillStyle = c2 + '88';
    for (let i = 0; i < 4; i++) ctx.fillRect(x + w * 0.58, y + h * (0.2 + i * 0.17), w * 0.16, 3);
  }

  function drawIsland(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#152455'], [0.42, '#6a4a86'], [0.68, '#ff9b78'], [1, '#ffcf94']]);
    glow(ctx, w * 0.76, h * 0.28, w * 0.3, '#ffd08a', 0.55);
    circle(ctx, w * 0.76, h * 0.28, h * 0.105, '#ffe6ad');
    cloud(ctx, ((t * 7) % (w + 300)) - 150, h * 0.2, w / 1250, 0.42, '#ffd9c7');
    cloud(ctx, w - ((t * 5) % (w + 400)) + 100, h * 0.33, w / 1450, 0.32, '#ffe9dc');
    cloud(ctx, ((t * 4 + 300) % (w + 300)) - 100, h * 0.42, w / 1800, 0.28, '#ffd6be');
    // islas lejanas
    ctx.fillStyle = '#272b5e';
    ctx.beginPath();
    ctx.moveTo(w * 0.04, h * 0.55);
    ctx.quadraticCurveTo(w * 0.14, h * 0.44, w * 0.24, h * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#202953';
    ctx.beginPath();
    ctx.moveTo(w * 0.63, h * 0.55);
    ctx.quadraticCurveTo(w * 0.73, h * 0.46, w * 0.83, h * 0.55);
    ctx.closePath();
    ctx.fill();
    // mar
    vgrad(ctx, 0, h * 0.55, w, h * 0.28, [[0, '#294f89'], [0.45, '#1d5a8c'], [1, '#49a7ae']]);
    for (let i = 0; i < 10; i++) {
      const yy = h * (0.58 + i * 0.023);
      ctx.strokeStyle = i % 2 ? '#8fe3e0' : '#ffd3a1';
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = -40; x < w + 40; x += 34) {
        const yv = yy + Math.sin(x * 0.025 + t * (0.8 + i * 0.07) + i) * 4;
        if (x === -40) ctx.moveTo(x, yv); else ctx.lineTo(x, yv);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // reflejo del sol
    for (let i = 0; i < 9; i++) {
      const yy = h * (0.57 + i * 0.026);
      const ww = h * (0.1 + i * 0.018) * (0.7 + Math.abs(Math.sin(t * 1.3 + i)) * 0.5);
      ctx.globalAlpha = 0.22 - i * 0.018;
      ctx.fillStyle = '#ffe2a8';
      ctx.fillRect(w * 0.76 - ww / 2, yy, ww, 4);
    }
    ctx.globalAlpha = 1;
    // arena
    const sand = ctx.createLinearGradient(0, h * 0.78, 0, h);
    sand.addColorStop(0, '#e8c88f');
    sand.addColorStop(0.55, '#cfa66c');
    sand.addColorStop(1, '#8e6849');
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.84);
    ctx.quadraticCurveTo(w * 0.24, h * 0.76, w * 0.48, h * 0.83);
    ctx.quadraticCurveTo(w * 0.76, h * 0.88, w, h * 0.79);
    ctx.lineTo(w, h); ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    // hierba y rocas
    ctx.fillStyle = '#5a7b54';
    for (let i = 0; i < 22; i++) {
      const x = rand(i + 4) * w, y = h * (0.86 + rand(i + 13) * 0.1);
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + 8, y - 18); ctx.lineTo(x + 13, y); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#6f5a52';
    ctx.beginPath(); ctx.ellipse(w * 0.62, h * 0.88, 46, 20, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8c7668'; ctx.beginPath(); ctx.ellipse(w * 0.61, h * 0.86, 32, 12, 0, 0, TAU); ctx.fill();
    // palmeras y casa
    palm(ctx, w * 0.09, h * 0.88, Math.min(w, h) / 520, t);
    palm(ctx, w * 0.19, h * 0.92, Math.min(w, h) / 620, t + 1);
    littleHouse(ctx, w * 0.86, h * 0.83, Math.min(w, h) / 600, true);
    glow(ctx, w * 0.86, h * 0.76, 120, '#ffd06a', 0.22);
    for (let i = 0; i < 3; i++) {
      const bx = w * (0.3 + i * 0.08) + Math.sin(t * 0.7 + i) * 22;
      const by = h * (0.25 + i * 0.035) + Math.cos(t + i) * 8;
      ctx.strokeStyle = '#18213a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx - 9, by); ctx.quadraticCurveTo(bx - 4, by - 8, bx, by); ctx.quadraticCurveTo(bx + 4, by - 8, bx + 9, by); ctx.stroke();
    }
    motes(ctx, w, h, t, '#ffe1a6', 16, 5);
  }

  function drawHouse(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#2d2030'], [0.55, '#241b28'], [1, '#17131d']]);
    // pared de madera
    const wall = ctx.createLinearGradient(0, 0, 0, h * 0.74);
    wall.addColorStop(0, '#3d2a32'); wall.addColorStop(1, '#251c27');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, w, h * 0.74);
    ctx.strokeStyle = '#1c151e'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const x = w * (i / 8);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h * 0.74); ctx.stroke();
    }
    // vigas
    ctx.fillStyle = '#18121b'; ctx.fillRect(0, h * 0.07, w, 12); ctx.fillRect(0, h * 0.67, w, 16);
    ctx.fillRect(w * 0.35, 0, 14, h * 0.74); ctx.fillRect(w * 0.68, 0, 14, h * 0.74);
    // ventana
    const wx = w * 0.09, wy = h * 0.15, ww = w * 0.23, wh = h * 0.3;
    ctx.fillStyle = '#18121b'; ctx.fillRect(wx - 12, wy - 12, ww + 24, wh + 24);
    vgrad(ctx, wx, wy, ww, wh, [[0, '#121f4d'], [0.65, '#35447e'], [1, '#7665a0']]);
    glow(ctx, wx + ww * 0.72, wy + wh * 0.3, 70, '#fff0b0', 0.6);
    circle(ctx, wx + ww * 0.72, wy + wh * 0.3, 20, '#fff4c9');
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = '#fff4d8'; ctx.globalAlpha = 0.5 + Math.abs(Math.sin(t + i)) * 0.4;
      ctx.fillRect(wx + rand(i + 2) * ww, wy + rand(i + 9) * wh * 0.6, 2, 2);
    }
    ctx.globalAlpha = 1;
    // silueta de árboles y montaña
    ctx.fillStyle = '#1a2444';
    ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx + ww * 0.25, wy + wh * 0.66); ctx.lineTo(wx + ww * 0.5, wy + wh); ctx.fill();
    ctx.beginPath(); ctx.moveTo(wx + ww * 0.4, wy + wh); ctx.lineTo(wx + ww * 0.68, wy + wh * 0.74); ctx.lineTo(wx + ww, wy + wh); ctx.fill();
    ctx.fillStyle = '#18121b'; ctx.fillRect(wx + ww / 2 - 4, wy, 8, wh); ctx.fillRect(wx, wy + wh / 2 - 4, ww, 8);
    // cortinas
    ctx.fillStyle = '#7e3148';
    ctx.beginPath(); ctx.moveTo(wx - 10, wy - 10); ctx.lineTo(wx + 28, wy - 10); ctx.quadraticCurveTo(wx + 8, wy + 40, wx + 24, wy + wh + 6); ctx.lineTo(wx - 10, wy + wh + 6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(wx + ww + 10, wy - 10); ctx.lineTo(wx + ww - 28, wy - 10); ctx.quadraticCurveTo(wx + ww - 8, wy + 40, wx + ww - 24, wy + wh + 6); ctx.lineTo(wx + ww + 10, wy + wh + 6); ctx.fill();
    // estantería
    ctx.fillStyle = '#1c151e'; ctx.fillRect(w * 0.39, h * 0.22, w * 0.13, h * 0.43);
    for (let r = 0; r < 4; r++) {
      ctx.fillStyle = '#3b2a33'; ctx.fillRect(w * 0.39, h * (0.27 + r * 0.095), w * 0.13, 5);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = ['#a9504f', '#4d8f8f', '#c7a35b', '#7f5aa6', '#5876a6'][(i + r) % 5];
        ctx.fillRect(w * (0.4 + i * 0.018), h * (0.27 + r * 0.095) - 22 + (i % 2) * 4, 9, 22 - (i % 2) * 4);
      }
    }
    // chimenea
    const fx = w * 0.66, fy = h * 0.4, fw = w * 0.19, fh = h * 0.32;
    ctx.fillStyle = '#3d333c'; ctx.fillRect(fx - 14, fy - 18, fw + 28, 28);
    ctx.fillStyle = '#2a222b'; ctx.fillRect(fx, fy, fw, fh);
    ctx.fillStyle = '#141018'; ctx.beginPath(); ctx.roundRect(fx + 20, fy + 48, fw - 40, fh - 40, 22); ctx.fill();
    const flick = Math.sin(t * 8) * 0.08 + Math.sin(t * 13) * 0.04;
    glow(ctx, fx + fw / 2, fy + fh * 0.62, 170 + flick * 100, '#ff9b4a', 0.4);
    for (let i = 0; i < 5; i++) {
      const fxx = fx + fw * (0.3 + i * 0.1);
      const fhgt = h * (0.12 + i % 2 * 0.04) * (1 + flick * 2);
      ctx.fillStyle = i % 2 ? '#ffb347' : '#ff7a3d';
      ctx.beginPath();
      ctx.moveTo(fxx - 14, fy + fh - 54);
      ctx.quadraticCurveTo(fxx - 18, fy + fh - 54 - fhgt * 0.5, fxx + Math.sin(t * 6 + i) * 7, fy + fh - 54 - fhgt);
      ctx.quadraticCurveTo(fxx + 18, fy + fh - 54 - fhgt * 0.45, fxx + 14, fy + fh - 54);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.ellipse(fx + fw / 2, fy + fh - 42, 34, 22, 0, 0, TAU); ctx.fill();
    // mesa y silla
    ctx.fillStyle = '#2b1e25'; ctx.fillRect(w * 0.34, h * 0.69, w * 0.2, 12); ctx.fillRect(w * 0.36, h * 0.72, 10, h * 0.16); ctx.fillRect(w * 0.5, h * 0.72, 10, h * 0.16);
    ctx.fillStyle = '#d6c39a'; ctx.fillRect(w * 0.42, h * 0.655, 5, 26);
    glow(ctx, w * 0.425, h * 0.64, 30, '#ffd579', 0.5); circle(ctx, w * 0.425, h * 0.64, 6, '#ffd579');
    // suelo
    const floor = ctx.createLinearGradient(0, h * 0.74, 0, h);
    floor.addColorStop(0, '#39252b'); floor.addColorStop(1, '#17121b');
    ctx.fillStyle = floor; ctx.fillRect(0, h * 0.74, w, h * 0.26);
    for (let i = 0; i < 12; i++) { ctx.fillStyle = '#20161d'; ctx.fillRect(w * (i / 12), h * 0.74, 2, h * 0.26); }
    ctx.fillStyle = '#723548'; ctx.beginPath(); ctx.roundRect(w * 0.25, h * 0.86, w * 0.48, h * 0.1, 20); ctx.fill();
    ctx.fillStyle = '#d6a45b'; ctx.fillRect(w * 0.26, h * 0.87, w * 0.46, 3);
    // lámpara
    ctx.fillStyle = '#18121b'; ctx.fillRect(w * 0.54, 0, 3, h * 0.17);
    ctx.fillStyle = '#d6b06b'; ctx.beginPath(); ctx.moveTo(w * 0.505, h * 0.17); ctx.lineTo(w * 0.575, h * 0.17); ctx.lineTo(w * 0.56, h * 0.23); ctx.lineTo(w * 0.52, h * 0.23); ctx.closePath(); ctx.fill();
    glow(ctx, w * 0.54, h * 0.24, 180, '#ffd27a', 0.22);
    motes(ctx, w, h, t, '#ffd9a0', 18, 5);
  }

  function drawTemple(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#1b2a60'], [0.42, '#6b5c9c'], [0.72, '#f4a678'], [1, '#ffdf9f']]);
    glow(ctx, w * 0.5, h * 0.35, w * 0.42, '#ffe29a', 0.42);
    stars(ctx, w, h * 0.6, t, 26, '#fff5db');
    cloud(ctx, ((t * 8) % (w + 300)) - 150, h * 0.47, w / 1250, 0.35, '#ffe8d1');
    cloud(ctx, w - ((t * 6) % (w + 300)) + 80, h * 0.55, w / 1500, 0.28, '#ffd9c3');
    cloud(ctx, ((t * 4 + 200) % (w + 300)) - 120, h * 0.68, w / 1000, 0.42, '#ffe6cf');
    // montañas y islas flotantes
    ctx.fillStyle = '#31356c66';
    ctx.beginPath(); ctx.moveTo(w * 0.03, h * 0.74); ctx.quadraticCurveTo(w * 0.2, h * 0.55, w * 0.36, h * 0.74); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w * 0.62, h * 0.74); ctx.quadraticCurveTo(w * 0.82, h * 0.5, w, h * 0.74); ctx.fill();
    for (let i = 0; i < 3; i++) {
      const ix = w * (0.18 + i * 0.32), iy = h * (0.42 + Math.sin(t * 0.7 + i) * 0.01);
      ctx.fillStyle = '#5a4f8c';
      ctx.beginPath(); ctx.ellipse(ix, iy, 58, 15, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3f3a70';
      ctx.beginPath(); ctx.moveTo(ix - 42, iy + 9); ctx.lineTo(ix + 20, iy + 9); ctx.lineTo(ix - 10, iy + 55); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffdf9f';
      ctx.fillRect(ix - 8, iy - 30, 4, 30);
      glow(ctx, ix, iy - 32, 22, '#ffe29a', 0.7); circle(ctx, ix, iy - 32, 6, '#ffe9b5');
    }
    // rayos divinos
    ctx.save();
    ctx.globalAlpha = 0.12;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = '#fff0bd';
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.1);
      ctx.lineTo(w * (0.3 + i * 0.1) + Math.sin(t * 0.4 + i) * 30, h);
      ctx.lineTo(w * (0.34 + i * 0.1) + Math.sin(t * 0.4 + i) * 30, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    // suelo de mármol
    const floor = ctx.createLinearGradient(0, h * 0.76, 0, h);
    floor.addColorStop(0, '#c9b9a8'); floor.addColorStop(1, '#6d6478');
    ctx.fillStyle = floor; ctx.fillRect(0, h * 0.79, w, h * 0.21);
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = i % 2 ? '#b7a79d55' : '#8a7c9144';
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.78);
      ctx.lineTo(w * (-0.2 + i * 0.2), h);
      ctx.lineTo(w * (-0.1 + i * 0.2), h);
      ctx.closePath(); ctx.fill();
    }
    // columnas y arcos
    const pw = w * 0.055;
    for (let i = 0; i < 4; i++) {
      const px = w * (0.02 + i * 0.07);
      pillar(ctx, px, h * 0.22, pw, h * 0.58, '#e0d1ba', '#b9a690');
      pillar(ctx, w - px - pw, h * 0.22, pw, h * 0.58, '#e0d1ba', '#b9a690');
    }
    ctx.strokeStyle = '#d8c6a9'; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.6, w * 0.22, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.strokeStyle = '#ffdf9f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.6, w * 0.22, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    // altar y portal
    ctx.fillStyle = '#9b8a7d'; ctx.beginPath(); ctx.roundRect(w * 0.42, h * 0.8, w * 0.16, 26, 8); ctx.fill();
    ctx.fillStyle = '#ffe8b0'; ctx.beginPath(); ctx.roundRect(w * 0.44, h * 0.785, w * 0.12, 18, 8); ctx.fill();
    glow(ctx, w * 0.5, h * 0.72, 100, '#ffdb7a', 0.5 + Math.sin(t * 2) * 0.1);
    ctx.save(); ctx.translate(w * 0.5, h * 0.67);
    ctx.rotate(t * 0.25);
    ctx.strokeStyle = '#ffe6a8'; ctx.lineWidth = 3; ctx.globalAlpha = 0.8;
    for (let i = 0; i < 3; i++) ctx.strokeRect(-30 + i * 12, -30 + i * 12, 60 - i * 24, 60 - i * 24);
    ctx.restore();
    // pétalos
    for (let i = 0; i < 16; i++) {
      const x = (rand(i + 3) * w + t * 14 + Math.sin(t + i) * 30) % (w + 30);
      const y = (rand(i + 11) * h + t * 26) % (h + 20);
      ctx.save(); ctx.translate(x, y); ctx.rotate(t + i);
      ctx.fillStyle = i % 2 ? '#ffe2b0' : '#ffb7c8'; ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    motes(ctx, w, h, t, '#ffe8ad', 18, 8);
  }

  function drawForest(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#071f28'], [0.55, '#0e3a3b'], [1, '#071a22']]);
    glow(ctx, w * 0.74, h * 0.2, w * 0.3, '#9ff5d8', 0.25);
    circle(ctx, w * 0.74, h * 0.2, h * 0.07, '#d6fff2');
    // bruma
    ctx.fillStyle = '#7de0d022'; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.64, w * 0.6, h * 0.14, 0, 0, TAU); ctx.fill();
    // árboles de fondo
    for (let i = 0; i < 8; i++) {
      const x = w * (0.03 + i * 0.14) + Math.sin(i * 2) * 30;
      ctx.fillStyle = '#0b2a2e';
      ctx.fillRect(x, h * 0.3, 22, h * 0.5);
      ctx.fillStyle = '#123d3d';
      circle(ctx, x + 10, h * 0.3, 70, '#123d3d');
      circle(ctx, x - 26, h * 0.37, 48, '#0f3536');
      circle(ctx, x + 52, h * 0.36, 52, '#0f3536');
    }
    // haces de luz
    ctx.save();
    for (let i = 0; i < 4; i++) {
      ctx.globalAlpha = 0.08 + 0.02 * Math.sin(t + i);
      ctx.fillStyle = '#a9ffe0';
      ctx.beginPath();
      ctx.moveTo(w * (0.28 + i * 0.11), 0);
      ctx.lineTo(w * (0.1 + i * 0.11), h);
      ctx.lineTo(w * (0.24 + i * 0.11), h);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // sendero
    const path = ctx.createLinearGradient(0, h * 0.72, 0, h);
    path.addColorStop(0, '#1c4240'); path.addColorStop(1, '#0b2226');
    ctx.fillStyle = path;
    ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.72); ctx.lineTo(w * 0.58, h * 0.72); ctx.lineTo(w * 0.9, h); ctx.lineTo(w * 0.08, h); ctx.closePath(); ctx.fill();
    // árboles neón en primer plano
    treeGlow(ctx, w * 0.17, h * 0.9, Math.min(w, h) / 620, t, '#2bc7a0', '#7cf5c8', 1.2);
    treeGlow(ctx, w * 0.84, h * 0.88, Math.min(w, h) / 670, t + 1.2, '#5c8cff', '#b49bff', 2.2);
    treeGlow(ctx, w * 0.72, h * 0.82, Math.min(w, h) / 900, t + 2, '#2bc7a0', '#b49bff', 3.2);
    // setas
    for (let i = 0; i < 9; i++) {
      const x = w * (0.12 + i * 0.1), y = h * (0.88 + (i % 3) * 0.025);
      const s = 0.7 + (i % 3) * 0.22;
      glow(ctx, x, y - 8, 22 * s, '#c77dff', 0.45);
      ctx.fillStyle = '#7cc7b0'; ctx.fillRect(x - 2, y - 6, 4, 10);
      ctx.fillStyle = '#c77dff'; ctx.beginPath(); ctx.ellipse(x, y - 8, 10 * s, 6 * s, 0, Math.PI, TAU); ctx.fill();
    }
    motes(ctx, w, h, t, '#9ff5d8', 22, 10);
  }

  function drawCity(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#080c24'], [0.55, '#151a44'], [0.82, '#3c2a64'], [1, '#1a1634']]);
    stars(ctx, w, h * 0.7, t, 34, '#fff1d0');
    glow(ctx, w * 0.78, h * 0.18, w * 0.17, '#ffd5f0', 0.35);
    circle(ctx, w * 0.78, h * 0.18, h * 0.075, '#ffe9f5');
    circle(ctx, w * 0.8, h * 0.17, h * 0.065, '#151a44');
    // skyline
    const cols = ['#0d1230', '#131a3f', '#19214d', '#101635'];
    for (let layer = 0; layer < 3; layer++) {
      const baseY = h * (0.66 + layer * 0.07);
      for (let i = 0; i < 11; i++) {
        const bw = w * (0.055 + rand(i + layer * 9) * 0.045);
        const bh = h * (0.17 + rand(i + layer * 13 + 2) * 0.26);
        const bx = w * (i * 0.1 - 0.03) + layer * 22;
        const c = cols[(i + layer) % 4];
        ctx.fillStyle = c;
        ctx.fillRect(bx, baseY - bh, bw, bh + h * 0.3);
        // antenas
        ctx.fillStyle = c; ctx.fillRect(bx + bw * 0.46, baseY - bh - 22, 3, 22);
        glow(ctx, bx + bw * 0.48, baseY - bh - 24, 16, '#ff64ae', 0.6 + Math.sin(t * 3 + i) * 0.2);
        // ventanas
        for (let yy = 0; yy < 9; yy++) {
          for (let xx = 0; xx < 4; xx++) {
            if (rand(i * 17 + yy * 7 + xx + layer * 11) > 0.45) {
              const on = Math.sin(t * (0.4 + rand(i + xx) * 0.8) + yy) > -0.6;
              ctx.fillStyle = on ? (rand(i + yy + xx) > 0.5 ? '#ffe08a' : '#7fe6ff') : '#1a2140';
              ctx.globalAlpha = on ? 0.85 : 0.5;
              ctx.fillRect(bx + bw * (0.16 + xx * 0.2), baseY - bh + 12 + yy * (bh * 0.1), bw * 0.1, 5);
            }
          }
        }
        ctx.globalAlpha = 1;
      }
    }
    // carteles neón
    const signs = [
      { x: w * 0.12, y: h * 0.32, c: '#ff5fa2', txt: 'NEÓN' },
      { x: w * 0.62, y: h * 0.25, c: '#65f0ff', txt: '24H' },
      { x: w * 0.88, y: h * 0.36, c: '#c08bff', txt: 'ECLIPSE' }
    ];
    signs.forEach((s, i) => {
      const flick = 0.7 + 0.3 * Math.sin(t * 4 + i * 2);
      ctx.save();
      ctx.globalAlpha = flick;
      ctx.shadowColor = s.c; ctx.shadowBlur = 22;
      ctx.strokeStyle = s.c; ctx.lineWidth = 2.5;
      ctx.strokeRect(s.x, s.y, 86, 30);
      ctx.fillStyle = s.c; ctx.font = '700 15px "Space Grotesk", sans-serif';
      ctx.fillText(s.txt, s.x + 12, s.y + 21);
      ctx.restore();
    });
    // calle mojada
    const street = ctx.createLinearGradient(0, h * 0.78, 0, h);
    street.addColorStop(0, '#171c3d'); street.addColorStop(1, '#080b1d');
    ctx.fillStyle = street; ctx.fillRect(0, h * 0.8, w, h * 0.2);
    ctx.fillStyle = '#1f2752'; ctx.fillRect(0, h * 0.83, w, 3);
    for (let i = 0; i < 10; i++) {
      const x = w * (i / 9);
      ctx.fillStyle = i % 2 ? '#ff5fa2' : '#65f0ff';
      ctx.globalAlpha = 0.12 + 0.06 * Math.sin(t * 2 + i);
      ctx.fillRect(x - 12, h * 0.85, 26, 60);
    }
    ctx.globalAlpha = 1;
    // lluvia
    ctx.save();
    ctx.strokeStyle = '#9fdcff'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 55; i++) {
      const x = (rand(i + 1) * w + t * 20) % (w + 50);
      const y = (rand(i + 31) * h + t * 520) % (h + 40);
      ctx.globalAlpha = 0.12 + rand(i + 5) * 0.2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 20); ctx.stroke();
    }
    ctx.restore();
    motes(ctx, w, h, t, '#7fe6ff', 12, 6);
  }

  function drawRuins(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#0b1439'], [0.52, '#283a78'], [0.8, '#7a6da6'], [1, '#d8b6a1']]);
    stars(ctx, w, h * 0.7, t, 44, '#fff6db');
    glow(ctx, w * 0.7, h * 0.22, w * 0.22, '#fff0bd', 0.4);
    circle(ctx, w * 0.7, h * 0.22, h * 0.075, '#fff0c7');
    cloud(ctx, ((t * 5) % (w + 300)) - 120, h * 0.42, w / 1200, 0.22, '#d7d4ff');
    cloud(ctx, w - ((t * 4) % (w + 300)) + 80, h * 0.5, w / 1500, 0.18, '#e9d8ff');
    // islas flotantes
    for (let i = 0; i < 4; i++) {
      const ix = w * (0.12 + i * 0.25), iy = h * (0.32 + Math.sin(t * 0.5 + i) * 0.016);
      ctx.fillStyle = '#4c4c86';
      ctx.beginPath(); ctx.ellipse(ix, iy, 68, 14, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#313463';
      ctx.beginPath(); ctx.moveTo(ix - 52, iy + 8); ctx.lineTo(ix + 30, iy + 8); ctx.lineTo(ix - 6, iy + 58); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd58a'; ctx.fillRect(ix - 10, iy - 42, 4, 42);
      glow(ctx, ix - 8, iy - 44, 26, '#ffe2a1', 0.65); circle(ctx, ix - 8, iy - 44, 7, '#fff0c1');
    }
    // arcos rotos
    const arc = (x, y, s, flip) => {
      ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
      ctx.strokeStyle = '#7e78a8'; ctx.lineWidth = 22 * s;
      ctx.beginPath(); ctx.arc(0, 0, 100 * s, Math.PI, Math.PI * 1.62); ctx.stroke();
      ctx.strokeStyle = '#5c5885'; ctx.lineWidth = 6 * s;
      ctx.beginPath(); ctx.arc(0, 0, 112 * s, Math.PI, Math.PI * 1.62); ctx.stroke();
      ctx.fillStyle = '#6b6796'; ctx.fillRect(-100 * s - 11 * s, 0, 22 * s, 180 * s);
      ctx.fillStyle = '#585580'; ctx.fillRect(-100 * s - 16 * s, 170 * s, 32 * s, 14 * s);
      ctx.restore();
    };
    arc(w * 0.08, h * 0.62, 0.9, false);
    arc(w * 0.92, h * 0.62, 0.9, true);
    // arco central partido
    ctx.strokeStyle = '#8d87b7'; ctx.lineWidth = 16;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.7, w * 0.17, Math.PI * 1.12, Math.PI * 1.48); ctx.stroke();
    ctx.strokeStyle = '#6e6b99'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.7, w * 0.185, Math.PI * 1.12, Math.PI * 1.48); ctx.stroke();
    // columnas
    pillar(ctx, w * 0.33, h * 0.33, w * 0.045, h * 0.47, '#8d88b6', '#6c6995');
    pillar(ctx, w * 0.63, h * 0.4, w * 0.045, h * 0.4, '#8d88b6', '#6c6995');
    // enredaderas
    ctx.strokeStyle = '#5da07f'; ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const x = w * (0.05 + rand(i + 3) * 0.9);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + 22, h * 0.16, x - 8, h * (0.25 + rand(i + 5) * 0.13)); ctx.stroke();
    }
    // suelo de piedra
    const fl = ctx.createLinearGradient(0, h * 0.78, 0, h);
    fl.addColorStop(0, '#76739d'); fl.addColorStop(1, '#302c52');
    ctx.fillStyle = fl;
    ctx.beginPath(); ctx.moveTo(0, h * 0.84); ctx.lineTo(w, h * 0.8); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 7; i++) {
      ctx.strokeStyle = '#4e4c72'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.8); ctx.lineTo(w * (-0.3 + i * 0.28), h); ctx.stroke();
    }
    // runas
    for (let i = 0; i < 6; i++) {
      const x = w * (0.15 + i * 0.14), y = h * (0.84 + Math.sin(t + i) * 0.005);
      glow(ctx, x, y, 26, '#8ff5ff', 0.3 + 0.1 * Math.sin(t * 2 + i));
      ctx.strokeStyle = '#a9fbff'; ctx.lineWidth = 2;
      ctx.save(); ctx.translate(x, y); ctx.rotate(i * 0.7 + t * 0.2); ctx.strokeRect(-7, -7, 14, 14); ctx.restore();
    }
    motes(ctx, w, h, t, '#b7f6ff', 16, 8);
  }

  function drawCave(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#120e1f'], [0.45, '#2b1827'], [0.78, '#5a2325'], [1, '#b44324']]);
    // roca de fondo
    ctx.fillStyle = '#1a1322';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.5);
    for (let i = 10; i >= 0; i--) {
      ctx.lineTo(w * (i / 10), h * (0.42 + Math.sin(i * 2.3) * 0.08 + rand(i + 3) * 0.08));
    }
    ctx.closePath(); ctx.fill();
    // estalactitas
    for (let i = 0; i < 14; i++) {
      const x = w * (i / 13) + rand(i) * 40;
      const hh = h * (0.08 + rand(i + 9) * 0.16);
      ctx.fillStyle = i % 2 ? '#241a30' : '#2e2038';
      ctx.beginPath(); ctx.moveTo(x - 24, 0); ctx.lineTo(x + 24, 0); ctx.lineTo(x + 4, hh); ctx.closePath(); ctx.fill();
    }
    // grietas de lava
    ctx.save();
    ctx.strokeStyle = '#ff8a3d'; ctx.lineWidth = 3; ctx.globalAlpha = 0.65;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      const x0 = w * (0.05 + i * 0.15), y0 = h * (0.3 + (i % 3) * 0.08);
      ctx.moveTo(x0, y0); ctx.lineTo(x0 + 20, y0 + 34); ctx.lineTo(x0 - 8, y0 + 62); ctx.lineTo(x0 + 18, y0 + 100);
      ctx.stroke();
    }
    ctx.restore();
    // río de lava
    const lava = ctx.createLinearGradient(0, h * 0.72, 0, h);
    lava.addColorStop(0, '#ff9a3d'); lava.addColorStop(0.5, '#e44b24'); lava.addColorStop(1, '#6b1f1f');
    ctx.fillStyle = lava;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.78);
    ctx.quadraticCurveTo(w * 0.25, h * 0.7, w * 0.5, h * 0.76);
    ctx.quadraticCurveTo(w * 0.76, h * 0.82, w, h * 0.72);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    glow(ctx, w * 0.5, h * 0.85, w * 0.5, '#ff8a3d', 0.32);
    for (let i = 0; i < 9; i++) {
      const x = (rand(i + 3) * w + Math.sin(t + i) * 30 + t * 12) % w;
      const y = h * (0.78 + rand(i + 8) * 0.16);
      ctx.fillStyle = '#ffdd8a'; ctx.globalAlpha = 0.4 + Math.abs(Math.sin(t * 2 + i)) * 0.5;
      ctx.beginPath(); ctx.ellipse(x, y, 12 + rand(i) * 20, 3 + rand(i + 2) * 4, 0, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // plataformas de piedra
    ctx.fillStyle = '#2f2534';
    ctx.beginPath(); ctx.moveTo(w * 0.06, h * 0.84); ctx.lineTo(w * 0.45, h * 0.8); ctx.lineTo(w * 0.5, h * 0.87); ctx.lineTo(w * 0.1, h * 0.92); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#443548';
    ctx.beginPath(); ctx.moveTo(w * 0.55, h * 0.8); ctx.lineTo(w * 0.95, h * 0.82); ctx.lineTo(w * 0.9, h * 0.9); ctx.lineTo(w * 0.52, h * 0.87); ctx.closePath(); ctx.fill();
    // cristales
    for (let i = 0; i < 7; i++) {
      const x = w * (0.08 + rand(i + 5) * 0.84), y = h * (0.52 + rand(i + 11) * 0.18);
      const s = 14 + rand(i + 2) * 26;
      ctx.fillStyle = i % 2 ? '#8c6bff' : '#ff6b8a';
      ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.55, y); ctx.lineTo(x, y + s * 0.35); ctx.lineTo(x - s * 0.55, y); ctx.closePath(); ctx.fill();
      glow(ctx, x, y, s * 1.5, i % 2 ? '#8c6bff' : '#ff6b8a', 0.28);
    }
    // ascuas
    for (let i = 0; i < 26; i++) {
      const x = (rand(i + 9) * w + Math.sin(t + i) * 30);
      const y = h - ((t * (35 + rand(i) * 40) + rand(i + 4) * h) % (h * 0.8));
      ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i));
      circle(ctx, x, y, 1.5 + rand(i) * 2.2, i % 3 ? '#ffb347' : '#ff6b4a');
    }
    ctx.globalAlpha = 1;
    motes(ctx, w, h, t, '#ffb36b', 10, 10);
  }

  function drawAbyss(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#090617'], [0.52, '#2a1239'], [0.8, '#6b1f45'], [1, '#15091f']]);
    stars(ctx, w, h * 0.6, t, 26, '#ffb8d9');
    // ojo gigante
    const ex = w * 0.5, ey = h * 0.3 + Math.sin(t * 0.6) * 8;
    glow(ctx, ex, ey, w * 0.36, '#b54d8f', 0.32);
    ctx.save();
    ctx.translate(ex, ey);
    ctx.fillStyle = '#160e25'; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.24, h * 0.17, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7b3a7f'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.235, h * 0.16, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#f2dfc0'; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.19, h * 0.125, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffcf69'; ctx.beginPath(); ctx.arc(Math.sin(t * 0.4) * 16, 2, h * 0.095, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a0d25'; ctx.beginPath(); ctx.arc(Math.sin(t * 0.4) * 16, 2, h * 0.05, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1a0718'; ctx.fillRect(-8 + Math.sin(t * 0.4) * 16, -h * 0.085, 16, h * 0.17);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-18 + Math.sin(t * 0.4) * 16, -h * 0.03, 6, 0, TAU); ctx.fill();
    ctx.restore();
    // tentáculos
    ctx.save();
    for (let i = 0; i < 7; i++) {
      const baseX = w * (0.05 + i * 0.15);
      ctx.strokeStyle = i % 2 ? '#3b1f4b' : '#4f2457';
      ctx.lineWidth = 34 - (i % 3) * 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(baseX, h);
      ctx.bezierCurveTo(
        baseX + Math.sin(t * 0.6 + i) * 80, h * 0.82,
        baseX + Math.cos(t * 0.5 + i * 1.7) * 130, h * 0.64,
        baseX + Math.sin(t * 0.7 + i * 2) * 70, h * (0.56 + (i % 3) * 0.04)
      );
      ctx.stroke();
      ctx.strokeStyle = '#b14b8f'; ctx.lineWidth = 5; ctx.globalAlpha = 0.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    // runas flotantes
    for (let i = 0; i < 12; i++) {
      const x = w * (rand(i + 2) * 0.9 + 0.05);
      const y = h * (0.2 + rand(i + 7) * 0.5) + Math.sin(t * 0.7 + i) * 12;
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.15 + i);
      ctx.strokeStyle = '#ffcf69'; ctx.lineWidth = 2; ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t + i);
      ctx.strokeRect(-9, -9, 18, 18);
      ctx.restore();
    }
    // plataforma
    ctx.fillStyle = '#1f1430';
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.92, w * 0.42, h * 0.12, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7d3d83'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.9, w * 0.36, h * 0.09, 0, 0, TAU); ctx.stroke();
    // ascuas moradas
    for (let i = 0; i < 28; i++) {
      const x = (rand(i + 3) * w + Math.sin(t + i) * 24);
      const y = h - ((t * (28 + rand(i) * 32) + rand(i + 8) * h) % (h * 0.85));
      ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 2 + i));
      glow(ctx, x, y, 10, '#ff8ac8', 0.5);
      circle(ctx, x, y, 1.3 + rand(i) * 1.8, i % 3 ? '#ffcf69' : '#ff8ac8');
    }
    ctx.globalAlpha = 1;
  }

  function drawSky(ctx, w, h, t) {
    vgrad(ctx, 0, 0, w, h, [[0, '#1c4a8a'], [0.42, '#5f95c9'], [0.72, '#ffc59a'], [1, '#fff090']]);
    glow(ctx, w * 0.7, h * 0.32, w * 0.28, '#fff3ba', 0.55);
    circle(ctx, w * 0.7, h * 0.32, h * 0.1, '#fff6d2');
    for (let i = 0; i < 8; i++) {
      const x = ((rand(i + 2) * w + t * (6 + i * 1.3)) % (w + 320)) - 160;
      const y = h * (0.24 + (i % 4) * 0.11);
      cloud(ctx, x, y, 1.2 + (i % 3) * 0.5, 0.5, i % 2 ? '#fff3e3' : '#ffe0d0');
    }
    // islas flotantes
    for (let i = 0; i < 4; i++) {
      const ix = w * (0.1 + i * 0.25), iy = h * (0.48 + Math.sin(t * 0.6 + i) * 0.018);
      ctx.fillStyle = '#5876a8';
      ctx.beginPath(); ctx.ellipse(ix, iy, 72, 16, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3f5b8c';
      ctx.beginPath(); ctx.moveTo(ix - 52, iy + 9); ctx.lineTo(ix + 30, iy + 9); ctx.lineTo(ix - 5, iy + 58); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8fc48d'; ctx.beginPath(); ctx.ellipse(ix, iy - 4, 66, 11, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = '#fff0c8'; ctx.fillRect(ix - 8, iy - 36, 4, 32);
      glow(ctx, ix - 6, iy - 38, 22, '#ffe8a8', 0.7); circle(ctx, ix - 6, iy - 38, 6, '#fff4c9');
    }
    // nubes bajas
    for (let i = 0; i < 5; i++) {
      cloud(ctx, ((i * 260 + t * 9) % (w + 300)) - 150, h * (0.72 + (i % 2) * 0.1), 2.1, 0.55, '#fff5e8');
    }
    for (let i = 0; i < 4; i++) {
      const bx = (w * 0.2 + i * 0.17 * w + t * 16) % (w + 60);
      const by = h * (0.24 + (i % 2) * 0.06) + Math.sin(t + i) * 8;
      ctx.strokeStyle = '#fff8ea'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx - 10, by); ctx.quadraticCurveTo(bx - 4, by - 8, bx, by); ctx.quadraticCurveTo(bx + 4, by - 8, bx + 10, by); ctx.stroke();
    }
    motes(ctx, w, h, t, '#fff4cf', 18, 8);
  }

  function drawShrine(ctx, w, h, t) {
    drawForest(ctx, w, h, t);
    // santuario / torii
    const sx = w * 0.5, sy = h * 0.72;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = '#a6344a';
    ctx.fillRect(sx - w * 0.12, sy - h * 0.32, w * 0.018, h * 0.46);
    ctx.fillRect(sx + w * 0.1, sy - h * 0.32, w * 0.018, h * 0.46);
    ctx.fillRect(sx - w * 0.16, sy - h * 0.35, w * 0.32, h * 0.035);
    ctx.fillStyle = '#d45262';
    ctx.fillRect(sx - w * 0.13, sy - h * 0.27, w * 0.26, h * 0.02);
    ctx.fillStyle = '#2b2136';
    ctx.beginPath(); ctx.ellipse(sx, sy + h * 0.05, w * 0.12, 16, 0, 0, TAU); ctx.fill();
    ctx.restore();
    glow(ctx, sx, sy - h * 0.08, 120, '#ffb86b', 0.24);
    motes(ctx, w, h, t, '#ffd6a1', 10, 7);
  }

  function drawScene(ctx, w, h, theme, t, opts) {
    t = t || 0;
    switch (theme) {
      case 'house': drawHouse(ctx, w, h, t); break;
      case 'temple': drawTemple(ctx, w, h, t); break;
      case 'forest': drawForest(ctx, w, h, t); break;
      case 'city': case 'rooftop': drawCity(ctx, w, h, t); break;
      case 'ruins': drawRuins(ctx, w, h, t); break;
      case 'cave': case 'lava': drawCave(ctx, w, h, t); break;
      case 'abyss': drawAbyss(ctx, w, h, t); break;
      case 'sky': drawSky(ctx, w, h, t); break;
      case 'shrine': drawShrine(ctx, w, h, t); break;
      case 'island':
      default: drawIsland(ctx, w, h, t);
    }
    if (opts && (opts.modifier === 'samil' || opts.modifier === 'samil-demon')) {
      const demon = opts.modifier === 'samil-demon';
      // rayos divinos dorados o llamas carmesí del Dios Samil
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 5; i++) {
        const x = w * (0.16 + i * 0.17) + Math.sin(t * 0.4 + i) * 28;
        ctx.globalAlpha = (demon ? 0.06 : 0.055) + 0.025 * Math.sin(t + i);
        ctx.fillStyle = demon ? '#ff5a48' : '#ffe8a8';
        ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(x - 60, h); ctx.lineTo(x + 40, h); ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 16; i++) {
        const x = (rand(i + 3) * w + t * (demon ? 26 : 18)) % w;
        const y = (rand(i + 8) * h - t * (demon ? 52 : 28) + h * 4) % h;
        glow(ctx, x, y, 18, demon ? '#ff3b30' : '#ffcf69', 0.4);
        circle(ctx, x, y, 2.2, demon ? '#ffcf9a' : '#fff1b8');
      }
      ctx.restore();
    }
  }

  function drawAdventure(canvas, theme, team, opts) {
    if (!canvas) return;
    opts = opts || {};
    const w = 1200;
    const cssW = canvas.clientWidth || 1200;
    const cssH = canvas.clientHeight || 460;
    const h = Math.max(380, Math.min(1700, Math.round(w * cssH / cssW)));
    const tall = h / w > 0.6;
    const ctx = fitCanvas(canvas, w, h);
    if (!ctx) return;
    const t = opts.time || 0;
    drawScene(ctx, w, h, theme, t, opts);
    const groundY = tall ? h * 0.62 : h * 0.88;
    // suelo
    const fl = ctx.createLinearGradient(0, groundY - h * 0.16, 0, h);
    fl.addColorStop(0, 'transparent'); fl.addColorStop(1, 'rgba(7,10,20,.78)');
    ctx.fillStyle = fl; ctx.fillRect(0, groundY - h * 0.16, w, h - groundY + h * 0.16);
    // equipo
    const scale = opts.teamScale || (tall ? 1 : 1.12);
    const aw = opts.awakenedMap || {};

    // PNJ móviles del evento. Son personajes visuales del mapa: no entran al
    // combate, no modifican el equipo y siguen usando el mismo motor chibi.
    const eventNpcIds = ['micael', 'uriel', 'gabriela', 'rafaela', 'cael', 'belzeth', 'lilith', 'asmodeo', 'mammon', 'onyx'];
    if (opts.eventNpcs !== false) {
      const npcCount = tall ? 5 : 8;
      for (let i = 0; i < npcCount; i++) {
        const id = eventNpcIds[i % eventNpcIds.length];
        const lane = tall ? 0.68 + i * 0.055 : 0.57 + i * 0.048;
        const bob = Math.sin(t * 0.9 + i * 1.17) * (tall ? 5 : 7);
        const patrol = Math.sin(t * 0.38 + i * 0.72) * (tall ? 13 : 19);
        const x = w * lane + patrol;
        const npcScale = scale * (tall ? 0.42 : 0.48);
        drawChibi(ctx, id, x, groundY - 18 + bob, npcScale, t, i % 2 ? -1 : 1, {
          phase: i * 1.1, aura: false, npc: true
        });
      }
    }

    const safeTeam = (team || []).slice(0, 4);
    safeTeam.forEach((id, i) => {
      const x = w * (tall ? 0.135 + i * 0.175 : 0.105 + i * 0.135);
      drawChibi(ctx, id, x, groundY, scale, t, 1, { phase: i * 0.9, aura: true, awakened: !!aw[id] });
    });
    if (opts.enemy) {
      drawEnemy(ctx, opts.enemy, w * (tall ? 0.9 : 0.83), groundY, tall ? 1.55 : 1.78, t, -1, { boss: true, phase: 0.4 });
    }
    // viñeta
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, h * 0.2, w * 0.5, h * 0.5, w * 0.68);
    vig.addColorStop(0, 'transparent'); vig.addColorStop(1, 'rgba(5,8,16,.42)');
    ctx.fillStyle = vig; ctx.fillRect(0, 0, w, h);
  }

  function paintScene(canvas, theme, opts) {
    if (!canvas) return;
    opts = opts || {};
    const w = Math.max(1, opts.width || 400), h = Math.max(1, opts.height || 230);
    const ctx = fitCanvas(canvas, w, h);
    if (!ctx) return;
    drawScene(ctx, w, h, theme, 0, opts);
  }

  window.NeonArt = {
    HERO_ART, ENEMY_ART, SCENE_LABELS,
    paintPortrait, paintThumb, paintEnemy, paintScene,
    drawScene, drawChibi, drawEnemy, drawAdventure, paintScene
  };
})();
