'use client';

import { useState } from 'react';
import UsernameModal from './components/UsernameModal';
import SlotGame from './components/SlotGame';

export default function Home() {
  const [username, setUsername] = useState(null);
  const [showGame, setShowGame] = useState(false);

  const handleUsernameSubmit = (enteredUsername) => {
    setUsername(enteredUsername);
    setShowGame(true);
  };

  const handleGameEnd = () => {
    setShowGame(false);
    setUsername(null);
  };

  if (!showGame) {
    return <UsernameModal onUsernameSubmit={handleUsernameSubmit} />;
  }

  return <SlotGame username={username} onGameEnd={handleGameEnd} />;
}
