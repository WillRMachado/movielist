import "../tamagui-web.css";

import { useEffect } from "react";
import { useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { SplashScreen, Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";
import { Provider } from "components/Provider";

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [interLoaded, interError] = useFonts({
    Inter: require("@tamagui/font-inter/otf/Inter-Medium.otf"),
    InterBold: require("@tamagui/font-inter/otf/Inter-Bold.otf"),
  });

  useEffect(() => {
    if (interLoaded || interError) {
      SplashScreen.hideAsync();
    }
  }, [interLoaded, interError]);

  if (!interLoaded && !interError) {
    return null;
  }

  return (
    <Providers>
      <RootLayoutNav />
    </Providers>
  );
}

const Providers = ({ children }: { children: React.ReactNode }) => {
  return <Provider>{children}</Provider>;
};

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

        <Tabs
          screenOptions={{
            tabBarActiveTintColor: colorScheme === "dark" ? "#fff" : "#000",
            tabBarInactiveTintColor: "gray",
            tabBarStyle: {
              backgroundColor: colorScheme === "dark" ? "#1a1a1a" : "#fff",
            },
          }}
        >
          <Tabs.Screen
            name="(tvShow)"
            options={{
              headerShown: false,
              title: "TV Shows",
              tabBarIcon: ({ color }) => (
                <Ionicons name="tv-outline" size={24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="favorites"
            options={{
              title: "Favorites",
              tabBarIcon: ({ color }) => (
                <Ionicons name="heart-outline" size={24} color={color} />
              ),
            }}
          />
        </Tabs>
      </SafeAreaView>
    </ThemeProvider>
  );
}
