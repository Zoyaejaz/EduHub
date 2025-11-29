import React from 'react';

function SubjectCard({ subject }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer group">
      <div className={`h-32 bg-gradient-to-br ${subject.color} flex items-center justify-center`}>
        <subject.icon className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg mb-2">{subject.name}</h3>
        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <span>{subject.lessons} Lessons</span>
          <span>{subject.progress}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className={`h-2 rounded-full bg-gradient-to-r ${subject.color}`} 
            style={{ width: `${subject.progress}%` }}
          ></div>
        </div>
        <button className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
          Continue Learning
        </button>
      </div>
    </div>
  );
}

export default SubjectCard;