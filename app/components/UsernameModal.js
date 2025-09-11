'use client';

import { useState, useEffect } from 'react';

export default function UsernameModal({ onUsernameSubmit }) {
  const [username, setUsername] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-gradient-to-b from-red-600 to-red-800 p-8 rounded-lg shadow-2xl border-4 border-yellow-400 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="text-6xl mb-4">🎰</div>
            <div className="text-2xl font-bold text-yellow-400">Loading Luxeya Burning Hot...</div>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onUsernameSubmit(username.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gradient-to-b from-red-600 to-red-800 p-8 rounded-lg shadow-2xl border-4 border-yellow-400 max-w-md w-full mx-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-yellow-400 mb-2 drop-shadow-lg">
            🔥 LUXEYA BURNING HOT 🔥
          </h2>
          <p className="text-white text-lg mb-6">
            Enter your username to start playing!
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 rounded-lg text-lg font-semibold text-center border-2 border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              maxLength={20}
              required
            />
            
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-red-800 font-bold py-3 px-6 rounded-lg text-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              START GAME
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
