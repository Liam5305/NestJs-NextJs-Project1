' use client';

import { useState } from 'react';
import { Game, GameGenre, GameStatus } from '@/types/game';
import { gameApi } from '@/services/api';

interface EditGameModalProps {
    game: Game,
    onClose: () => void,
    onGameUpdated: () => void,
}

export default function EditGameModal({ game, onClose, onGameUpdated }: EditGameModalProps) {
    const [formData, setFormData] = useState({
        title: game.title,
        genre: game.genre,
        platform: game.platform,
        status: game.status,
        rating: game.rating ? String(game.rating) : '',
        hoursPlayed: game.hoursPlayed ? String(game.hoursPlayed) : '',
        notes: game.notes || '',
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await gameApi.updateGame(game.id, {
                title: formData.title,
                genre: formData.genre,
                platform: formData.platform,
                status: formData.status,
                rating: formData.rating ? Number(formData.rating) : undefined,
                hoursPlayed: formData.hoursPlayed ? Number(formData.hoursPlayed) : undefined,
                notes: formData.notes || undefined,
            });
            onGameUpdated();
            onClose();
        } catch (error) {
            console.error('Error updating game:', error);
        }
    }

    return (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Edit Game</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Platform *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., PS5, PC, Switch"
              value={formData.platform}
              onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Genre *
            </label>
            <select
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value as GameGenre })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.values(GameGenre).map((genre) => (
                <option key={genre} value={genre}>
                  {genre.replace('_', ' ').toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status *
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as GameStatus })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.values(GameStatus).map((status) => (
                <option key={status} value={status}>
                  {status.replace('_', ' ').toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating (1-10)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hours Played
            </label>
            <input
              type="number"
              min="0"
              value={formData.hoursPlayed}
              onChange={(e) => setFormData({ ...formData, hoursPlayed: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
        >
           Save Changes
        </button>
      </form>
      
    </div>
  </div>
    );
}