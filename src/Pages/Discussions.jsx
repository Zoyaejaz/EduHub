import React from 'react';
import { MessageCircle } from 'lucide-react';

function Discussions() {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
      <MessageCircle className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
      <h2 className="text-2xl font-bold mb-2">Discussion Forum</h2>
      <p className="text-gray-600">Ask questions and collaborate with peers</p>
    </div>
  );
}

export default Discussions;