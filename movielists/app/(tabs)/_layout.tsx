import { Link, Stack } from 'expo-router'
import { Button, useTheme } from 'tamagui'
import { Atom } from '@tamagui/lucide-icons'

export default function StackLayout() {
  const theme = useTheme()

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
        name="index"
        options={{
          title: 'Home',
          headerRight: () => (
            <Link href="/modal" asChild>
              <Button mr="$4" size="$2.5">
                Hello!
              </Button>
            </Link>
          ),
        }}
      />
      <Stack.Screen
        name="show-details"
        options={{
          title: 'Show Details',
        }}
      />
      <Stack.Screen
        name="episode-details"
        options={{
          title: 'Episode Details',
        }}
      />
    </Stack>
  )
}
