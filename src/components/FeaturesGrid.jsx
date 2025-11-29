import React from 'react';
import { Video, FileText, Brain, Target, Users, Trophy, Lightbulb, Award } from 'lucide-react';

function FeaturesGrid() {
  const features = [
    { icon: Video, title: 'Live Classes', desc: 'Interactive sessions with teachers', color: 'bg-red-500' },
    { icon: FileText, title: 'Study Material', desc: 'Books, notes & worksheets', color: 'bg-blue-500' },
    { icon: Brain, title: 'AI Tutor', desc: 'Personalized learning assistant', color: 'bg-purple-500' },
    { icon: Target, title: 'Mock Tests', desc: 'Practice & assessment', color: 'bg-green-500' },
    { icon: Users, title: 'Study Groups', desc: 'Collaborate with peers', color: 'bg-orange-500' },
    { icon: Trophy, title: 'Competitions', desc: 'Challenges & olympiads', color: 'bg-yellow-500' },
    { icon: Lightbulb, title: 'Doubt Solver', desc: '24/7 instant help', color: 'bg-cyan-500' },
    { icon: Award, title: 'Certifications', desc: 'Earn verified certificates', color: 'bg-pink-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Explore Features</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group">
            <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold mb-1">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturesGrid;