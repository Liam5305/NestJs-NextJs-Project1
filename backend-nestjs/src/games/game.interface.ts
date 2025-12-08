export enum GameStatus {
  WANT_TO_PLAY = 'want_to_play',
  CURRENTLY_PLAYING = 'currently_playing',
  COMPLETED = 'completed',
  ABANDONED = 'abandoned',
}

export enum GameGenre {
  ACTION = 'action',
  RPG = 'rpg',
  STRATEGY = 'strategy',
  SPORTS = 'sports',
  RACING = 'racing',
  ADVENTURE = 'adventure',
  SHOOTER = 'shooter',
  PUZZLE = 'puzzle',
  SIMULATION = 'simulation',
  PLATFORMER = 'platformer',
  MMO = 'mmo',
  HORROR = 'horror',
  FIGHTING = 'fighting',
  OTHER = 'other',
}

export interface Game {
  id: string;
  title: string;
  genre: GameGenre;
  platform: string;
  status: GameStatus;
  rating?: number;
  hoursPlayed?: number;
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
