import React from 'react';
import { Play, Star, ChevronRight } from 'lucide-react';

function LiveSessions() {
  const sessions = [
    { subject: 'Mathematics', topic: 'Quadratic Equations', teacher: 'Dr. Sharma', time: '10:00 AM', students: 234, rating: 4.8 },
    { subject: 'Physics', topic: 'Laws of Motion', teacher: 'Prof. Gupta', time: '2:00 PM', students: 189, rating: 4.9 },
    { subject: 'Chemistry', topic: 'Chemical Bonding', teacher: 'Dr. Patel', time: '4:30 PM', students: 156, rating: 4.7 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Live Classes Today</h2>
        <button className="text-indigo-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
          View All <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {sessions.map((session, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-indigo-300 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-red-500">LIVE NOW</span>
            </div>
            <h3 className="font-bold text-lg mb-2">{session.subject}</h3>
            <p className="text-gray-600 mb-4">{session.topic}</p>
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="text-gray-600">{session.teacher}</span>
              <span className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" /> {session.rating}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{session.students} watching</span>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">
                <Play className="w-4 h-4" /> Join
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LiveSessions;