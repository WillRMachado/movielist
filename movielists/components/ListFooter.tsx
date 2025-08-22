import { Spinner } from 'tamagui';
import { View } from 'react-native';

export function ListFooter({ isLoading }: { isLoading: boolean }) {
  if (!isLoading) return null;
  
  return (
    <View style={{ paddingVertical: 12, alignItems: 'center' }}>
      <Spinner size="small" color="$blue10" />
    </View>
  );
}
