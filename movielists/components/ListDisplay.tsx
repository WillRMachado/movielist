import React from 'react';
import { FlatList, FlatListProps, ListRenderItem, StyleSheet, View, ViewStyle } from 'react-native';
import { YStack, Paragraph, Spinner } from 'tamagui';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 8,
  },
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
      <View style={styles.footer}>
        <Spinner size="small" color="$blue10" />
      </View>
    );
  };

  const containerStyle = styles.container;

  if (isLoading) {
    return (
      <View style={containerStyle}>
        <Spinner size="large" color="$blue10" />
        <Paragraph style={styles.loadingText}>{loadingText}</Paragraph>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={containerStyle}>
        <Paragraph>{errorText}</Paragraph>
      </View>
    );
  }

  if (data.length === 0) {
    return (
      <View style={containerStyle}>
        <Paragraph>{emptyText}</Paragraph>
      </View>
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
