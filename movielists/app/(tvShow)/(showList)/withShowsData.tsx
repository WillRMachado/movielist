import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useInfiniteQuery, QueryFunctionContext } from '@tanstack/react-query';
import debounce from 'lodash/debounce';
import { tvmazeApi } from '../../../services/tvmaze/tvmazeApi';
import { Show } from '../../../types/tvshow';

interface ApiShowResult {
  show: Show;
}

interface FetchShowsParams {
  pageParam: number;
  query: string;
}

interface FetchShowsResult {
  data: Show[];
  nextPage: number | null;
}

const PAGE_SIZE = 10;

const fetchShows = async ({ 
  pageParam = 0, 
  query = '' 
}: FetchShowsParams): Promise<FetchShowsResult> => {
  try {
    if (query) {
      const searchResults = await tvmazeApi.searchShows(query) as ApiShowResult[];
      return { 
        data: searchResults.map((item) => item.show), 
        nextPage: null 
      };
    }
    const data = await tvmazeApi.getShowsByPage(pageParam) as Show[];
    return { 
      data, 
      nextPage: data.length === PAGE_SIZE ? pageParam + 1 : null 
    };
  } catch (error) {
    console.error('Error fetching shows:', error);
    return { data: [], nextPage: null };
  }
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

    const queryFn = useCallback(
      async (context) => {
        const query = Array.isArray(context.queryKey) && context.queryKey.length > 1 
          ? String(context.queryKey[1]) 
          : '';
        return fetchShows({
          pageParam: context.pageParam || 0,
          query
        });
      },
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
      queryFn,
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
    const shows: Show[] = useMemo(() => {
      if (!data?.pages) return [];
      return data.pages.flatMap((page) => page.data).filter((show): show is Show => {
        // Ensure all required Show properties are present
        return (
          show && 
          typeof show.id === 'number' && 
          typeof show.name === 'string' &&
          typeof show.url === 'string' &&
          typeof show.type === 'string' &&
          typeof show.language === 'string' &&
          typeof show.status === 'string' &&
          Array.isArray(show.genres)
        );
      });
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
    }, []);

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

export default withShowsData;