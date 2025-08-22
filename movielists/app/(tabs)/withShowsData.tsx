import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import debounce from 'lodash/debounce';
import { tvmazeApi } from '../../services/tvmaze/tvmazeApi';

export interface Show {
  id: number;
  name: string;
  image?: {
    medium: string;
    original: string;
  };
  summary?: string;
  rating?: {
    average?: number;
  };
  genres?: string[];
}

interface ApiShowResult {
  show: Show;
}

type ShowResponse = Show[] | ApiShowResult[];

const PAGE_SIZE = 10;

const fetchShows = async ({ pageParam = 0, query = '' }) => {
  if (query) {
    const searchResults = (await tvmazeApi.searchShows(query)) as ApiShowResult[];
    return { data: searchResults.map((item) => item.show), nextPage: null };
  }
  const data = (await tvmazeApi.getShowsByPage(pageParam)) as Show[];
  return { 
    data, 
    nextPage: data.length === PAGE_SIZE ? pageParam + 1 : null 
  };
};

export const withShowsData = (WrappedComponent: React.ComponentType<any>) => {
  return function WithShowsDataHOC(props: any) {
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useRef('');

    // Debounce the search query
    const debouncedSetSearchQuery = useMemo(
      () =>
        debounce((query: string) => {
          debouncedSearchQuery.current = query;
          refetch();
        }, 500),
      []
    );

    const {
      data,
      fetchNextPage,
      hasNextPage,
      isFetchingNextPage,
      isLoading,
      isError,
      refetch,
    } = useInfiniteQuery({
      queryKey: ['shows', debouncedSearchQuery.current],
      queryFn: ({ pageParam = 0 }) => fetchShows({ 
        pageParam, 
        query: debouncedSearchQuery.current 
      }),
      getNextPageParam: (lastPage) => lastPage.nextPage,
      initialPageParam: 0,
      enabled: true,
    });

    const handleSearchChange = useCallback(
      (text: string) => {
        setSearchQuery(text);
        debouncedSetSearchQuery(text);
      },
      [debouncedSetSearchQuery]
    );

    // Flatten the pages array
    const shows = useMemo(() => {
      return data?.pages.flatMap(page => page.data) || [];
    }, [data]);

    const handleLoadMore = useCallback(() => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    // Cleanup debounced function on component unmount
    useEffect(() => {
      return () => {
        debouncedSetSearchQuery.cancel();
      };
    }, [debouncedSetSearchQuery]);

    return (
      <WrappedComponent
        {...props}
        shows={shows}
        isLoading={isLoading}
        isError={isError}
        isFetchingNextPage={isFetchingNextPage}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onEndReached={handleLoadMore}
      />
    );
  };
};
