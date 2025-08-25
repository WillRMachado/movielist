import { Search } from "@tamagui/lucide-icons";
import { H2, XStack, YStack, Input } from "tamagui";
import { ListDisplay } from "../../../components/ListDisplay";
import { Show } from "../../../types/tvshow";
import { ShowCard } from "../../../components/ShowCard";
import { useFavorites } from "../../../src/hooks/useFavorites";

interface ShowListProps {
  shows: Show[];
  isLoading: boolean;
  isError: boolean;
  isFetchingNextPage: boolean;
  searchQuery: string;
  onSearchChange: (text: string) => void;
  onEndReached: () => void;
  onShowPress: (show: Show) => void;
}

function ShowListScreen({
  shows,
  isLoading,
  isError,
  isFetchingNextPage,
  searchQuery,
  onSearchChange,
  onEndReached,
  onShowPress,
}: ShowListProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  
  return (
    <YStack flex={1} backgroundColor="$background" padding="$4">
      <XStack marginBottom="$3" alignItems="center">
        <Search size="$1" color="$gray1" mr="$3" ml="$3" />
        <Input
          flex={1}
          placeholder="Search shows..."
          value={searchQuery}
          onChangeText={onSearchChange}
          borderColor="$gray1"
          focusStyle={{ borderColor: "$gray1" }}
          mr="$3"
        />
      </XStack>

      <ListDisplay
        data={shows}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ShowCard 
            show={item} 
            isFavorite={isFavorite(item.id)}
            onPress={onShowPress}
            onFavoritePress={toggleFavorite}
          />
        )}
        isLoading={isLoading}
        isError={isError}
        isFetchingNextPage={isFetchingNextPage}
        onEndReached={onEndReached}
        loadingText="Loading shows..."
        errorText="Error loading shows. Please try again."
        emptyText="No shows found. Try a different search term."
      />
    </YStack>
  );
}

export default ShowListScreen;
