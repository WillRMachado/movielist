import { ChevronDown as ChevronDownIcon } from "@tamagui/lucide-icons";
import { Text, XStack, YStack } from "tamagui";
import type { Episode } from "./EpisodeCard";
import EpisodeCard from "./EpisodeCard";

type Season = {
  id: number;
  number: number;
};

type SeasonAccordionProps = {
  seasons: Season[];
  episodesBySeason: Record<number, Episode[]>;
  expandedSeasons: Record<number, boolean>;
  onToggleSeason: (seasonNumber: number) => void;
  onEpisodePress: (episode: Episode) => void;
};

const SeasonAccordion = ({
  seasons,
  episodesBySeason,
  expandedSeasons,
  onToggleSeason,
  onEpisodePress,
}: SeasonAccordionProps) => (
  <YStack pb="$10">
    {seasons.map((season) => {
      const isExpanded = !!expandedSeasons[season.number];
      const episodes = episodesBySeason[season.number] || [];
      
      return (
        <YStack key={season.id} mb={isExpanded ? "$4" : "$2"}>
          <XStack
            onPress={() => onToggleSeason(season.number)}
            justifyContent="space-between"
            alignItems="center"
          >
            <XStack gap="$2" alignItems="center">
              <ChevronDownIcon
                animation="quick"
                rotate={isExpanded ? "180deg" : "0deg"}
              />
              <Text fontWeight="600">
                Season {season.number} ({episodes.length} episodes)
              </Text>
            </XStack>
          </XStack>

          {isExpanded && (
            <YStack>
              {episodes.map((episode) => (
                <EpisodeCard
                  key={episode.id}
                  episode={episode}
                  onPress={onEpisodePress}
                />
              ))}
            </YStack>
          )}
        </YStack>
      );
    })}
  </YStack>
);

export default SeasonAccordion;
