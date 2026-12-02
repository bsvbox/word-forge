// Word Forge: the theme word lists.
// Every word here is a common English word, 3 to 6 letters, written for this
// game. A round has one theme; only words from that theme's list score.
// The lists are the game's whole dictionary, so a word that is real English
// but not in the current theme's list does not score: the forge only takes
// words of the theme it is working.

export const THEMES = [
  {
    name: 'ANIMALS',
    blurb: 'Beasts, birds and bugs',
    words: [
      'CAT', 'DOG', 'FOX', 'OWL', 'BAT', 'RAT', 'PIG', 'COW', 'HEN', 'BEE',
      'ANT', 'EEL', 'APE', 'ELK', 'EMU', 'LION', 'BEAR', 'WOLF', 'TIGER',
      'HORSE', 'MOUSE', 'SNAKE', 'EAGLE', 'SHARK', 'WHALE', 'ZEBRA',
      'PANDA', 'KOALA', 'CAMEL', 'DUCK', 'GOOSE', 'FROG', 'TOAD', 'CRAB',
      'OTTER', 'BEAVER', 'BADGER', 'FERRET', 'PARROT', 'PIGEON', 'SPARROW',
      'ROBIN', 'CROW', 'HAWK', 'FALCON', 'SWAN', 'STORK', 'HERON', 'CRANE',
      'TURTLE', 'LIZARD', 'PYTHON', 'COBRA', 'SALMON', 'TROUT', 'TUNA',
      'RABBIT', 'MONKEY', 'DONKEY', 'TURKEY', 'OCTOPUS', 'PENGUIN',
      'GIRAFFE', 'LEOPARD', 'CHEETAH', 'JAGUAR', 'DOLPHIN', 'HAMSTER',
    ],
  },
  {
    name: 'FOOD',
    blurb: 'What the forge kitchen serves',
    words: [
      'EGG', 'PIE', 'RICE', 'SOUP', 'PASTA', 'PIZZA', 'CHEESE', 'BUTTER',
      'MILK', 'HONEY', 'SUGAR', 'SALT', 'APPLE', 'BANANA', 'ORANGE',
      'GRAPE', 'LEMON', 'MELON', 'PEACH', 'PEAR', 'PLUM', 'BERRY', 'MANGO',
      'KIWI', 'CORN', 'BEAN', 'PEA', 'CARROT', 'POTATO', 'TOMATO', 'ONION',
      'GARLIC', 'GINGER', 'BEEF', 'PORK', 'FISH', 'SHRIMP', 'BACON',
      'NOODLE', 'RAMEN', 'SUSHI', 'CURRY', 'STEAK', 'ROAST', 'CAKE',
      'COOKIE', 'CANDY', 'DONUT', 'MUFFIN', 'WAFFLE', 'CEREAL', 'YOGURT',
      'COFFEE', 'TEA', 'JUICE', 'BREAD', 'SALAD', 'BURGER', 'SAUSAGE',
      'PANCAKE', 'TACOS', 'OATMEAL', 'SODA', 'BEER', 'WINE', 'WATER',
    ],
  },
  {
    name: 'NATURE',
    blurb: 'Sky, earth and growing things',
    words: [
      'SUN', 'MOON', 'STAR', 'TREE', 'LEAF', 'ROSE', 'TULIP', 'DAISY',
      'GRASS', 'RIVER', 'LAKE', 'OCEAN', 'SEA', 'HILL', 'FOREST', 'DESERT',
      'ISLAND', 'BEACH', 'CLOUD', 'RAIN', 'SNOW', 'WIND', 'STORM', 'SKY',
      'EARTH', 'STONE', 'ROCK', 'SAND', 'SHELL', 'CORAL', 'PEARL', 'GOLD',
      'SILVER', 'COPPER', 'IRON', 'WOOD', 'FIRE', 'FLAME', 'SMOKE', 'ASH',
      'MUD', 'CLAY', 'SEED', 'ROOT', 'BLOOM', 'PETAL', 'THORN', 'MOSS',
      'FERN', 'IVY', 'PINE', 'OAK', 'MAPLE', 'WILLOW', 'BAMBOO', 'CACTUS',
      'CRYSTAL', 'RAINBOW', 'VALLEY', 'FLOWER', 'MOUNTAIN', 'THUNDER',
      'BRANCH', 'DIAMOND', 'LIGHTNING',
    ],
  },
  {
    name: 'HOME',
    blurb: 'Rooms, things and comforts',
    words: [
      'BED', 'CHAIR', 'TABLE', 'SOFA', 'LAMP', 'DOOR', 'ROOF', 'WALL',
      'FLOOR', 'STAIR', 'HALL', 'SHELF', 'MIRROR', 'PILLOW', 'BLANKET',
      'TOWEL', 'SOAP', 'SINK', 'STOVE', 'OVEN', 'PLATE', 'BOWL', 'CUP',
      'GLASS', 'FORK', 'SPOON', 'KNIFE', 'CANDLE', 'CLOCK', 'PHONE', 'BOOK',
      'PEN', 'KEY', 'LOCK', 'COAT', 'SHOE', 'HAT', 'SHIRT', 'PANTS',
      'DRESS', 'SOCKS', 'GLOVES', 'SCARF', 'KITCHEN', 'GARAGE', 'GARDEN',
      'CLOSET', 'DRAWER', 'CURTAIN', 'CARPET', 'SHOWER', 'TOILET', 'FRIDGE',
      'NAPKIN', 'COMPUTER', 'BATHROOM', 'BEDROOM', 'WINDOW',
    ],
  },
  {
    name: 'SPORT',
    blurb: 'Games, races and medals',
    words: [
      'BALL', 'GOAL', 'TEAM', 'COACH', 'SOCCER', 'TENNIS', 'GOLF', 'BOXING',
      'KARATE', 'JUDO', 'YOGA', 'RUN', 'JUMP', 'SWIM', 'DIVE', 'SURF',
      'SKI', 'SKATE', 'CYCLE', 'ROW', 'SAIL', 'CLIMB', 'RACE', 'MEDAL',
      'TROPHY', 'SCORE', 'POINT', 'FOUL', 'ARENA', 'FIELD', 'COURT', 'POOL',
      'TRACK', 'GYM', 'BAT', 'GLOVE', 'HELMET', 'JERSEY', 'PLAYER',
      'WINNER', 'CHAMPION', 'MARATHON', 'SPRINT', 'STADIUM', 'REFEREE',
      'WHISTLE', 'DUMBBELL', 'SNEAKER', 'SHORTS', 'CLEAT', 'FISHING',
    ],
  },
];

// Scrabble-style letter values: common letters are cheap, rare ones pay.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

// How often each letter is dealt, by English frequency. The dealer draws
// from this bag so the grid is mostly common letters with a rare one or two.
export const LETTER_BAG =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDD' +
  'GGGBBCCMPPFFHHVVWWYYKJXQZ';

/** True when the word is in the theme's list. */
export function isThemeWord(theme, word) {
  return theme.words.includes(word);
}
