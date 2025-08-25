export interface Show {
  id: number;
  name: string;
  summary?: string;
  image?: {
    medium?: string;
    original?: string;
  };
  rating?: {
    average?: number;
  };
  genres?: string[];
  status?: string;
  runtime?: number;
  premiered?: string;
  network?: {
    name?: string;
    country?: {
      name?: string;
      code?: string;
      timezone?: string;
    };
  };
  webChannel?: {
    name?: string;
    country?: {
      name?: string;
      code?: string;
      timezone?: string;
    };
  };
  schedule?: {
    time?: string;
    days?: string[];
  };
}

export interface ShowCardProps {
  show: Show;
  isFavorite: boolean;
  onFavoritePress?: (showId: number) => void;
}
