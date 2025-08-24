import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "expo-router";
import { Show } from "../../../types/tvshow";
import { tvmazeApi } from "../../../services/tvmaze/tvmazeApi";
import ShowListScreen from "./ShowListScreen";
import {
  useInfiniteQuery,
  useQuery,
  UseQueryResult,
  InfiniteData,
} from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { debounce } from 'lodash';

interface ShowsPageResponse {
  data: Show[];
  nextPage: number | null;
  isLastPage: boolean;
}


const fetchShowsPage = async (
  pageParam: number
): Promise<ShowsPageResponse> => {
  try {
    const pageResults = await tvmazeApi.getShowsByPage(pageParam);
    const isLastPage = pageResults.length === 0;
    return {
      data: pageResults,
      nextPage: isLastPage ? null : pageParam + 1,
      isLastPage,
    };
  } catch (error: any) {
    if (error?.response?.status === 404) {
      return { data: [], nextPage: null, isLastPage: true };
    }
    throw error;
  }
};

const searchShows = async (query: string): Promise<Show[]> => {
  if (!query.trim()) return [];
  const searchResults = await tvmazeApi.searchShows(query);
  return searchResults.map((item: { show: Show }) => item.show);
};

const useShowsQuery = () => {
  return useInfiniteQuery<ShowsPageResponse, Error, InfiniteData<ShowsPageResponse>, string[], number>({
    queryKey: ["shows"],
    queryFn: ({ pageParam }) => {
      return fetchShowsPage(pageParam);
    },
    getNextPageParam: (lastPage) => {
      return lastPage.isLastPage ? null : lastPage.nextPage;
    },
    initialPageParam: 0,
    getPreviousPageParam: () => undefined,
    placeholderData: (previousData) => previousData,
    refetchOnWindowFocus: false,
  });
};

const useSearchShowsQuery = (query: string): UseQueryResult<Show[], Error> => {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => searchShows(query),
    enabled: !!query.trim(),
  });
};

const ShowListWrapper = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);

  const {
    data: showsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching: isFetchingShows,
    isError: isShowsError,
  } = useShowsQuery();

  const {
    data: searchResults = [],
    isFetching: isSearching,
    isError: isSearchError,
  } = useSearchShowsQuery(debouncedSearchQuery);

  const handleShowPress = useCallback(
    (show: Show) => {
      router.push({
        pathname: "/(tvShow)/(showDetails)/[id]" as const,
        params: { id: show.id.toString(), name: show.name },
      } as any);
    },
    [router]
  );

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  const debouncedFetchNextPage = useCallback(
    debounce(() => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }, 300, { leading: true, trailing: false }),
    [hasNextPage, isFetchingNextPage, fetchNextPage]
  );

  useEffect(() => {
    return () => {
      debouncedFetchNextPage.cancel();
    };
  }, [debouncedFetchNextPage]);

  const handleEndReached = useCallback(() => {
    if (debouncedSearchQuery) return; 
    
    if (hasNextPage && !isFetchingNextPage) {
      debouncedFetchNextPage();
    }
  }, [debouncedSearchQuery, hasNextPage, isFetchingNextPage, debouncedFetchNextPage]);

  const shows = debouncedSearchQuery
    ? searchResults
    : showsData?.pages.flatMap((page) => page.data) || [];

  const isLoading = debouncedSearchQuery ? isSearching : isFetchingShows;
  const isError = debouncedSearchQuery ? isSearchError : isShowsError;
  

  return (
    <ShowListScreen
      shows={shows}
      isLoading={isLoading}
      isError={isError}
      isFetchingNextPage={isFetchingNextPage && !debouncedSearchQuery}
      searchQuery={searchQuery}
      onSearchChange={handleSearchChange}
      onEndReached={handleEndReached}
      onShowPress={handleShowPress}
    />
  );
};

export default ShowListWrapper;
