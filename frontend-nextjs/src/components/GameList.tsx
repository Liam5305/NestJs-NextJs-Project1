import { Game, GameStatus } from '@/types/game';
import { useState as reactUseState } from 'react';
import EditGameModal from './EditGameModal';

interface GameListProps {
  games: Game[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Game>) => void;
  onRefresh: () => void;
}

export default function GameList({ games, onDelete, onUpdate, onRefresh }: GameListProps) {
  const [editingGame, setEditingGame] = reactUseState<Game | null>(null);
  const getStatusColor = (status: GameStatus) => {
    switch (status) {
      case GameStatus.COMPLETED:
        return 'bg-green-100 text-green-800';
      case GameStatus.CURRENTLY_PLAYING:
        return 'bg-blue-100 text-blue-800';
      case GameStatus.WANT_TO_PLAY:
        return 'bg-purple-100 text-purple-800';
      case GameStatus.ABANDONED:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatStatus = (status: GameStatus) => {
    return status.replace('_', ' ').toUpperCase();
  };

  if (games.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg shadow text-center">
        <p className="text-gray-500 text-lg">No games yet. Add your first game!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {games.map((game) => (
        <div key={game.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-gray-900">{game.title}</h3>
            <button
              onClick={() => setEditingGame(game)}
              className="text-blue-500 hover:text-blue-700 mr-2"
              title="Edit game"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(game.id)}
              className="text-red-500 hover:text-red-700"
              title="Delete game"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2 mb-4">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Platform:</span> {game.platform}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Genre:</span> {game.genre.toUpperCase()}
            </p>
            {game.rating && (
              <p className="text-sm text-gray-600">
                <span className="font-medium">Rating:</span> {game.rating}/10 ⭐
              </p>
            )}
            {game.hoursPlayed !== undefined && (
              <p className="text-sm text-gray-600">
                <span className="font-medium">Hours:</span> {game.hoursPlayed}h
              </p>
            )}
          </div>

          <div className="mb-4">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(game.status)}`}>
              {formatStatus(game.status)}
            </span>
          </div>

          {game.notes && (
            <p className="text-sm text-gray-600 italic mb-4">"{game.notes}"</p>
          )}

          <div className="flex gap-2">
            <select
              value={game.status}
              onChange={(e) => onUpdate(game.id, { status: e.target.value as GameStatus })}
              className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.values(GameStatus).map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
      {editingGame && (
  <EditGameModal
    game={editingGame}
    onClose={() => setEditingGame(null)}
    onGameUpdated={onRefresh}
  />
)}
    </div>
  );
}