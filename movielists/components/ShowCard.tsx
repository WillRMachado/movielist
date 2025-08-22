import { Link } from 'expo-router';
import { H3, Image, Paragraph, XStack, YStack } from 'tamagui';
import { Show } from '../app/(tabs)/withShowsData';

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  return (
    <Link href={`/show-details?id=${show.id}`} asChild>
      <XStack style={{ gap: 12, padding: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}>
        {show.image?.medium && (
          <Image
            source={{ uri: show.image.medium }}
            style={{
              width: 80,
              height: 120,
              borderRadius: 4
            }}
            resizeMode="cover"
          />
        )}
        <YStack style={{ flex: 1, gap: 6 }}>
          <H3 numberOfLines={1} ellipsizeMode="tail">{show.name}</H3>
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
              numberOfLines={2} 
              ellipsizeMode="tail"
              style={{ 
                fontSize: 13,
                color: '#8e8e93',
                lineHeight: 18
              }}
            >
              {show.summary.replace(/<[^>]*>/g, '')}
            </Paragraph>
          )}
        </YStack>
      </XStack>
    </Link>
  );
}
