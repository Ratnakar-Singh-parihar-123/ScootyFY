import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaMotorcycle, FaRupeeSign, FaCheck, FaTimes, FaDownload, FaExclamationTriangle, FaFilter, FaSearch } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const RentalPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  
  useEffect(() => {
    // Simulate API call to fetch user's rentals
    const fetchRentals = async () => {
      setLoading(true);
      try {
        // This would be an API call in a real implementation
        setTimeout(() => {
          setRentals([
            {
              id: 'rent001',
              scooter: {
                id: 'scoot1',
                title: 'Honda Activa 6G',
                image: 'https://via.placeholder.com/150x100?text=Honda+Activa',
                rating: 4.8,
                reviewCount: 24,
                location: 'Indiranagar, Bangalore'
              },
              owner: {
                id: 'owner1',
                name: 'Rahul Sharma',
                image: 'https://via.placeholder.com/50x50?text=RS',
                phone: '+91 9876543210'
              },
              startDate: '2023-10-05',
              endDate: '2023-10-07',
              status: 'active',
              totalAmount: 3000,
              paymentStatus: 'paid',
              securityDeposit: 2000,
              depositRefunded: false,
              invoiceUrl: '#',
              pickupLocation: 'Indiranagar Metro Station, Bangalore',
              dropoffLocation: 'Same as pickup',
              rentalType: 'daily',
              rentalRate: 1000,
              duration: 3,
              createdAt: '2023-10-04T10:30:00Z'
            },
            {
              id: 'rent002',
              scooter: {
                id: 'scoot2',
                title: 'TVS Jupiter',
                image: 'https://via.placeholder.com/150x100?text=TVS+Jupiter',
                rating: 4.6,
                reviewCount: 18,
                location: 'Koramangala, Bangalore'
              },
              owner: {
                id: 'owner2',
                name: 'Priya Patel',
                image: 'https://via.placeholder.com/50x50?text=PP',
                phone: '+91 9876543211'
              },
              startDate: '2023-09-20',
              endDate: '2023-09-22',
              status: 'completed',
              totalAmount: 2500,
              paymentStatus: 'paid',
              securityDeposit: 2000,
              depositRefunded: true,
              invoiceUrl: '#',
              pickupLocation: 'Koramangala 6th Block, Bangalore',
              dropoffLocation: 'Same as pickup',
              rentalType: 'daily',
              rentalRate: 800,
              duration: 3,
              createdAt: '2023-09-19T14:15:00Z',
              reviewSubmitted: true
            },
            {
              id: 'rent003',
              scooter: {
                id: 'scoot3',
                title: 'Suzuki Access 125',
                image: 'https://via.placeholder.com/150x100?text=Suzuki+Access',
                rating: 4.9,
                reviewCount: 32,
                location: 'HSR Layout, Bangalore'
              },
              owner: {
                id: 'owner3',
                name: 'Amit Kumar',
                image: 'https://via.placeholder.com/50x50?text=AK',
                phone: '+91 9876543212'
              },
              startDate: '2023-09-10',
              endDate: '2023-09-11',
              status: 'completed',
              totalAmount: 1500,
              paymentStatus: 'paid',
              securityDeposit: 2000,
              depositRefunded: true,
              invoiceUrl: '#',
              pickupLocation: 'HSR Layout BDA Complex, Bangalore',
              dropoffLocation: 'Same as pickup',
              rentalType: 'daily',
              rentalRate: 1500,
              duration: 1,
              createdAt: '2023-09-09T09:45:00Z',
              reviewSubmitted: false
            },
            {
              id: 'rent004',
              scooter: {
                id: 'scoot4',
                title: 'Yamaha Fascino',
                image: 'https://via.placeholder.com/150x100?text=Yamaha+Fascino',
                rating: 4.7,
                reviewCount: 15,
                location: 'Whitefield, Bangalore'
              },
              owner: {
                id: 'owner4',
                name: 'Sneha Reddy',
                image: 'https://via.placeholder.com/50x50?text=SR',
                phone: '+91 9876543213'
              },
              startDate: '2023-10-15',
              endDate: '2023-10-18',
              status: 'upcoming',
              totalAmount: 3600,
              paymentStatus: 'paid',
              securityDeposit: 2000,
              depositRefunded: false,
              invoiceUrl: '#',
              pickupLocation: 'Whitefield Forum Mall, Bangalore',
              dropoffLocation: 'Same as pickup',
              rentalType: 'daily',
              rentalRate: 1200,
              duration: 3,
              createdAt: '2023-10-01T16:20:00Z'
            },
            {
              id: 'rent005',
              scooter: {
                id: 'scoot5',
                title: 'Ather 450X',
                image: 'https://via.placeholder.com/150x100?text=Ather+450X',
                rating: 4.9,
                reviewCount: 28,
                location: 'JP Nagar, Bangalore'
              },
              owner: {
                id: 'owner5',
                name: 'Vikram Singh',
                image: 'https://via.placeholder.com/50x50?text=VS',
                phone: '+91 9876543214'
              },
              startDate: '2023-08-25',
              endDate: '2023-08-26',
              status: 'cancelled',
              cancellationReason: 'Change of plans',
              refundAmount: 1800,
              refundStatus: 'completed',
              totalAmount: 2000,
              paymentStatus: 'refunded',
              securityDeposit: 3000,
              depositRefunded: true,
              invoiceUrl: '#',
              pickupLocation: 'JP Nagar 6th Phase, Bangalore',
              dropoffLocation: 'Same as pickup',
              rentalType: 'daily',
              rentalRate: 2000,
              duration: 1,
              createdAt: '2023-08-24T11:10:00Z',
              cancelledAt: '2023-08-24T18:30:00Z'
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load rental history. Please try again later.');
        setLoading(false);
      }
    };

    fetchRentals();
  }, []);

  // Filter rentals based on active tab, search term, and filter status
  const filteredRentals = rentals.filter(rental => {
    // Filter by tab
    if (activeTab === 'active' && rental.status !== 'active') return false;
    if (activeTab === 'upcoming' && rental.status !== 'upcoming') return false;
    if (activeTab === 'completed' && rental.status !== 'completed') return false;
    if (activeTab === 'cancelled' && rental.status !== 'cancelled') return false;
    
    // Filter by search term
    if (searchTerm && !rental.scooter.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !rental.id.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Filter by status if on history tab
    if (activeTab === 'history' && filterStatus !== 'all' && rental.status !== filterStatus) {
      return false;
    }
    
    return true;
  });

  const handleCancelRental = (rentalId) => {
    // This would be an API call in a real implementation
    if (window.confirm('Are you sure you want to cancel this rental? Cancellation fees may apply.')) {
      alert(`Rental ${rentalId} cancellation request submitted.`);
      // Update the rental status locally for demo purposes
      setRentals(rentals.map(rental => 
        rental.id === rentalId ? {...rental, status: 'cancelled', cancellationReason: 'User cancelled'} : rental
      ));
    }
  };

  const handleExtendRental = (rentalId) => {
    // This would open a modal or navigate to an extension page in a real implementation
    alert(`Rental extension request for ${rentalId} initiated.`);
  };

  const handleSubmitReview = (rentalId) => {
    // This would open a review form in a real implementation
    alert(`Review form for rental ${rentalId} opened.`);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'completed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">My Rentals</h1>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'active' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Active Rentals
          </button>
          <button 
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'upcoming' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Upcoming
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'completed' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Completed
          </button>
          <button 
            onClick={() => setActiveTab('cancelled')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'cancelled' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Cancelled
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'history' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            All History
          </button>
        </div>
        
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search by scooter or booking ID"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          
          {activeTab === 'history' && (
            <div className="relative">
              <button 
                onClick={() => setShowFilterMenu(!showFilterMenu)}
                className="flex items-center space-x-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
              >
                <FaFilter />
                <span>Filter: {filterStatus === 'all' ? 'All' : filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)}</span>
              </button>
              
              {showFilterMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-10 border border-gray-200 dark:border-gray-700">
                  <ul>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterStatus('all');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'all' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        All
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterStatus('active');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'active' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Active
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterStatus('upcoming');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'upcoming' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Upcoming
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterStatus('completed');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'completed' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Completed
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterStatus('cancelled');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'cancelled' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Cancelled
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Rental Cards */}
        {filteredRentals.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <FaMotorcycle className="text-gray-400 text-5xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              No {activeTab} rentals found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {activeTab === 'active' ? "You don't have any active rentals at the moment." :
               activeTab === 'upcoming' ? "You don't have any upcoming rentals scheduled." :
               activeTab === 'completed' ? "You haven't completed any rentals yet." :
               activeTab === 'cancelled' ? "You don't have any cancelled rentals." :
               "No rental history found matching your filters."}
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
            {filteredRentals.map(rental => (
              <div key={rental.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row">
                    {/* Scooter Image and Details */}
                    <div className="md:w-1/4 mb-4 md:mb-0">
                      <Link to={`/scooters/${rental.scooter.id}`}>
                        <img 
                          src={rental.scooter.image} 
                          alt={rental.scooter.title}
                          className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                      </Link>
                      <Link 
                        to={`/scooters/${rental.scooter.id}`}
                        className="font-semibold text-gray-800 dark:text-white hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                      >
                        {rental.scooter.title}
                      </Link>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span>{rental.scooter.rating}</span>
                        <span className="mx-1">•</span>
                        <span>{rental.scooter.reviewCount} reviews</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <FaMapMarkerAlt className="mr-1" />
                        <span>{rental.scooter.location}</span>
                      </div>
                    </div>
                    
                    {/* Rental Details */}
                    <div className="md:w-2/4 md:px-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center">
                            <span className="text-gray-500 dark:text-gray-400 text-sm mr-2">Booking ID:</span>
                            <span className="font-medium text-gray-800 dark:text-white">{rental.id}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <span className="text-gray-500 dark:text-gray-400 text-sm mr-2">Booked on:</span>
                            <span className="text-gray-700 dark:text-gray-300">
                              {new Date(rental.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(rental.status)}`}>
                          {rental.status.charAt(0).toUpperCase() + rental.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Rental Period</div>
                          <div className="flex items-center text-gray-800 dark:text-white">
                            <FaCalendarAlt className="text-teal-500 mr-2" />
                            <span>{formatDate(rental.startDate)} - {formatDate(rental.endDate)}</span>
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Rental Type</div>
                          <div className="text-gray-800 dark:text-white">
                            {rental.rentalType.charAt(0).toUpperCase() + rental.rentalType.slice(1)} • {rental.duration} {rental.rentalType === 'hourly' ? 'hours' : rental.rentalType === 'weekly' ? 'weeks' : 'days'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Pickup Location</div>
                          <div className="text-gray-800 dark:text-white">{rental.pickupLocation}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Owner</div>
                          <div className="flex items-center">
                            <img 
                              src={rental.owner.image} 
                              alt={rental.owner.name}
                              className="w-6 h-6 rounded-full mr-2"
                            />
                            <span className="text-gray-800 dark:text-white">{rental.owner.name}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Payment Details and Actions */}
                    <div className="md:w-1/4 mt-4 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700 pt-4 md:pt-0 md:pl-6">
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Total Amount</div>
                        <div className="font-bold text-xl text-gray-800 dark:text-white flex items-center">
                          <FaRupeeSign className="text-sm mr-1" />
                          {rental.totalAmount.toLocaleString()}
                        </div>
                        <div className="flex items-center text-sm mt-1">
                          <span className={`${rental.paymentStatus === 'paid' ? 'text-green-500' : rental.paymentStatus === 'refunded' ? 'text-orange-500' : 'text-red-500'}`}>
                            {rental.paymentStatus.charAt(0).toUpperCase() + rental.paymentStatus.slice(1)}
                          </span>
                          {rental.paymentStatus === 'paid' && (
                            <span className="ml-2 text-gray-500 dark:text-gray-400">
                              • Security deposit: ₹{rental.securityDeposit.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {rental.status === 'active' && (
                          <>
                            <button 
                              onClick={() => handleExtendRental(rental.id)}
                              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors"
                            >
                              Extend Rental
                            </button>
                            <button 
                              onClick={() => handleCancelRental(rental.id)}
                              className="w-full bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-red-500 font-medium py-2 px-4 rounded border border-red-500 transition-colors"
                            >
                              Cancel Rental
                            </button>
                          </>
                        )}
                        
                        {rental.status === 'upcoming' && (
                          <button 
                            onClick={() => handleCancelRental(rental.id)}
                            className="w-full bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-red-500 font-medium py-2 px-4 rounded border border-red-500 transition-colors"
                          >
                            Cancel Booking
                          </button>
                        )}
                        
                        {rental.status === 'completed' && !rental.reviewSubmitted && (
                          <button 
                            onClick={() => handleSubmitReview(rental.id)}
                            className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors"
                          >
                            Write Review
                          </button>
                        )}
                        
                        {rental.invoiceUrl && (
                          <a 
                            href={rental.invoiceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-2 px-4 rounded border border-gray-300 dark:border-gray-600 transition-colors"
                          >
                            <FaDownload className="mr-2" />
                            Invoice
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Cancellation Info */}
                {rental.status === 'cancelled' && rental.cancellationReason && (
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 border-t border-red-100 dark:border-red-900/30">
                    <div className="flex items-start">
                      <FaExclamationTriangle className="text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                      <div>
                        <p className="text-red-800 dark:text-red-400 font-medium">Cancellation Reason: {rental.cancellationReason}</p>
                        {rental.refundAmount && (
                          <p className="text-red-700 dark:text-red-300 text-sm mt-1">
                            Refund Amount: ₹{rental.refundAmount.toLocaleString()} • Status: {rental.refundStatus.charAt(0).toUpperCase() + rental.refundStatus.slice(1)}
                          </p>
                        )}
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

export default RentalPage;