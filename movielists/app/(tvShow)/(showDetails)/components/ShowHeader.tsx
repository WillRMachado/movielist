import { Image, Text, XStack, YStack, H4, Button } from "tamagui";
import { Show } from "../../../../types/tvshow";
import { Feather } from "@expo/vector-icons";

type ShowHeaderProps = {
  show: Show;
  isFavorite: boolean;
  onFavoritePress: () => void;
};

const ShowHeader = ({ show, isFavorite, onFavoritePress }: ShowHeaderProps) => {
  return (
    <XStack gap="$4" alignItems="flex-start">
      {show.image?.medium && (
        <Image 
          source={{ uri: show.image.medium }} 
          width={120}
          height={180}
          borderRadius="$2"
        />
      )}
      <YStack gap="$2" flex={1}>
        <XStack justifyContent="space-between" alignItems="center">
          <H4 flexShrink={1} flexGrow={1} pr="$2">
            {show.name}
          </H4>
          <Button
            size="$3"
            circular
            icon={<Feather name={isFavorite ? 'heart' : 'heart'} size={20} color={isFavorite ? 'red' : 'gray'} />}
            onPress={onFavoritePress}
            unstyled
            pressStyle={{ opacity: 0.8 }}
          />
        </XStack>

        {show.rating?.average && (
          <XStack gap="$2" alignItems="center">
            <Text fontWeight="bold" color="$color11">Rating:</Text>
            <Text color="$color11">{show.rating.average}/10</Text>
          </XStack>
        )}

        {show.schedule && (
          <YStack gap="$1">
            <Text fontWeight="bold" color="$color11">Schedule:</Text>
            <Text color="$color11">
              {show.schedule.days?.join(", ")} {show.schedule.time && `at ${show.schedule.time}`}
            </Text>
          </YStack>
        )}

        {show.genres && show.genres.length > 0 && (
          <YStack gap="$1">
            <Text fontWeight="bold" color="$color11">Genres:</Text>
            <XStack flexWrap="wrap" gap="$2" >
              {show.genres.map((genre) => (
                <Text 
                  key={genre} 
                  color="$blue11" 
                  fontSize="$3"
                  backgroundColor="$blue5"
                  px="$2"
                  py="$1"
                  borderRadius="$10"
                >
                  {genre}
                </Text>
              ))}
            </XStack>
          </YStack>
        )}
      </YStack>
    </XStack>
  );
};

export default ShowHeader;
