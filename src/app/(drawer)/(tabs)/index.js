import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useNavigation } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import PokemonCard from '../../../components/PokemonCard';

const POKEMON_LIMIT = 20;

// Header with a menu button (opens the drawer) and a centered title.
function Header() {
  const navigation = useNavigation();
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="menu" size={26} color="#1F1F1F" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Pokédex</Text>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPokemon() {
      try {
        setLoading(true);
        setError(false);

        const listResponse = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`
        );
        if (!listResponse.ok) throw new Error('Request failed');
        const listData = await listResponse.json();

        // The list endpoint only gives name + url, so fetch each one's
        // details to get its sprite and types for the card.
        const detailed = await Promise.all(
          listData.results.map(async (item, index) => {
            const detailResponse = await fetch(item.url);
            const detailData = await detailResponse.json();
            return {
              id: index + 1,
              name: detailData.name,
              image:
                detailData.sprites?.front_default ||
                detailData.sprites?.other?.['official-artwork']?.front_default,
              types: detailData.types.map((t) => t.type.name),
            };
          })
        );

        if (isMounted) setPokemonList(detailed);
      } catch (err) {
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadPokemon();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#4C6EF5" />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.centered}>
          <Text style={styles.errorText}>Couldn't load Pokémon. Please try again.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <FlatList
        data={pokemonList}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <PokemonCard
            name={item.name}
            image={item.image}
            number={item.id}
            types={item.types}
            onPress={() => router.push(`/details/${item.name}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  menuButton: {
    position: 'absolute',
    left: 16,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F1F1F',
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 24,
  },
  errorText: {
    fontSize: 15,
    color: '#4A4A4A',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
