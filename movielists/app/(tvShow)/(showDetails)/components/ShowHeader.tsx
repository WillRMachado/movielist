import { Image, Text, XStack, YStack, H4 } from "tamagui";
import { ShowDetails } from "../../../../features/show-details/hooks/useShowDetails";

type ShowHeaderProps = {
  show: ShowDetails;
};

const ShowHeader = ({ show }: ShowHeaderProps) => {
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
        <H4>
          {show.name}
        </H4>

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
