// This file provides TypeScript types for expo-router navigation

// Define the parameter types for each route
export type RootStackParamList = {
  // Tab navigator
  '(tabs)': undefined;
  
  // Screens
  'show-details': {
    id: number;
  };
  'episode-details': {
    id: number;
    name: string;
    season: number;
    number: number;
    showName?: string;
  };
  'modal': undefined;
};
