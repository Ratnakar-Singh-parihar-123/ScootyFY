import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
    case 'SEND_OTP_START':
    case 'VERIFY_OTP_START':
    case 'RESET_PASSWORD_START':
      return { ...state, loading: true, error: null };

    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
    case 'VERIFY_OTP_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('refreshToken', action.payload.refreshToken);
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        error: null
      };

    case 'SEND_OTP_SUCCESS':
      return {
        ...state,
        loading: false,
        otpSent: true,
        phoneOrEmail: action.payload.phoneOrEmail,
        error: null
      };

    case 'RESET_PASSWORD_SUCCESS':
      return {
        ...state,
        loading: false,
        passwordReset: true,
        error: null
      };

    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
    case 'SEND_OTP_FAILURE':
    case 'VERIFY_OTP_FAILURE':
    case 'RESET_PASSWORD_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case 'LOGOUT':
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        refreshToken: null,
        error: null,
        otpSent: false,
        phoneOrEmail: null,
        passwordReset: false
      };

    case 'LOAD_USER':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        loading: false
      };

    case 'REFRESH_TOKEN':
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('refreshToken', action.payload.refreshToken);
      return {
        ...state,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken
      };

    default:
      return state;
  }
};

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  refreshToken: localStorage.getItem('refreshToken'),
  isAuthenticated: false,
  loading: true,
  error: null,
  otpSent: false,
  phoneOrEmail: null,
  passwordReset: false
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user on app start
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await api.get('/auth/me');
          dispatch({ type: 'LOAD_USER', payload: response.data.user });
        } catch (error) {
          localStorage.removeItem('token');
          dispatch({ type: 'LOGOUT' });
        }
      } else {
        dispatch({ type: 'LOGOUT' });
      }
    };

    loadUser();
  }, []);

  // Send OTP for login/registration
  const sendOTP = async (phoneOrEmail) => {
    dispatch({ type: 'SEND_OTP_START' });
    try {
      const response = await api.post('/auth/send-otp', { phoneOrEmail });
      dispatch({
        type: 'SEND_OTP_SUCCESS',
        payload: {
          phoneOrEmail
        }
      });
      toast.success('OTP sent successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to send OTP';
      dispatch({ type: 'SEND_OTP_FAILURE', payload: message });
      toast.error(message);
      return { success: false, message };
    }
  };

  // Verify OTP and login/register
  const verifyOTP = async (phoneOrEmail, otp, userData = {}) => {
    dispatch({ type: 'VERIFY_OTP_START' });
    try {
      const response = await api.post('/auth/verify-otp', { phoneOrEmail, otp, userData });
      dispatch({
        type: 'VERIFY_OTP_SUCCESS',
        payload: {
          user: response.data.user,
          token: response.data.token,
          refreshToken: response.data.refreshToken
        }
      });
      toast.success(`Welcome${response.data.isNewUser ? '!' : ' back'}!`);
      return { success: true, isNewUser: response.data.isNewUser };
    } catch (error) {
      const message = error.response?.data?.message || 'OTP verification failed';
      dispatch({ type: 'VERIFY_OTP_FAILURE', payload: message });
      toast.error(message);
      return { success: false, message };
    }
  };

  // Reset password
  const resetPassword = async (phoneOrEmail, otp, newPassword) => {
    dispatch({ type: 'RESET_PASSWORD_START' });
    try {
      await api.post('/auth/reset-password', { phoneOrEmail, otp, newPassword });
      dispatch({ type: 'RESET_PASSWORD_SUCCESS' });
      toast.success('Password reset successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Password reset failed';
      dispatch({ type: 'RESET_PASSWORD_FAILURE', payload: message });
      toast.error(message);
      return { success: false, message };
    }
  };

  // Logout user
  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      dispatch({ type: 'LOGOUT' });
      toast.success('Logged out successfully');
    }
  };

  // Refresh token
  const refreshToken = async () => {
    try {
      const response = await api.post('/auth/refresh-token', {
        refreshToken: state.refreshToken
      });

      dispatch({
        type: 'REFRESH_TOKEN',
        payload: {
          token: response.data.token,
          refreshToken: response.data.refreshToken
        }
      });

      return { success: true };
    } catch (error) {
      console.error('Token refresh error:', error);
      dispatch({ type: 'LOGOUT' });
      return { success: false };
    }
  };

  // Traditional login method
  const login = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await api.post('/auth/login', credentials);
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: response.data.user,
          token: response.data.token,
          refreshToken: response.data.refreshToken
        }
      });
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      dispatch({ type: 'LOGIN_FAILURE', payload: message });
      toast.error(message);
      return { success: false, message };
    }
  };

  // Traditional register method
  const register = async (userData) => {
    dispatch({ type: 'REGISTER_START' });
    try {
      const response = await api.post('/auth/register', userData);
      dispatch({
        type: 'REGISTER_SUCCESS',
        payload: {
          user: response.data.user,
          token: response.data.token,
          refreshToken: response.data.refreshToken
        }
      });
      toast.success('Registration successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      dispatch({ type: 'REGISTER_FAILURE', payload: message });
      toast.error(message);
      return { success: false, message };
    }
  };

  const value = {
    ...state,
    login,
    register,
    sendOTP,
    verifyOTP,
    resetPassword,
    refreshToken,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};