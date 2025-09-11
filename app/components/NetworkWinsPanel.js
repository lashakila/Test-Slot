'use client';

import { useState, useEffect } from 'react';

export default function NetworkWinsPanel({ wins }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full lg:w-80 bg-black bg-opacity-50 p-4 text-white">
        <h3 className="text-lg sm:text-xl font-bold text-yellow-400 mb-4 text-center">
          🌐 Network Wins
        </h3>
        <div className="text-center text-gray-400 py-8">
          <div className="text-4xl mb-2">🎰</div>
          <div>Loading...</div>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full lg:w-80 bg-black bg-opacity-50 p-2 sm:p-4 text-white">
      <h3 className="text-lg sm:text-xl font-bold text-yellow-400 mb-4 text-center">
        🌐 Network Wins
      </h3>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {wins.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <div className="text-4xl mb-2">🎰</div>
            <div>No recent wins</div>
            <div className="text-sm mt-2">Wins will appear here when players hit big!</div>
          </div>
        ) : (
          wins.map((win, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-2 sm:p-3 border border-green-400 animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <span className="text-xl sm:text-2xl">{win.symbol}</span>
                  <span className="font-semibold text-sm sm:text-base">{win.user}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm sm:text-lg font-bold text-yellow-300">
                    ${win.amount}
                  </div>
                  <div className="text-xs text-green-200">
                    {new Date(win.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="mt-4 text-center text-sm text-gray-400">
        <div>Live network activity</div>
        <div className="flex items-center justify-center mt-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
          <span>Connected</span>
        </div>
      </div>
    </div>
  );
}
