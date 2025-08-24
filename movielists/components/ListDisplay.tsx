import {
  FlatList,
  FlatListProps,
  ListRenderItem,
  ViewStyle,
} from "react-native";
import { ListFooter } from "./ListFooter";
import { LoadingDisplay } from "./LoadingDisplay";
import { ErrorDisplay } from "./ErrorDisplay";
import { EmptyDisplay } from "./EmptyDisplay";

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
} & Omit<
  FlatListProps<T>,
  "ListFooterComponent" | "data" | "renderItem" | "keyExtractor"
>;

export function ListDisplay<T>({
  data,
  isLoading = false,
  isError = false,
  loadingText = "Loading...",
  errorText = "Error loading content. Please try again.",
  emptyText = "No items found.",
  isFetchingNextPage = false,
  contentContainerStyle,
  ...rest
}: ListDisplayProps<T>) {
  return (
    <FlatList
      data={data}
      ListEmptyComponent={
        isLoading ? (
          <LoadingDisplay />
        ) : isError ? (
          <ErrorDisplay />
        ) : (
          <EmptyDisplay />
        )
      }

      onEndReachedThreshold={0.5} // Trigger when user scrolls within half a screen length of the bottom
      ListFooterComponent={isFetchingNextPage ? <ListFooter isLoading={true} /> : null}
      contentContainerStyle={[{ flexGrow: 1 }, contentContainerStyle]}
      onEndReached={rest.onEndReached}
      {...rest}
    />
  );
}
