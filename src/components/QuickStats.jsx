import React from 'react';
import { BookOpen, Trophy, Clock, Star } from 'lucide-react';

function QuickStats() {
  const stats = [
    { icon: BookOpen, value: '142', label: 'Lessons Completed', color: 'from-blue-500 to-blue-600' },
    { icon: Trophy, value: '23', label: 'Achievements', color: 'from-green-500 to-green-600' },
    { icon: Clock, value: '45h', label: 'Learning Time', color: 'from-purple-500 to-purple-600' },
    { icon: Star, value: '4.8', label: 'Average Score', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white`}>
          <stat.icon className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">{stat.value}</p>
          <p className="text-sm opacity-90">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

export default QuickStats;