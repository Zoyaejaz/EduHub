import React from 'react';
import { Award } from 'lucide-react';

function Profile({ selectedClass, selectedBoard }) {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl">
            👨‍🎓
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">Rahul Kumar</h1>
            <p className="text-lg opacity-90">Class {selectedClass} • {selectedBoard}</p>
            <p className="text-sm opacity-75">Member since Jan 2024</p>
          </div>
        </div>
        <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
          Edit Profile
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="font-bold text-xl mb-4">Learning Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Courses</span>
              <span className="font-bold text-xl">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Completed Lessons</span>
              <span className="font-bold text-xl">142</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Certificates Earned</span>
              <span className="font-bold text-xl">5</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Current Streak</span>
              <span className="font-bold text-xl">30 days 🔥</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="font-bold text-xl mb-4">Preferences</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Learning Language</label>
              <select className="w-full px-4 py-2 border rounded-lg">
                <option>English</option>
                <option>Hindi</option>
                <option>Tamil</option>
                <option>Telugu</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Study Reminder</label>
              <select className="w-full px-4 py-2 border rounded-lg">
                <option>Daily at 6:00 PM</option>
                <option>Daily at 8:00 PM</option>
                <option>Custom</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Dark Mode</span>
              <button className="w-12 h-6 bg-gray-300 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="font-bold text-xl mb-4">Recent Certificates</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {['Mathematics Excellence', 'Science Champion', 'English Proficiency'].map((cert, idx) => (
            <div key={idx} className="border-2 border-gray-200 rounded-xl p-4 hover:border-indigo-300 transition-all cursor-pointer">
              <Award className="w-12 h-12 text-indigo-600 mb-2" />
              <h4 className="font-semibold mb-1">{cert}</h4>
              <p className="text-sm text-gray-600">Earned Nov 2024</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;