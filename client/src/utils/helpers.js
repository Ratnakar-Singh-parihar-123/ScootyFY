// src/utils/helpers.js

/**
 * Convert Date | ISO string to “hh:mm AM/PM”
 * ------------------------------------------------
 * @param {string | Date} date
 * @returns {string}
 */
export function formatTime(date) {
  if (!date) return "";

  const d      = typeof date === "string" ? new Date(date) : date;
  const hours  = d.getHours();
  const mins   = d.getMinutes();
  const ampm   = hours >= 12 ? "PM" : "AM";
  const h12    = hours % 12 || 12;
  const mPad   = mins.toString().padStart(2, "0");

  return `${h12}:${mPad} ${ampm}`;
}

/**
 * Generate a random alphanumeric room-code (default 6 chars)
 * ----------------------------------------------------------
 * @param {number} length
 * @returns {string}
 */
export function generateRoomCode(length = 6) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let   code  = "";
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Promise-based delay helper
 * --------------------------
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
