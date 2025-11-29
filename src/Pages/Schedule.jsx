import React from 'react';
import { Calendar } from 'lucide-react';

function Schedule() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
      <Calendar className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
      <h2 className="text-2xl font-bold mb-2">Class Schedule</h2>
      <p className="text-gray-600">Your personalized timetable and upcoming classes</p>
    </div>
  );
}

export default Schedule;