import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaFilter, FaStar, FaRupeeSign } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const ScooterListingsPage = () => {
  // This would come from API in a real implementation
  const [scooters, setScooters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { filters, setFilters } = useApp();
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [localFilters, setLocalFilters] = useState({
    priceRange: [500, 5000],
    brands: [],
    condition: [],
    availability: 'all',
    sortBy: 'newest'
  });

  useEffect(() => {
    // Simulate API call
    const fetchScooters = async () => {
      setLoading(true);
      try {
        // This would be an API call in a real implementation
        setTimeout(() => {
          setScooters([
            {
              id: '1',
              title: 'Honda Activa 6G',
              brand: 'Honda',
              model: 'Activa 6G',
              year: 2022,
              condition: 'Excellent',
              price: 1200, // per day
              location: 'Koramangala, Bangalore',
              rating: 4.8,
              reviewCount: 24,
              image: 'https://eamzn.in/wp-content/uploads/2023/05/2022-Honda-Activa-6G-Blue-Color-Decent-Blue-1-jpg.webp',
              forRent: true,
              forSale: false,
              owner: {
                name: 'Rahul Sharma',
                rating: 4.9
              }
            },
            {
              id: '2',
              title: 'TVS Jupiter',
              brand: 'TVS',
              model: 'Jupiter',
              year: 2021,
              condition: 'Good',
              price: 900, // per day
              location: 'Indiranagar, Bangalore',
              rating: 4.5,
              reviewCount: 18,
              image: 'https://5.imimg.com/data5/XJ/FE/MY-56985671/tvs-jupiter-500x500.png',
              forRent: true,
              forSale: false,
              owner: {
                name: 'Priya Patel',
                rating: 4.7
              }
            },
            {
              id: '3',
              title: 'Suzuki Access 125',
              brand: 'Suzuki',
              model: 'Access 125',
              year: 2023,
              condition: 'Excellent',
              price: 1500, // per day
              location: 'HSR Layout, Bangalore',
              rating: 4.9,
              reviewCount: 32,
              image: 'https://imgd.aeplcdn.com/1280x720/n/cw/ec/188491/access-125-2025-right-front-three-quarter-3.jpeg?isig=0',
              forRent: true,
              forSale: true,
              salePrice: 85000,
              owner: {
                name: 'Amit Kumar',
                rating: 4.8
              }
            },
            {
              id: '4',
              title: 'Yamaha Fascino',
              brand: 'Yamaha',
              model: 'Fascino',
              year: 2022,
              condition: 'Very Good',
              price: 1100, // per day
              location: 'Whitefield, Bangalore',
              rating: 4.6,
              reviewCount: 15,
              image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuHVFD6-FsgY9XBV7K-M7K7LNbJpD24BjgvA&s',
              forRent: true,
              forSale: false,
              owner: {
                name: 'Neha Singh',
                rating: 4.5
              }
            },
            {
              id: '5',
              title: 'Bajaj Chetak Electric',
              brand: 'Bajaj',
              model: 'Chetak Electric',
              year: 2023,
              condition: 'Excellent',
              price: 1800, // per day
              location: 'JP Nagar, Bangalore',
              rating: 4.9,
              reviewCount: 7,
              image: 'https://images.hindustantimes.com/auto/img/2024/12/23/1600x900/2025_Bajaj_Chetak_electric_scooter_1734697759214_1734930811177.png',
              forRent: true,
              forSale: true,
              salePrice: 125000,
              owner: {
                name: 'Vikram Reddy',
                rating: 5.0
              }
            },
            {
              id: '6',
              title: 'Ather 450X',
              brand: 'Ather',
              model: '450X',
              year: 2023,
              condition: 'Excellent',
              price: 2000, // per day
              location: 'Marathahalli, Bangalore',
              rating: 5.0,
              reviewCount: 12,
              image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXXO1DNCSKR4QOPh_ZJuYZ_scMKF91_u_vKw&s',
              forRent: true,
              forSale: false,
              owner: {
                name: 'Karthik Nair',
                rating: 4.9
              }
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load scooters. Please try again later.');
        setLoading(false);
      }
    };

    fetchScooters();
  }, []);

  const applyFilters = () => {
    setFilters(localFilters);
    setShowFilters(false);
  };

  const resetFilters = () => {
    const defaultFilters = {
      priceRange: [500, 5000],
      brands: [],
      condition: [],
      availability: 'all',
      sortBy: 'newest'
    };
    setLocalFilters(defaultFilters);
    setFilters(defaultFilters);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Search and Filter Bar */}
      <div className="bg-white dark:bg-gray-800 shadow-md py-4 sticky top-16 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="relative w-full md:w-1/2">
              <input
                type="text"
                placeholder="Search scooters by brand, model, or location"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
            
            <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <FaMapMarkerAlt />
                <select className="bg-transparent border-none focus:outline-none focus:ring-0 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  <option>Bangalore</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Chennai</option>
                  <option>Hyderabad</option>
                </select>
              </div>
              
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <FaFilter />
                <span>Filters</span>
              </button>
            </div>
          </div>
          
          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-white dark:bg-gray-700 rounded-lg shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Price Range (per day)</h3>
                  <div className="flex items-center space-x-4">
                    <input 
                      type="range" 
                      min="500" 
                      max="5000" 
                      step="100"
                      value={localFilters.priceRange[0]}
                      onChange={(e) => setLocalFilters({
                        ...localFilters,
                        priceRange: [parseInt(e.target.value), localFilters.priceRange[1]]
                      })}
                      className="w-full accent-teal-500"
                    />
                    <span className="text-gray-600 dark:text-gray-300 whitespace-nowrap">
                      ₹{localFilters.priceRange[0]} - ₹{localFilters.priceRange[1]}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Brand</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Honda', 'TVS', 'Suzuki', 'Yamaha', 'Bajaj', 'Ather'].map(brand => (
                      <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={localFilters.brands.includes(brand)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setLocalFilters({
                                ...localFilters,
                                brands: [...localFilters.brands, brand]
                              });
                            } else {
                              setLocalFilters({
                                ...localFilters,
                                brands: localFilters.brands.filter(b => b !== brand)
                              });
                            }
                          }}
                          className="rounded text-teal-500 focus:ring-teal-500"
                        />
                        <span className="text-gray-600 dark:text-gray-300">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Availability</h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="availability"
                        checked={localFilters.availability === 'all'}
                        onChange={() => setLocalFilters({...localFilters, availability: 'all'})}
                        className="text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-gray-600 dark:text-gray-300">All</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="availability"
                        checked={localFilters.availability === 'rent'}
                        onChange={() => setLocalFilters({...localFilters, availability: 'rent'})}
                        className="text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-gray-600 dark:text-gray-300">For Rent</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="availability"
                        checked={localFilters.availability === 'sale'}
                        onChange={() => setLocalFilters({...localFilters, availability: 'sale'})}
                        className="text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-gray-600 dark:text-gray-300">For Sale</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-6 space-x-4">
                <button 
                  onClick={resetFilters}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  Reset
                </button>
                <button 
                  onClick={applyFilters}
                  className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 p-4 bg-red-100 dark:bg-red-900 rounded-lg">
            {error}
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                Available Scooters in Bangalore
              </h1>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600 dark:text-gray-300">Sort by:</span>
                <select 
                  value={localFilters.sortBy}
                  onChange={(e) => setLocalFilters({...localFilters, sortBy: e.target.value})}
                  className="border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white px-3 py-1 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="newest">Newest</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scooters.map(scooter => (
                <div key={scooter.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative">
                    <img 
                      src={scooter.image} 
                      alt={scooter.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2 flex space-x-2">
                      {scooter.forRent && (
                        <span className="bg-teal-500 text-white text-xs px-2 py-1 rounded-full">
                          For Rent
                        </span>
                      )}
                      {scooter.forSale && (
                        <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
                          For Sale
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex justify-between items-start">
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">
                        {scooter.title}
                      </h2>
                      <div className="flex items-center">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span className="text-gray-600 dark:text-gray-300">{scooter.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {scooter.year} • {scooter.condition}
                    </p>
                    
                    <div className="flex items-center text-gray-500 dark:text-gray-400 mb-3">
                      <FaMapMarkerAlt className="mr-1" />
                      <span>{scooter.location}</span>
                    </div>
                    
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Daily Rental</p>
                        <p className="text-xl font-bold text-teal-600 dark:text-teal-400 flex items-center">
                          <FaRupeeSign className="text-sm mr-1" />{scooter.price}
                        </p>
                      </div>
                      
                      {scooter.forSale && (
                        <div className="text-right">
                          <p className="text-gray-500 dark:text-gray-400 text-sm">Sale Price</p>
                          <p className="text-xl font-bold text-purple-600 dark:text-purple-400 flex items-center justify-end">
                            <FaRupeeSign className="text-sm mr-1" />{scooter.salePrice?.toLocaleString()}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Owner: {scooter.owner.name}
                      </div>
                      <Link 
                        to={`/scooters/${scooter.id}`}
                        className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors text-sm"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ScooterListingsPage;