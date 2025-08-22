import { Search } from '@tamagui/lucide-icons';
import { H2, Paragraph, XStack, YStack, Input, Spinner } from 'tamagui';
import { withShowsData, Show } from './withShowsData';
import { useCallback } from 'react';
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

      {isLoading ? (
        <YStack style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Spinner size="large" color="#0a84ff" />
          <Paragraph style={{ marginTop: 8 }}>Loading shows...</Paragraph>
        </YStack>
      ) : isError ? (
        <YStack style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Paragraph>Error loading shows. Please try again.</Paragraph>
        </YStack>
      ) : shows.length === 0 ? (
        <YStack style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Paragraph>No shows found. Try a different search term.</Paragraph>
        </YStack>
      ) : (
        <FlatList
          data={shows}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ShowCard show={item} />}
          ListFooterComponent={<ListFooter isLoading={isFetchingNextPage} />}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.5}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          maxToRenderPerBatch={8}
          updateCellsBatchingPeriod={50}
          windowSize={11}
        />
      )}
    </YStack>
  );
}

export default withShowsData(TabOneScreen);
