import React from 'react';
import { FlatList, FlatListProps, ListRenderItem, ViewStyle } from 'react-native';
import { YStack, Paragraph, Spinner, styled } from 'tamagui';

const Container = styled(YStack, {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
});

const Footer = styled(YStack, {
  paddingVertical: '$4',
  alignItems: 'center',
  justifyContent: 'center',
});

const LoadingText = styled(Paragraph, {
  marginTop: '$2',
});

type ListDisplayProps<T> = {
  data: T[];
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T, index: number) => string;
  isLoading?: boolean;
  isError?: boolean;
  loadingText?: string;
  errorText?: string;
  emptyText?: string;
  isFetchingNextPage?: boolean;
  contentContainerStyle?: ViewStyle;
} & Omit<FlatListProps<T>,  'ListFooterComponent'>;

export function ListDisplay<T>({
  data,
  isLoading = false,
  isError = false,
  loadingText = 'Loading...',
  errorText = 'Error loading content. Please try again.',
  emptyText = 'No items found.',
  isFetchingNextPage = false,
  onEndReached,
  contentContainerStyle,
  ...rest
}: ListDisplayProps<T>) {
  const ListFooterComponent = () => {
    if (!isFetchingNextPage) return null;
    return (
      <Footer>
        <Spinner size="small" color="$blue10" />
      </Footer>
    );
  };

  if (isLoading) {
    return (
      <Container>
        <Spinner size="large" color="$blue10" />
        <LoadingText>{loadingText}</LoadingText>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container>
        <Paragraph>{errorText}</Paragraph>
      </Container>
    );
  }

  if (data.length === 0) {
    return (
      <Container>
        <Paragraph>{emptyText}</Paragraph>
      </Container>
    );
  }

  return (
    <FlatList
      data={data}
      ListFooterComponent={ListFooterComponent}
      contentContainerStyle={[
        { flexGrow: 1 },
        contentContainerStyle,
      ]}
      {...rest}
    />
  );
}
