import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaRupeeSign, FaCalendarAlt, FaDownload, FaFilter, FaSearch, FaMotorcycle, FaTools, FaExclamationTriangle, FaCheckCircle, FaTimesCircle, FaInfoCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const PaymentPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  
  useEffect(() => {
    // Simulate API call to fetch user's payments
    const fetchPayments = async () => {
      setLoading(true);
      try {
        // This would be an API call in a real implementation
        setTimeout(() => {
          setPayments([
            {
              id: 'PAY001',
              type: 'rental',
              title: 'Scooter Rental Payment',
              description: '3-day rental of Honda Activa 6G',
              amount: 1200,
              status: 'completed',
              paymentMethod: 'credit_card',
              cardDetails: {
                brand: 'Visa',
                last4: '4242'
              },
              createdAt: '2023-10-10T14:30:00Z',
              completedAt: '2023-10-10T14:32:00Z',
              relatedEntity: {
                type: 'rental',
                id: 'RENT001',
                title: 'Honda Activa 6G',
                image: 'https://via.placeholder.com/150x100?text=Honda+Activa',
                period: '10 Oct - 13 Oct, 2023',
                owner: 'Rahul Sharma'
              },
              receiptUrl: '#',
              refundable: false
            },
            {
              id: 'PAY002',
              type: 'service',
              title: 'Scooter Maintenance Service',
              description: 'Regular maintenance including oil change and filter replacement',
              amount: 1500,
              status: 'completed',
              paymentMethod: 'upi',
              upiDetails: {
                id: 'user@okbank'
              },
              createdAt: '2023-10-05T09:15:00Z',
              completedAt: '2023-10-05T09:16:00Z',
              relatedEntity: {
                type: 'service',
                id: 'SERV001',
                title: 'Regular Maintenance',
                image: 'https://via.placeholder.com/150x100?text=Maintenance',
                serviceCenter: 'SpeedyFix Service Center',
                date: '5 Oct, 2023'
              },
              receiptUrl: '#',
              refundable: false
            },
            {
              id: 'PAY003',
              type: 'deposit',
              title: 'Security Deposit',
              description: 'Refundable security deposit for scooter rental',
              amount: 2000,
              status: 'completed',
              paymentMethod: 'wallet',
              walletDetails: {
                name: 'Paytm Wallet'
              },
              createdAt: '2023-10-10T14:28:00Z',
              completedAt: '2023-10-10T14:29:00Z',
              relatedEntity: {
                type: 'rental',
                id: 'RENT001',
                title: 'Honda Activa 6G',
                image: 'https://via.placeholder.com/150x100?text=Honda+Activa',
                period: '10 Oct - 13 Oct, 2023',
                owner: 'Rahul Sharma'
              },
              receiptUrl: '#',
              refundable: true,
              refundStatus: 'eligible',
              refundEligibleDate: '2023-10-13T14:30:00Z'
            },
            {
              id: 'PAY004',
              type: 'refund',
              title: 'Rental Cancellation Refund',
              description: 'Refund for cancelled scooter rental',
              amount: 800,
              status: 'completed',
              paymentMethod: 'original',
              originalPaymentId: 'PAY005',
              createdAt: '2023-09-28T16:45:00Z',
              completedAt: '2023-09-30T10:20:00Z',
              relatedEntity: {
                type: 'rental',
                id: 'RENT002',
                title: 'TVS Jupiter',
                image: 'https://via.placeholder.com/150x100?text=TVS+Jupiter',
                period: '1 Oct - 3 Oct, 2023 (Cancelled)',
                owner: 'Priya Patel'
              },
              receiptUrl: '#',
              refundable: false
            },
            {
              id: 'PAY005',
              type: 'rental',
              title: 'Scooter Rental Payment',
              description: '3-day rental of TVS Jupiter',
              amount: 1000,
              status: 'refunded',
              refundedAmount: 800,
              paymentMethod: 'credit_card',
              cardDetails: {
                brand: 'Mastercard',
                last4: '5678'
              },
              createdAt: '2023-09-25T11:30:00Z',
              completedAt: '2023-09-25T11:32:00Z',
              refundedAt: '2023-09-30T10:20:00Z',
              relatedEntity: {
                type: 'rental',
                id: 'RENT002',
                title: 'TVS Jupiter',
                image: 'https://via.placeholder.com/150x100?text=TVS+Jupiter',
                period: '1 Oct - 3 Oct, 2023 (Cancelled)',
                owner: 'Priya Patel'
              },
              receiptUrl: '#',
              refundable: false
            },
            {
              id: 'PAY006',
              type: 'service',
              title: 'Emergency Repair Service',
              description: 'Roadside assistance and battery replacement',
              amount: 2500,
              status: 'pending',
              paymentMethod: 'credit_card',
              cardDetails: {
                brand: 'Visa',
                last4: '4242'
              },
              createdAt: '2023-10-12T08:45:00Z',
              relatedEntity: {
                type: 'service',
                id: 'SERV003',
                title: 'Emergency Repair',
                image: 'https://via.placeholder.com/150x100?text=Emergency',
                serviceCenter: 'RoadHelp Services',
                date: '12 Oct, 2023'
              },
              receiptUrl: null,
              refundable: false
            },
            {
              id: 'PAY007',
              type: 'deposit',
              title: 'Security Deposit Refund',
              description: 'Refund of security deposit after successful rental completion',
              amount: 2000,
              status: 'completed',
              paymentMethod: 'original',
              originalPaymentId: 'PAY003',
              createdAt: '2023-10-13T15:00:00Z',
              completedAt: '2023-10-13T15:05:00Z',
              relatedEntity: {
                type: 'rental',
                id: 'RENT001',
                title: 'Honda Activa 6G',
                image: 'https://via.placeholder.com/150x100?text=Honda+Activa',
                period: '10 Oct - 13 Oct, 2023',
                owner: 'Rahul Sharma'
              },
              receiptUrl: '#',
              refundable: false
            },
            {
              id: 'PAY008',
              type: 'rental',
              title: 'Scooter Rental Payment',
              description: '1-day rental of Suzuki Access 125',
              amount: 500,
              status: 'failed',
              failureReason: 'Insufficient funds',
              paymentMethod: 'debit_card',
              cardDetails: {
                brand: 'RuPay',
                last4: '9012'
              },
              createdAt: '2023-10-11T17:20:00Z',
              failedAt: '2023-10-11T17:21:00Z',
              relatedEntity: {
                type: 'rental',
                id: 'RENT003',
                title: 'Suzuki Access 125',
                image: 'https://via.placeholder.com/150x100?text=Suzuki+Access',
                period: '12 Oct, 2023 (Failed)',
                owner: 'Amit Singh'
              },
              receiptUrl: null,
              refundable: false
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load payment history. Please try again later.');
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  // Filter payments based on active tab, search term, and filter type
  const filteredPayments = payments.filter(payment => {
    // Filter by tab
    if (activeTab === 'completed' && payment.status !== 'completed') return false;
    if (activeTab === 'pending' && payment.status !== 'pending') return false;
    if (activeTab === 'refunded' && payment.status !== 'refunded') return false;
    if (activeTab === 'failed' && payment.status !== 'failed') return false;
    
    // Filter by search term
    if (searchTerm && !payment.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !payment.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !payment.description.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Filter by payment type
    if (filterType !== 'all' && payment.type !== filterType) {
      return false;
    }
    
    // Filter by date range
    if (dateRange.from && new Date(payment.createdAt) < new Date(dateRange.from)) {
      return false;
    }
    if (dateRange.to && new Date(payment.createdAt) > new Date(dateRange.to)) {
      return false;
    }
    
    return true;
  });

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  const formatTime = (dateString) => {
    const options = { hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleTimeString('en-IN', options);
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'refunded':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getPaymentTypeIcon = (type) => {
    switch(type) {
      case 'rental':
        return <FaMotorcycle className="text-blue-500" />;
      case 'service':
        return <FaTools className="text-orange-500" />;
      case 'deposit':
        return <FaRupeeSign className="text-green-500" />;
      case 'refund':
        return <FaRupeeSign className="text-purple-500" />;
      default:
        return <FaRupeeSign className="text-teal-500" />;
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch(method) {
      case 'credit_card':
      case 'debit_card':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
            <path d="M2 10H22" stroke="currentColor" strokeWidth="2" />
            <path d="M6 15H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'upi':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 4L4 20H12L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'wallet':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
            <path d="M16 14C16.5523 14 17 13.5523 17 13C17 12.4477 16.5523 12 16 12C15.4477 12 15 12.4477 15 13C15 13.5523 15.4477 14 16 14Z" fill="currentColor" />
            <path d="M22 10H15V16H22V10Z" stroke="currentColor" strokeWidth="2" />
          </svg>
        );
      case 'original':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 7L5 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M19 12L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M19 17H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
    }
  };

  const getPaymentMethodName = (payment) => {
    switch(payment.paymentMethod) {
      case 'credit_card':
        return `${payment.cardDetails.brand} •••• ${payment.cardDetails.last4}`;
      case 'debit_card':
        return `${payment.cardDetails.brand} •••• ${payment.cardDetails.last4}`;
      case 'upi':
        return payment.upiDetails.id;
      case 'wallet':
        return payment.walletDetails.name;
      case 'original':
        return 'Original Payment Method';
      default:
        return 'Unknown Method';
    }
  };

  const getTotalAmount = () => {
    const completedPayments = payments.filter(payment => payment.status === 'completed' && payment.type !== 'refund');
    return completedPayments.reduce((total, payment) => total + payment.amount, 0);
  };

  const getPendingAmount = () => {
    const pendingPayments = payments.filter(payment => payment.status === 'pending');
    return pendingPayments.reduce((total, payment) => total + payment.amount, 0);
  };

  const getRefundedAmount = () => {
    const refundedPayments = payments.filter(payment => 
      payment.status === 'refunded' || payment.type === 'refund'
    );
    return refundedPayments.reduce((total, payment) => 
      total + (payment.refundedAmount || payment.amount), 0
    );
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 p-4 rounded-lg text-center">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pb-12">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Payments & Transactions</h1>
        
        {/* Payment Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Total Paid</h3>
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                <FaCheckCircle className="text-green-500" />
              </div>
            </div>
            <div className="flex items-center">
              <FaRupeeSign className="text-gray-400 mr-1" />
              <span className="text-2xl font-bold text-gray-800 dark:text-white">{getTotalAmount().toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              All completed payments
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Pending</h3>
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                <FaInfoCircle className="text-yellow-500" />
              </div>
            </div>
            <div className="flex items-center">
              <FaRupeeSign className="text-gray-400 mr-1" />
              <span className="text-2xl font-bold text-gray-800 dark:text-white">{getPendingAmount().toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Payments awaiting processing
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Refunded</h3>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <FaTimesCircle className="text-blue-500" />
              </div>
            </div>
            <div className="flex items-center">
              <FaRupeeSign className="text-gray-400 mr-1" />
              <span className="text-2xl font-bold text-gray-800 dark:text-white">{getRefundedAmount().toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Total amount refunded
            </p>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'all' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            All Transactions
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'completed' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Completed
          </button>
          <button 
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'pending' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Pending
          </button>
          <button 
            onClick={() => setActiveTab('refunded')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'refunded' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Refunded
          </button>
          <button 
            onClick={() => setActiveTab('failed')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'failed' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Failed
          </button>
        </div>
        
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search transactions"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 w-full md:w-auto">
            <div className="relative">
              <button 
                onClick={() => setShowFilterMenu(!showFilterMenu)}
                className="flex items-center space-x-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors w-full md:w-auto justify-center md:justify-start"
              >
                <FaFilter />
                <span>Type: {filterType === 'all' ? 'All' : filterType.charAt(0).toUpperCase() + filterType.slice(1)}</span>
              </button>
              
              {showFilterMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-10 border border-gray-200 dark:border-gray-700">
                  <ul>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterType('all');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterType === 'all' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        All Types
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterType('rental');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterType === 'rental' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Rental
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterType('service');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterType === 'service' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Service
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterType('deposit');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterType === 'deposit' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Deposit
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterType('refund');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterType === 'refund' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Refund
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
            
            <div className="flex space-x-2">
              <div>
                <input
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="From"
                />
              </div>
              <div>
                <input
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="To"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Payment Cards */}
        {filteredPayments.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <FaRupeeSign className="text-gray-400 text-5xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              No {activeTab !== 'all' ? activeTab : ''} transactions found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {activeTab === 'all' ? "You don't have any transactions matching your filters." :
               activeTab === 'completed' ? "You don't have any completed transactions yet." :
               activeTab === 'pending' ? "You don't have any pending transactions." :
               activeTab === 'refunded' ? "You don't have any refunded transactions." :
               "You don't have any failed transactions."}
            </p>
            <Link 
              to="/scooters"
              className="inline-block bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Browse Scooters
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredPayments.map(payment => (
              <div key={payment.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row">
                    {/* Payment Type and Details */}
                    <div className="md:w-1/4 mb-4 md:mb-0">
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 mr-3">
                          {getPaymentTypeIcon(payment.type)}
                        </div>
                        <div>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{payment.type.charAt(0).toUpperCase() + payment.type.slice(1)}</span>
                          <h3 className="font-semibold text-gray-800 dark:text-white">{payment.title}</h3>
                        </div>
                      </div>
                      
                      {payment.relatedEntity && (
                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                          <div className="flex items-center mb-2">
                            <img 
                              src={payment.relatedEntity.image} 
                              alt={payment.relatedEntity.title}
                              className="w-12 h-8 object-cover rounded mr-2"
                            />
                            <div>
                              <p className="font-medium text-gray-800 dark:text-white text-sm">{payment.relatedEntity.title}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {payment.relatedEntity.type === 'rental' ? payment.relatedEntity.period : 
                                 payment.relatedEntity.type === 'service' ? payment.relatedEntity.date : ''}
                              </p>
                            </div>
                          </div>
                          {payment.relatedEntity.type === 'rental' && payment.relatedEntity.owner && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              Owner: {payment.relatedEntity.owner}
                            </p>
                          )}
                          {payment.relatedEntity.type === 'service' && payment.relatedEntity.serviceCenter && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              Service Center: {payment.relatedEntity.serviceCenter}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {/* Payment Details */}
                    <div className="md:w-2/4 md:px-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center">
                            <span className="text-gray-500 dark:text-gray-400 text-sm mr-2">Transaction ID:</span>
                            <span className="font-medium text-gray-800 dark:text-white">{payment.id}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <span className="text-gray-500 dark:text-gray-400 text-sm mr-2">Date:</span>
                            <span className="text-gray-700 dark:text-gray-300">
                              {formatDate(payment.createdAt)} at {formatTime(payment.createdAt)}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(payment.status)}`}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Description</div>
                        <p className="text-gray-800 dark:text-white">{payment.description}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Payment Method</div>
                          <div className="flex items-center text-gray-800 dark:text-white">
                            <span className="text-gray-500 mr-2">{getPaymentMethodIcon(payment.paymentMethod)}</span>
                            <span>{getPaymentMethodName(payment)}</span>
                          </div>
                        </div>
                        
                        {payment.completedAt && (
                          <div>
                            <div className="text-gray-500 dark:text-gray-400 text-sm">Completed On</div>
                            <div className="flex items-center">
                              <FaCalendarAlt className="text-teal-500 mr-2" />
                              <span className="text-gray-800 dark:text-white">
                                {formatDate(payment.completedAt)} at {formatTime(payment.completedAt)}
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {payment.refundedAt && (
                          <div>
                            <div className="text-gray-500 dark:text-gray-400 text-sm">Refunded On</div>
                            <div className="flex items-center">
                              <FaCalendarAlt className="text-blue-500 mr-2" />
                              <span className="text-gray-800 dark:text-white">
                                {formatDate(payment.refundedAt)} at {formatTime(payment.refundedAt)}
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {payment.failedAt && (
                          <div>
                            <div className="text-gray-500 dark:text-gray-400 text-sm">Failed On</div>
                            <div className="flex items-center">
                              <FaCalendarAlt className="text-red-500 mr-2" />
                              <span className="text-gray-800 dark:text-white">
                                {formatDate(payment.failedAt)} at {formatTime(payment.failedAt)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Amount Details and Actions */}
                    <div className="md:w-1/4 mt-4 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700 pt-4 md:pt-0 md:pl-6">
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Amount</div>
                        <div className="font-bold text-xl text-gray-800 dark:text-white flex items-center">
                          <FaRupeeSign className="text-sm mr-1" />
                          {payment.amount.toLocaleString()}
                        </div>
                        
                        {payment.refundedAmount && (
                          <div className="flex items-center text-sm mt-1">
                            <span className="text-blue-500">Refunded: ₹{payment.refundedAmount.toLocaleString()}</span>
                          </div>
                        )}
                        
                        {payment.refundable && payment.refundStatus === 'eligible' && (
                          <div className="flex items-center text-sm mt-1">
                            <span className="text-green-500">Eligible for refund after {formatDate(payment.refundEligibleDate)}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        {payment.receiptUrl && (
                          <a 
                            href={payment.receiptUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors"
                          >
                            <FaDownload className="mr-2" />
                            Download Receipt
                          </a>
                        )}
                        
                        {payment.status === 'pending' && (
                          <button 
                            className="w-full bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-2 px-4 rounded border border-gray-300 dark:border-gray-600 transition-colors"
                          >
                            Check Status
                          </button>
                        )}
                        
                        {payment.status === 'failed' && payment.failureReason && (
                          <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                            <div className="flex items-start">
                              <FaExclamationTriangle className="text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                              <div>
                                <p className="text-red-800 dark:text-red-400 text-sm">
                                  {payment.failureReason}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {payment.status === 'failed' && (
                          <button 
                            className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors"
                          >
                            Retry Payment
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Original Payment Reference */}
                {payment.originalPaymentId && (
                  <div className="bg-gray-50 dark:bg-gray-700/30 p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-start">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-1 rounded-full mr-2">
                        <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-700 dark:text-gray-300 text-sm">
                          <span className="font-medium">Reference:</span> This transaction is linked to original payment ID {payment.originalPaymentId}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;