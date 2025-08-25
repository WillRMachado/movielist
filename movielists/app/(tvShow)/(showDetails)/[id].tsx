import { useRouter, useLocalSearchParams } from "expo-router";
import { Episode, Season } from "../../../services/tvmaze/tvmazeApi";
import { Show } from "../../../types/tvshow";
import { tvmazeApi } from "../../../services/tvmaze/tvmazeApi";
import ShowDetailsScreen from "./ShowDetailsScreen";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useFavorites } from "../../../src/hooks/useFavorites";

export type ShowDetails = Show & {
  _embedded?: {
    episodes: Episode[];
    seasons: Season[];
  };
  episodes?: Episode[];
  seasons?: Season[];
};

export default function ShowDetails() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const [expandedSeasons, setExpandedSeasons] = useState<Record<number, boolean>>({});
  const { isFavorite, toggleFavorite } = useFavorites();

  const {
    data: show,
    isLoading,
    error,
  } = useQuery<ShowDetails, Error>({
    queryKey: ['show', params.id],
    queryFn: async () => {
      if (!params.id) throw new Error('No show ID provided');
      const showId = Number(params.id);
      return tvmazeApi.getShowById(showId);
    },
    enabled: !!params.id,
  });

  const toggleSeason = (seasonNumber: number) => {
    setExpandedSeasons((prev) => ({
      ...prev,
      [seasonNumber]: !prev[seasonNumber],
    }));
  };

  const handleNavigateToEpisode = (episode: Episode) => {
    router.push({
      pathname: "/(tvShow)/(episodeDetails)/[id]" as const,
      params: {
        id: episode.id.toString(),
        showId: show?.id.toString(),
        name: episode.name,
        season: episode.season.toString(),
        number: episode.number.toString(),
        showName: show?.name,
      },
    } as any);
  };

  const seasons = show?.seasons || show?._embedded?.seasons || [];
  const episodes = show?.episodes || show?._embedded?.episodes || [];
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

  if (isLoading) {
    return (
      <ShowDetailsScreen 
        show={null}
        loading={true}
        error={null}
        expandedSeasons={{}}
        onToggleSeason={() => {}}
        onNavigateToEpisode={() => {}}
        isFavorite={false}
        onFavoritePress={() => {}}
        seasons={[]}
        episodesBySeason={{}}
      />
    );
  }

  if (error || !show) {
    return (
      <ShowDetailsScreen 
        show={null}
        loading={false}
        error={error?.message || 'Failed to load show details'}
        expandedSeasons={{}}
        onToggleSeason={() => {}}
        onNavigateToEpisode={() => {}}
        isFavorite={false}
        onFavoritePress={() => {}}
        seasons={[]}
        episodesBySeason={{}}
      />
    );
  }

  return (
    <ShowDetailsScreen
      show={show}
      loading={isLoading}
      error={null}
      expandedSeasons={expandedSeasons}
      onToggleSeason={toggleSeason}
      onNavigateToEpisode={handleNavigateToEpisode}
      isFavorite={isFavorite(show.id)}
      onFavoritePress={() => toggleFavorite(show.id)}
      seasons={show._embedded?.seasons || []}
      episodesBySeason={episodesBySeason}
    />
  );
}
