import React from "react";
import { Link } from "react-router-dom";
import { FaMotorcycle, FaTools, FaCalendarAlt, FaShieldAlt, FaStar } from "react-icons/fa";

const HomePage = () => {
  const features = [
    {
      icon: <FaMotorcycle className="text-4xl text-teal-500 mb-4" />,
      title: "Rent Scooters",
      description: "Find and rent scooters from owners near you for hourly, daily, or weekly use."
    },
    {
      icon: <FaCalendarAlt className="text-4xl text-teal-500 mb-4" />,
      title: "List Your Scooter",
      description: "Make money by renting out your scooter when you're not using it."
    },
    {
      icon: <FaTools className="text-4xl text-teal-500 mb-4" />,
      title: "Service & Repairs",
      description: "Book maintenance and repair services from certified mechanics."
    },
    {
      icon: <FaShieldAlt className="text-4xl text-teal-500 mb-4" />,
      title: "Secure Payments",
      description: "Enjoy safe and secure payment processing for all transactions."
    }
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Scooter Owner",
      content: "I've been renting out my scooter on ScootyFY for 3 months now and have already made enough to cover my EMI payments!",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Regular Renter",
      content: "ScootyFY has made commuting so much easier. I can quickly rent a scooter whenever I need one without the hassle of ownership.",
      rating: 4
    },
    {
      name: "Amit Kumar",
      role: "Service User",
      content: "The service booking feature is fantastic! Got my scooter serviced at my doorstep without having to visit a garage.",
      rating: 5
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-500 to-cyan-600 py-20">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Rent, Ride, and Service Scooters with Ease
              </h1>
              <p className="text-xl text-white mb-8">
                India's premier platform for scooter rentals, listings, and services.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
                <Link
                  to="/scooters"
                  className="px-6 py-3 bg-white text-teal-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition duration-300 text-center"
                >
                  Find Scooters
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-teal-600 transition duration-300 text-center"
                >
                  List Your Scooter
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img
                src="/images/hero-scooter.png"
                alt="Scooter"
                className="max-w-full rounded-lg shadow-2xl"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/600x400?text=Scooter+Image';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">
            How ScootyFY Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300"
              >
                {feature.icon}
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Join the ScootyFY Community?
          </h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Whether you're looking to rent a scooter, list your own, or find reliable service options,
            we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-teal-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition duration-300"
            >
              Sign Up Now
            </Link>
            <Link
              to="/scooters"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-teal-600 transition duration-300"
            >
              Browse Scooters
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'} w-5 h-5`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="bg-teal-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">{testimonial.name}</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <img
                src="/images/app-mockup.png"
                alt="ScootyFY Mobile App"
                className="max-w-full rounded-lg shadow-xl mx-auto"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/500x600?text=Mobile+App+Mockup';
                }}
              />
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                Take ScootyFY With You
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
                Download our mobile app to rent scooters, manage your listings, and book services on the go.
                Available for iOS and Android devices.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="flex items-center justify-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300">
                  <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5,12.5h-11C5.67,12.5,5,11.83,5,11V3c0-0.83,0.67-1.5,1.5-1.5h11C18.33,1.5,19,2.17,19,3v8C19,11.83,18.33,12.5,17.5,12.5z M5,14.5h14c0.83,0,1.5,0.67,1.5,1.5v5c0,0.83-0.67,1.5-1.5,1.5H5c-0.83,0-1.5-0.67-1.5-1.5v-5C3.5,15.17,4.17,14.5,5,14.5z"/>
                  </svg>
                  App Store
                </button>
                <button className="flex items-center justify-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300">
                  <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.18,18.5c0.13,0.29,0.31,0.56,0.55,0.8c0.48,0.48,1.13,0.7,1.77,0.7c0.64,0,1.29-0.22,1.77-0.7l5.22-5.22l5.22,5.22c0.48,0.48,1.13,0.7,1.77,0.7c0.64,0,1.29-0.22,1.77-0.7c0.48-0.48,0.7-1.13,0.7-1.77c0-0.64-0.22-1.29-0.7-1.77L16.04,12l5.22-5.22c0.48-0.48,0.7-1.13,0.7-1.77c0-0.64-0.22-1.29-0.7-1.77c-0.48-0.48-1.13-0.7-1.77-0.7c-0.64,0-1.29,0.22-1.77,0.7L12.5,8.46L7.28,3.24C6.8,2.76,6.15,2.54,5.51,2.54c-0.64,0-1.29,0.22-1.77,0.7C3.26,3.72,3.04,4.37,3.04,5.01c0,0.64,0.22,1.29,0.7,1.77L8.96,12l-5.22,5.22C3.26,17.7,3.04,18.35,3.04,18.99C3.04,19.21,3.09,19.36,3.18,19.5V18.5z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
