import { useRouter } from 'expo-router';
import { ShowDetailsScreen } from './components/ShowDetailsScreen';
import { useShowDetails } from './hooks/useShowDetails';
import { Episode } from '../../../../services/tvmaze/tvmazeApi';

export const ShowDetailsContainer = () => {
  const router = useRouter();
  console.log({router});
  const { show, loading, error, expandedSeasons, toggleSeason } = useShowDetails();

  const handleNavigateToEpisode = (episode: Episode & { showId: number }) => {
    console.log({episode})
    router.push({
      pathname: '/(tvShow)/(episodeDetails)/[id]',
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

  return (
    <ShowDetailsScreen
      show={show}
      loading={loading}
      error={error}
      expandedSeasons={expandedSeasons}
      onToggleSeason={toggleSeason}
      onNavigateToEpisode={handleNavigateToEpisode}
    />
  );
};
