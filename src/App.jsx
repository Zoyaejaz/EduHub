import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Courses from './Pages/Courses';
import Achievements from './Pages/Achievements';
import Profile from './Pages/Profile';
import Schedule from './Pages/Schedule';
import Discussions from './Pages/Discussions';
import Settings from './Pages/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedClass, setSelectedClass] = useState('10');
  const [selectedBoard, setSelectedBoard] = useState('CBSE');
  const [menuOpen, setMenuOpen] = useState(false);

  const renderContent = () => {
    switch(activeTab) {
      case 'home':
        return <Home selectedClass={selectedClass} selectedBoard={selectedBoard} setSelectedClass={setSelectedClass} setSelectedBoard={setSelectedBoard} />;
      case 'courses':
        return <Courses />;
      case 'achievements':
        return <Achievements />;
      case 'profile':
        return <Profile selectedClass={selectedClass} selectedBoard={selectedBoard} />;
      case 'schedule':
        return <Schedule />;
      case 'discussions':
        return <Discussions />;
      case 'settings':
        return <Settings />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
          />
          <main className="flex-1">
            {renderContent()}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;