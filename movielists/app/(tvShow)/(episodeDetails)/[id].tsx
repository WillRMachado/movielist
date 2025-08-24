import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { tvmazeApi } from '../../../services/tvmaze/tvmazeApi';
import EpisodeDetailsScreen from './EpisodeDetailsScreen';

type EpisodeDetails = {
  id: number;
  name: string;
  season: number;
  number: number;
  summary?: string;
  airdate?: string;
  runtime?: number;
  image?: {
    medium: string;
    original: string;
  };
  show?: {
    name: string;
    image?: {
      medium: string;
      original: string;
    };
  };
};

const EpisodeDetailsContainer = () => {
  const params = useLocalSearchParams();
  const [episode, setEpisode] = useState<EpisodeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEpisodeDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (params.id && params.season && params.number) {
          const showId = parseInt(params.showId as string, 10);
          const season = parseInt(params.season as string, 10);
          const number = parseInt(params.number as string, 10);
          
          const episodeData = await tvmazeApi.getEpisodeByNumber(showId, season, number);
          setEpisode(episodeData);
        }
      } catch (err) {
        console.error('Error loading episode details:', err);
        setError('Failed to load episode details');
      } finally {
        setLoading(false);
      }
    };

    loadEpisodeDetails();
  }, [params.id, params.season, params.number, params.showId]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <EpisodeDetailsScreen 
        episode={episode}
        loading={loading}
        error={error}
      />
    </ScrollView>
  );
};

export default EpisodeDetailsContainer;
