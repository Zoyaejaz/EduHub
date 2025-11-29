import React from 'react';
import { Users, Star } from 'lucide-react';

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
      <div className="h-40 bg-gradient-to-br from-indigo-500 to-purple-600"></div>
      <div className="p-6">
        <h3 className="font-bold text-lg mb-2">{course.title}</h3>
        <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" /> {course.students.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" /> {course.rating}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-green-600">{course.price}</span>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;