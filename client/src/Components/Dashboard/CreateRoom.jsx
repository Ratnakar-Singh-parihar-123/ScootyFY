import React, { useState } from "react";

/**
 * Props
 * onCreateRoom(roomData) → Promise
 *   Called with { name, maxPlayers } and should return a promise
 *   that resolves when the room has been created in the backend.
 */
const CreateRoom = ({ onCreateRoom }) => {
  const [name, setName]           = useState("");
  const [maxPlayers, setMax]      = useState(4);
  const [loading,    setLoading]  = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await onCreateRoom({ name, maxPlayers: maxPlayers }); // invoke parent handler
      /* reset form on success */
      setName("");
      setMax(4);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 space-y-6"
    >
      <h2 className="text-xl font-bold">Create New Room</h2>

      {/* room name */}
      <div>
        <label htmlFor="room-name" className="block font-semibold mb-1">
          Room Name
        </label>
        <input
          id="room-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Friendly Match"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {/* max players */}
      <div>
        <label htmlFor="max-players" className="block font-semibold mb-1">
          Max Players
        </label>
        <select
          id="max-players"
          value={maxPlayers}
          onChange={(e) => setMax(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={2}>2 Players</option>
          <option value={4}>4 Players</option>
        </select>
      </div>

      {/* submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg
                   hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Creating…" : "Create Room"}
      </button>
    </form>
  );
};

export default CreateRoom;
