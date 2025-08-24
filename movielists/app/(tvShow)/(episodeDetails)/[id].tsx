import { useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';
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
  
  const showId = params.showId ? parseInt(params.showId as string, 10) : null;
  const season = params.season ? parseInt(params.season as string, 10) : null;
  const number = params.number ? parseInt(params.number as string, 10) : null;

  const { data: episode, isLoading, error } = useQuery<EpisodeDetails, Error>({
    queryKey: ['episode', showId, season, number],
    queryFn: async () => {
      if (!showId || !season || !number) {
        throw new Error('Missing required parameters');
      }
      return await tvmazeApi.getEpisodeByNumber(showId, season, number);
    },
    enabled: !!showId && !!season && !!number,
  });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <EpisodeDetailsScreen 
        episode={episode || null}
        loading={isLoading}
        error={error?.message || null}
      />
    </ScrollView>
  );
};

export default EpisodeDetailsContainer;
