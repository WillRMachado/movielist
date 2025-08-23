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
    <YStack style={{ flex: 1, backgroundColor: '#fff', padding: 12 }}>
      <H2 style={{ marginBottom: 12 }}>TV Shows</H2>
      
      <XStack style={{ marginBottom: 12, alignItems: 'center', gap: 8 }}>
        <Input
          flex={1}
          placeholder="Search shows..."
          value={searchQuery}
          onChangeText={onSearchChange}
          borderColor="gray"
          focusStyle={{ borderColor: 'blue' }}
        />
        <Search size={16} color="gray" />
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
