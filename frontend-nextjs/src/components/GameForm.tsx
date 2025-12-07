'use client';

import { useState } from 'react';
import { GameGenre, GameStatus } from '@/types/game';
import { gameApi } from '@/services/api';

interface GameFormProps {
  onGameAdded: () => void;
}

export default function GameForm({ onGameAdded }: GameFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    genre: GameGenre.ACTION,
    platform: '',
    status: GameStatus.WANT_TO_PLAY,
    rating: '',
    hoursPlayed: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await gameApi.createGame({
        title: formData.title,
        genre: formData.genre,
        platform: formData.platform,
        status: formData.status,
        rating: formData.rating ? Number(formData.rating) : undefined,
        hoursPlayed: formData.hoursPlayed ? Number(formData.hoursPlayed) : undefined,
        notes: formData.notes || undefined,
      });
      
      onGameAdded();
      
      // Reset form
      setFormData({
        title: '',
        genre: GameGenre.ACTION,
        platform: '',
        status: GameStatus.WANT_TO_PLAY,
        rating: '',
        hoursPlayed: '',
        notes: '',
      });
    } catch (error) {
      console.error('Error adding game:', error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-8">
      <h2 className="text-2xl font-bold mb-4">Add New Game</h2>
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
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
        >
          Add Game
        </button>
      </form>
    </div>
  );
}