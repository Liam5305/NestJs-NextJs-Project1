import { Injectable } from '@nestjs/common';
import { Game, GameStatus, GameGenre } from './game.interface';

@Injectable()
export class GamesService {
  private games: Game[] = [];

  getAllGames(): Game[] {
    return this.games;
  }

  getGameById(id: string): Game | undefined {
    return this.games.find((game) => game.id === id);
  }

  getGamesByStatus(status: GameStatus): Game[] {
    return this.games.filter((game) => game.status === status);
  }

  getGameByGenre(genre: GameGenre): Game[] {
    return this.games.filter((game) => game.genre === genre);
  }

  createGame(gameData: Omit<Game, 'id' | 'dateAdded'>): Game {
    const game: Game = {
      ...gameData,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    };
    this.games.push(game);
    return game;
  }

  updateGame(id: string, updates: Partial<Game>): Game | undefined {
    const game = this.getGameById(id);
    if (game) {
      Object.assign(game, updates);

      // Auto-set completion date if status changed to completed
      if (updates.status === GameStatus.COMPLETED && !game.dateCompleted) {
        game.dateCompleted = new Date().toISOString();
      }
    }
    return game;
  }

  deleteGame(id: string): boolean {
    const initialLength = this.games.length;
    this.games = this.games.filter((game) => game.id !== id);
    return this.games.length < initialLength;
  }

  getStats() {
    return {
      total: this.games.length,
      completed: this.games.filter((g) => g.status === GameStatus.COMPLETED)
        .length,
      currentlyPlaying: this.games.filter(
        (g) => g.status === GameStatus.CURRENTLY_PLAYING,
      ).length,
      wantToPlay: this.games.filter((g) => g.status === GameStatus.WANT_TO_PLAY)
        .length,
      totalHoursPlayed: this.games.reduce(
        (sum, g) => sum + (g.hoursPlayed || 0),
        0,
      ),
    };
  }
}
