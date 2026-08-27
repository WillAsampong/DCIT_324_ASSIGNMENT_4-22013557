import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTypeColor, getTypeLightColor, getTypeIcon } from '../constants/typeColors';

function capitalize(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}

// Reusable card — receives name, image and number through props.
// Also accepts optional `types` (for the coloured background/badges) and `onPress`.
export default function PokemonCard({ name, image, number, types = [], onPress }) {
  const [isFavourite, setIsFavourite] = useState(false);
  const mainType = types[0] || 'normal';
  const cardColor = getTypeLightColor(mainType);
  const imageBlockColor = getTypeColor(mainType);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardColor }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.info}>
        <Text style={styles.number}>N°{String(number).padStart(3, '0')}</Text>
        <Text style={styles.name}>{capitalize(name)}</Text>

        {types.length > 0 && (
          <View style={styles.badgeRow}>
            {types.map((type) => (
              <View key={type} style={[styles.badge, { backgroundColor: getTypeColor(type) }]}>
                <View style={styles.badgeIconWrap}>
                  <Ionicons name={getTypeIcon(type)} size={11} color={getTypeColor(type)} />
                </View>
                <Text style={styles.badgeText}>{capitalize(type)}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={[styles.imageBlock, { backgroundColor: imageBlockColor }]}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      </View>

      <TouchableOpacity
        style={styles.favouriteButton}
        onPress={() => setIsFavourite((prev) => !prev)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={isFavourite ? 'heart' : 'heart-outline'}
          size={18}
          color={isFavourite ? '#E0245E' : imageBlockColor}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: 22,
    marginHorizontal: 14,
    marginVertical: 7,
    overflow: 'hidden',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 16,
    paddingVertical: 14,
  },
  number: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B6B6B',
    marginBottom: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingVertical: 3,
    paddingRight: 10,
    paddingLeft: 3,
    marginRight: 6,
  },
  badgeIconWrap: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  imageBlock: {
    width: 108,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 74,
    height: 74,
  },
  favouriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
