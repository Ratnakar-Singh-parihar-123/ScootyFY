import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaMotorcycle, FaTachometerAlt, FaGasPump, FaRupeeSign, FaCheck, FaTimes, FaUser, FaPhone, FaEnvelope, FaWhatsapp, FaRegClock, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const ScooterDetailPage = () => {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  
  const [scooter, setScooter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [rentalType, setRentalType] = useState('daily');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  
  // Tabs
  const [activeTab, setActiveTab] = useState('details');
  
  useEffect(() => {
    // Simulate API call
    const fetchScooterDetails = async () => {
      setLoading(true);
      try {
        // This would be an API call in a real implementation
        setTimeout(() => {
          setScooter({
            id: '3',
            title: 'Suzuki Access 125',
            brand: 'Suzuki',
            model: 'Access 125',
            year: 2023,
            description: 'The Suzuki Access 125 is a premium scooter with excellent performance and comfort. It features a powerful 125cc engine, comfortable seating, and ample storage space. Perfect for city commuting and weekend getaways.',
            condition: 'Excellent',
            price: {
              hourly: 100,
              daily: 1500,
              weekly: 8000
            },
            location: 'HSR Layout, Bangalore',
            coordinates: {
              lat: 12.9141,
              lng: 77.6386
            },
            rating: 4.9,
            reviewCount: 32,
            images: [
              'https://via.placeholder.com/800x500?text=Suzuki+Access+Main',
              'https://via.placeholder.com/800x500?text=Suzuki+Access+Side',
              'https://via.placeholder.com/800x500?text=Suzuki+Access+Front',
              'https://via.placeholder.com/800x500?text=Suzuki+Access+Back',
              'https://via.placeholder.com/800x500?text=Suzuki+Access+Dashboard'
            ],
            features: [
              'Disc Brake',
              'Digital Console',
              'USB Charging',
              'Under-seat Storage',
              'Alloy Wheels',
              'LED Headlamp'
            ],
            specifications: {
              engineCapacity: '125 cc',
              mileage: '55 kmpl',
              fuelType: 'Petrol',
              topSpeed: '95 kmph',
              weight: '104 kg',
              fuelCapacity: '5.8 L',
              registrationNumber: 'KA 01 AB 1234',
              registrationYear: 2023
            },
            availability: {
              forRent: true,
              forSale: true,
              salePrice: 85000,
              unavailableDates: [
                '2023-10-15',
                '2023-10-16',
                '2023-10-17',
                '2023-10-25',
                '2023-10-26'
              ]
            },
            owner: {
              id: 'owner123',
              name: 'Amit Kumar',
              rating: 4.8,
              reviewCount: 45,
              responseRate: 98,
              responseTime: 'within an hour',
              memberSince: 'June 2022',
              verified: true,
              image: 'https://via.placeholder.com/100x100?text=AK'
            },
            reviews: [
              {
                id: 'rev1',
                user: {
                  name: 'Rahul Sharma',
                  image: 'https://via.placeholder.com/50x50?text=RS'
                },
                rating: 5,
                date: '2023-09-15',
                comment: 'Amazing scooter! Very well maintained and smooth to ride. The owner was very helpful and responsive.'
              },
              {
                id: 'rev2',
                user: {
                  name: 'Priya Patel',
                  image: 'https://via.placeholder.com/50x50?text=PP'
                },
                rating: 4,
                date: '2023-09-02',
                comment: 'Good scooter, comfortable ride. Pickup and drop-off process was smooth.'
              },
              {
                id: 'rev3',
                user: {
                  name: 'Vikram Singh',
                  image: 'https://via.placeholder.com/50x50?text=VS'
                },
                rating: 5,
                date: '2023-08-20',
                comment: 'Excellent condition, very fuel efficient. Would definitely rent again!'
              }
            ]
          });
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load scooter details. Please try again later.');
        setLoading(false);
      }
    };

    fetchScooterDetails();
  }, [id]);

  useEffect(() => {
    if (scooter && startDate && endDate && rentalType) {
      // Calculate total price based on rental type and duration
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end - start);
      
      let duration;
      let rate;
      
      switch(rentalType) {
        case 'hourly':
          duration = Math.ceil(diffTime / (1000 * 60 * 60)); // hours
          rate = scooter.price.hourly;
          break;
        case 'weekly':
          duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7)); // weeks
          rate = scooter.price.weekly;
          break;
        default: // daily
          duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // days
          rate = scooter.price.daily;
      }
      
      setTotalPrice(duration * rate);
    }
  }, [scooter, startDate, endDate, rentalType]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-screen">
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

  if (!scooter) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200 p-4 rounded-lg text-center">
          Scooter not found.
        </div>
      </div>
    );
  }

  const handleRentalSubmit = (e) => {
    e.preventDefault();
    // This would submit the rental request to the backend
    alert(`Rental request submitted for ${scooter.title} from ${startDate} to ${endDate}. Total: ₹${totalPrice}`);
  };

  const handleContactOwner = () => {
    // This would open a chat or contact form
    alert(`Contact request sent to ${scooter.owner.name}`);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pb-12">
      {/* Image Gallery */}
      <div className="bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
            <div className="md:w-2/3">
              <div className="relative h-96 rounded-lg overflow-hidden">
                <img 
                  src={scooter.images[selectedImage]} 
                  alt={`${scooter.title} - Image ${selectedImage + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex mt-4 space-x-2 overflow-x-auto pb-2">
                {scooter.images.map((image, index) => (
                  <div 
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`cursor-pointer rounded-md overflow-hidden h-20 w-20 flex-shrink-0 border-2 ${selectedImage === index ? 'border-teal-500' : 'border-transparent'}`}
                  >
                    <img 
                      src={image} 
                      alt={`${scooter.title} - Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="md:w-1/3 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{scooter.title}</h1>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center mr-4">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="text-gray-600 dark:text-gray-300">{scooter.rating}</span>
                      <span className="text-gray-500 dark:text-gray-400 ml-1">({scooter.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <FaMapMarkerAlt className="mr-1" />
                      <span>{scooter.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {scooter.availability.forRent && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Rental Options</h2>
                  <div className="flex flex-col space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-gray-300">Hourly</span>
                      <span className="font-semibold text-teal-600 dark:text-teal-400 flex items-center">
                        <FaRupeeSign className="text-sm mr-1" />{scooter.price.hourly}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-gray-300">Daily</span>
                      <span className="font-semibold text-teal-600 dark:text-teal-400 flex items-center">
                        <FaRupeeSign className="text-sm mr-1" />{scooter.price.daily}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-gray-300">Weekly</span>
                      <span className="font-semibold text-teal-600 dark:text-teal-400 flex items-center">
                        <FaRupeeSign className="text-sm mr-1" />{scooter.price.weekly}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              
              {scooter.availability.forSale && (
                <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Also Available for Sale</h2>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">Sale Price</span>
                    <span className="font-bold text-xl text-purple-600 dark:text-purple-400 flex items-center">
                      <FaRupeeSign className="text-sm mr-1" />{scooter.availability.salePrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}
              
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-4">
                <div className="flex items-center mb-2">
                  <img 
                    src={scooter.owner.image} 
                    alt={scooter.owner.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">{scooter.owner.name}</p>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span>{scooter.owner.rating} • {scooter.owner.reviewCount} reviews</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-1">
                  <FaRegClock className="mr-2" />
                  <span>Response time: {scooter.owner.responseTime}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <FaCheck className="mr-2 text-green-500" />
                  <span>{scooter.owner.verified ? 'Identity verified' : 'Identity not verified'}</span>
                </div>
              </div>
              
              {isAuthenticated ? (
                <div className="flex space-x-2">
                  <button 
                    onClick={handleContactOwner}
                    className="flex-1 bg-white border border-teal-500 text-teal-500 hover:bg-teal-50 px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <FaEnvelope className="mr-2" />
                    Contact
                  </button>
                  <a 
                    href={`https://wa.me/91XXXXXXXXXX?text=Hi, I'm interested in your ${scooter.title} on ScootyFY`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <FaWhatsapp className="mr-2" />
                    WhatsApp
                  </a>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center font-semibold"
                >
                  Login to Contact Owner
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs and Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('details')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'details' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Details & Features
          </button>
          <button 
            onClick={() => setActiveTab('specifications')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'specifications' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Specifications
          </button>
          <button 
            onClick={() => setActiveTab('availability')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'availability' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Availability
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'reviews' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Reviews ({scooter.reviewCount})
          </button>
          <button 
            onClick={() => setActiveTab('location')}
            className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${activeTab === 'location' ? 'text-teal-500 border-b-2 border-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-500'}`}
          >
            Location
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            {/* Details Tab */}
            {activeTab === 'details' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">About this Scooter</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{scooter.description}</p>
                
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {scooter.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <FaCheck className="text-teal-500 mr-2" />
                      <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Rental Policies</h3>
                <div className="space-y-3 text-gray-600 dark:text-gray-300">
                  <p>• Security deposit of ₹2,000 required (refundable)</p>
                  <p>• Valid driver's license required</p>
                  <p>• Minimum age: 18 years</p>
                  <p>• Fuel policy: Return with same fuel level</p>
                  <p>• Late return fee: ₹100 per hour</p>
                </div>
              </div>
            )}
            
            {/* Specifications Tab */}
            {activeTab === 'specifications' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Specifications</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <FaMotorcycle className="text-teal-500 text-xl" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Engine Capacity</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.engineCapacity}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <FaTachometerAlt className="text-teal-500 text-xl" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Mileage</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.mileage}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <FaGasPump className="text-teal-500 text-xl" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Fuel Type</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.fuelType}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <FaCalendarAlt className="text-teal-500 text-xl" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Registration Year</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.registrationYear}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <svg className="text-teal-500 text-xl w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Top Speed</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.topSpeed}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <svg className="text-teal-500 text-xl w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.94 5.5c.944-.945 2.56-.276 2.56 1.06V8h3v-1.44c0-1.336 1.616-2.005 2.56-1.06A4.975 4.975 0 0115 10a4.975 4.975 0 01-1.94 3.94c-.944.945-2.56.276-2.56-1.06V11H7.5v1.44c0 1.336-1.616 2.005-2.56 1.06A4.975 4.975 0 015 10c0-1.536.69-2.91 1.94-3.5z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Weight</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.weight}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <FaGasPump className="text-teal-500 text-xl" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Fuel Capacity</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.fuelCapacity}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-full mr-4">
                        <svg className="text-teal-500 text-xl w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0h8v12H6V4z" clipRule="evenodd" />
                          <path d="M8 7a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Registration Number</p>
                        <p className="font-semibold text-gray-800 dark:text-white">{scooter.specifications.registrationNumber}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Availability Tab */}
            {activeTab === 'availability' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Availability</h2>
                
                <div className="mb-6">
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    This scooter is currently {scooter.availability.forRent ? 'available' : 'not available'} for rent.
                  </p>
                  
                  {scooter.availability.unavailableDates.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Unavailable Dates</h3>
                      <div className="flex flex-wrap gap-2">
                        {scooter.availability.unavailableDates.map((date, index) => (
                          <span 
                            key={index}
                            className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-sm"
                          >
                            {new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {scooter.availability.forRent && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Book this Scooter</h3>
                    
                    <form onSubmit={handleRentalSubmit} className="space-y-4">
                      <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">Rental Type</label>
                        <div className="flex space-x-4">
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="rentalType" 
                              value="hourly"
                              checked={rentalType === 'hourly'}
                              onChange={() => setRentalType('hourly')}
                              className="text-teal-500 focus:ring-teal-500 mr-2"
                            />
                            <span className="text-gray-600 dark:text-gray-300">Hourly</span>
                          </label>
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="rentalType" 
                              value="daily"
                              checked={rentalType === 'daily'}
                              onChange={() => setRentalType('daily')}
                              className="text-teal-500 focus:ring-teal-500 mr-2"
                            />
                            <span className="text-gray-600 dark:text-gray-300">Daily</span>
                          </label>
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="rentalType" 
                              value="weekly"
                              checked={rentalType === 'weekly'}
                              onChange={() => setRentalType('weekly')}
                              className="text-teal-500 focus:ring-teal-500 mr-2"
                            />
                            <span className="text-gray-600 dark:text-gray-300">Weekly</span>
                          </label>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="startDate" className="block text-gray-700 dark:text-gray-300 mb-2">Start Date</label>
                          <input 
                            type="date" 
                            id="startDate"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="endDate" className="block text-gray-700 dark:text-gray-300 mb-2">End Date</label>
                          <input 
                            type="date" 
                            id="endDate"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            min={startDate || new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                            required
                          />
                        </div>
                      </div>
                      
                      {startDate && endDate && (
                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-600 dark:text-gray-300">Rental Rate ({rentalType}):</span>
                            <span className="font-semibold text-gray-800 dark:text-white flex items-center">
                              <FaRupeeSign className="text-sm mr-1" />
                              {rentalType === 'hourly' ? scooter.price.hourly : 
                               rentalType === 'weekly' ? scooter.price.weekly : 
                               scooter.price.daily}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-600 dark:text-gray-300">Security Deposit:</span>
                            <span className="font-semibold text-gray-800 dark:text-white flex items-center">
                              <FaRupeeSign className="text-sm mr-1" />2,000
                            </span>
                          </div>
                          <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-600">
                            <span className="font-semibold text-gray-800 dark:text-white">Total:</span>
                            <span className="font-bold text-xl text-teal-600 dark:text-teal-400 flex items-center">
                              <FaRupeeSign className="text-sm mr-1" />{totalPrice + 2000}
                            </span>
                          </div>
                        </div>
                      )}
                      
                      <button 
                        type="submit"
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
                        disabled={!isAuthenticated || !startDate || !endDate}
                      >
                        {isAuthenticated ? 'Book Now' : 'Login to Book'}
                      </button>
                      
                      {!isAuthenticated && (
                        <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                          <Link to="/login" className="text-teal-500 hover:underline">Login</Link> or <Link to="/register" className="text-teal-500 hover:underline">Register</Link> to book this scooter
                        </p>
                      )}
                    </form>
                  </div>
                )}
              </div>
            )}
            
            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Reviews</h2>
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="font-semibold text-gray-800 dark:text-white">{scooter.rating}</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-1">({scooter.reviewCount} reviews)</span>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {scooter.reviews.map(review => (
                    <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-start">
                        <img 
                          src={review.user.image} 
                          alt={review.user.name}
                          className="w-10 h-10 rounded-full mr-4"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <h4 className="font-semibold text-gray-800 dark:text-white">{review.user.name}</h4>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">{new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center mb-2">
                            {[...Array(5)].map((_, i) => (
                              <FaStar 
                                key={i} 
                                className={i < review.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}
                              />
                            ))}
                          </div>
                          <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {isAuthenticated ? (
                  <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Write a Review</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-4">You can write a review after renting this scooter.</p>
                  </div>
                ) : (
                  <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                    <p className="text-gray-500 dark:text-gray-400">
                      <Link to="/login" className="text-teal-500 hover:underline">Login</Link> to write a review
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {/* Location Tab */}
            {activeTab === 'location' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Location</h2>
                
                <div className="mb-4">
                  <div className="flex items-center text-gray-600 dark:text-gray-300 mb-2">
                    <FaMapMarkerAlt className="mr-2 text-teal-500" />
                    <span>{scooter.location}</span>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Exact location will be shared after booking confirmation.
                  </p>
                </div>
                
                <div className="h-80 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                  {/* This would be a map component in a real implementation */}
                  <div className="w-full h-full flex items-center justify-center">
                    <p className="text-gray-500 dark:text-gray-400">Map view will be available here</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Nearby Landmarks</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                      <span>HSR BDA Complex - 0.5 km</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                      <span>HSR Metro Station - 1.2 km</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                      <span>Central Mall - 2 km</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="md:col-span-1">
            {/* Safety Tips */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center mb-4">
                <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full mr-3">
                  <FaShieldAlt className="text-yellow-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Safety Tips</h3>
              </div>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm">
                <li className="flex items-start">
                  <FaCheck className="text-teal-500 mt-1 mr-2 flex-shrink-0" />
                  <span>Always verify the scooter's condition before renting</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-teal-500 mt-1 mr-2 flex-shrink-0" />
                  <span>Complete the payment through our secure platform</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-teal-500 mt-1 mr-2 flex-shrink-0" />
                  <span>Take photos of the scooter before and after rental</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-teal-500 mt-1 mr-2 flex-shrink-0" />
                  <span>Always wear a helmet and follow traffic rules</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-teal-500 mt-1 mr-2 flex-shrink-0" />
                  <span>Report any issues immediately through the app</span>
                </li>
              </ul>
            </div>
            
            {/* Similar Scooters */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Similar Scooters</h3>
              
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <Link key={i} to={`/scooters/${i}`} className="flex items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <img 
                      src={`https://via.placeholder.com/80x60?text=Scooter${i}`} 
                      alt={`Similar Scooter ${i}`}
                      className="w-20 h-16 object-cover rounded-md mr-3"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white text-sm">
                        {i === 1 ? 'Honda Activa 6G' : i === 2 ? 'TVS Jupiter' : 'Yamaha Fascino'}
                      </h4>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span>{4.5 + (i * 0.1).toFixed(1)}</span>
                      </div>
                      <p className="text-teal-600 dark:text-teal-400 font-semibold text-sm flex items-center mt-1">
                        <FaRupeeSign className="text-xs mr-1" />
                        {900 + (i * 200)}/day
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              
              <Link 
                to="/scooters"
                className="mt-4 block text-center text-teal-500 hover:text-teal-600 font-medium text-sm"
              >
                View All Scooters
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScooterDetailPage;