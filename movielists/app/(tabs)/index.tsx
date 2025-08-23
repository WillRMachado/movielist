import { Search } from '@tamagui/lucide-icons';
import { H2, Paragraph, XStack, YStack, Input, Spinner } from 'tamagui';
import { ListDisplay } from '../../components/ListDisplay';
import { withShowsData, Show } from './withShowsData';
import { FlatList } from 'react-native';
import { ListFooter } from '../../components/ListFooter';
import { ShowCard } from '../../components/ShowCard';

interface TabOneScreenProps {
  shows: Show[];
  isLoading: boolean;
  isError: boolean;
  isFetchingNextPage: boolean;
  searchQuery: string;
  onSearchChange: (text: string) => void;
  onEndReached: () => void;
}

function TabOneScreen({ 
  shows, 
  isLoading, 
  isError, 
  isFetchingNextPage, 
  searchQuery, 
  onSearchChange, 
  onEndReached 
}: TabOneScreenProps) {
  return (
    <YStack flex={1} backgroundColor="$background" padding="$4">
      <H2 marginBottom="$3">TV Shows</H2>
      
      <XStack marginBottom="$3" alignItems="center">
      <Search size="$1" color="$gray1" mr="$3" ml="$3"/>
        <Input
          flex={1}
          placeholder="Search shows..."
          value={searchQuery}
          onChangeText={onSearchChange}
          borderColor="$gray1"
          focusStyle={{ borderColor: '$gray1' }}
          mr="$3"
        />
      </XStack>

      <ListDisplay
        data={shows}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ShowCard show={item} />}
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

export default withShowsData(TabOneScreen);
