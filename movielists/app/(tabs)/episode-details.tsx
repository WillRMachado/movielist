import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { H1, H2, Image, Paragraph, Text, View, XStack, YStack } from 'tamagui';
import { tvmazeApi } from '../../services/tvmaze/tvmazeApi';

type EpisodeDetailsParams = {
  id: string;
  name: string;
  season: string;
  number: string;
  showName?: string;
};

type EpisodeImage = {
  medium: string;
  original: string;
};

type EpisodeDetails = {
  id: number;
  name: string;
  season: number;
  number: number;
  summary?: string;
  image?: EpisodeImage | { medium: string }; // Handle both full and partial image objects
  airdate?: string;
  airtime?: string;
  runtime?: number;
  showName?: string;
};

export default function EpisodeDetailsScreen() {
  const params = useLocalSearchParams<EpisodeDetailsParams>();
  const [episode, setEpisode] = useState<EpisodeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Extract the params we need
  const { id, name, season, number, showName } = params;

  useEffect(() => {
    const loadEpisodeDetails = async () => {
      if (!id || !name || !season || !number) {
        setError('Invalid episode parameters');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const showId = parseInt(id, 10);
        const seasonNum = parseInt(season, 10);
        const episodeNum = parseInt(number, 10);
        
        const episodeData = await tvmazeApi.getEpisodeByNumber(showId, seasonNum, episodeNum);
        
        setEpisode({
          ...episodeData,
          showName: showName || `Show ${showId}`,
        });
      } catch (err) {
        setError('Failed to load episode details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadEpisodeDetails();
  }, [id, name, season, number, showName]);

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
      <YStack p={16} space={16}>
        {/* Header with show name and episode title */}
        <YStack space="$2">
          {episode.showName && (
            <Text fontSize={16} color="gray">{episode.showName}</Text>
          )}
          <H1 fontSize={24} fontWeight="bold">{episode.name}</H1>
          <Text fontSize={16} color="gray">
            Season {episode.season} • Episode {episode.number}
          </Text>
        </YStack>

        {/* Episode image */}
        {episode.image?.medium && (
          <Image
            source={{ uri: episode.image.medium }}
            style={styles.episodeImage}
            resizeMode="cover"
          />
        )}

        {/* Episode details */}
        <YStack space={8}>
          {(episode.airdate || episode.airtime) && (
            <XStack space="$2">
              {episode.airdate && (
                <Text>
                  <Text fontWeight="bold">Airdate:</Text> {episode.airdate}
                </Text>
              )}
              {episode.airtime && (
                <Text>
                  <Text fontWeight="bold">Airtime:</Text> {episode.airtime}
                </Text>
              )}
            </XStack>
          )}
          
          {episode.runtime && (
            <Text>
              <Text fontWeight="bold">Runtime:</Text> {episode.runtime} minutes
            </Text>
          )}
        </YStack>

        {/* Summary */}
        {episode.summary && (
          <YStack space={8}>
            <H2 fontSize={20}>Summary</H2>
            <Text>{episode.summary.replace(/<[^>]*>/g, '')}</Text>
          </YStack>
        )}
      </YStack>
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  episodeImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
};
