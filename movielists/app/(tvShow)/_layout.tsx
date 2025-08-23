import { Stack } from "expo-router";
import { useTheme } from "tamagui";
import { RootStackParamList } from "../../types/navigation";

export default function TVShowLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.background.val,
        },
        headerTitleStyle: {
          color: theme.color.val,
        },
        headerTintColor: theme.color.val,
        headerBackTitle: "Back",
      }}
    >
      <Stack.Screen
        name="(showList)/index"
        options={{
          title: "TV Shows",
        }}
      />
      <Stack.Screen
        name="(showDetails)/[id]"
        options={({ route }) => ({
          title: (route.params as RootStackParamList['(tvShow)/(showDetails)/[id]'])?.name || "Show Details",
          headerBackTitle: "TV Shows",
        })}
      />
      <Stack.Screen
        name="(episodeDetails)/[id]"
        options={({ route }) => {
          const params = route.params as RootStackParamList['(tvShow)/(episodeDetails)/[id]'];
          return {
            title: params?.name || "Episode Details",
            headerBackTitle: params?.showName || "Back to Show",
          };
        }}
      />
    </Stack>
  );
}
