import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Token = ({ token, color, isClickable, onClick }) => {
  const colorClasses = {
    red: 'bg-red-500 border-red-700',
    blue: 'bg-blue-500 border-blue-700',
    green: 'bg-green-500 border-green-700',
    yellow: 'bg-yellow-500 border-yellow-700'
  };

  return (
    <motion.div
      className={clsx(
        'w-6 h-6 rounded-full border-2 shadow-lg cursor-pointer relative z-10',
        colorClasses[color],
        {
          'hover:scale-110 hover:shadow-xl': isClickable,
          'opacity-75': !isClickable,
          'ring-2 ring-white': isClickable
        }
      )}
      onClick={isClickable ? onClick : undefined}
      whileHover={isClickable ? { scale: 1.1 } : {}}
      whileTap={isClickable ? { scale: 0.95 } : {}}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Token ID indicator */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-white">
          {token.id + 1}
        </span>
      </div>
      
      {token.isFinished && (
        <div className="absolute -top-1 -right-1">
          <span className="text-xs">🏆</span>
        </div>
      )}
    </motion.div>
  );
};

export default Token;