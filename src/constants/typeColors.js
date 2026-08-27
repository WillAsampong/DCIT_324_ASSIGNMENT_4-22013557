// Flat, single-tone colours per Pokemon type — used for badges and card accents.
export const TYPE_COLORS = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

export const TYPE_LIGHT_COLORS = {
  normal: '#EDEEE0',
  fire: '#FCE0D0',
  water: '#DCE6FB',
  electric: '#FDF3CB',
  grass: '#DEF2D8',
  ice: '#E2F6F6',
  fighting: '#F1D2CF',
  poison: '#EBD5EB',
  ground: '#F6ECD3',
  flying: '#E7E1FB',
  psychic: '#FCDCE9',
  bug: '#E7EBCB',
  rock: '#EAE4CE',
  ghost: '#DDD5E7',
  dragon: '#DBD0FD',
  dark: '#DDD6D2',
  steel: '#E7E7F1',
  fairy: '#FBE4E9',
};

// Simple Ionicons name per type — used inside the badge medallion on each card.
export const TYPE_ICONS = {
  normal: 'ellipse-outline',
  fire: 'flame',
  water: 'water',
  electric: 'flash',
  grass: 'leaf',
  ice: 'snow',
  fighting: 'hand-left',
  poison: 'flask',
  ground: 'globe-outline',
  flying: 'airplane',
  psychic: 'eye',
  bug: 'bug',
  rock: 'diamond',
  ghost: 'skull',
  dragon: 'bonfire',
  dark: 'moon',
  steel: 'hardware-chip',
  fairy: 'sparkles',
};

export function getTypeColor(type) {
  return TYPE_COLORS[type] || TYPE_COLORS.normal;
}

export function getTypeLightColor(type) {
  return TYPE_LIGHT_COLORS[type] || TYPE_LIGHT_COLORS.normal;
}

export function getTypeIcon(type) {
  return TYPE_ICONS[type] || TYPE_ICONS.normal;
}
