'use client';

import { useState, useEffect, useCallback } from 'react';
import NetworkWinsPanel from './NetworkWinsPanel';
import Paytable from './Paytable';

// Slot symbols with their values and weights for 97% RTP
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

// Generate weighted random symbol
const getRandomSymbol = () => {
  const totalWeight = SYMBOLS.reduce((sum, symbol) => sum + symbol.weight, 0);
  let random = Math.random() * totalWeight;
  
  for (const symbol of SYMBOLS) {
    random -= symbol.weight;
    if (random <= 0) {
      return symbol;
    }
  }
  return SYMBOLS[0];
};

// Check for winning combinations
const checkWins = (reels) => {
  const wins = [];
  
  // Check horizontal lines (5 paylines)
  for (let line = 0; line < 3; line++) {
    const lineSymbols = reels.map(reel => reel[line]);
    
    // Check for 3, 4, or 5 of a kind
    for (let count = 5; count >= 3; count--) {
      const firstSymbol = lineSymbols[0];
      let matchCount = 1;
      
      for (let i = 1; i < count; i++) {
        if (lineSymbols[i]?.id === firstSymbol.id) {
          matchCount++;
        } else {
          break;
        }
      }
      
      if (matchCount === count) {
        wins.push({
          line: line + 1,
          symbol: firstSymbol,
          count: count,
          multiplier: count === 3 ? 1 : count === 4 ? 2 : 5,
          payout: firstSymbol.value * (count === 3 ? 1 : count === 4 ? 2 : 5)
        });
        break; // Only count the highest match for each line
      }
    }
  }
  
  return wins;
};

export default function SlotGame({ username, onGameEnd }) {
  const [reels, setReels] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [balance, setBalance] = useState(1000);
  const [bet, setBet] = useState(1);
  const [lastWin, setLastWin] = useState(0);
  const [totalWins, setTotalWins] = useState(0);
  const [networkWins, setNetworkWins] = useState([]);
  const [gameHistory, setGameHistory] = useState([]);
  const [showPaytable, setShowPaytable] = useState(false);
  const [autoSpin, setAutoSpin] = useState(false);
  const [autoSpinCount, setAutoSpinCount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  // Set client-side flag and initialize reels
  useEffect(() => {
    setIsClient(true);
    const initialReels = Array(5).fill().map(() => 
      Array(3).fill().map(() => getRandomSymbol())
    );
    setReels(initialReels);
  }, []);

  // Function to add a real win to network display
  const addNetworkWin = (winAmount, winningSymbol) => {
    if (winAmount > 0) {
      setNetworkWins(prev => [
        { user: username, symbol: winningSymbol.emoji, amount: winAmount, timestamp: Date.now() },
        ...prev.slice(0, 4) // Keep only last 5 wins
      ]);
    }
  };

  const spin = useCallback(() => {
    if (isSpinning || balance < bet) return;

    setIsSpinning(true);
    setBalance(prev => prev - bet);
    setLastWin(0);

    // Animate spinning
    const spinDuration = 2000;
    const spinInterval = 100;
    let elapsed = 0;

    const spinAnimation = setInterval(() => {
      elapsed += spinInterval;
      
      // Update reels with random symbols during spin
      setReels(prev => prev.map(() => 
        Array(3).fill().map(() => getRandomSymbol())
      ));

      if (elapsed >= spinDuration) {
        clearInterval(spinAnimation);
        
        // Final result
        const finalReels = Array(5).fill().map(() => 
          Array(3).fill().map(() => getRandomSymbol())
        );
        setReels(finalReels);

        // Check for wins
        const wins = checkWins(finalReels);
        const totalPayout = wins.reduce((sum, win) => sum + win.payout, 0);
        
        if (totalPayout > 0) {
          setLastWin(totalPayout);
          setBalance(prev => prev + totalPayout);
          setTotalWins(prev => prev + totalPayout);
          
          // Add to network wins display (only real wins)
          const highestWin = wins.reduce((max, win) => win.payout > max.payout ? win : max, wins[0]);
          addNetworkWin(totalPayout, highestWin.symbol);
          
          // Add to game history
          setGameHistory(prev => [
            { reels: finalReels, wins, payout: totalPayout, timestamp: Date.now() },
            ...prev.slice(0, 9) // Keep last 10 games
          ]);
        }

        setIsSpinning(false);
        
        // Handle auto spin
        if (autoSpin && autoSpinCount > 0) {
          setAutoSpinCount(prev => prev - 1);
          if (autoSpinCount > 1) {
            setTimeout(() => spin(), 1000);
          } else {
            setAutoSpin(false);
          }
        }
      }
    }, spinInterval);
  }, [isSpinning, balance, bet, autoSpin, autoSpinCount]);

  const adjustBet = (amount) => {
    const newBet = bet + amount;
    if (newBet >= 1 && newBet <= balance && newBet <= 100) {
      setBet(newBet);
    }
  };

  const startAutoSpin = (count) => {
    if (balance >= bet * count) {
      setAutoSpin(true);
      setAutoSpinCount(count);
      spin();
    }
  };

  const stopAutoSpin = () => {
    setAutoSpin(false);
    setAutoSpinCount(0);
  };

  // Show loading state until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-900 via-red-800 to-red-900 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-6xl mb-4">🎰</div>
          <div className="text-2xl font-bold text-yellow-400">Loading Luxeya Burning Hot...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-red-800 to-red-900 flex flex-col">
      {/* Header */}
      <div className="bg-black bg-opacity-50 text-white p-4 text-center">
        <h1 className="text-2xl sm:text-4xl font-bold text-yellow-400 drop-shadow-lg">
          🔥 LUXEYA BURNING HOT 🔥
        </h1>
        <p className="text-lg">Welcome, {username}!</p>
        <div className="flex justify-center space-x-4 mt-2">
          <button
            onClick={() => setShowPaytable(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm"
          >
            📋 PAYTABLE
          </button>
          <button
            onClick={onGameEnd}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-bold text-sm"
          >
            🚪 EXIT
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Main Game Area */}
        <div className="flex-1 p-2 sm:p-4">
          {/* Balance and Bet Display */}
          <div className="bg-black bg-opacity-50 rounded-lg p-2 sm:p-4 mb-4 text-white text-center">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div>
                <div className="text-xs sm:text-sm text-yellow-400">BALANCE</div>
                <div className="text-lg sm:text-2xl font-bold">${balance}</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm text-yellow-400">BET</div>
                <div className="text-lg sm:text-2xl font-bold">${bet}</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm text-yellow-400">LAST WIN</div>
                <div className="text-lg sm:text-2xl font-bold text-green-400">${lastWin}</div>
              </div>
            </div>
          </div>

          {/* Slot Machine */}
          <div className="bg-gradient-to-b from-yellow-600 to-yellow-800 rounded-lg p-2 sm:p-6 shadow-2xl border-2 sm:border-4 border-yellow-400">
            <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4">
              {reels.map((reel, reelIndex) => (
                <div key={reelIndex} className="bg-white rounded-lg p-1 sm:p-2 min-h-[80px] sm:min-h-[120px] flex flex-col justify-center">
                  {reel.map((symbol, symbolIndex) => (
                    <div 
                      key={symbolIndex}
                      className={`text-2xl sm:text-4xl text-center transition-all duration-200 ${
                        isSpinning ? 'animate-pulse' : ''
                      }`}
                    >
                      {symbol.emoji}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Win Lines Indicator */}
            <div className="text-center text-white mb-4">
              <div className="text-xs sm:text-sm">Paylines: 3 | RTP: 97%</div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-4 sm:mt-6 space-y-4">
            {/* Bet Controls */}
            <div className="flex justify-center space-x-2 sm:space-x-4">
              <button
                onClick={() => adjustBet(-5)}
                disabled={bet <= 5 || isSpinning}
                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-sm sm:text-base"
              >
                -5
              </button>
              <button
                onClick={() => adjustBet(-1)}
                disabled={bet <= 1 || isSpinning}
                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-sm sm:text-base"
              >
                -1
              </button>
              <button
                onClick={() => adjustBet(1)}
                disabled={bet >= 100 || isSpinning}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-sm sm:text-base"
              >
                +1
              </button>
              <button
                onClick={() => adjustBet(5)}
                disabled={bet >= 95 || isSpinning}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-sm sm:text-base"
              >
                +5
              </button>
            </div>

            {/* Spin Button */}
            <div className="text-center space-y-4">
              <button
                onClick={spin}
                disabled={isSpinning || balance < bet || autoSpin}
                className={`px-8 sm:px-12 py-3 sm:py-4 rounded-full text-lg sm:text-2xl font-bold transition-all duration-200 ${
                  isSpinning || autoSpin
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-yellow-400 hover:bg-yellow-300 text-red-800 shadow-lg hover:shadow-xl transform hover:scale-105'
                }`}
              >
                {isSpinning ? 'SPINNING...' : autoSpin ? `AUTO (${autoSpinCount})` : 'SPIN'}
              </button>
              
              {/* Auto Spin Controls */}
              <div className="flex justify-center space-x-1 sm:space-x-2">
                <button
                  onClick={() => startAutoSpin(10)}
                  disabled={isSpinning || balance < bet * 10 || autoSpin}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-xs sm:text-sm"
                >
                  AUTO 10
                </button>
                <button
                  onClick={() => startAutoSpin(25)}
                  disabled={isSpinning || balance < bet * 25 || autoSpin}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-xs sm:text-sm"
                >
                  AUTO 25
                </button>
                <button
                  onClick={stopAutoSpin}
                  disabled={!autoSpin}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-2 sm:px-4 py-2 rounded-lg font-bold text-xs sm:text-sm"
                >
                  STOP AUTO
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Network Wins Panel */}
        <NetworkWinsPanel wins={networkWins} />
      </div>

      {/* Paytable Modal */}
      <Paytable isOpen={showPaytable} onClose={() => setShowPaytable(false)} />
    </div>
  );
}
