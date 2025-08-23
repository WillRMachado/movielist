import { useState, useCallback, useMemo, useEffect } from "react";
import { useRouter } from "expo-router";
import { Show } from "../../../types/tvshow";
import { tvmazeApi } from "../../../services/tvmaze/tvmazeApi";
import ShowListScreen from "./ShowListScreen";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { debounce } from 'lodash';

interface ApiShowResult {
  show: Show;
}

const fetchShowsPage = async ({ pageParam = 0, query = "" }) => {

  const isSearch = !!query;
  if (isSearch) {
    const searchResults = (await tvmazeApi.searchShows(
      query
    )) as ApiShowResult[];
    return {
      data: searchResults.map((item) => item.show),
      nextPage: null,
      isLastPage: true,
    };
  } else {
    try {
      const pageResults = (await tvmazeApi.getShowsByPage(pageParam)) as Show[];
      return {
        data: pageResults,
        nextPage: pageParam + 1,
        isLastPage: false,
      };
    } catch (error: any) {
      if (error?.response?.status === 404) {
        return { data: [], nextPage: null, isLastPage: true };
      }
      throw error;
    }
  }
};

const ShowListWrapper = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isError,
  } = useInfiniteQuery({
    queryKey: ["shows", debouncedSearchQuery],
    queryFn: ({ pageParam = 0 }) =>
      fetchShowsPage({ pageParam, query: debouncedSearchQuery }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
  });

  const handleShowPress = useCallback(
    (show: Show) => {
      router.push({
        pathname: "/(tvShow)/(showDetails)/[id]",
        params: { id: show.id, name: show.name },
      });
    },
    [router]
  );

  const shows = data?.pages.flatMap((page) => page.data) || [];

  const isSearching =
    isFetching && !isFetchingNextPage && !!debouncedSearchQuery;

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  const debouncedFetchNextPage = useCallback(
    debounce(() => {
      if (hasNextPage && !isFetchingNextPage && !isSearching && !searchQuery) {
        fetchNextPage();
      }
    }, 50),
    [hasNextPage, isFetchingNextPage, isSearching, searchQuery, fetchNextPage]
  );


  const handleEndReached = useCallback(() => {
    debouncedFetchNextPage();
  }, [debouncedFetchNextPage]);


  useEffect(() => {
    return () => {
      debouncedFetchNextPage.cancel();
    };
  }, [debouncedFetchNextPage]);


  return (
    <ShowListScreen
      shows={shows}
      isLoading={isFetching}
      isError={isError}
      isFetchingNextPage={isFetchingNextPage}
      searchQuery={searchQuery}
      onSearchChange={handleSearchChange}
      onEndReached={handleEndReached}
      onShowPress={handleShowPress}
    />
  );
};

export default ShowListWrapper;
