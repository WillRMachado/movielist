// This file provides TypeScript types for expo-router navigation

// Define the parameter types for each route
export type RootStackParamList = {
  // Main app routes
  '(tvShow)': undefined;
  
  // TV Show routes
  '(tvShow)/(showList)/index': undefined;
  '(tvShow)/(showDetails)/[id]': {
    id: string | number;
    name?: string;
  };
  
  // Episode routes
  '(tvShow)/(episodeDetails)/[id]': {
    id: string | number;
    name?: string;
    showName?: string;
    showId?: string;
    season?: string;
    number?: string;
  };
};
