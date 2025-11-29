import React from 'react';
import { Home, Library, Trophy, Calendar, MessageCircle, User, Settings } from 'lucide-react';

function Sidebar({ activeTab, setActiveTab, menuOpen, setMenuOpen }) {
  const menuItems = [
    { icon: Home, label: 'Home', value: 'home' },
    { icon: Library, label: 'My Courses', value: 'courses' },
    { icon: Trophy, label: 'Achievements', value: 'achievements' },
    { icon: Calendar, label: 'Schedule', value: 'schedule' },
    { icon: MessageCircle, label: 'Discussions', value: 'discussions' },
    { icon: User, label: 'Profile', value: 'profile' },
    { icon: Settings, label: 'Settings', value: 'settings' },
  ];

  return (
    <aside className={`${menuOpen ? 'block' : 'hidden'} md:block w-64 shrink-0`}>
      <nav className="bg-white rounded-2xl shadow-lg p-4 sticky top-24">
        {menuItems.map((item) => (
          <button
            key={item.value}
            onClick={() => { 
              setActiveTab(item.value); 
              setMenuOpen(false); 
            }}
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
  );
}

export default Sidebar;