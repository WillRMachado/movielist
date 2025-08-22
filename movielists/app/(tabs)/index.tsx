import { Search } from '@tamagui/lucide-icons';
import { H2, Paragraph, XStack, YStack, Input, Card, H3, Image, ScrollView, Spinner } from 'tamagui';
import { Link } from 'expo-router';
import { withShowsData, Show } from './withShowsData';

interface TabOneScreenProps {
  shows: Show[];
  isLoading: boolean;
  isError: boolean;
  searchQuery: string;
  onSearchChange: (text: string) => void;
}

function TabOneScreen({ shows, isLoading, isError, searchQuery, onSearchChange }: TabOneScreenProps) {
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
        <ScrollView showsVerticalScrollIndicator={false}>
          <YStack style={{ gap: 12 }}>
            {shows.map((show) => (
              <Link href={`/show-details?id=${show.id}`} asChild>
                <XStack style={{ gap: 12 }}>
                  {show.image?.medium && (
                    <Image
                      source={{ uri: show.image.medium }}
                      style={{
                        width: 100,
                        height: 140,
                        borderRadius: 4
                      }}
                      resizeMode="cover"
                    />
                  )}
                  <YStack style={{ flex: 1, gap: 8 }}>
                    <H3>{show.name}</H3>
                    {show.rating?.average && (
                      <XStack style={{ gap: 4, alignItems: 'center' }}>
                        <Paragraph fontWeight="bold">Rating:</Paragraph>
                        <Paragraph>{show.rating.average}/10</Paragraph>
                      </XStack>
                    )}
                    {show.genres && show.genres.length > 0 && (
                      <XStack style={{ flexWrap: 'wrap', gap: 4 }}>
                        {show.genres.map((genre) => (
                          <Paragraph key={genre} style={{ color: '#0a84ff', fontSize: 12 }}>
                            {genre}
                          </Paragraph>
                        ))}
                      </XStack>
                    )}
                    {show.summary && (
                      <Paragraph 
                        numberOfLines={3} 
                        ellipsizeMode="tail"
                        style={{ 
                          fontSize: 14,
                          color: '#8e8e93'
                        }}
                      >
                        {show.summary.replace(/<[^>]*>/g, '')}
                      </Paragraph>
                    )}
                  </YStack>
                </XStack>
              </Link>
            ))}
          </YStack>
        </ScrollView>
      )}
    </YStack>
  );
}

export default withShowsData(TabOneScreen);
