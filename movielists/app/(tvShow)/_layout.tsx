import { Link, Stack } from "expo-router";
import { Button, useTheme } from "tamagui";
import { Atom } from "@tamagui/lucide-icons";
import { RouteProp } from "@react-navigation/native";

type ShowDetailsParams = {
  id: string;
  name?: string;
};

type RootStackParamList = {
  "(showList)/index": undefined;
  "(showDetails)/[id]": ShowDetailsParams;
  "(episodeDetails)/[id]": { id: string };
};

export default function StackLayout() {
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
          title: (route.params as ShowDetailsParams)?.name || "Show",
        })}
      />
      <Stack.Screen
        name="(episodeDetails)/[id]"
        options={({ route }) => ({
          title: (route.params as ShowDetailsParams)?.name || "Episode",
        })}
      />
    </Stack>
  );
}
