import React from 'react';

function HeroSection({ selectedBoard, selectedClass, setSelectedBoard, setSelectedClass }) {
  const boards = ['CBSE', 'ICSE', 'State Board', 'IB', 'IGCSE'];
  const classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

  return (
    <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      <div className="relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome back, Student! 👋</h1>
        <p className="text-xl opacity-90 mb-6">Continue your learning journey with personalized courses</p>
        <div className="flex flex-wrap gap-4">
          <select 
            value={selectedBoard} 
            onChange={(e) => setSelectedBoard(e.target.value)} 
            className="px-6 py-3 bg-white/20 backdrop-blur-lg rounded-xl border border-white/30 text-white font-medium"
          >
            {boards.map(board => (
              <option key={board} value={board} className="text-gray-900">{board}</option>
            ))}
          </select>
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)} 
            className="px-6 py-3 bg-white/20 backdrop-blur-lg rounded-xl border border-white/30 text-white font-medium"
          >
            {classes.map(cls => (
              <option key={cls} value={cls} className="text-gray-900">Class {cls}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;