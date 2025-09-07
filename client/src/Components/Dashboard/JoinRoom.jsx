import React, { useState } from "react";

/**
 * Props
 * onJoinRoom(roomCode) → Promise
 *   Parent handler should POST to /api/room/join/:roomCode
 *   and navigate to /game/:roomCode on success.
 */
const JoinRoom = ({ onJoinRoom }) => {
  const [roomCode, setRoomCode] = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = roomCode.trim().toUpperCase();
    if (!code) return;

    setLoading(true);
    try {
      await onJoinRoom(code);          // call parent callback
      setRoomCode("");                 // clear input after success
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 space-y-6"
    >
      <h2 className="text-xl font-bold">Join Room</h2>

      <div>
        <label htmlFor="room-code" className="block font-semibold mb-1">
          Room Code
        </label>
        <input
          id="room-code"
          type="text"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value)}
          placeholder="e.g. 4F7A2B"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
                     uppercase tracking-widest
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg
                   hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Joining…" : "Join Room"}
      </button>
    </form>
  );
};

export default JoinRoom;
