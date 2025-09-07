import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaCalendarAlt, FaShieldAlt, FaCamera, FaEdit, FaSave, FaTimes, FaKey, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  
  // Profile state
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    dob: '',
    gender: '',
    idType: '',
    idNumber: '',
    profileImage: ''
  });
  
  // Edit states
  const [isEditingBasic, setIsEditingBasic] = useState(false);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [isEditingIdentity, setIsEditingIdentity] = useState(false);
  
  // Password change state
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  // Notifications settings
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    sms: true,
    push: true,
    marketing: false,
    rentalReminders: true,
    serviceReminders: true,
    paymentReminders: true,
    promotions: false
  });
  
  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // Fetch user profile data
  useEffect(() => {
    // This would be an API call in a real implementation
    // For now, we'll simulate with dummy data
    setLoading(true);
    setTimeout(() => {
      setProfileData({
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        phone: '+91 9876543210',
        address: '123 Main Street, Apartment 4B',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        dob: '1990-05-15',
        gender: 'male',
        idType: 'aadhar',
        idNumber: 'XXXX-XXXX-1234',
        profileImage: 'https://via.placeholder.com/150'
      });
      setLoading(false);
    }, 1000);
  }, []);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value
    });
  };
  
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value
    });
  };
  
  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings({
      ...notificationSettings,
      [name]: checked
    });
  };
  
  const handleSaveBasic = () => {
    setLoading(true);
    setError(null);
    
    // This would be an API call in a real implementation
    setTimeout(() => {
      setIsEditingBasic(false);
      setLoading(false);
      setSuccess('Basic information updated successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    }, 1000);
  };
  
  const handleSaveContact = () => {
    setLoading(true);
    setError(null);
    
    // This would be an API call in a real implementation
    setTimeout(() => {
      setIsEditingContact(false);
      setLoading(false);
      setSuccess('Contact information updated successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    }, 1000);
  };
  
  const handleSaveAddress = () => {
    setLoading(true);
    setError(null);
    
    // This would be an API call in a real implementation
    setTimeout(() => {
      setIsEditingAddress(false);
      setLoading(false);
      setSuccess('Address updated successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    }, 1000);
  };
  
  const handleSaveIdentity = () => {
    setLoading(true);
    setError(null);
    
    // This would be an API call in a real implementation
    setTimeout(() => {
      setIsEditingIdentity(false);
      setLoading(false);
      setSuccess('Identity information updated successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    }, 1000);
  };
  
  const handleSavePassword = () => {
    setLoading(true);
    setError(null);
    
    // Validate passwords
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      setLoading(false);
      return;
    }
    
    if (passwordData.newPassword.length < 8) {
      setError('Password must be at least 8 characters long');
      setLoading(false);
      return;
    }
    
    // This would be an API call in a real implementation
    setTimeout(() => {
      setIsChangingPassword(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setLoading(false);
      setSuccess('Password changed successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    }, 1000);
  };
  
  const handleSaveNotifications = () => {
    setLoading(true);
    setError(null);
    
    // This would be an API call in a real implementation
    setTimeout(() => {
      setLoading(false);
      setSuccess('Notification preferences updated successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    }, 1000);
  };
  
  const handleProfileImageChange = (e) => {
    // This would handle file upload in a real implementation
    // For now, we'll just simulate with a placeholder
    const file = e.target.files[0];
    if (file) {
      setLoading(true);
      setTimeout(() => {
        setProfileData({
          ...profileData,
          profileImage: URL.createObjectURL(file)
        });
        setLoading(false);
        setSuccess('Profile image updated successfully');
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(null), 3000);
      }, 1000);
    }
  };
  
  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      setLoading(true);
      
      // This would be an API call in a real implementation
      setTimeout(() => {
        logout();
        navigate('/');
      }, 1500);
    }
  };
  
  if (loading && !profileData.name) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }
  
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pb-12">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">My Profile</h1>
        
        {/* Success Message */}
        {success && (
          <div className="bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg mb-6 flex items-center">
            <FaCheckCircle className="mr-2" />
            {success}
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg mb-6 flex items-center">
            <FaExclamationTriangle className="mr-2" />
            {error}
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Profile Image and Basic Info */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6">
              <div className="p-6">
                <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <img 
                      src={profileData.profileImage || 'https://via.placeholder.com/150'} 
                      alt="Profile" 
                      className="w-32 h-32 rounded-full object-cover border-4 border-teal-500"
                    />
                    <label htmlFor="profile-image" className="absolute bottom-0 right-0 bg-teal-500 text-white p-2 rounded-full cursor-pointer hover:bg-teal-600 transition-colors">
                      <FaCamera />
                      <input 
                        type="file" 
                        id="profile-image" 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleProfileImageChange}
                      />
                    </label>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{profileData.name}</h2>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">{profileData.email}</p>
                  <div className="w-full border-t border-gray-200 dark:border-gray-700 pt-4 mt-2">
                    <div className="flex items-center mb-3">
                      <FaPhone className="text-teal-500 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">{profileData.phone}</span>
                    </div>
                    <div className="flex items-center mb-3">
                      <FaMapMarkerAlt className="text-teal-500 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">{profileData.city}, {profileData.state}</span>
                    </div>
                    <div className="flex items-center">
                      <FaCalendarAlt className="text-teal-500 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Member since {new Date().getFullYear()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Account Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Account Actions</h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => setIsChangingPassword(!isChangingPassword)}
                    className="w-full flex items-center justify-between bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-2 px-4 rounded transition-colors"
                  >
                    <span className="flex items-center">
                      <FaKey className="mr-2" />
                      Change Password
                    </span>
                    <span>{isChangingPassword ? <FaTimes /> : <FaEdit />}</span>
                  </button>
                  
                  <button 
                    onClick={handleDeleteAccount}
                    className="w-full flex items-center justify-between bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-800/30 text-red-700 dark:text-red-300 font-medium py-2 px-4 rounded transition-colors"
                  >
                    <span className="flex items-center">
                      <FaExclamationTriangle className="mr-2" />
                      Delete Account
                    </span>
                    <span><FaTimes /></span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Profile Details */}
          <div className="md:col-span-2">
            {/* Password Change Form */}
            {isChangingPassword && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Change Password</h3>
                    <button 
                      onClick={() => setIsChangingPassword(false)}
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      <FaTimes />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                      <input 
                        type="password" 
                        id="currentPassword"
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                      <input 
                        type="password" 
                        id="newPassword"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                      <input 
                        type="password" 
                        id="confirmPassword"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div className="pt-2">
                      <button 
                        onClick={handleSavePassword}
                        disabled={loading}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {loading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <FaSave className="mr-2" />
                            Save New Password
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Basic Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Basic Information</h3>
                  <button 
                    onClick={() => setIsEditingBasic(!isEditingBasic)}
                    className="text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    {isEditingBasic ? <FaTimes /> : <FaEdit />}
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                      {isEditingBasic ? (
                        <input 
                          type="text" 
                          id="name"
                          name="name"
                          value={profileData.name}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        />
                      ) : (
                        <div className="flex items-center">
                          <FaUser className="text-teal-500 mr-2" />
                          <span className="text-gray-800 dark:text-white">{profileData.name}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
                      {isEditingBasic ? (
                        <select
                          id="gender"
                          name="gender"
                          value={profileData.gender}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer_not_to_say">Prefer not to say</option>
                        </select>
                      ) : (
                        <span className="text-gray-800 dark:text-white capitalize">
                          {profileData.gender || 'Not specified'}
                        </span>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="dob" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date of Birth</label>
                      {isEditingBasic ? (
                        <input 
                          type="date" 
                          id="dob"
                          name="dob"
                          value={profileData.dob}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        />
                      ) : (
                        <div className="flex items-center">
                          <FaCalendarAlt className="text-teal-500 mr-2" />
                          <span className="text-gray-800 dark:text-white">
                            {profileData.dob ? new Date(profileData.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Not specified'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {isEditingBasic && (
                    <div className="pt-2">
                      <button 
                        onClick={handleSaveBasic}
                        disabled={loading}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {loading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <FaSave className="mr-2" />
                            Save Changes
                          </span>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Contact Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Contact Information</h3>
                  <button 
                    onClick={() => setIsEditingContact(!isEditingContact)}
                    className="text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    {isEditingContact ? <FaTimes /> : <FaEdit />}
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                      {isEditingContact ? (
                        <input 
                          type="email" 
                          id="email"
                          name="email"
                          value={profileData.email}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        />
                      ) : (
                        <div className="flex items-center">
                          <FaEnvelope className="text-teal-500 mr-2" />
                          <span className="text-gray-800 dark:text-white">{profileData.email}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                      {isEditingContact ? (
                        <input 
                          type="tel" 
                          id="phone"
                          name="phone"
                          value={profileData.phone}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        />
                      ) : (
                        <div className="flex items-center">
                          <FaPhone className="text-teal-500 mr-2" />
                          <span className="text-gray-800 dark:text-white">{profileData.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {isEditingContact && (
                    <div className="pt-2">
                      <button 
                        onClick={handleSaveContact}
                        disabled={loading}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {loading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <FaSave className="mr-2" />
                            Save Changes
                          </span>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Address Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Address Information</h3>
                  <button 
                    onClick={() => setIsEditingAddress(!isEditingAddress)}
                    className="text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    {isEditingAddress ? <FaTimes /> : <FaEdit />}
                  </button>
                </div>
                
                <div className="space-y-4">
                  {isEditingAddress ? (
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Street Address</label>
                        <input 
                          type="text" 
                          id="address"
                          name="address"
                          value={profileData.address}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                          <input 
                            type="text" 
                            id="city"
                            name="city"
                            value={profileData.city}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="state" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
                          <input 
                            type="text" 
                            id="state"
                            name="state"
                            value={profileData.state}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">PIN Code</label>
                          <input 
                            type="text" 
                            id="pincode"
                            name="pincode"
                            value={profileData.pincode}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-start">
                        <FaMapMarkerAlt className="text-teal-500 mr-2 mt-1" />
                        <div>
                          <p className="text-gray-800 dark:text-white">{profileData.address}</p>
                          <p className="text-gray-800 dark:text-white">{profileData.city}, {profileData.state} - {profileData.pincode}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {isEditingAddress && (
                    <div className="pt-2">
                      <button 
                        onClick={handleSaveAddress}
                        disabled={loading}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {loading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <FaSave className="mr-2" />
                            Save Changes
                          </span>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Identity Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Identity Information</h3>
                  <button 
                    onClick={() => setIsEditingIdentity(!isEditingIdentity)}
                    className="text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    {isEditingIdentity ? <FaTimes /> : <FaEdit />}
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="idType" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ID Type</label>
                      {isEditingIdentity ? (
                        <select
                          id="idType"
                          name="idType"
                          value={profileData.idType}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        >
                          <option value="">Select ID Type</option>
                          <option value="aadhar">Aadhar Card</option>
                          <option value="pan">PAN Card</option>
                          <option value="driving_license">Driving License</option>
                          <option value="voter_id">Voter ID</option>
                          <option value="passport">Passport</option>
                        </select>
                      ) : (
                        <div className="flex items-center">
                          <FaIdCard className="text-teal-500 mr-2" />
                          <span className="text-gray-800 dark:text-white capitalize">
                            {profileData.idType ? profileData.idType.replace('_', ' ') : 'Not specified'}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="idNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ID Number</label>
                      {isEditingIdentity ? (
                        <input 
                          type="text" 
                          id="idNumber"
                          name="idNumber"
                          value={profileData.idNumber}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                        />
                      ) : (
                        <div className="flex items-center">
                          <FaShieldAlt className="text-teal-500 mr-2" />
                          <span className="text-gray-800 dark:text-white">{profileData.idNumber || 'Not specified'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {isEditingIdentity && (
                    <div className="pt-2">
                      <button 
                        onClick={handleSaveIdentity}
                        disabled={loading}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        {loading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <FaSave className="mr-2" />
                            Save Changes
                          </span>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Notification Preferences */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Notification Preferences</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="email"
                        name="email"
                        checked={notificationSettings.email}
                        onChange={handleNotificationChange}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                      />
                      <label htmlFor="email" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                        Email Notifications
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="sms"
                        name="sms"
                        checked={notificationSettings.sms}
                        onChange={handleNotificationChange}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                      />
                      <label htmlFor="sms" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                        SMS Notifications
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="push"
                        name="push"
                        checked={notificationSettings.push}
                        onChange={handleNotificationChange}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                      />
                      <label htmlFor="push" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                        Push Notifications
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="marketing"
                        name="marketing"
                        checked={notificationSettings.marketing}
                        onChange={handleNotificationChange}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                      />
                      <label htmlFor="marketing" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                        Marketing Communications
                      </label>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-2">
                    <h4 className="text-md font-medium text-gray-800 dark:text-white mb-3">Notification Types</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="rentalReminders"
                          name="rentalReminders"
                          checked={notificationSettings.rentalReminders}
                          onChange={handleNotificationChange}
                          className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                        />
                        <label htmlFor="rentalReminders" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                          Rental Reminders
                        </label>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="serviceReminders"
                          name="serviceReminders"
                          checked={notificationSettings.serviceReminders}
                          onChange={handleNotificationChange}
                          className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                        />
                        <label htmlFor="serviceReminders" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                          Service Reminders
                        </label>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="paymentReminders"
                          name="paymentReminders"
                          checked={notificationSettings.paymentReminders}
                          onChange={handleNotificationChange}
                          className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                        />
                        <label htmlFor="paymentReminders" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                          Payment Reminders
                        </label>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="promotions"
                          name="promotions"
                          checked={notificationSettings.promotions}
                          onChange={handleNotificationChange}
                          className="h-4 w-4 text-teal-500 focus:ring-teal-400 border-gray-300 rounded"
                        />
                        <label htmlFor="promotions" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                          Promotions & Offers
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <button 
                      onClick={handleSaveNotifications}
                      disabled={loading}
                      className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {loading ? (
                        <span className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Saving...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <FaSave className="mr-2" />
                          Save Preferences
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;