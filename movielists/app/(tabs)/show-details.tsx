import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { H1, H2, H3, Image, Paragraph, Text, View, XStack, YStack } from 'tamagui';

import { tvmazeApi } from '../../services/tvmaze/tvmazeApi';

type ShowDetailsParams = {
  id: string;
};

type ShowDetails = {
  id: number;
  name: string;
  image?: {
    medium: string;
    original: string;
  };
  summary?: string;
  rating?: {
    average?: number;
  };
  genres?: string[];
  schedule?: {
    time: string;
    days: string[];
  };
  _embedded?: {
    episodes: Episode[];
    seasons: Season[];
  };
};

type Episode = {
  id: number;
  name: string;
  season: number;
  number: number;
  summary?: string;
  image?: {
    medium: string;
    original: string;
  };
};

type Season = {
  id: number;
  number: number;
  episodeOrder: number;
};

export default function ShowDetailsScreen() {
  const params = useLocalSearchParams<ShowDetailsParams>();
  const router = useRouter();
  const [show, setShow] = useState<ShowDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedSeasons, setExpandedSeasons] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const loadShowDetails = async () => {
      try {
        setLoading(true);
        if (params.id) {
          const showId = parseInt(params.id, 10);
          const showData = await tvmazeApi.getShowById(showId);
          setShow(showData);
        }
      } catch (error) {
        console.error('Error loading show details:', error);
        setError('Failed to load show details');
      } finally {
        setLoading(false);
      }
    };

    loadShowDetails();
  }, [params.id]);

  const toggleSeason = (seasonNumber: number) => {
    setExpandedSeasons(prev => ({
      ...prev,
      [seasonNumber]: !prev[seasonNumber],
    }));
  };

  const navigateToEpisode = (episode: Episode) => {
    router.push({
      pathname: '/(tabs)/episode-details',
      params: {
        id: show?.id.toString(),
        name: episode.name,
        season: episode.season.toString(),
        number: episode.number.toString(),
        showName: show?.name,
      },
    });
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !show) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{error || 'Show not found'}</Text>
      </View>
    );
  }

  const seasons = show._embedded?.seasons || [];
  const episodes = show._embedded?.episodes || [];
  const episodesBySeason = episodes.reduce<Record<number, Episode[]>>((acc, episode) => {
    if (!acc[episode.season]) {
      acc[episode.season] = [];
    }
    acc[episode.season].push(episode);
    return acc;
  }, {});

  return (
    <ScrollView style={styles.container}>
      <YStack p="$4" space="$4">
        {/* Header with show image and basic info */}
        <XStack space="$4" style={{ alignItems: 'center' }}>
          {show.image?.medium && (
            <Image
              source={{ uri: show.image.medium }}
              style={styles.poster}
              resizeMode="cover"
            />
          )}
          <YStack flex={1} space={8} style={{ alignItems: 'flex-start' }}>
            <H1 fontSize={24} fontWeight="bold">{show.name}</H1>
            
            {show.rating?.average && (
              <XStack space={4} style={{ alignItems: 'center' }}>
                <Text fontWeight="bold">Rating:</Text>
                <Text>{show.rating.average}/10</Text>
              </XStack>
            )}

            {show.schedule && (
              <YStack space={4}>
                <Text fontWeight="bold">Schedule:</Text>
                <Text>{show.schedule.days?.join(', ')} at {show.schedule.time}</Text>
              </YStack>
            )}

            {show.genres && show.genres.length > 0 && (
              <YStack space={4}>
                <Text fontWeight="bold">Genres:</Text>
                <XStack flexWrap="wrap" gap={4}>
                  {show.genres.map(genre => (
                    <Text key={genre} color="$blue10" fontSize={12}>
                      {genre}
                    </Text>
                  ))}
                </XStack>
              </YStack>
            )}
          </YStack>
        </XStack>

        {/* Summary */}
        {show.summary && (
          <YStack space={8}>
            <H2 fontSize={20}>Summary</H2>
            <Text>{show.summary.replace(/<[^>]*>/g, '')}</Text>
          </YStack>
        )}

        {/* Episodes by Season */}
        <YStack space="$4">
          <H2 fontSize={20}>Episodes</H2>
          {seasons.map(season => (
            <YStack key={season.id} space="$2">
              <TouchableOpacity onPress={() => toggleSeason(season.number)}>
                <H3>
                  Season {season.number} ({episodesBySeason[season.number]?.length || 0} episodes)
                </H3>
              </TouchableOpacity>
              
              {expandedSeasons[season.number] && episodesBySeason[season.number]?.map(episode => (
                <TouchableOpacity 
                  key={episode.id} 
                  onPress={() => navigateToEpisode(episode)}
                  style={styles.episodeCard}
                >
                  <XStack space={12}>
                    {episode.image?.medium && (
                      <Image
                        source={{ uri: episode.image.medium }}
                        style={styles.episodeImage}
                        resizeMode="cover"
                      />
                    )}
                    <YStack flex={1} space={4}>
                      <Text fontWeight="bold">
                        {episode.number}. {episode.name}
                      </Text>
                      {episode.summary && (
                        <Text numberOfLines={2} style={styles.episodeSummary}>
                          {episode.summary.replace(/<[^>]*>/g, '')}
                        </Text>
                      )}
                    </YStack>
                  </XStack>
                </TouchableOpacity>
              ))}
            </YStack>
          ))}
        </YStack>
      </YStack>
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
  },
  episodeCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginLeft: 16,
  },
  episodeImage: {
    width: 80,
    height: 60,
    borderRadius: 4,
  },
  episodeSummary: {
    fontSize: 12,
    color: '#666',
  },
};
