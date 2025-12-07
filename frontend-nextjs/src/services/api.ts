import { Game, GameStats } from '@/types/game';

const API_BASE_URL = 'http://localhost:3001';

export const gameApi = {
  async getAllGames(): Promise<Game[]> {
    const response = await fetch(`${API_BASE_URL}/games`);
    return response.json();
  },

  async getGameById(id: string): Promise<Game> {
    const response = await fetch(`${API_BASE_URL}/games/${id}`);
    return response.json();
  },

  async createGame(game: Omit<Game, 'id' | 'dateAdded'>): Promise<Game> {
    const response = await fetch(`${API_BASE_URL}/games`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(game),
    });
    return response.json();
  },

  async updateGame(id: string, updates: Partial<Game>): Promise<Game> {
    const response = await fetch(`${API_BASE_URL}/games/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    return response.json();
  },

  async deleteGame(id: string): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/games/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  async getStats(): Promise<GameStats> {
    const response = await fetch(`${API_BASE_URL}/games/stats`);
    return response.json();
  },
};