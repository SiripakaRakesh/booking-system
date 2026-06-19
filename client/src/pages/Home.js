import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">Welcome to BookingHub</h1>
        <p className="text-xl text-gray-600 mb-8">Book your favorite services with ease</p>
        <Link to="/services" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 inline-block">
          Browse Services
        </Link>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-xl font-bold mb-4">Easy Booking</h3>
            <p className="text-gray-600">Book appointments with just a few clicks</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold mb-4">Secure Payment</h3>
            <p className="text-gray-600">Safe and encrypted payment processing</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">🔔</div>
            <h3 className="text-xl font-bold mb-4">Notifications</h3>
            <p className="text-gray-600">Get instant updates about your bookings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
