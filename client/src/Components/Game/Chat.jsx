import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { formatTime } from '../../utils/helpers';
import clsx from 'clsx';

const Chat = ({ messages, onSendMessage, isOpen, onToggle }) => {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef(null);
  const { user } = useAuth();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <motion.div
      className={clsx(
        'fixed right-4 bottom-4 w-80 bg-white rounded-lg shadow-2xl border',
        'flex flex-col overflow-hidden',
        {
          'h-96': isOpen,
          'h-12': !isOpen
        }
      )}
      initial={false}
      animate={{ height: isOpen ? 384 : 48 }}
      transition={{ duration: 0.3 }}
    >
      {/* Chat Header */}
      <div
        className="bg-blue-600 text-white p-3 cursor-pointer flex items-center justify-between"
        onClick={onToggle}
      >
        <h3 className="font-semibold">Game Chat</h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ⌄
        </motion.div>
      </div>

      {isOpen && (
        <>
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.length === 0 ? (
              <p className="text-gray-500 text-center">No messages yet...</p>
            ) : (
              messages.map((msg, index) => (
                <motion.div
                  key={msg._id || index}
                  className={clsx(
                    'flex',
                    msg.sender._id === user._id ? 'justify-end' : 'justify-start'
                  )}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={clsx(
                      'max-w-xs px-3 py-2 rounded-lg text-sm',
                      msg.messageType === 'system' 
                        ? 'bg-yellow-100 text-yellow-800 text-center w-full'
                        : msg.sender._id === user._id
                        ? 'bg-blue-500 text-white ml-auto'
                        : 'bg-white border text-gray-800'
                    )}
                  >
                    {msg.messageType !== 'system' && (
                      <div className="font-semibold text-xs mb-1">
                        {msg.sender.username}
                      </div>
                    )}
                    <div>{msg.message}</div>
                    <div className="text-xs opacity-75 mt-1">
                      {formatTime(msg.createdAt)}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                maxLength={500}
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </form>
        </>
      )}
    </motion.div>
  );
};

export default Chat;