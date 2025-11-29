import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

function Settings() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
      <SettingsIcon className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
      <h2 className="text-2xl font-bold mb-2">Settings</h2>
      <p className="text-gray-600">Customize your learning experience</p>
    </div>
  );
}

export default Settings;