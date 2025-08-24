import { Image, Text, XStack, YStack, styled } from "tamagui";

export type Episode = {
  id: number;
  name: string;
  season: number;
  number: number;
  summary?: string;
  image?: {
    medium: string;
    original: string;
  };
};

type EpisodeCardProps = {
  episode: Episode;
  onPress: (episode: Episode) => void;
};

const Card = styled(YStack, {
  backgroundColor: "$gray0",
  borderRadius: "$4",
  padding: "$3",
  marginBottom: "$2",
  cursor: "pointer",
  overflow: "hidden",
});

const EpisodeImage = styled(Image, {
  width: 100,
  height: 60,
  borderRadius: "$2",
});

const EpisodeCard = ({ episode, onPress }: EpisodeCardProps) => (
  <Card onPress={() => onPress(episode)}>
    <XStack gap="$3">
      {episode.image?.medium && (
        <EpisodeImage
          source={{ uri: episode.image.medium }}
        />
      )}
      <YStack flex={1} space="$1.5">
        <Text 
          fontWeight="bold" 
          numberOfLines={1} 
          ellipsizeMode="tail"
          fontSize="$4"
        >
          {episode.name}
        </Text>
        <Text color="$gray11" fontSize="$3">
          S{episode.season} • E{episode.number.toString().padStart(2, '0')}
        </Text>
        {episode.summary && (
          <Text 
            numberOfLines={2} 
            color="$gray10"
            fontSize="$3"
            lineHeight={18}
            marginTop="$1"
          >
            {episode.summary.replace(/<[^>]*>/g, "")}
          </Text>
        )}
      </YStack>
    </XStack>
  </Card>
);

export default EpisodeCard;
