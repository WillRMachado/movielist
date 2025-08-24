import { Spinner, Paragraph, styled } from 'tamagui';
import { YStack } from 'tamagui';

const Container = styled(YStack, {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
});

const LoadingText = styled(Paragraph, {
  marginTop: '$2',
});

export const LoadingDisplay = ({ text = 'Loading...' }: { text?: string }) => (
  <Container>
    <Spinner size="large" color="$blue10" />
    <LoadingText>{text}</LoadingText>
  </Container>
);
