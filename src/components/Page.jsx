import React, { useState } from 'react';
import { BookOpen, Video, FileText, Award, Users, MessageCircle, Calendar, Search, Menu, X, Home, Library, Trophy, User, Bell, Settings, Play, Clock, Star, TrendingUp, CheckCircle, Download, Share2, Heart, Bookmark, ChevronRight, Brain, Lightbulb, Target, Zap, Globe, Headphones, PenTool, Code, Calculator, Microscope, Music, Palette, Dumbbell } from 'lucide-react';

export default function EduHub() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedClass, setSelectedClass] = useState('10');
  const [selectedBoard, setSelectedBoard] = useState('CBSE');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const boards = ['CBSE', 'ICSE', 'State Board', 'IB', 'IGCSE'];
  const classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  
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

  const liveSessions = [
    { subject: 'Mathematics', topic: 'Quadratic Equations', teacher: 'Dr. Sharma', time: '10:00 AM', students: 234, rating: 4.8 },
    { subject: 'Physics', topic: 'Laws of Motion', teacher: 'Prof. Gupta', time: '2:00 PM', students: 189, rating: 4.9 },
    { subject: 'Chemistry', topic: 'Chemical Bonding', teacher: 'Dr. Patel', time: '4:30 PM', students: 156, rating: 4.7 },
  ];

  const popularCourses = [
    { title: 'Complete JEE Preparation', instructor: 'IIT Alumni Team', students: 45000, rating: 4.9, duration: '12 months', price: 'Free' },
    { title: 'NEET Biology Mastery', instructor: 'Dr. Medical Expert', students: 38000, rating: 4.8, duration: '10 months', price: 'Free' },
    { title: 'Board Exam Excellence', instructor: 'Expert Educators', students: 52000, rating: 4.9, duration: '6 months', price: 'Free' },
  ];

  const achievements = [
    { title: 'Quick Learner', desc: 'Completed 10 lessons in a week', icon: Zap, color: 'text-yellow-500' },
    { title: 'Perfect Score', desc: 'Got 100% in 5 tests', icon: Star, color: 'text-purple-500' },
    { title: 'Consistent', desc: '30 days learning streak', icon: TrendingUp, color: 'text-green-500' },
  ];

  const renderHome = () => (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome back, Student! 👋</h1>
          <p className="text-xl opacity-90 mb-6">Continue your learning journey with personalized courses</p>
          <div className="flex flex-wrap gap-4">
            <select value={selectedBoard} onChange={(e) => setSelectedBoard(e.target.value)} className="px-6 py-3 bg-white/20 backdrop-blur-lg rounded-xl border border-white/30 text-white font-medium">
              {boards.map(board => <option key={board} value={board} className="text-gray-900">{board}</option>)}
            </select>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="px-6 py-3 bg-white/20 backdrop-blur-lg rounded-xl border border-white/30 text-white font-medium">
              {classes.map(cls => <option key={cls} value={cls} className="text-gray-900">Class {cls}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <BookOpen className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">142</p>
          <p className="text-sm opacity-90">Lessons Completed</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <Trophy className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">23</p>
          <p className="text-sm opacity-90">Achievements</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <Clock className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">45h</p>
          <p className="text-sm opacity-90">Learning Time</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
          <Star className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">4.8</p>
          <p className="text-sm opacity-90">Average Score</p>
        </div>
      </div>

      {/* Features Grid */}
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

      {/* Live Sessions */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Live Classes Today</h2>
          <button className="text-indigo-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {liveSessions.map((session, idx) => (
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
    </div>
  );

  const renderCourses = () => (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Subjects</h1>
        <p className="text-gray-600">Track your progress across all subjects</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subjects.map((subject, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer group">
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
                <div className={`h-2 rounded-full bg-gradient-to-r ${subject.color}`} style={{ width: `${subject.progress}%` }}></div>
              </div>
              <button className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
                Continue Learning
              </button>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {popularCourses.map((course, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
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
          ))}
        </div>
      </div>
    </div>
  );

  const renderAchievements = () => (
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

  const renderProfile = () => (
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                EduHub
              </h1>
            </div>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses, subjects..."
                  className="w-full pl-10 pr-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className={`${menuOpen ? 'block' : 'hidden'} md:block w-64 shrink-0`}>
            <nav className="bg-white rounded-2xl shadow-lg p-4 sticky top-24">
              {[
                { icon: Home, label: 'Home', value: 'home' },
                { icon: Library, label: 'My Courses', value: 'courses' },
                { icon: Trophy, label: 'Achievements', value: 'achievements' },
                { icon: Calendar, label: 'Schedule', value: 'schedule' },
                { icon: MessageCircle, label: 'Discussions', value: 'discussions' },
                { icon: User, label: 'Profile', value: 'profile' },
                { icon: Settings, label: 'Settings', value: 'settings' },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => { setActiveTab(item.value); setMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all ${
                    activeTab === item.value
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeTab === 'home' && renderHome()}
            {activeTab === 'courses' && renderCourses()}
            {activeTab === 'achievements' && renderAchievements()}
            {activeTab === 'profile' && renderProfile()}
            {activeTab === 'schedule' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <Calendar className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
                <h2 className="text-2xl font-bold mb-2">Class Schedule</h2>
                <p className="text-gray-600">Your personalized timetable and upcoming classes</p>
              </div>
            )}
            {activeTab === 'discussions' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
                <h2 className="text-2xl font-bold mb-2">Discussion Forum</h2>
                <p className="text-gray-600">Ask questions and collaborate with peers</p>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <Settings className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
                <h2 className="text-2xl font-bold mb-2">Settings</h2>
                <p className="text-gray-600">Customize your learning experience</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">EduHub</h3>
              <p className="text-gray-600 text-sm">Complete learning platform for school students with all resources in one place.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-indigo-600">Help Center</a></li>
                <li><a href="#" className="hover:text-indigo-600">Contact Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
                <li><a href="#" className="hover:text-indigo-600">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-gray-600 text-sm">
            <p>© 2024 EduHub. All rights reserved. Made with ❤️ for students across India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}