import { Paragraph, styled } from 'tamagui';
import { YStack } from 'tamagui';

const Container = styled(YStack, {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$4',
});

export const ErrorDisplay = ({ text = 'An error occurred' }: { text?: string }) => (
  <Container>
    <Paragraph textAlign="center">{text}</Paragraph>
  </Container>
);
