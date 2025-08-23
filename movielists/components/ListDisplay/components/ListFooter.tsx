import React from 'react';
import { Spinner, styled } from 'tamagui';
import { YStack } from 'tamagui';

const Footer = styled(YStack, {
  paddingVertical: '$4',
  alignItems: 'center',
  justifyContent: 'center',
});

export const ListFooter = ({ isVisible }: { isVisible: boolean }) => {
  if (!isVisible) return null;
  return (
    <Footer>
      <Spinner size="small" color="$blue10" />
    </Footer>
  );
};
