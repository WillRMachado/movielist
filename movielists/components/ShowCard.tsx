import { TouchableOpacity } from 'react-native';
import { H4, Image, Paragraph, XStack, YStack, Button } from 'tamagui';
import { Feather } from '@expo/vector-icons';
import { Show } from '../types/tvshow';
import { ShowWithEmbedded } from '../services/tvmaze/tvmazeApi';

interface ShowCardProps {
  show: Show | ShowWithEmbedded;
  isFavorite: boolean;
  onPress?: (show: Show) => void;
  onFavoritePress?: (showId: number) => void;
}

export function ShowCard({ show, isFavorite, onPress, onFavoritePress }: ShowCardProps) {
  return (
    <TouchableOpacity 
      onPress={() => onPress?.(show)}
      activeOpacity={0.7}
    >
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
          <XStack justifyContent="space-between" alignItems="center">
            {show.rating?.average && (
              <XStack gap="$1" alignItems="center">
                <Paragraph fontWeight="bold">Rating:</Paragraph>
                <Paragraph>{show.rating.average}/10</Paragraph>
              </XStack>
            )}
            <Button
              size="$2"
              circular
              icon={<Feather name={isFavorite ? 'heart' : 'heart'} size={20} color={isFavorite ? 'red' : 'gray'} />}
              onPress={() => onFavoritePress?.(show.id)}
              unstyled
              pressStyle={{ opacity: 0.8 }}
            />
          </XStack>
          {show.summary && (
            <Paragraph 
              numberOfLines={2} 
              ellipsizeMode="tail"
              fontSize="$2"
              color="$gray11"
              lineHeight="$1"
            >
              {show.summary?.replace(/<[^>]*>/g, '') || ''}
            </Paragraph>
          )}
        </YStack>
      </XStack>
    </TouchableOpacity>
  );
}
