'use client';

import { useEffect, useState } from 'react';
import { Game, GameStats } from '@/types/game';
import { gameApi } from '@/services/api';
import GameList from '@/components/GameList';
import GameForm from '@/components/GameForm';
import StatsCard from '@/components/StatsCard';

export default function Home() {
    const [games, setGames] = useState<Game[]>([]);
    const [stats, setStats] = useState<GameStats | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [gamesData, statsData] = await Promise.all([
                gameApi.getAllGames(),
                gameApi.getStats(),
            ]);
            setGames(gamesData);
            setStats(statsData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    fetchData();
  }, []);

  const handleGameAdded = () => {
    setShowForm(false);
    fetchData();
  };

  const handleGameDeleted = async (id: string) => {
    try {
      await gameApi.deleteGame(id);
      fetchData();
    } catch (error) {
      console.error('Error deleting game:', error);
    }
  };

  const handleGameUpdated = async (id: string, updates: Partial<Game>) => {
    try {
      await gameApi.updateGame(id, updates);
      fetchData();
    } catch (error) {
      console.error('Error updating game:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🎮 Game Collection Tracker
          </h1>
          <p className="text-gray-600">Track your gaming journey</p>
        </div>

        {stats && <StatsCard stats={stats} />}

        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {showForm ? 'Cancel' : '+ Add New Game'}
          </button>
        </div>

        {showForm && <GameForm onGameAdded={handleGameAdded} />}

        <GameList
          games={games}
          onDelete={handleGameDeleted}
          onUpdate={handleGameUpdated}
          onRefresh={fetchData}
        />
      </div>
    </main>
  );
}