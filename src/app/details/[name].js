import React, { useEffect, useState } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet, SafeAreaView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getTypeColor, getTypeLightColor } from '../../constants/typeColors';

export default function DetailsScreen() {
  const { name } = useLocalSearchParams();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadDetails() {
      try {
        setLoading(true);
        setError(false);
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!response.ok) throw new Error('Request failed');
        const data = await response.json();
        if (isMounted) setDetails(data);
      } catch (err) {
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (name) loadDetails();
    return () => {
      isMounted = false;
    };
  }, [name]);

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#4C6EF5" />
      </SafeAreaView>
    );
  }

  if (error || !details) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorText}>Couldn't load details for {name}.</Text>
      </SafeAreaView>
    );
  }

  const types = details.types.map((t) => t.type.name);
  const mainType = types[0] || 'normal';
  const image =
    details.sprites?.other?.['official-artwork']?.front_default ||
    details.sprites?.front_default;

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.imageWrap, { backgroundColor: getTypeLightColor(mainType) }]}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      </View>

      <Text style={styles.name}>{name}</Text>

      <View style={styles.badgeRow}>
        {types.map((type) => (
          <View key={type} style={[styles.badge, { backgroundColor: getTypeColor(type) }]}>
            <Text style={styles.badgeText}>{type}</Text>
          </View>
        ))}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{(details.height / 10).toFixed(1)} m</Text>
          <Text style={styles.statLabel}>Height</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{(details.weight / 10).toFixed(1)} kg</Text>
          <Text style={styles.statLabel}>Weight</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  errorText: {
    fontSize: 15,
    color: '#4A4A4A',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  imageWrap: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  image: {
    width: 160,
    height: 160,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F1F1F',
    textTransform: 'capitalize',
    marginTop: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  badge: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginHorizontal: 5,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F7',
    borderRadius: 16,
    marginTop: 28,
    paddingVertical: 18,
    width: '100%',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#E0E0E0',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F1F1F',
  },
  statLabel: {
    fontSize: 13,
    color: '#7A7A7A',
    marginTop: 4,
  },
});
