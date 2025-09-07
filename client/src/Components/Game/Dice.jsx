import React, { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Dice = ({ value, onRoll, isRolling, canRoll, disabled }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleRoll = () => {
    if (!canRoll || disabled || isRolling) return;
    
    setIsAnimating(true);
    onRoll();
    
    // Stop animation after roll completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  // Dice face components
  const DiceFace = ({ number }) => {
    const dots = [];
    
    // Create dot patterns for each number
    const patterns = {
      1: [4], // center
      2: [0, 8], // diagonal
      3: [0, 4, 8], // diagonal + center
      4: [0, 2, 6, 8], // corners
      5: [0, 2, 4, 6, 8], // corners + center
      6: [0, 2, 3, 5, 6, 8] // two columns
    };

    for (let i = 0; i < 9; i++) {
      dots.push(
        <div
          key={i}
          className={clsx(
            'w-2 h-2 rounded-full',
            patterns[number]?.includes(i) ? 'bg-gray-800' : 'bg-transparent'
          )}
        />
      );
    }

    return (
      <div className="grid grid-cols-3 gap-1 p-2">
        {dots}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <motion.button
        className={clsx(
          'w-20 h-20 bg-white rounded-lg shadow-xl border-2 border-gray-300',
          'flex items-center justify-center',
          {
            'hover:shadow-2xl hover:scale-105': canRoll && !disabled,
            'cursor-pointer': canRoll && !disabled,
            'cursor-not-allowed opacity-50': !canRoll || disabled,
            'animate-bounce': isRolling || isAnimating
          }
        )}
        onClick={handleRoll}
        disabled={!canRoll || disabled || isRolling}
        whileHover={canRoll && !disabled ? { scale: 1.05 } : {}}
        whileTap={canRoll && !disabled ? { scale: 0.95 } : {}}
        animate={isAnimating ? { 
          rotateX: [0, 360, 720],
          rotateY: [0, 360, 720] 
        } : {}}
        transition={{ duration: 1 }}
      >
        {value > 0 ? (
          <DiceFace number={value} />
        ) : (
          <div className="text-4xl">🎲</div>
        )}
      </motion.button>

      <div className="text-center">
        {canRoll && !disabled && (
          <p className="text-green-400 font-semibold">
            Click to roll!
          </p>
        )}
        {!canRoll && (
          <p className="text-gray-400">
            Wait for your turn
          </p>
        )}
        {value > 0 && (
          <p className="text-white font-bold text-lg">
            Rolled: {value}
          </p>
        )}
      </div>
    </div>
  );
};

export default Dice;