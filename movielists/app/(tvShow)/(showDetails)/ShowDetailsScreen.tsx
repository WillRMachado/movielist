import { StyleSheet, ScrollView } from "react-native";
import { Text, View, XStack, YStack } from "tamagui";
import type { ShowDetails } from "./[id]";
import { LoadingDisplay } from "../../../components/LoadingDisplay";
import { ErrorDisplay } from "../../../components/ErrorDisplay";
import ShowHeader from "./components/ShowHeader";
import SeasonAccordion from "./components/SeasonAccordion";
import type { Episode } from "./components/EpisodeCard";

type ShowDetailsScreenProps = {
  show: ShowDetails | null;
  loading: boolean;
  error: string | null;
  expandedSeasons: Record<number, boolean>;
  onToggleSeason: (seasonNumber: number) => void;
  onNavigateToEpisode: (episode: Episode) => void;
  isFavorite: boolean;
  onFavoritePress: () => void;
  seasons: Array<{ id: number; number: number }>;
  episodesBySeason: Record<number, Episode[]>;
};

const ShowDetailsScreen = ({
  show,
  loading,
  error,
  expandedSeasons,
  onToggleSeason,
  onNavigateToEpisode,
  isFavorite,
  onFavoritePress,
  seasons,
  episodesBySeason,
}: ShowDetailsScreenProps) => {
  if (loading) {
    return <LoadingDisplay />;
  }

  if (error || !show) {
    return <ErrorDisplay text={error || "Show not found"} />;
  }

  return (
    <View style={styles.container}>
      <YStack px="$4" pt="$4">
        <ShowHeader 
          show={show} 
          isFavorite={isFavorite}
          onFavoritePress={onFavoritePress}
        />
      </YStack>
      <YStack p="$4" mb="$20" gap="$4">
        <ScrollView>
          {show.summary && (
            <YStack mb="$4">
              <Text fontWeight="600" mb="$2">
                Summary
              </Text>
              <Text>{show.summary.replace(/<[^>]*>/g, "")}</Text>
            </YStack>
          )}

          <YStack>
            <Text fontWeight="600" mb="$2">
              Episodes
            </Text>
            <SeasonAccordion
              seasons={seasons}
              episodesBySeason={episodesBySeason}
              expandedSeasons={expandedSeasons}
              onToggleSeason={onToggleSeason}
              onEpisodePress={onNavigateToEpisode}
            />
          </YStack>
        </ScrollView>
      </YStack>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "$background",
  },
});

export default ShowDetailsScreen;
