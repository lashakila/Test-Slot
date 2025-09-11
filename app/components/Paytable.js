'use client';

import { useState } from 'react';

const SYMBOLS = [
  { id: 'cherry', emoji: '🍒', value: 10, weight: 20 },
  { id: 'lemon', emoji: '🍋', value: 20, weight: 15 },
  { id: 'orange', emoji: '🍊', value: 30, weight: 12 },
  { id: 'plum', emoji: '🟣', value: 50, weight: 10 },
  { id: 'grape', emoji: '🍇', value: 100, weight: 8 },
  { id: 'bell', emoji: '🔔', value: 200, weight: 5 },
  { id: 'bar', emoji: '📊', value: 500, weight: 3 },
  { id: 'seven', emoji: '7️⃣', value: 1000, weight: 2 }
];

export default function Paytable({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gradient-to-b from-red-600 to-red-800 p-4 sm:p-6 rounded-lg shadow-2xl border-4 border-yellow-400 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-2 drop-shadow-lg">
            🎰 LUXEYA BURNING HOT PAYTABLE 🎰
          </h2>
          <p className="text-white text-sm sm:text-lg">Win combinations and payouts</p>
        </div>

        <div className="space-y-4">
          {SYMBOLS.map((symbol) => (
            <div key={symbol.id} className="bg-black bg-opacity-30 rounded-lg p-3 sm:p-4 border border-yellow-400">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <span className="text-2xl sm:text-4xl">{symbol.emoji}</span>
                  <div className="text-white">
                    <div className="font-semibold text-sm sm:text-lg">
                      {symbol.id.charAt(0).toUpperCase() + symbol.id.slice(1)}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-300">
                      {symbol.id === 'seven' ? 'Seven' : symbol.id === 'bar' ? 'Bar' : symbol.id}
                    </div>
                  </div>
                </div>
                <div className="text-right text-yellow-400">
                  <div className="text-sm sm:text-lg font-bold">
                    3: {symbol.value}x | 4: {symbol.value * 2}x | 5: {symbol.value * 5}x
                  </div>
                  <div className="text-xs sm:text-sm text-gray-300">
                    Base value: ${symbol.value}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <div className="bg-yellow-400 text-red-800 p-3 sm:p-4 rounded-lg font-bold text-sm sm:text-lg">
            🎯 RTP: 97% | Paylines: 3 | Min Bet: $1 | Max Bet: $100 | Default: $1
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="bg-yellow-400 hover:bg-yellow-300 text-red-800 font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-lg text-lg sm:text-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
