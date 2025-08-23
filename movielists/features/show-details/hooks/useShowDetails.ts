import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { ShowWithEmbedded, Episode, Season } from '../../../services/tvmaze/tvmazeApi';
import { Show } from '../../../types/tvshow';
import { tvmazeApi } from '../../../services/tvmaze/tvmazeApi';

export type ShowDetails = Show & {
  _embedded?: {
    episodes: Episode[];
    seasons: Season[];
  };
  episodes?: Episode[];
  seasons?: Season[];
};

export const useShowDetails = () => {
  const params = useLocalSearchParams<{ id: string }>();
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
          
          // Create a complete show object with all the required properties
          const showDetails: ShowDetails = {
            ...showData,
            // Ensure all required Show properties are included
            url: showData.url || '',
            type: showData.type || 'Scripted',
            language: showData.language || 'English',
            status: showData.status || 'Unknown',
            runtime: showData.runtime ?? 0,
            averageRuntime: showData.averageRuntime ?? 0,
            premiered: showData.premiered || null,
            ended: showData.ended || null,
            officialSite: showData.officialSite || null,
            schedule: showData.schedule || { time: '', days: [] },
            rating: showData.rating || { average: null },
            weight: showData.weight || 0,
            network: showData.network || null,
            webChannel: showData.webChannel || null,
            dvdCountry: showData.dvdCountry || null,
            externals: showData.externals || { tvrage: null, thetvdb: null, imdb: null },
            image: showData.image || null,
            summary: showData.summary || null,
            updated: showData.updated || 0,
            _links: showData._links || { self: { href: '' } },
            genres: showData.genres || [],
            // Include embedded data if available
            _embedded: showData._embedded,
            episodes: showData._embedded?.episodes,
            seasons: showData._embedded?.seasons
          };
          setShow(showDetails);
        }
      } catch (err) {
        console.error('Error loading show details:', err);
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

  return {
    show,
    loading,
    error,
    expandedSeasons,
    toggleSeason,
  };
};
