import { useRouter, useLocalSearchParams } from "expo-router";
import { Episode, Season } from "../../../services/tvmaze/tvmazeApi";
import { Show } from "../../../types/tvshow";
import { tvmazeApi } from "../../../services/tvmaze/tvmazeApi";
import ShowDetailsScreen from "./ShowDetailsScreen";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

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

  return (
    <ShowDetailsScreen
      show={show || null}
      loading={isLoading}
      error={error?.message || null}
      expandedSeasons={expandedSeasons}
      onToggleSeason={toggleSeason}
      onNavigateToEpisode={handleNavigateToEpisode}
      seasons={seasons}
      episodesBySeason={episodesBySeason}
    />
  );
}
