const API_BASE_URL = 'https://api.tvmaze.com';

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
  schedule?: {
    time: string;
    days: string[];
  };
  _embedded?: {
    episodes: Episode[];
    seasons: Season[];
  };
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number;
  summary?: string;
  image?: {
    medium: string;
    original: string;
  };
  airdate?: string;
  airtime?: string;
  runtime?: number;
}

export interface Season {
  id: number;
  number: number;
  episodeOrder: number;
}

interface ApiShowResult {
  show: Show;
}

// Helper function to handle API requests
async function apiRequest<T>(endpoint: string, params?: Record<string, string | number>): Promise<T> {
  const url = new URL(endpoint, API_BASE_URL);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
}

// TVMaze API service
export const tvmazeApi = {
  // Search for shows
  searchShows: async (query: string) => {
    try {
      return await apiRequest('/search/shows', { q: query });
    } catch (error) {
      console.error('Error searching shows:', error);
      throw error;
    }
  },

  // Get show details by ID
  getShowById: async (id: number): Promise<Show> => {
    try {
      const show = await apiRequest<Show>(`/shows/${id}`);
      return {
        ...show,
        _embedded: {
          episodes: await tvmazeApi.getShowEpisodes(id),
          seasons: await tvmazeApi.getShowSeasons(id),
        },
      };
    } catch (error) {
      console.error(`Error fetching show with ID ${id}:`, error);
      throw error;
    }
  },

  // Get show episodes
  getShowEpisodes: async (showId: number): Promise<Episode[]> => {
    try {
      return await apiRequest<Episode[]>(`/shows/${showId}/episodes`);
    } catch (error) {
      console.error(`Error fetching episodes for show ${showId}:`, error);
      throw error;
    }
  },

  // Get specific episode by number
  getEpisodeByNumber: async (showId: number, season: number, number: number): Promise<Episode> => {
    try {
      return await apiRequest<Episode>(`/shows/${showId}/episodebynumber`, { season, number });
    } catch (error) {
      console.error(`Error fetching episode S${season}E${number} for show ${showId}:`, error);
      throw error;
    }
  },

  // Get show cast
  getShowCast: async (showId: number) => {
    try {
      return await apiRequest(`/shows/${showId}/cast`);
    } catch (error) {
      console.error(`Error fetching cast for show ${showId}:`, error);
      throw error;
    }
  },

  // Get show seasons
  getShowSeasons: async (showId: number): Promise<Season[]> => {
    try {
      return await apiRequest<Season[]>(`/shows/${showId}/seasons`);
    } catch (error) {
      console.error(`Error fetching seasons for show ${showId}:`, error);
      throw error;
    }
  },

  // Get shows by page (20 shows per page)
  getShowsByPage: async (page: number = 0): Promise<Show[]> => {
    try {
      return await apiRequest<Show[]>('/shows', { page });
    } catch (error) {
      console.error(`Error fetching shows page ${page}:`, error);
      throw error;
    }
  },
};
