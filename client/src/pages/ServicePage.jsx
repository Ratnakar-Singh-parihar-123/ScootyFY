import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaMotorcycle, FaRupeeSign, FaCheck, FaTimes, FaDownload, FaExclamationTriangle, FaFilter, FaSearch, FaTools, FaWrench, FaUserCog, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const ServicePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  
  useEffect(() => {
    // Simulate API call to fetch user's services
    const fetchServices = async () => {
      setLoading(true);
      try {
        // This would be an API call in a real implementation
        setTimeout(() => {
          setServices([
            {
              id: 'serv001',
              type: 'maintenance',
              title: 'Regular Maintenance Service',
              description: 'Regular maintenance including oil change, filter replacement, and general inspection.',
              scooter: {
                id: 'scoot1',
                title: 'Honda Activa 6G',
                image: 'https://via.placeholder.com/150x100?text=Honda+Activa',
                registrationNumber: 'KA 01 AB 1234'
              },
              serviceCenter: {
                id: 'sc1',
                name: 'SpeedyFix Service Center',
                rating: 4.8,
                reviewCount: 156,
                location: 'Indiranagar, Bangalore',
                address: '123 Main Street, Indiranagar, Bangalore - 560038',
                phone: '+91 9876543210',
                email: 'service@speedyfix.com',
                image: 'https://via.placeholder.com/50x50?text=SF'
              },
              scheduledDate: '2023-10-15',
              scheduledTime: '10:00 AM',
              status: 'scheduled',
              totalAmount: 1200,
              paymentStatus: 'pending',
              createdAt: '2023-10-10T14:30:00Z',
              services: [
                { name: 'Oil Change', price: 400 },
                { name: 'Filter Replacement', price: 300 },
                { name: 'General Inspection', price: 500 }
              ],
              notes: 'Please check the brakes as well.'
            },
            {
              id: 'serv002',
              type: 'repair',
              title: 'Brake System Repair',
              description: 'Front brake pad replacement and brake fluid change.',
              scooter: {
                id: 'scoot2',
                title: 'TVS Jupiter',
                image: 'https://via.placeholder.com/150x100?text=TVS+Jupiter',
                registrationNumber: 'KA 01 CD 5678'
              },
              serviceCenter: {
                id: 'sc2',
                name: 'QuickFix Garage',
                rating: 4.6,
                reviewCount: 98,
                location: 'Koramangala, Bangalore',
                address: '456 Park Avenue, Koramangala, Bangalore - 560034',
                phone: '+91 9876543211',
                email: 'service@quickfix.com',
                image: 'https://via.placeholder.com/50x50?text=QF'
              },
              scheduledDate: '2023-10-05',
              scheduledTime: '2:30 PM',
              completedDate: '2023-10-05',
              status: 'completed',
              totalAmount: 1800,
              paymentStatus: 'paid',
              createdAt: '2023-10-01T09:15:00Z',
              services: [
                { name: 'Brake Pad Replacement', price: 1200 },
                { name: 'Brake Fluid Change', price: 600 }
              ],
              notes: '',
              reviewSubmitted: true
            },
            {
              id: 'serv003',
              type: 'emergency',
              title: 'Roadside Assistance',
              description: 'Scooter not starting, need immediate assistance.',
              scooter: {
                id: 'scoot3',
                title: 'Suzuki Access 125',
                image: 'https://via.placeholder.com/150x100?text=Suzuki+Access',
                registrationNumber: 'KA 01 EF 9012'
              },
              serviceCenter: {
                id: 'sc3',
                name: 'RoadHelp Services',
                rating: 4.9,
                reviewCount: 210,
                location: 'HSR Layout, Bangalore',
                address: '789 Road Avenue, HSR Layout, Bangalore - 560102',
                phone: '+91 9876543212',
                email: 'help@roadhelp.com',
                image: 'https://via.placeholder.com/50x50?text=RH'
              },
              scheduledDate: '2023-10-12',
              scheduledTime: 'ASAP',
              status: 'in_progress',
              totalAmount: 1500,
              paymentStatus: 'pending',
              createdAt: '2023-10-12T08:45:00Z',
              services: [
                { name: 'Emergency Callout', price: 800 },
                { name: 'Battery Jump Start', price: 400 },
                { name: 'Diagnostic Check', price: 300 }
              ],
              notes: 'Location shared via WhatsApp. Near HSR BDA Complex.'
            },
            {
              id: 'serv004',
              type: 'inspection',
              title: 'Pre-purchase Inspection',
              description: 'Comprehensive inspection before buying a used scooter.',
              scooter: {
                id: 'scoot4',
                title: 'Yamaha Fascino',
                image: 'https://via.placeholder.com/150x100?text=Yamaha+Fascino',
                registrationNumber: 'KA 01 GH 3456'
              },
              serviceCenter: {
                id: 'sc4',
                name: 'InspectPro Services',
                rating: 4.7,
                reviewCount: 85,
                location: 'Whitefield, Bangalore',
                address: '101 Tech Park, Whitefield, Bangalore - 560066',
                phone: '+91 9876543213',
                email: 'info@inspectpro.com',
                image: 'https://via.placeholder.com/50x50?text=IP'
              },
              scheduledDate: '2023-09-25',
              scheduledTime: '11:00 AM',
              completedDate: '2023-09-25',
              status: 'completed',
              totalAmount: 2000,
              paymentStatus: 'paid',
              createdAt: '2023-09-20T16:20:00Z',
              services: [
                { name: 'Comprehensive Inspection', price: 1500 },
                { name: 'Documentation Check', price: 300 },
                { name: 'Test Ride and Report', price: 200 }
              ],
              notes: 'Please provide a detailed report with photos.',
              reviewSubmitted: false
            },
            {
              id: 'serv005',
              type: 'maintenance',
              title: 'Annual Service',
              description: 'Complete annual service including all checks and replacements.',
              scooter: {
                id: 'scoot5',
                title: 'Ather 450X',
                image: 'https://via.placeholder.com/150x100?text=Ather+450X',
                registrationNumber: 'KA 01 IJ 7890'
              },
              serviceCenter: {
                id: 'sc5',
                name: 'ElectroFix Center',
                rating: 4.9,
                reviewCount: 120,
                location: 'JP Nagar, Bangalore',
                address: '202 Green Building, JP Nagar, Bangalore - 560078',
                phone: '+91 9876543214',
                email: 'service@electrofix.com',
                image: 'https://via.placeholder.com/50x50?text=EF'
              },
              scheduledDate: '2023-08-15',
              scheduledTime: '9:30 AM',
              status: 'cancelled',
              cancellationReason: 'Service center closed due to unforeseen circumstances',
              refundAmount: 3000,
              refundStatus: 'completed',
              totalAmount: 3000,
              paymentStatus: 'refunded',
              createdAt: '2023-08-10T11:10:00Z',
              services: [
                { name: 'Full System Diagnostic', price: 1000 },
                { name: 'Battery Health Check', price: 800 },
                { name: 'Software Update', price: 500 },
                { name: 'Mechanical Inspection', price: 700 }
              ],
              notes: 'This is an electric scooter, please ensure technicians are certified for Ather.',
              cancelledAt: '2023-08-14T18:30:00Z'
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load service history. Please try again later.');
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Filter services based on active tab, search term, and filter status
  const filteredServices = services.filter(service => {
    // Filter by tab
    if (activeTab === 'active' && !['scheduled', 'in_progress'].includes(service.status)) return false;
    if (activeTab === 'completed' && service.status !== 'completed') return false;
    if (activeTab === 'cancelled' && service.status !== 'cancelled') return false;
    
    // Filter by search term
    if (searchTerm && !service.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !service.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !service.scooter.title.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Filter by status if on history tab
    if (activeTab === 'history' && filterStatus !== 'all' && service.status !== filterStatus) {
      return false;
    }
    
    return true;
  });

  const handleCancelService = (serviceId) => {
    // This would be an API call in a real implementation
    if (window.confirm('Are you sure you want to cancel this service? Cancellation fees may apply.')) {
      alert(`Service ${serviceId} cancellation request submitted.`);
      // Update the service status locally for demo purposes
      setServices(services.map(service => 
        service.id === serviceId ? {...service, status: 'cancelled', cancellationReason: 'User cancelled'} : service
      ));
    }
  };

  const handleRescheduleService = (serviceId) => {
    // This would open a modal or navigate to a rescheduling page in a real implementation
    alert(`Service rescheduling for ${serviceId} initiated.`);
  };

  const handleSubmitReview = (serviceId) => {
    // This would open a review form in a real implementation
    alert(`Review form for service ${serviceId} opened.`);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getServiceTypeIcon = (type) => {
    switch(type) {
      case 'maintenance':
        return <FaTools className="text-blue-500" />;
      case 'repair':
        return <FaWrench className="text-orange-500" />;
      case 'emergency':
        return <FaExclamationTriangle className="text-red-500" />;
      case 'inspection':
        return <FaSearch className="text-purple-500" />;
      default:
        return <FaMotorcycle className="text-teal-500" />;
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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">My Services</h1>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'active' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Active Services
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
              placeholder="Search by service or scooter"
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
                          setFilterStatus('scheduled');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'scheduled' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        Scheduled
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          setFilterStatus('in_progress');
                          setShowFilterMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${filterStatus === 'in_progress' ? 'bg-gray-100 dark:bg-gray-700 text-teal-500' : 'text-gray-700 dark:text-gray-200'}`}
                      >
                        In Progress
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
        
        {/* Service Request Button */}
        <div className="mb-6">
          <Link 
            to="/services/request"
            className="inline-block bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Request New Service
          </Link>
        </div>
        
        {/* Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <FaWrench className="text-gray-400 text-5xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              No {activeTab} services found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {activeTab === 'active' ? "You don't have any active service requests at the moment." :
               activeTab === 'completed' ? "You haven't completed any service requests yet." :
               activeTab === 'cancelled' ? "You don't have any cancelled service requests." :
               "No service history found matching your filters."}
            </p>
            <Link 
              to="/services/request"
              className="inline-block bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Request a Service
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredServices.map(service => (
              <div key={service.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row">
                    {/* Service Type and Scooter Details */}
                    <div className="md:w-1/4 mb-4 md:mb-0">
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 mr-3">
                          {getServiceTypeIcon(service.type)}
                        </div>
                        <div>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{service.type.charAt(0).toUpperCase() + service.type.slice(1)}</span>
                          <h3 className="font-semibold text-gray-800 dark:text-white">{service.title}</h3>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                        <div className="flex items-center mb-2">
                          <img 
                            src={service.scooter.image} 
                            alt={service.scooter.title}
                            className="w-12 h-8 object-cover rounded mr-2"
                          />
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white text-sm">{service.scooter.title}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{service.scooter.registrationNumber}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Service Details */}
                    <div className="md:w-2/4 md:px-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center">
                            <span className="text-gray-500 dark:text-gray-400 text-sm mr-2">Service ID:</span>
                            <span className="font-medium text-gray-800 dark:text-white">{service.id}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <span className="text-gray-500 dark:text-gray-400 text-sm mr-2">Requested on:</span>
                            <span className="text-gray-700 dark:text-gray-300">
                              {new Date(service.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(service.status)}`}>
                          {service.status === 'in_progress' ? 'In Progress' : 
                           service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Description</div>
                        <p className="text-gray-800 dark:text-white">{service.description}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Scheduled Date & Time</div>
                          <div className="flex items-center text-gray-800 dark:text-white">
                            <FaCalendarAlt className="text-teal-500 mr-2" />
                            <span>{formatDate(service.scheduledDate)} • {service.scheduledTime}</span>
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm">Service Center</div>
                          <div className="flex items-center">
                            <img 
                              src={service.serviceCenter.image} 
                              alt={service.serviceCenter.name}
                              className="w-6 h-6 rounded-full mr-2"
                            />
                            <span className="text-gray-800 dark:text-white">{service.serviceCenter.name}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Services Included</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {service.services.map((item, index) => (
                            <div key={index} className="flex justify-between items-center">
                              <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                              <span className="font-medium text-gray-800 dark:text-white flex items-center">
                                <FaRupeeSign className="text-xs mr-1" />{item.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Payment Details and Actions */}
                    <div className="md:w-1/4 mt-4 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700 pt-4 md:pt-0 md:pl-6">
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Total Amount</div>
                        <div className="font-bold text-xl text-gray-800 dark:text-white flex items-center">
                          <FaRupeeSign className="text-sm mr-1" />
                          {service.totalAmount.toLocaleString()}
                        </div>
                        <div className="flex items-center text-sm mt-1">
                          <span className={`${service.paymentStatus === 'paid' ? 'text-green-500' : service.paymentStatus === 'refunded' ? 'text-orange-500' : 'text-yellow-500'}`}>
                            {service.paymentStatus.charAt(0).toUpperCase() + service.paymentStatus.slice(1)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">Service Center</div>
                        <div className="space-y-1">
                          <div className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                            <FaMapMarkerAlt className="text-teal-500 mr-2 flex-shrink-0" />
                            <span>{service.serviceCenter.location}</span>
                          </div>
                          <div className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                            <FaPhoneAlt className="text-teal-500 mr-2 flex-shrink-0" />
                            <span>{service.serviceCenter.phone}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {(service.status === 'scheduled') && (
                          <>
                            <button 
                              onClick={() => handleRescheduleService(service.id)}
                              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors"
                            >
                              Reschedule
                            </button>
                            <button 
                              onClick={() => handleCancelService(service.id)}
                              className="w-full bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-red-500 font-medium py-2 px-4 rounded border border-red-500 transition-colors"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        
                        {service.status === 'completed' && !service.reviewSubmitted && (
                          <button 
                            onClick={() => handleSubmitReview(service.id)}
                            className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded transition-colors"
                          >
                            Write Review
                          </button>
                        )}
                        
                        {service.status === 'in_progress' && (
                          <a 
                            href={`tel:${service.serviceCenter.phone}`}
                            className="w-full flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors"
                          >
                            <FaPhoneAlt className="mr-2" />
                            Call Service Center
                          </a>
                        )}
                        
                        {service.invoiceUrl && (
                          <a 
                            href={service.invoiceUrl}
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
                
                {/* Notes Section */}
                {service.notes && (
                  <div className="bg-gray-50 dark:bg-gray-700/30 p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-start">
                      <div className="bg-yellow-100 dark:bg-yellow-900/30 p-1 rounded-full mr-2">
                        <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-700 dark:text-gray-300 text-sm">
                          <span className="font-medium">Notes:</span> {service.notes}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Cancellation Info */}
                {service.status === 'cancelled' && service.cancellationReason && (
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 border-t border-red-100 dark:border-red-900/30">
                    <div className="flex items-start">
                      <FaExclamationTriangle className="text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                      <div>
                        <p className="text-red-800 dark:text-red-400 font-medium">Cancellation Reason: {service.cancellationReason}</p>
                        {service.refundAmount && (
                          <p className="text-red-700 dark:text-red-300 text-sm mt-1">
                            Refund Amount: ₹{service.refundAmount.toLocaleString()} • Status: {service.refundStatus.charAt(0).toUpperCase() + service.refundStatus.slice(1)}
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

export default ServicePage;