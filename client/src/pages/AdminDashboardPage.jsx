import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaMotorcycle, FaCalendarAlt, FaTools, FaCreditCard, FaChartLine, FaBell, FaCog, FaSearch, FaFilter, FaEye, FaEdit, FaTrash, FaCheck, FaTimes, FaDownload, FaPlus, FaTags } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const AdminDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Check if user is admin
  useEffect(() => {
    // In a real implementation, this would check user.role === 'admin'
    // For now, we'll just simulate this check
    const isAdmin = true; // This would be user.role === 'admin' in real implementation

    if (!isAdmin) {
      navigate('/');
    }
  }, [navigate, user]);

  // Dashboard state
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Data states
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalScooters: 0,
    totalRentals: 0,
    totalServices: 0,
    totalRevenue: 0,
    activeRentals: 0,
    pendingServices: 0,
    pendingApprovals: 0
  });

  const [users, setUsers] = useState([]);
  const [scooters, setScooters] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [services, setServices] = useState([]);
  const [payments, setPayments] = useState([]);

  // Fetch dashboard data
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Fetch data based on active tab
  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'scooters') {
      fetchScooters();
    } else if (activeTab === 'rentals') {
      fetchRentals();
    } else if (activeTab === 'services') {
      fetchServices();
    } else if (activeTab === 'payments') {
      fetchPayments();
    }
  }, [activeTab, searchTerm, filterStatus]);

  // Simulated API calls
  const fetchDashboardData = () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      setStats({
        totalUsers: 1250,
        totalScooters: 875,
        totalRentals: 3420,
        totalServices: 980,
        totalRevenue: 1250000,
        activeRentals: 145,
        pendingServices: 32,
        pendingApprovals: 18
      });
      setLoading(false);
    }, 1000);
  };

  const fetchUsers = () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      const filteredUsers = [
        { id: 'USR001', name: 'Rahul Sharma', email: 'rahul@example.com', phone: '+91 98765 43210', role: 'owner', status: 'active', joinDate: '2023-01-15' },
        { id: 'USR002', name: 'Priya Patel', email: 'priya@example.com', phone: '+91 87654 32109', role: 'renter', status: 'active', joinDate: '2023-02-20' },
        { id: 'USR003', name: 'Amit Kumar', email: 'amit@example.com', phone: '+91 76543 21098', role: 'owner', status: 'inactive', joinDate: '2023-03-10' },
        { id: 'USR004', name: 'Sneha Gupta', email: 'sneha@example.com', phone: '+91 65432 10987', role: 'renter', status: 'active', joinDate: '2023-04-05' },
        { id: 'USR005', name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 54321 09876', role: 'owner', status: 'pending', joinDate: '2023-05-12' },
      ];

      setUsers(filteredUsers);
      setLoading(false);
    }, 1000);
  };

  const fetchScooters = () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      const filteredScooters = [
        { id: 'SCT001', model: 'Ather 450X', owner: 'Rahul Sharma', location: 'Indiranagar, Bangalore', status: 'available', price: 599, rating: 4.8 },
        { id: 'SCT002', model: 'TVS iQube', owner: 'Amit Kumar', location: 'Koramangala, Bangalore', status: 'rented', price: 499, rating: 4.5 },
        { id: 'SCT003', model: 'Bajaj Chetak', owner: 'Vikram Singh', location: 'HSR Layout, Bangalore', status: 'maintenance', price: 549, rating: 4.6 },
        { id: 'SCT004', model: 'Ola S1 Pro', owner: 'Rahul Sharma', location: 'Whitefield, Bangalore', status: 'available', price: 649, rating: 4.9 },
        { id: 'SCT005', model: 'Hero Electric', owner: 'Vikram Singh', location: 'Electronic City, Bangalore', status: 'pending', price: 449, rating: 4.3 },
      ];

      setScooters(filteredScooters);
      setLoading(false);
    }, 1000);
  };

  const fetchRentals = () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      const filteredRentals = [
        { id: 'RNT001', scooter: 'Ather 450X', renter: 'Priya Patel', owner: 'Rahul Sharma', startDate: '2023-06-10', endDate: '2023-06-12', status: 'completed', amount: 1798, commission: 180 },
        { id: 'RNT002', scooter: 'TVS iQube', renter: 'Sneha Gupta', owner: 'Amit Kumar', startDate: '2023-06-15', endDate: '2023-06-18', status: 'active', amount: 1497, commission: 150 },
        { id: 'RNT003', scooter: 'Ola S1 Pro', renter: 'Priya Patel', owner: 'Rahul Sharma', startDate: '2023-06-20', endDate: '2023-06-22', status: 'upcoming', amount: 1298, commission: 130 },
        { id: 'RNT004', scooter: 'Bajaj Chetak', renter: 'Sneha Gupta', owner: 'Vikram Singh', startDate: '2023-06-05', endDate: '2023-06-07', status: 'cancelled', amount: 1098, commission: 110 },
        { id: 'RNT005', scooter: 'Hero Electric', renter: 'Priya Patel', owner: 'Vikram Singh', startDate: '2023-06-25', endDate: '2023-06-30', status: 'pending', amount: 2245, commission: 225 },
      ];

      setRentals(filteredRentals);
      setLoading(false);
    }, 1000);
  };

  const fetchServices = () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      const filteredServices = [
        { id: 'SRV001', scooter: 'Ather 450X', owner: 'Rahul Sharma', type: 'Maintenance', date: '2023-06-05', status: 'completed', technician: 'Rajesh Kumar', cost: 1200 },
        { id: 'SRV002', scooter: 'TVS iQube', owner: 'Amit Kumar', type: 'Repair', date: '2023-06-12', status: 'in progress', technician: 'Suresh Verma', cost: 1800 },
        { id: 'SRV003', scooter: 'Bajaj Chetak', owner: 'Vikram Singh', type: 'Inspection', date: '2023-06-18', status: 'scheduled', technician: 'Pending Assignment', cost: 500 },
        { id: 'SRV004', scooter: 'Ola S1 Pro', owner: 'Rahul Sharma', type: 'Battery Replacement', date: '2023-06-20', status: 'pending', technician: 'Pending Assignment', cost: 3500 },
        { id: 'SRV005', scooter: 'Hero Electric', owner: 'Vikram Singh', type: 'Maintenance', date: '2023-06-25', status: 'scheduled', technician: 'Rajesh Kumar', cost: 1000 },
      ];

      setServices(filteredServices);
      setLoading(false);
    }, 1000);
  };

  const fetchPayments = () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      const filteredPayments = [
        { id: 'PMT001', user: 'Priya Patel', type: 'rental', date: '2023-06-12', amount: 1798, status: 'completed' },
        { id: 'PMT002', user: 'Rahul Sharma', type: 'payout', date: '2023-06-13', amount: 1618, status: 'completed' },
        { id: 'PMT003', user: 'Sneha Gupta', type: 'rental', date: '2023-06-15', amount: 1497, status: 'processing' },
        { id: 'PMT004', user: 'Vikram Singh', type: 'service', date: '2023-06-18', amount: 500, status: 'pending' },
        { id: 'PMT005', user: 'Admin', type: 'commission', date: '2023-06-13', amount: 180, status: 'completed' },
      ];

      setPayments(filteredPayments);
      setLoading(false);
    }, 1000);
  };

  // Handler functions
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterStatus = (status) => {
    setFilterStatus(status);
  };

  const handleFilterType = (type) => {
    setFilterType(type);
  };

  const handleViewUser = (userId) => {
    console.log(`View user with ID: ${userId}`);
    // In a real implementation, this would navigate to a user detail page
    // navigate(`/admin/users/${userId}`);
  };

  const handleEditUser = (userId) => {
    console.log(`Edit user with ID: ${userId}`);
    // In a real implementation, this would navigate to a user edit page
    // navigate(`/admin/users/${userId}/edit`);
  };

  const handleDeleteUser = (userId) => {
    console.log(`Delete user with ID: ${userId}`);
    // In a real implementation, this would show a confirmation dialog and then delete the user
  };

  const handleViewScooter = (scooterId) => {
    console.log(`View scooter with ID: ${scooterId}`);
    // In a real implementation, this would navigate to a scooter detail page
    // navigate(`/admin/scooters/${scooterId}`);
  };

  const handleEditScooter = (scooterId) => {
    console.log(`Edit scooter with ID: ${scooterId}`);
    // In a real implementation, this would navigate to a scooter edit page
    // navigate(`/admin/scooters/${scooterId}/edit`);
  };

  const handleDeleteScooter = (scooterId) => {
    console.log(`Delete scooter with ID: ${scooterId}`);
    // In a real implementation, this would show a confirmation dialog and then delete the scooter
  };

  const handleApproveScooter = (scooterId) => {
    console.log(`Approve scooter with ID: ${scooterId}`);
    // In a real implementation, this would approve the scooter listing
  };

  const handleViewRental = (rentalId) => {
    console.log(`View rental with ID: ${rentalId}`);
    // In a real implementation, this would navigate to a rental detail page
    // navigate(`/admin/rentals/${rentalId}`);
  };

  const handleCancelRental = (rentalId) => {
    console.log(`Cancel rental with ID: ${rentalId}`);
    // In a real implementation, this would show a confirmation dialog and then cancel the rental
  };

  const handleViewService = (serviceId) => {
    console.log(`View service with ID: ${serviceId}`);
    // In a real implementation, this would navigate to a service detail page
    // navigate(`/admin/services/${serviceId}`);
  };

  const handleAssignTechnician = (serviceId) => {
    console.log(`Assign technician to service with ID: ${serviceId}`);
    // In a real implementation, this would show a dialog to assign a technician
  };

  const handleViewPayment = (paymentId) => {
    console.log(`View payment with ID: ${paymentId}`);
    // In a real implementation, this would navigate to a payment detail page
    // navigate(`/admin/payments/${paymentId}`);
  };

  const handleProcessPayment = (paymentId) => {
    console.log(`Process payment with ID: ${paymentId}`);
    // In a real implementation, this would process the payment
  };

  const handleRefundPayment = (paymentId) => {
    console.log(`Refund payment with ID: ${paymentId}`);
    // In a real implementation, this would show a confirmation dialog and then refund the payment
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    let bgColor = '';
    let textColor = '';

    switch (status.toLowerCase()) {
      case 'active':
      case 'available':
      case 'completed':
        bgColor = 'bg-green-100 dark:bg-green-900/30';
        textColor = 'text-green-800 dark:text-green-300';
        break;
      case 'pending':
      case 'scheduled':
      case 'upcoming':
      case 'processing':
        bgColor = 'bg-blue-100 dark:bg-blue-900/30';
        textColor = 'text-blue-800 dark:text-blue-300';
        break;
      case 'inactive':
      case 'cancelled':
      case 'failed':
        bgColor = 'bg-red-100 dark:bg-red-900/30';
        textColor = 'text-red-800 dark:text-red-300';
        break;
      case 'in progress':
      case 'rented':
        bgColor = 'bg-yellow-100 dark:bg-yellow-900/30';
        textColor = 'text-yellow-800 dark:text-yellow-300';
        break;
      case 'maintenance':
        bgColor = 'bg-purple-100 dark:bg-purple-900/30';
        textColor = 'text-purple-800 dark:text-purple-300';
        break;
      default:
        bgColor = 'bg-gray-100 dark:bg-gray-900/30';
        textColor = 'text-gray-800 dark:text-gray-300';
    }

    return (
      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${bgColor} ${textColor}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <button className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600">
              <FaBell />
            </button>
            <button className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600">
              <FaCog />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => handleTabChange('overview')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              Overview
            </button>
            <button
              onClick={() => handleTabChange('users')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'users' ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              Users
            </button>
            <button
              onClick={() => handleTabChange('scooters')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'scooters' ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              Scooters
            </button>
            <button
              onClick={() => handleTabChange('rentals')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'rentals' ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              Rentals
            </button>
            <button
              onClick={() => handleTabChange('services')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'services' ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              Services
            </button>
            <button
              onClick={() => handleTabChange('payments')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'payments' ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}
            >
              Payments
            </button>
          </nav>
        </div>

        {/* Dashboard Content */}
        <div className="mt-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-500">
                      <FaUsers className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Users</p>
                      <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.totalUsers}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-500">
                      <FaMotorcycle className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Scooters</p>
                      <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.totalScooters}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-500">
                      <FaCalendarAlt className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Rentals</p>
                      <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.totalRentals}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-500">
                      <FaTools className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Services</p>
                      <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.totalServices}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Revenue Chart */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Revenue Overview</h3>
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-500">
                      <FaChartLine />
                    </div>
                    <span className="text-lg font-semibold text-gray-800 dark:text-white">₹{(stats.totalRevenue / 100000).toFixed(2)}L</span>
                  </div>
                </div>
                <div className="h-64 flex items-center justify-center">
                  <p className="text-gray-500 dark:text-gray-400">Revenue chart will be displayed here</p>
                </div>
              </div>

              {/* Activity Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Current Activity</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-500">
                          <FaCalendarAlt />
                        </div>
                        <span className="ml-3 text-gray-700 dark:text-gray-300">Active Rentals</span>
                      </div>
                      <span className="text-lg font-semibold text-gray-800 dark:text-white">{stats.activeRentals}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-500">
                          <FaTools />
                        </div>
                        <span className="ml-3 text-gray-700 dark:text-gray-300">Pending Services</span>
                      </div>
                      <span className="text-lg font-semibold text-gray-800 dark:text-white">{stats.pendingServices}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500">
                          <FaMotorcycle />
                        </div>
                        <span className="ml-3 text-gray-700 dark:text-gray-300">Pending Approvals</span>
                      </div>
                      <span className="text-lg font-semibold text-gray-800 dark:text-white">{stats.pendingApprovals}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Transactions</h3>
                  <div className="space-y-4">
                    {payments.slice(0, 3).map((payment) => (
                      <div key={payment.id} className="flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="p-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-500">
                            <FaCreditCard />
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-800 dark:text-white">{payment.user}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{payment.type} - {payment.date}</p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-white">₹{payment.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              {/* Action Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaSearch />
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white appearance-none"
                      value={filterStatus}
                      onChange={(e) => handleFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending</option>
                    </select>
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaFilter />
                    </div>
                  </div>
                </div>

                <button
                  className="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                  <FaPlus className="mr-2" />
                  Add User
                </button>
              </div>

              {/* Users Table */}
              <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
                {loading ? (
                  <div className="flex justify-center items-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-500"></div>
                  </div>
                ) : users.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Join Date</th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {users.map((user) => (
                          <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
                                  {user.name.charAt(0)}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">{user.phone}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white capitalize">{user.role}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={user.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{user.joinDate}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleViewUser(user.id)}
                                className="text-teal-500 hover:text-teal-700 dark:hover:text-teal-300 mr-3"
                              >
                                <FaEye />
                              </button>
                              <button
                                onClick={() => handleEditUser(user.id)}
                                className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 mr-3"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="text-red-500 hover:text-red-700 dark:hover:text-red-300"
                              >
                                <FaTrash />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No users found matching your criteria.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Scooters Tab */}
          {activeTab === 'scooters' && (
            <div>
              {/* Action Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search scooters..."
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaSearch />
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white appearance-none"
                      value={filterStatus}
                      onChange={(e) => handleFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="available">Available</option>
                      <option value="rented">Rented</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="pending">Pending Approval</option>
                    </select>
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaFilter />
                    </div>
                  </div>
                </div>

                <button
                  className="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                  <FaPlus className="mr-2" />
                  Add Scooter
                </button>
              </div>

              {/* Scooters Table */}
              <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
                {loading ? (
                  <div className="flex justify-center items-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-500"></div>
                  </div>
                ) : scooters.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Scooter</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Owner</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Location</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Price/Day</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rating</th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {scooters.map((scooter) => (
                          <tr key={scooter.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{scooter.model}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">#{scooter.id}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{scooter.owner}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{scooter.location}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={scooter.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">₹{scooter.price}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{scooter.rating}/5</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleViewScooter(scooter.id)}
                                className="text-teal-500 hover:text-teal-700 dark:hover:text-teal-300 mr-3"
                              >
                                <FaEye />
                              </button>
                              <button
                                onClick={() => handleEditScooter(scooter.id)}
                                className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 mr-3"
                              >
                                <FaEdit />
                              </button>
                              {scooter.status === 'pending' && (
                                <button
                                  onClick={() => handleApproveScooter(scooter.id)}
                                  className="text-green-500 hover:text-green-700 dark:hover:text-green-300 mr-3"
                                >
                                  <FaCheck />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteScooter(scooter.id)}
                                className="text-red-500 hover:text-red-700 dark:hover:text-red-300"
                              >
                                <FaTrash />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No scooters found matching your criteria.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Rentals Tab */}
          {activeTab === 'rentals' && (
            <div>
              {/* Action Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search rentals..."
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaSearch />
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white appearance-none"
                      value={filterStatus}
                      onChange={(e) => handleFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="active">Active</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaFilter />
                    </div>
                  </div>
                </div>

                <button
                  className="flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <FaDownload className="mr-2" />
                  Export
                </button>
              </div>

              {/* Rentals Table */}
              <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
                {loading ? (
                  <div className="flex justify-center items-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-500"></div>
                  </div>
                ) : rentals.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rental ID</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Scooter</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Renter</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Owner</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Period</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {rentals.map((rental) => (
                          <tr key={rental.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">#{rental.id}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{rental.scooter}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{rental.renter}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{rental.owner}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{rental.startDate}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">to {rental.endDate}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={rental.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">₹{rental.amount}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">Commission: ₹{rental.commission}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleViewRental(rental.id)}
                                className="text-teal-500 hover:text-teal-700 dark:hover:text-teal-300 mr-3"
                              >
                                <FaEye />
                              </button>
                              {(rental.status === 'upcoming' || rental.status === 'active') && (
                                <button
                                  onClick={() => handleCancelRental(rental.id)}
                                  className="text-red-500 hover:text-red-700 dark:hover:text-red-300"
                                >
                                  <FaTimes />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No rentals found matching your criteria.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && (
            <div>
              {/* Action Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search services..."
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaSearch />
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white appearance-none"
                      value={filterStatus}
                      onChange={(e) => handleFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="in progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaFilter />
                    </div>
                  </div>
                </div>

                <button
                  className="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                  <FaPlus className="mr-2" />
                  Add Service
                </button>
              </div>

              {/* Services Table */}
              <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
                {loading ? (
                  <div className="flex justify-center items-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-500"></div>
                  </div>
                ) : services.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Service ID</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Scooter</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Owner</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Cost</th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {services.map((service) => (
                          <tr key={service.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">#{service.id}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{service.scooter}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{service.owner}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{service.type}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{service.date}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={service.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">₹{service.cost}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleViewService(service.id)}
                                className="text-teal-500 hover:text-teal-700 dark:hover:text-teal-300 mr-3"
                              >
                                <FaEye />
                              </button>
                              {service.status === 'pending' && (
                                <button
                                  onClick={() => handleAssignTechnician(service.id)}
                                  className="text-yellow-500 hover:text-yellow-700 dark:hover:text-yellow-300"
                                >
                                  <FaTags />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No services found matching your criteria.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Payments Tab */}
          {activeTab === 'payments' && (
            <div>
              {/* Action Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search payments..."
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white"
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaSearch />
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white appearance-none"
                      value={filterStatus}
                      onChange={(e) => handleFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="completed">Completed</option>
                      <option value="processing">Processing</option>
                      <option value="pending">Pending</option>
                      <option value="failed">Failed</option>
                    </select>
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <FaFilter />
                    </div>
                  </div>
                </div>

                <button
                  className="flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <FaDownload className="mr-2" />
                  Export
                </button>
              </div>

              {/* Payments Table */}
              <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
                {loading ? (
                  <div className="flex justify-center items-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-500"></div>
                  </div>
                ) : payments.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment ID</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">User</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {payments.map((payment) => (
                          <tr key={payment.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">#{payment.id}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{payment.user}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white capitalize">{payment.type}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">{payment.date}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">₹{payment.amount}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={payment.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleViewPayment(payment.id)}
                                className="text-teal-500 hover:text-teal-700 dark:hover:text-teal-300 mr-3"
                              >
                                <FaEye />
                              </button>
                              {payment.status === 'processing' && (
                                <button
                                  onClick={() => handleProcessPayment(payment.id)}
                                  className="text-green-500 hover:text-green-700 dark:hover:text-green-300 mr-3"
                                >
                                  <FaCheck />
                                </button>
                              )}
                              {(payment.status === 'completed' || payment.status === 'processing') && (
                                <button
                                  onClick={() => handleRefundPayment(payment.id)}
                                  className="text-red-500 hover:text-red-700 dark:hover:text-red-300"
                                >
                                  <FaTimes />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No payments found matching your criteria.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
