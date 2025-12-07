import { GameStats } from '@/types/game';

interface StatsCardProps {
  stats: GameStats;
}

export default function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 text-sm">Total Games</p>
        <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 text-sm">Completed</p>
        <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 text-sm">Currently Playing</p>
        <p className="text-3xl font-bold text-blue-600">{stats.currentlyPlaying}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 text-sm">Want to Play</p>
        <p className="text-3xl font-bold text-purple-600">{stats.wantToPlay}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 text-sm">Total Hours</p>
        <p className="text-3xl font-bold text-orange-600">{stats.totalHoursPlayed}</p>
      </div>
    </div>
  );
}