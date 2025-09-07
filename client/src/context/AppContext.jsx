import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  darkMode: false,
  notifications: [],
  unreadNotificationsCount: 0,
  location: null,
  searchFilters: {
    brand: '',
    model: '',
    priceMin: '',
    priceMax: '',
    year: '',
    location: ''
  },
  filters: {
    priceRange: [500, 5000],
    brands: [],
    condition: [],
    availability: 'all',
    sortBy: 'newest'
  }
};

// Create context
const AppContext = createContext();

// Action types
const SET_DARK_MODE = 'SET_DARK_MODE';
const SET_NOTIFICATIONS = 'SET_NOTIFICATIONS';
const ADD_NOTIFICATION = 'ADD_NOTIFICATION';
const MARK_NOTIFICATION_READ = 'MARK_NOTIFICATION_READ';
const SET_LOCATION = 'SET_LOCATION';
const SET_SEARCH_FILTERS = 'SET_SEARCH_FILTERS';
const RESET_SEARCH_FILTERS = 'RESET_SEARCH_FILTERS';
const SET_FILTERS = 'SET_FILTERS';
const RESET_FILTERS = 'RESET_FILTERS';

// Reducer function
function appReducer(state, action) {
  switch (action.type) {
    case SET_DARK_MODE:
      localStorage.setItem('darkMode', JSON.stringify(action.payload));
      return { ...state, darkMode: action.payload };
    
    case SET_NOTIFICATIONS:
      return { 
        ...state, 
        notifications: action.payload,
        unreadNotificationsCount: action.payload.filter(n => !n.read).length
      };
    
    case ADD_NOTIFICATION:
      const updatedNotifications = [action.payload, ...state.notifications];
      return { 
        ...state, 
        notifications: updatedNotifications,
        unreadNotificationsCount: updatedNotifications.filter(n => !n.read).length
      };
    
    case MARK_NOTIFICATION_READ:
      const notificationsWithRead = state.notifications.map(notification => 
        notification._id === action.payload ? { ...notification, read: true } : notification
      );
      return { 
        ...state, 
        notifications: notificationsWithRead,
        unreadNotificationsCount: notificationsWithRead.filter(n => !n.read).length
      };
    
    case SET_LOCATION:
      return { ...state, location: action.payload };
    
    case SET_SEARCH_FILTERS:
      return { 
        ...state, 
        searchFilters: { ...state.searchFilters, ...action.payload } 
      };
    
    case RESET_SEARCH_FILTERS:
      return { 
        ...state, 
        searchFilters: { 
          brand: '',
          model: '',
          priceMin: '',
          priceMax: '',
          year: '',
          location: ''
        } 
      };
    
    case SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case RESET_FILTERS:
      return { 
        ...state, 
        filters: {
          priceRange: [500, 5000],
          brands: [],
          condition: [],
          availability: 'all',
          sortBy: 'newest'
        }
      };
    
    default:
      return state;
  }
}

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode !== null) {
      dispatch({ 
        type: SET_DARK_MODE, 
        payload: JSON.parse(savedDarkMode) 
      });
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // Use system preference as fallback
      dispatch({ type: SET_DARK_MODE, payload: true });
    }
  }, []);

  // Apply dark mode class to document
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Get user's location
  useEffect(() => {
    if (navigator.geolocation && !state.location) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          dispatch({ 
            type: SET_LOCATION, 
            payload: { latitude, longitude } 
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, [state.location]);

  // Actions
  const toggleDarkMode = () => {
    dispatch({ type: SET_DARK_MODE, payload: !state.darkMode });
  };

  const setNotifications = (notifications) => {
    dispatch({ type: SET_NOTIFICATIONS, payload: notifications });
  };

  const addNotification = (notification) => {
    dispatch({ type: ADD_NOTIFICATION, payload: notification });
  };

  const markNotificationAsRead = (notificationId) => {
    dispatch({ type: MARK_NOTIFICATION_READ, payload: notificationId });
  };

  const setSearchFilters = (filters) => {
    dispatch({ type: SET_SEARCH_FILTERS, payload: filters });
  };

  const resetSearchFilters = () => {
    dispatch({ type: RESET_SEARCH_FILTERS });
  };

  const setFilters = (filters) => {
    dispatch({ type: SET_FILTERS, payload: filters });
  };

  const resetFilters = () => {
    dispatch({ type: RESET_FILTERS });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        toggleDarkMode,
        setNotifications,
        addNotification,
        markNotificationAsRead,
        setSearchFilters,
        resetSearchFilters,
        setFilters,
        resetFilters
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};