import React from 'react';
import SubjectCard from '../components/SubjectCard';
import CourseCard from '../components/CourseCard';
import { Calculator, Microscope, BookOpen, Globe, Code, PenTool, Music, Palette } from 'lucide-react';

function Courses() {
  const subjects = [
    { name: 'Mathematics', icon: Calculator, color: 'from-blue-500 to-cyan-500', lessons: 45, progress: 67 },
    { name: 'Science', icon: Microscope, color: 'from-green-500 to-emerald-500', lessons: 52, progress: 54 },
    { name: 'English', icon: BookOpen, color: 'from-purple-500 to-pink-500', lessons: 38, progress: 72 },
    { name: 'Social Studies', icon: Globe, color: 'from-orange-500 to-red-500', lessons: 41, progress: 61 },
    { name: 'Computer Science', icon: Code, color: 'from-indigo-500 to-purple-500', lessons: 35, progress: 48 },
    { name: 'Hindi', icon: PenTool, color: 'from-yellow-500 to-orange-500', lessons: 30, progress: 70 },
    { name: 'Music', icon: Music, color: 'from-pink-500 to-rose-500', lessons: 20, progress: 45 },
    { name: 'Art & Craft', icon: Palette, color: 'from-teal-500 to-cyan-500', lessons: 25, progress: 58 },
  ];

  const popularCourses = [
    { title: 'Complete JEE Preparation', instructor: 'IIT Alumni Team', students: 45000, rating: 4.9, duration: '12 months', price: 'Free' },
    { title: 'NEET Biology Mastery', instructor: 'Dr. Medical Expert', students: 38000, rating: 4.8, duration: '10 months', price: 'Free' },
    { title: 'Board Exam Excellence', instructor: 'Expert Educators', students: 52000, rating: 4.9, duration: '6 months', price: 'Free' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Subjects</h1>
        <p className="text-gray-600">Track your progress across all subjects</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subjects.map((subject, idx) => (
          <SubjectCard key={idx} subject={subject} />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {popularCourses.map((course, idx) => (
            <CourseCard key={idx} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;