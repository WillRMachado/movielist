import { Link } from 'expo-router';
import { H3, Image, Paragraph, XStack, YStack } from 'tamagui';
import { Show } from '../app/(tabs)/withShowsData';

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  return (
    <Link href={`/show-details?id=${show.id}`} asChild>
      <XStack gap="$3" padding="$3" borderBottomWidth={1} borderBottomColor="$gray0">
        {show.image?.medium && (
          <Image
            source={{ uri: show.image.medium }}
            width={80}
            height={120}
            borderRadius="$2"
            resizeMode="cover"
          />
        )}
        <YStack flex={1} gap="$1.5">
          <H3 numberOfLines={1} ellipsizeMode="tail">{show.name}</H3>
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
