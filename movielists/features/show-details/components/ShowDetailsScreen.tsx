import { StyleSheet } from 'react-native';
import { H1, H2, H3, Image, Text, View, XStack, YStack } from 'tamagui';
import { ShowDetails } from '../hooks/useShowDetails';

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

type ShowDetailsScreenProps = {
  show: ShowDetails | null;
  loading: boolean;
  error: string;
  expandedSeasons: Record<number, boolean>;
  onToggleSeason: (seasonNumber: number) => void;
  onNavigateToEpisode: (episode: Episode) => void;
};

export const ShowDetailsScreen = ({
  show,
  loading,
  error,
  expandedSeasons,
  onToggleSeason,
  onNavigateToEpisode,
}: ShowDetailsScreenProps) => {
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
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
    <View style={styles.container}>
      <YStack p="$4" space="$4">
        {/* Header with show image and basic info */}
        <XStack space="$4" style={{ alignItems: 'flex-start' }}>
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
              <YStack onPress={() => onToggleSeason(season.number)}>
                <H3>
                  Season {season.number} ({episodesBySeason[season.number]?.length || 0} episodes)
                </H3>
              </YStack>
              
              {expandedSeasons[season.number] && episodesBySeason[season.number]?.map(episode => (
                <YStack 
                  key={episode.id} 
                  onPress={() => onNavigateToEpisode(episode)}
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
                    <YStack flex={1}>
                      <Text fontWeight="bold">{episode.name}</Text>
                      <Text>Season {episode.season}, Episode {episode.number}</Text>
                      {episode.summary && (
                        <Text numberOfLines={2}>
                          {episode.summary.replace(/<[^>]*>/g, '')}
                        </Text>
                      )}
                    </YStack>
                  </XStack>
                </YStack>
              ))}
            </YStack>
          ))}
        </YStack>
      </YStack>
    </View>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  episodeImage: {
    width: 80,
    height: 60,
    borderRadius: 4,
  },
});
