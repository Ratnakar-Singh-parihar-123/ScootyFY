# ScootyFY - Scooter Rental & Marketplace Platform

A full-stack web application for scooter rentals, sales, and services in India. Built with React.js, Node.js, Express.js, and MongoDB.

## 🛵 Features

### For Users
- **Browse & Search**: Find scooters by location, brand, price, and availability
- **Rent Scooters**: Book scooters for hourly, daily, or weekly rentals
- **Real-time Availability**: Check scooter availability in real-time
- **Secure Payments**: Integrated payment processing with multiple payment methods
- **Location Services**: GPS-based scooter discovery and location tracking
- **Reviews & Ratings**: Rate and review scooters and owners
- **Profile Management**: Manage personal information and rental history

### For Scooter Owners
- **List Scooters**: Add your scooters for rent or sale
- **Pricing Control**: Set your own rental prices and availability
- **Earnings Dashboard**: Track your rental income and performance
- **Booking Management**: Manage rental requests and bookings
- **Upload Images**: Add multiple images of your scooters
- **Availability Management**: Control when your scooters are available

### For Service Providers
- **Service Listings**: Offer maintenance and repair services
- **Service Booking**: Customers can book services directly
- **Service History**: Track completed services and customer feedback

### Additional Features
- **Dark/Light Mode**: Toggle between dark and light themes
- **Mobile Responsive**: Works seamlessly on all device sizes
- **Real-time Notifications**: Get instant updates about bookings and payments
- **Multi-language Support**: Support for multiple Indian languages
- **Admin Dashboard**: Complete admin panel for platform management

## 🏗️ Tech Stack

### Frontend
- **React.js** - Component-based UI library
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Axios** - HTTP client
- **React Hot Toast** - Notification system
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
scooty-fy/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Auth/
│   │   │   ├── Layout/
│   │   │   └── Dashboard/
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── styles/         # CSS files
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── socket/            # Socket.io handlers
│   ├── .env               # Environment variables
│   ├── server.js          # Main server file
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/scootyfy.git
   cd scooty-fy
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   ```

4. **Set up environment variables**
   
   Create `.env` file in the server directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/scootyfy
   JWT_SECRET=your_jwt_secret_key_here
   CLIENT_URL=http://localhost:3000
   ```

   Create `.env` file in the client directory:
   ```env
   REACT_APP_SERVER_URL=http://localhost:5000
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

6. **Start the development servers**
   
   Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

   Start the frontend server (in a new terminal):
   ```bash
   cd client
   npm start
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/health

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/send-otp` - Send OTP for verification
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/reset-password` - Reset password using OTP

### Scooter Endpoints
- `GET /api/scooters` - Get all scooters with filtering
- `GET /api/scooters/:id` - Get scooter by ID
- `POST /api/scooters` - Create new scooter listing (auth required)
- `PUT /api/scooters/:id` - Update scooter listing (auth required)
- `DELETE /api/scooters/:id` - Delete scooter listing (auth required)
- `GET /api/scooters/location/:lat/:lng/:radius` - Get scooters by location
- `POST /api/scooters/:id/reviews` - Add review to scooter

### Rental Endpoints
- `GET /api/rentals/user` - Get user's rentals
- `GET /api/rentals/:id` - Get rental by ID
- `POST /api/rentals` - Create new rental booking
- `PUT /api/rentals/:id` - Update rental booking
- `GET /api/rentals/availability/:scooterId` - Check scooter availability
- `POST /api/rentals/calculate-price` - Calculate rental price

## 🧪 Testing

Run tests for the backend:
```bash
cd server
npm test
```

Run tests for the frontend:
```bash
cd client
npm test
```

## 🚀 Deployment

### Backend Deployment (Node.js)
1. Set up environment variables for production
2. Build the application
3. Deploy to your preferred platform (Heroku, AWS, DigitalOcean, etc.)

### Frontend Deployment (React)
1. Build the React application:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the build folder to your preferred hosting service (Netlify, Vercel, AWS S3, etc.)

### Database
- Set up MongoDB Atlas for cloud database
- Update MONGODB_URI in production environment

## 📱 Mobile App

This web application is fully responsive and works great on mobile devices. For a native mobile experience, consider building React Native apps using the same backend API.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Bug Reports

If you find a bug, please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- Icons from React Icons
- UI components inspired by modern design patterns
- Authentication patterns from industry best practices
- MongoDB for the excellent documentation

## 📞 Support

If you need help with setup or have questions:
- Create an issue on GitHub
- Email: your.email@example.com

## 🔮 Future Enhancements

- [ ] AI-powered scooter recommendations
- [ ] IoT integration for smart scooters
- [ ] Blockchain-based ownership verification
- [ ] Advanced analytics dashboard
- [ ] Mobile app development
- [ ] Integration with mapping services
- [ ] Multi-city expansion
- [ ] Electric scooter charging network
- [ ] Insurance integration
- [ ] Driver verification system

---

**Made with ❤️ for the Indian scooter community**
