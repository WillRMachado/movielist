import { YStack, Text, Spinner, ScrollView } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavorites } from '../src/hooks/useFavorites';
import { useQuery } from '@tanstack/react-query';
import { tvmazeApi, ShowWithEmbedded } from '../services/tvmaze/tvmazeApi';
import { ShowCard } from '../components/ShowCard';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  // Fetch details for all favorited shows
  const { data: shows = [], isLoading } = useQuery<ShowWithEmbedded[]>({
    queryKey: ['favorites', favorites],
    queryFn: async () => {
      const showPromises = favorites.map(id => tvmazeApi.getShowById(id));
      return Promise.all(showPromises);
    },
    enabled: favorites.length > 0,
  });

  return (
    <YStack 
      flex={1} 
      bg="$background" 
      pt={insets.top}
      pb={insets.bottom}
    >
      <ScrollView>
        <YStack px="$4" space="$4" paddingVertical="$4">
          <Text fontSize="$9" fontWeight="bold" color="$color">
            Favorites
          </Text>
          
          {isLoading ? (
            <YStack flex={1} justifyContent="center" alignItems="center" py="$8">
              <Spinner size="large" />
            </YStack>
          ) : shows.length === 0 ? (
            <YStack flex={1} justifyContent="center" alignItems="center" py="$8" space="$4">
              <Text fontSize="$5" color="$colorHover" textAlign="center">
                {favorites.length === 0 
                  ? "You haven't added any shows to favorites yet"
                  : "Loading your favorite shows..."}
              </Text>
            </YStack>
          ) : (
            <YStack space="$4">
              {shows.map((show) => (
                <ShowCard 
                  key={show.id} 
                  show={show} 
                  isFavorite={isFavorite(show.id)}
                  onFavoritePress={toggleFavorite}
                />
              ))}
            </YStack>
          )}
        </YStack>
      </ScrollView>
    </YStack>
  );
}
