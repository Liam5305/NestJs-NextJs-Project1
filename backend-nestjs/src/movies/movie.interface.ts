export enum MovieStatus {
  WANT_TO_WATCH = 'want_to_watch',
  CURRENTLY_WATCHING = 'currently_watching',
  COMPLETED = 'completed',
  ABANDONED = 'abandoned',
}

export enum MovieGenre {
  ACTION = 'action',
  COMEDY = 'comedy',
  DRAMA = 'drama',
  HORROR = 'horror',
  ROMANCE = 'romance',
  SCI_FI = 'sci_fi',
  DOCUMENTARY = 'documentary',
  ANIMATION = 'animation',
  THRILLER = 'thriller',
  FANTASY = 'fantasy',
}

export interface Movie {
  id: string;
  title: string;
  genre: MovieGenre;
  status: MovieStatus;
  rating?: number;
  durationMinutes?: number;
  notes?: string;
  dateAdded: string;
  dateCompleted?: string;
  isReleased: boolean;
}

export interface GameStats {
  total: number;
  completed: number;
  currentlyPlaying: number;
  wantToPlay: number;
  totalHoursPlayed: number;
}
