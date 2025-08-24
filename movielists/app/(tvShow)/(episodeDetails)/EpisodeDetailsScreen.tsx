import { H4, H5, Image, Text, XStack, YStack, styled } from "tamagui";
import { LoadingDisplay } from "../../../components/LoadingDisplay";
import { ErrorDisplay } from "../../../components/ErrorDisplay";

const StyledImage = styled(Image, {
  width: "100%",
  aspectRatio: 16 / 9,
  borderRadius: "$4",
  backgroundColor: "$gray5",
});

const Section = styled(YStack, {
  gap: "$2",
  paddingVertical: "$2",
});

const InfoRow = styled(XStack, {
  gap: "$2",
  alignItems: "center",
});

const SummaryText = styled(Text, {
  lineHeight: 24,
  color: "$color11",
});

interface EpisodeDetailsScreenProps {
  episode: {
    id: number;
    name: string;
    season: number;
    number: number;
    summary?: string;
    airdate?: string;
    runtime?: number;
    image?: {
      medium: string;
      original: string;
    };
    show?: {
      name: string;
      image?: {
        medium: string;
        original: string;
      };
    };
  } | null;
  loading: boolean;
  error: string | null;
}

export default function EpisodeDetailsScreen({
  episode,
  loading,
  error,
}: EpisodeDetailsScreenProps) {
  if (loading) {
    return <LoadingDisplay />;
  }

  if (error || !episode) {
    return <ErrorDisplay text={error || "Episode not found"} />;
  }

  return (
    <YStack flex={1} padding="$4" gap="$4" backgroundColor="$background">
      <YStack gap="$2">
        <H4>
          Season {episode.season}, Episode {episode.number}
        </H4>
      </YStack>

      {episode.image?.medium && (
        <StyledImage source={{ uri: episode.image.medium }} />
      )}

      <Section>
        {episode.airdate && (
          <InfoRow>
            <Text color="$color11" fontWeight="600">
              Airdate:
            </Text>
            <Text color="$color11">
              {new Date(episode.airdate).toLocaleDateString()}
            </Text>
          </InfoRow>
        )}

        {episode.runtime && (
          <InfoRow>
            <Text color="$color11" fontWeight="600">
              Runtime:
            </Text>
            <Text color="$color11">{episode.runtime} minutes</Text>
          </InfoRow>
        )}
      </Section>

      {episode.summary && (
        <Section>
          <H5 color="$color12" marginBottom="$2">
            Summary
          </H5>
          <SummaryText>{episode.summary.replace(/<[^>]*>/g, "")}</SummaryText>
        </Section>
      )}
    </YStack>
  );
}
