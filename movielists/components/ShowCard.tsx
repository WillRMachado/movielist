import { Link } from 'expo-router';
import { H4, Image, Paragraph, XStack, YStack } from 'tamagui';
import { Show } from '../types/tvshow';

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  return (
    <Link href={{
      pathname: '/(tvShow)/(showDetails)/[id]',
      params: { 
        id: show.id.toString(),
        name: show.name 
      }
    } as const} asChild>
      <XStack gap="$3" padding="$3" borderBottomWidth={1} borderBottomColor="$gray0">
        {show.image?.medium && (
          <Image
            source={{ uri: show.image.medium }}
            width={110}
            height={150}
            borderRadius="$2"
          />
        )}
        <YStack flex={1} gap="$1.5">
          <H4 numberOfLines={1} ellipsizeMode="tail">{show.name}</H4>
          {show.rating?.average && (
            <XStack gap="$1" alignItems="center">
              <Paragraph fontWeight="bold">Rating:</Paragraph>
              <Paragraph>{show.rating.average}/10</Paragraph>
            </XStack>
          )}
          {show.genres && show.genres.length > 0 && (
            <XStack flexWrap="wrap" gap="$1">
              {show.genres.map((genre) => (
                <Paragraph key={genre} color="$blue10" fontSize="$1">
                  {genre}
                </Paragraph>
              ))}
            </XStack>
          )}
          {show.summary && (
            <Paragraph 
              numberOfLines={2} 
              ellipsizeMode="tail"
              fontSize="$2"
              color="$gray11"
              lineHeight="$1"
            >
              {show.summary.replace(/<[^>]*>/g, '')}
            </Paragraph>
          )}
        </YStack>
      </XStack>
    </Link>
  );
}
