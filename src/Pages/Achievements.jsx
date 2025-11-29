import React from 'react';
import { Zap, Star, TrendingUp, Trophy } from 'lucide-react';

function Achievements() {
  const achievements = [
    { title: 'Quick Learner', desc: 'Completed 10 lessons in a week', icon: Zap, color: 'text-yellow-500' },
    { title: 'Perfect Score', desc: 'Got 100% in 5 tests', icon: Star, color: 'text-purple-500' },
    { title: 'Consistent', desc: '30 days learning streak', icon: TrendingUp, color: 'text-green-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Achievements</h1>
        <p className="text-gray-600">Celebrate your learning milestones</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {achievements.map((achievement, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-all">
            <div className={`w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4`}>
              <achievement.icon className={`w-10 h-10 ${achievement.color}`} />
            </div>
            <h3 className="font-bold text-xl mb-2">{achievement.title}</h3>
            <p className="text-gray-600">{achievement.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <Trophy className="w-16 h-16" />
          <div>
            <h2 className="text-3xl font-bold">Level 7 Achiever</h2>
            <p className="text-lg opacity-90">Keep learning to reach Level 8!</p>
          </div>
        </div>
        <div className="bg-white/30 rounded-full h-4">
          <div className="bg-white rounded-full h-4" style={{ width: '70%' }}></div>
        </div>
        <p className="mt-2 text-sm opacity-90">7,000 / 10,000 XP</p>
      </div>
    </div>
  );
}

export default Achievements;