import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import {
  FaMotorcycle,
  FaCalendarAlt,
  FaRupeeSign,
  FaStar,
  FaEye,
  FaEdit,
  FaPlus,
  FaClock,
  FaMapMarkerAlt
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [myScooters, setMyScooters] = useState([]);
  const [myRentals, setMyRentals] = useState([]);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    activeRentals: 0,
    totalScooters: 0,
    totalBookings: 0
  });
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // This would be replaced with actual API calls
      // For now, using mock data
      setTimeout(() => {
        setMyScooters([
          {
            _id: '1',
            title: 'Honda Activa 6G',
            brand: 'Honda',
            model: 'Activa 6G',
            price: 1200,
            status: 'approved',
            availability: { forRent: true, isAvailable: true },
            images: [{ url: 'https://via.placeholder.com/300x200?text=Honda+Activa', isMain: true }],
            ratings: { average: 4.8, count: 15 },
            location: { city: 'Bangalore' }
          },
          {
            _id: '2',
            title: 'TVS Jupiter',
            brand: 'TVS',
            model: 'Jupiter',
            price: 900,
            status: 'approved',
            availability: { forRent: true, isAvailable: false },
            images: [{ url: 'https://via.placeholder.com/300x200?text=TVS+Jupiter', isMain: true }],
            ratings: { average: 4.5, count: 8 },
            location: { city: 'Bangalore' }
          }
        ]);
        
        setMyRentals([
          {
            _id: '1',
            scooter: {
              title: 'Suzuki Access 125',
              images: [{ url: 'https://via.placeholder.com/300x200?text=Suzuki+Access' }]
            },
            startDate: new Date('2024-01-15'),
            endDate: new Date('2024-01-20'),
            totalPrice: 6000,
            status: 'active'
          }
        ]);
        
        setStats({
          totalEarnings: 25000,
          activeRentals: 1,
          totalScooters: 2,
          totalBookings: 12
        });
        
        setLoading(false);
      }, 1000);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Welcome Section */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Welcome back, {user?.name}! 🛵
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Manage your scooters, track rentals, and monitor your earnings</p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-teal-100 dark:bg-teal-900 p-4 rounded-lg text-center">
            <FaRupeeSign className="text-3xl text-teal-600 dark:text-teal-400 mx-auto mb-2" />
            <h3 className="font-semibold text-teal-800 dark:text-teal-200">Total Earnings</h3>
            <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">₹{stats.totalEarnings.toLocaleString()}</p>
          </div>
          <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg text-center">
            <FaMotorcycle className="text-3xl text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <h3 className="font-semibold text-blue-800 dark:text-blue-200">My Scooters</h3>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.totalScooters}</p>
          </div>
          <div className="bg-orange-100 dark:bg-orange-900 p-4 rounded-lg text-center">
            <FaCalendarAlt className="text-3xl text-orange-600 dark:text-orange-400 mx-auto mb-2" />
            <h3 className="font-semibold text-orange-800 dark:text-orange-200">Active Rentals</h3>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.activeRentals}</p>
          </div>
          <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg text-center">
            <FaClock className="text-3xl text-green-600 dark:text-green-400 mx-auto mb-2" />
            <h3 className="font-semibold text-green-800 dark:text-green-200">Total Bookings</h3>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.totalBookings}</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Tab Navigation */}
          <div className="bg-white dark:bg-gray-800 rounded-t-xl shadow-lg">
            <div className="flex border-b border-gray-200 dark:border-gray-700">
              {[
                { id: 'overview', label: 'Overview', icon: '🏠' },
                { id: 'scooters', label: 'My Scooters', icon: '🛵' },
                { id: 'rentals', label: 'My Rentals', icon: '📅' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 px-6 text-center font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-teal-600 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Quick Actions</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link
                      to="/scooters/new"
                      className="flex items-center justify-center p-6 bg-teal-50 dark:bg-teal-900 border-2 border-dashed border-teal-300 dark:border-teal-600 rounded-lg hover:bg-teal-100 dark:hover:bg-teal-800 transition-colors"
                    >
                      <div className="text-center">
                        <FaPlus className="text-3xl text-teal-600 dark:text-teal-400 mx-auto mb-2" />
                        <h4 className="font-semibold text-teal-800 dark:text-teal-200">List New Scooter</h4>
                        <p className="text-sm text-teal-600 dark:text-teal-400">Add your scooter for rent</p>
                      </div>
                    </Link>
                    <Link
                      to="/scooters"
                      className="flex items-center justify-center p-6 bg-blue-50 dark:bg-blue-900 border-2 border-dashed border-blue-300 dark:border-blue-600 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors"
                    >
                      <div className="text-center">
                        <FaMotorcycle className="text-3xl text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200">Find Scooters</h4>
                        <p className="text-sm text-blue-600 dark:text-blue-400">Rent a scooter near you</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
              
              {activeTab === 'scooters' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">My Scooters</h3>
                    <Link
                      to="/scooters/new"
                      className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center"
                    >
                      <FaPlus className="mr-2" />
                      Add Scooter
                    </Link>
                  </div>
                  {myScooters.length === 0 ? (
                    <div className="text-center py-12">
                      <FaMotorcycle className="text-6xl text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">You haven't listed any scooters yet.</p>
                      <Link
                        to="/scooters/new"
                        className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                      >
                        List Your First Scooter
                      </Link>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {myScooters.map((scooter) => (
                        <motion.div
                          key={scooter._id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800"
                          whileHover={{ scale: 1.01 }}
                        >
                          <div className="flex items-center space-x-4">
                            <img
                              src={scooter.images[0]?.url}
                              alt={scooter.title}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div className="flex-grow">
                              <h4 className="font-semibold text-gray-800 dark:text-white">{scooter.title}</h4>
                              <p className="text-gray-600 dark:text-gray-300">{scooter.brand} {scooter.model}</p>
                              <div className="flex items-center space-x-4 mt-1">
                                <span className="flex items-center text-yellow-500">
                                  <FaStar className="mr-1" />
                                  {scooter.ratings.average} ({scooter.ratings.count})
                                </span>
                                <span className="text-teal-600 dark:text-teal-400 font-semibold">
                                  ₹{scooter.price}/day
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-col space-y-2">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                scooter.availability.isAvailable
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                  : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              }`}>
                                {scooter.availability.isAvailable ? 'Available' : 'Rented'}
                              </span>
                              <div className="flex space-x-2">
                                <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded">
                                  <FaEye />
                                </button>
                                <button className="p-2 text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                                  <FaEdit />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'rentals' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">My Rentals</h3>
                  {myRentals.length === 0 ? (
                    <div className="text-center py-12">
                      <FaCalendarAlt className="text-6xl text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">You haven't made any rentals yet.</p>
                      <Link
                        to="/scooters"
                        className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                      >
                        Find Scooters to Rent
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {myRentals.map((rental) => (
                        <div
                          key={rental._id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800"
                        >
                          <div className="flex items-center space-x-4">
                            <img
                              src={rental.scooter.images[0]?.url}
                              alt={rental.scooter.title}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-grow">
                              <h4 className="font-semibold text-gray-800 dark:text-white">{rental.scooter.title}</h4>
                              <p className="text-gray-600 dark:text-gray-300">
                                {rental.startDate.toDateString()} - {rental.endDate.toDateString()}
                              </p>
                              <p className="text-teal-600 dark:text-teal-400 font-semibold">
                                ₹{rental.totalPrice}
                              </p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              rental.status === 'active'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                            }`}>
                              {rental.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Notifications */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">🔔 Recent Notifications</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-teal-50 dark:bg-teal-900 border-l-4 border-teal-500">
                <p className="text-sm font-semibold text-teal-800 dark:text-teal-200">Rental Request</p>
                <p className="text-sm text-teal-600 dark:text-teal-400">New rental request for Honda Activa</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-500">
                <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">Payment Received</p>
                <p className="text-sm text-blue-600 dark:text-blue-400">Payment of ₹6,000 received</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">5 hours ago</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900 border-l-4 border-green-500">
                <p className="text-sm font-semibold text-green-800 dark:text-green-200">Rental Completed</p>
                <p className="text-sm text-green-600 dark:text-green-400">TVS Jupiter rental completed</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">1 day ago</p>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">📈 This Month</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <FaRupeeSign className="text-teal-500 mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">Earnings</span>
                </div>
                <span className="font-bold text-teal-600 dark:text-teal-400">₹8,500</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <FaCalendarAlt className="text-blue-500 mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">Bookings</span>
                </div>
                <span className="font-bold text-blue-600 dark:text-blue-400">7</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <FaStar className="text-yellow-500 mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">Avg Rating</span>
                </div>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">4.8</span>
              </div>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">🕒 Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-800 dark:text-white">Scooter listed successfully</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Honda Activa 6G</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-800 dark:text-white">Booking confirmed</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Suzuki Access rental</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-800 dark:text-white">Review received</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">5 stars for TVS Jupiter</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;