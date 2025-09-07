// src/components/Game/LudoBoard.jsx
import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

import Token           from "./Token";
import { BOARD_CONFIG } from "../../utils/constants";

const LudoBoard = ({ gameState, onTokenClick, currentUserId }) => {
  /* 1️⃣  short-circuit until the socket delivers gameState */
  if (!gameState) {
    return (
      <div className="text-white p-10 text-center">
        Waiting for game to start…
      </div>
    );
  }

  /* 2️⃣  safe to destructure */
  const { players, currentPlayer } = gameState;

  /* ---------- helpers ---------- */
  const activePlayer = players[currentPlayer];
  const isMyTurn     = activePlayer?.userId._id === currentUserId;

  /* … keep your existing helper functions here
       (isPathCell, isHomeCell, renderBoardCells, etc.) … */

  /* ---------- render ---------- */
  return (
    <div className="flex flex-col items-center space-y-4">
      {/* current-turn banner */}
      <div className="bg-white rounded-lg p-4 shadow-lg">
        <h3 className="text-lg font-bold text-center">
          Current Turn:
          <span
            className={clsx(
              "ml-2 px-3 py-1 rounded-full text-white",
              {
                "bg-red-500":    activePlayer?.color === "red",
                "bg-blue-500":   activePlayer?.color === "blue",
                "bg-green-500":  activePlayer?.color === "green",
                "bg-yellow-500": activePlayer?.color === "yellow"
              }
            )}
          >
            {activePlayer?.userId.username}
          </span>
        </h3>

        {isMyTurn && (
          <p className="text-center text-green-600 font-semibold mt-2">
            It&rsquo;s your turn!
          </p>
        )}
      </div>

      {/* board grid */}
      <motion.div
        className="grid grid-cols-15 gap-0 bg-gray-800 p-4 rounded-lg shadow-2xl"
        style={{ width: 600, height: 600 }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {renderBoardCells()}
      </motion.div>

      {/* player panels */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
        {players.map((player, index) => (
          <div
            key={player.userId._id}
            className={clsx(
              "bg-white rounded-lg p-4 shadow-lg border-2",
              {
                "border-red-500":    player.color === "red",
                "border-blue-500":   player.color === "blue",
                "border-green-500":  player.color === "green",
                "border-yellow-500": player.color === "yellow",
                "ring-4 ring-yellow-400": index === currentPlayer
              }
            )}
          >
            {/* avatar row */}
            <div className="flex items-center space-x-2">
              <span
                className={clsx("w-4 h-4 rounded-full", {
                  "bg-red-500":    player.color === "red",
                  "bg-blue-500":   player.color === "blue",
                  "bg-green-500":  player.color === "green",
                  "bg-yellow-500": player.color === "yellow"
                })}
              />
              <span className="font-semibold">{player.userId.username}</span>
            </div>

            {/* token counts */}
            <div className="mt-2 text-sm">
              <p>Tokens Home: {player.tokens.filter(t => t.isHome).length}</p>
              <p>Tokens Active: {player.tokens.filter(t => !t.isHome && !t.isFinished).length}</p>
              <p>Tokens Finished: {player.tokens.filter(t => t.isFinished).length}</p>
            </div>

            {player.hasWon && (
              <div className="mt-2 text-yellow-600 font-bold text-center">
                🏆 WINNER!
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LudoBoard;
