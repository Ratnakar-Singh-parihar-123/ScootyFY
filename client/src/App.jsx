import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";

import ProtectedRoute from './Components/Auth/ProtectedRoutes';
import Navbar from "./Components/Layout/Navbar";
import Footer from "./Components/Layout/Footer";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import ScooterListingsPage from "./pages/ScooterListingsPage";
import ScooterDetailPage from "./pages/ScooterDetailPage";
import RentalPage from "./pages/RentalPage";
import ServicePage from "./pages/ServicePage";
import PaymentPage from "./pages/PaymentPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

import "./styles/index.css";

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
            <Navbar />

            <main className="container mx-auto px-4 py-8 flex-grow">
              <Routes>
                {/* public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/scooters" element={<ScooterListingsPage />} />
                <Route path="/scooters/:id" element={<ScooterDetailPage />} />

                {/* protected routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/rentals" element={<RentalPage />} />
                  <Route path="/services" element={<ServicePage />} />
                  <Route path="/payments" element={<PaymentPage />} />
                  <Route path="/admin/*" element={<AdminDashboardPage />} />
                </Route>

                {/* optional fallback */}
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>

            <Footer />
            <Toaster position="top-right" />
          </div>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
