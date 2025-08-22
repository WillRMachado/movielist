import { useState, useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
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

const fetchShows = async (query: string) => {
  if (!query) {
    return (await tvmazeApi.getShowsByPage(0)) as Show[];
  }
  const searchResults = (await tvmazeApi.searchShows(query)) as ApiShowResult[];
  return searchResults.map((item) => item.show);
};

export const withShowsData = (WrappedComponent: React.ComponentType<any>) => {
  return function WithShowsDataHOC(props: any) {
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

    // Debounce the search query
    const debouncedSetSearchQuery = useMemo(
      () =>
        debounce((query: string) => {
          setDebouncedSearchQuery(query);
        }, 500),
      []
    );

    const { data: shows = [], isLoading, isError } = useQuery({
      queryKey: ['shows', debouncedSearchQuery],
      queryFn: () => fetchShows(debouncedSearchQuery),
      enabled: true,
    });

    const handleSearch = useCallback(
      (text: string) => {
        setSearchQuery(text);
        debouncedSetSearchQuery(text);
      },
      [debouncedSetSearchQuery]
    );

    // Cleanup debounced function on component unmount
    useCallback(() => {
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
        searchQuery={searchQuery}
        onSearchChange={handleSearch}
      />
    );
  };
};
