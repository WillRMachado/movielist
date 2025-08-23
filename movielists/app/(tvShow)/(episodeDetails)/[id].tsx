import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { H1, H2, Image, Paragraph, Text, View, XStack, YStack } from 'tamagui';
import { tvmazeApi } from '../../../services/tvmaze/tvmazeApi';
import { useEffect, useState } from 'react';

type EpisodeDetails = {
  id: number;
  name: string;
  season: number;
  number: number;
  summary?: string;
  airdate?: string;
  runtime?: number;
  image?: {
    medium: string;
    original: string;
  };
  show?: {
    name: string;
    image?: {
      medium: string;
      original: string;
    };
  };
};

export default function EpisodeDetailsScreen() {
  const params = useLocalSearchParams();
  const [episode, setEpisode] = useState<EpisodeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
console.log({params});

  useEffect(() => {
    const loadEpisodeDetails = async () => {
      try {
        setLoading(true);
        if (params.id && params.season && params.number) {
          const showId = parseInt(params.showId as string, 10);
          const season = parseInt(params.season as string, 10);
          const number = parseInt(params.number as string, 10);
          
          const episodeData = await tvmazeApi.getEpisodeByNumber(showId, season, number);
          setEpisode(episodeData);
        }
      } catch (err) {
        console.error('Error loading episode details:', err);
        setError('Failed to load episode details');
      } finally {
        setLoading(false);
      }
    };

    loadEpisodeDetails();
  }, [params.id, params.season, params.number]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !episode) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{error || 'Episode not found'}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <YStack p="$4" space="$4">
        <H1>{episode.name}</H1>
        <Text>Season {episode.season}, Episode {episode.number}</Text>
        
        {episode.image?.medium && (
          <Image
            source={{ uri: episode.image.medium }}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        <YStack space="$2">
          {episode.airdate && (
            <XStack space="$2">
              <Text fontWeight="bold">Airdate:</Text>
              <Text>{new Date(episode.airdate).toLocaleDateString()}</Text>
            </XStack>
          )}
          
          {episode.runtime && (
            <XStack space="$2">
              <Text fontWeight="bold">Runtime:</Text>
              <Text>{episode.runtime} minutes</Text>
            </XStack>
          )}
        </YStack>

        {episode.summary && (
          <YStack space="$2">
            <H2>Summary</H2>
            <Text>{episode.summary.replace(/<[^>]*>/g, '')}</Text>
          </YStack>
        )}
      </YStack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    aspectRatio: 16/9,
    borderRadius: 8,
  },
});
