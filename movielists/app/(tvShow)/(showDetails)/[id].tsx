import { ScrollView } from 'react-native';
import { YStack } from 'tamagui';
import { ShowDetailsContainer } from '../../../features/show-details/ShowDetailsContainer';

export default function ShowDetailsScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <YStack>
        <ShowDetailsContainer />
      </YStack>
    </ScrollView>
  );
}
