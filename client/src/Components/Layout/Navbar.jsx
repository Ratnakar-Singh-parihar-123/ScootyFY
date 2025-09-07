import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";
import { FaUser, FaMotorcycle, FaCalendarAlt, FaTools, FaCreditCard, FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import clsx from "clsx";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { darkMode, toggleDarkMode, unreadNotificationsCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* logo */}
        <Link to="/" className="text-teal-600 dark:text-teal-400 font-bold text-2xl flex items-center">
          <FaMotorcycle className="mr-2" />
          ScootyFY
        </Link>

        {/* desktop links */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              clsx(
                "text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors",
                { "text-teal-600 dark:text-teal-400": isActive }
              )
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/scooters"
            className={({ isActive }) =>
              clsx(
                "text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors",
                { "text-teal-600 dark:text-teal-400": isActive }
              )
            }
          >
            Scooters
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              clsx(
                "text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors",
                { "text-teal-600 dark:text-teal-400": isActive }
              )
            }
          >
            Services
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  clsx(
                    "text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
              >
                Dashboard
              </NavLink>

              <div className="relative group">
                <button className="flex items-center text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium">
                  <FaUser className="mr-1" />
                  {user?.name || 'Account'}
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                  <NavLink
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <FaUser className="inline mr-2" /> Profile
                  </NavLink>
                  <NavLink
                    to="/rentals"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <FaCalendarAlt className="inline mr-2" /> My Rentals
                  </NavLink>
                  <NavLink
                    to="/services"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <FaTools className="inline mr-2" /> My Services
                  </NavLink>
                  <NavLink
                    to="/payments"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <FaCreditCard className="inline mr-2" /> Payments
                  </NavLink>
                  {user?.role === 'admin' && (
                    <NavLink
                      to="/admin"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Admin Dashboard
                    </NavLink>
                  )}
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex space-x-4">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  clsx(
                    "text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md font-medium transition-colors"
              >
                Register
              </NavLink>
            </div>
          )}

          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 dark:text-gray-200 focus:outline-none"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 px-4 py-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              clsx(
                "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                { "text-teal-600 dark:text-teal-400": isActive }
              )
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/scooters"
            className={({ isActive }) =>
              clsx(
                "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                { "text-teal-600 dark:text-teal-400": isActive }
              )
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            Scooters
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              clsx(
                "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                { "text-teal-600 dark:text-teal-400": isActive }
              )
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  clsx(
                    "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  clsx(
                    "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaUser className="inline mr-2" /> Profile
              </NavLink>
              <NavLink
                to="/rentals"
                className={({ isActive }) =>
                  clsx(
                    "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaCalendarAlt className="inline mr-2" /> My Rentals
              </NavLink>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  clsx(
                    "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaTools className="inline mr-2" /> My Services
              </NavLink>
              <NavLink
                to="/payments"
                className={({ isActive }) =>
                  clsx(
                    "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaCreditCard className="inline mr-2" /> Payments
              </NavLink>
              {user?.role === 'admin' && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    clsx(
                      "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                      { "text-teal-600 dark:text-teal-400": isActive }
                    )
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin Dashboard
                </NavLink>
              )}
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-red-600 font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  clsx(
                    "block py-2 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 font-medium",
                    { "text-teal-600 dark:text-teal-400": isActive }
                  )
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="block py-2 text-teal-600 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </NavLink>
            </>
          )}

          {/* Dark mode toggle in mobile menu */}
          <div className="py-2 flex items-center">
            <button
              onClick={toggleDarkMode}
              className="flex items-center text-gray-700 dark:text-gray-200 font-medium"
            >
              {darkMode ? (
                <>
                  <FaSun className="mr-2" /> Light Mode
                </>
              ) : (
                <>
                  <FaMoon className="mr-2" /> Dark Mode
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
