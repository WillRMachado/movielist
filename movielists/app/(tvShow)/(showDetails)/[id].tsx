import { ScrollView } from "react-native";
import { YStack } from "tamagui";
import { ShowDetailsContainer } from "../../../features/show-details/ShowDetailsContainer";
import { useRouter } from "expo-router";
import { useShowDetails } from "../../../features/show-details/hooks/useShowDetails";
import { Episode } from "../../../services/tvmaze/tvmazeApi";
import { ShowDetailsScreen } from "./ShowDetailsScreen";

export default function ShowDetails() {
  const router = useRouter();
  console.log({ router });
  const { show, loading, error, expandedSeasons, toggleSeason } =
    useShowDetails();

  const handleNavigateToEpisode = (episode: Episode) => {
    router.push({
      pathname: "/(tvShow)/(episodeDetails)/[id]",
      params: {
        id: episode.id.toString(),
        showId: show?.id.toString(),
        name: episode.name,
        season: episode.season.toString(),
        number: episode.number.toString(),
        showName: show?.name,
      },
    });
  };

  const seasons = show?.seasons || [];
  const episodes = show?.episodes || [];
  const episodesBySeason = episodes.reduce<Record<number, Episode[]>>(
    (acc, episode) => {
      if (!acc[episode.season]) {
        acc[episode.season] = [];
      }
      acc[episode.season].push(episode);
      return acc;
    },
    {}
  );

  return (
    <ShowDetailsScreen
      show={show}
      loading={loading}
      error={error}
      expandedSeasons={expandedSeasons}
      onToggleSeason={toggleSeason}
      onNavigateToEpisode={handleNavigateToEpisode}
      seasons={seasons}
      episodesBySeason={episodesBySeason}
    />
  );

}
