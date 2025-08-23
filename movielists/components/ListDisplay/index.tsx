import { FlatList, FlatListProps, ListRenderItem, ViewStyle } from 'react-native';
import { ListFooter } from './components/ListFooter';
import { LoadingDisplay } from './components/LoadingDisplay';
import { ErrorDisplay } from './components/ErrorDisplay';
import { EmptyDisplay } from './components/EmptyDisplay';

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
} & Omit<FlatListProps<T>, 'ListFooterComponent' | 'data' | 'renderItem' | 'keyExtractor'>;

export function ListDisplay<T>({
  data,
  isLoading = false,
  isError = false,
  loadingText = 'Loading...',
  errorText = 'Error loading content. Please try again.',
  emptyText = 'No items found.',
  isFetchingNextPage = false,
  contentContainerStyle,
  ...rest
}: ListDisplayProps<T>) {
  if (isLoading) {
    return <LoadingDisplay text={loadingText} />;
  }

  if (isError) {
    return <ErrorDisplay text={errorText} />;
  }

  if (data.length === 0) {
    return <EmptyDisplay text={emptyText} />;
  }

  return (
    <FlatList
      data={data}
      ListFooterComponent={<ListFooter isVisible={isFetchingNextPage} />}
      contentContainerStyle={[
        { flexGrow: 1 },
        contentContainerStyle,
      ]}
      {...rest}
    />
  );
}
