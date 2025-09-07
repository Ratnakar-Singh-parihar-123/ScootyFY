import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useGame } from "../context/GameContext";

import LudoBoard from "../components/Game/LudoBoard";
import Dice      from "../components/Game/Dice";
import Chat      from "../components/Game/Chat";

const GamePage = () => {
  const { roomCode } = useParams();

  const {
    gameState,
    diceValue,
    rollDice,
    moveToken,
    sendMessage
  } = useGame();

  /* local UI state */
  const [isChatOpen, setIsChatOpen] = useState(true);

  /* helpers that wrap socket actions */
  const handleRollDice   = () =>
    gameState && rollDice  (gameState.roomId, roomCode);

  const handleMoveToken  = (tokenId) =>
    gameState && moveToken (gameState.roomId, roomCode, tokenId);

  const handleSendMessage = (msg) =>
    gameState && sendMessage(gameState.roomId, roomCode, msg);

  /* current user’s ID (used for board-level permissions) */
  const currentUserId =
    gameState?.players.find((p) => p.isActive)?.userId._id ?? null;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 text-white">
      {/* board + dice */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <LudoBoard
          gameState={gameState}
          onTokenClick={handleMoveToken}
          currentUserId={currentUserId}
        />

        <div className="mt-6 flex justify-center">
          <Dice
            value={diceValue}
            onRoll={handleRollDice}
            /* player can roll only when it’s their turn */
            canRoll={
              !!gameState &&
              gameState.players[gameState.currentPlayer].isActive
            }
            /* optional rolling spinner → add if you keep a rolling state */
            isRolling={false}
          />
        </div>
      </div>

      {/* chat */}
      <Chat
        messages={gameState?.chatMessages ?? []}
        onSendMessage={handleSendMessage}
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
      />
    </div>
  );
};

export default GamePage;
