import { Show } from "../../types/tvshow";

const API_BASE_URL = "https://api.tvmaze.com";

export interface ShowWithEmbedded extends Show {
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

async function apiRequest<T>(
  endpoint: string,
  params?: Record<string, string | number>
): Promise<T> {
  const url = new URL(endpoint, API_BASE_URL);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
}

export const tvmazeApi = {
  searchShows: async (query: string): Promise<{ show: Show }[]> => {
    return apiRequest(`/search/shows?q=${encodeURIComponent(query)}`);
  },

  getShowById: async (id: number): Promise<ShowWithEmbedded> => {
    return apiRequest(`/shows/${id}?embed[]=episodes&embed[]=seasons`);
  },

  getEpisodeByNumber: async (
    showId: number,
    season: number,
    number: number
  ): Promise<Episode> => {
    try {
      return await apiRequest<Episode>(`/shows/${showId}/episodebynumber`, {
        season,
        number,
      });
    } catch (error) {
      console.error(
        `Error fetching episode S${season}E${number} for show ${showId}:`,
        error
      );
      throw error;
    }
  },

  getShowsByPage: async (page: number = 0): Promise<Show[]> => {
    try {
      return await apiRequest<Show[]>(`/shows?page=${page}`);
    } catch (error) {
      console.error(`Error fetching shows page ${page}:`, error);
      throw error;
    }
  },

  // getShowEpisodes: async (showId: number): Promise<Episode[]> => {
  //   try {
  //     return await apiRequest<Episode[]>(`/shows/${showId}/episodes`);
  //   } catch (error) {
  //     console.error(`Error fetching episodes for show ${showId}:`, error);
  //     throw error;
  //   }
  // },

  // getShowCast: async (showId: number) => {
  //   try {
  //     return await apiRequest(`/shows/${showId}/cast`);
  //   } catch (error) {
  //     console.error(`Error fetching cast for show ${showId}:`, error);
  //     throw error;
  //   }
  // },

  // getShowSeasons: async (showId: number): Promise<Season[]> => {
  //   try {
  //     return await apiRequest<Season[]>(`/shows/${showId}/seasons`);
  //   } catch (error) {
  //     console.error(`Error fetching seasons for show ${showId}:`, error);
  //     throw error;
  //   }
  // },
};
