import { useRouter, useLocalSearchParams } from "expo-router";
import { Episode, Season } from "../../../services/tvmaze/tvmazeApi";
import { Show } from "../../../types/tvshow";
import { tvmazeApi } from "../../../services/tvmaze/tvmazeApi";
import ShowDetailsScreen from "./ShowDetailsScreen";
import { useEffect, useState } from "react";

type ShowDetails = Show & {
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
  const [show, setShow] = useState<ShowDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedSeasons, setExpandedSeasons] = useState<
    Record<number, boolean>
  >({});

  const loadShowDetails = async () => {
    try {
      setLoading(true);
      if (params.id) {
        const showId = parseInt(params.id, 10);
        const showData = await tvmazeApi.getShowById(showId);

        setShow(showData);
      }
    } catch (err) {
      console.error("Error loading show details:", err);
      setError("Failed to load show details");
    } finally {
      setLoading(false);
    }
  };

  const toggleSeason = (seasonNumber: number) => {
    setExpandedSeasons((prev) => ({
      ...prev,
      [seasonNumber]: !prev[seasonNumber],
    }));
  };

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

  useEffect(() => {
    loadShowDetails();
  }, [params.id]);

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
