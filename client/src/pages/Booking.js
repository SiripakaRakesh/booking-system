import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY || 'pk_test_dummy');

function BookingForm({ service, user }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');

    setLoading(true);
    try {
      // Create booking
      const bookingRes = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          serviceId: service._id,
          date: selectedDate,
          timeSlot: selectedTime,
          notes
        })
      });

      const booking = await bookingRes.json();
      if (!bookingRes.ok) throw new Error('Booking failed');

      // Create payment intent
      const paymentRes = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ bookingId: booking._id })
      });

      const { clientSecret } = await paymentRes.json();

      // Confirm payment
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)
        }
      });

      if (error) {
        alert(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        await fetch('/api/payments/confirm', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            bookingId: booking._id,
            paymentIntentId: paymentIntent.id
          })
        });
        alert('Booking confirmed! Check your bookings.');
        navigate('/my-bookings');
      }
    } catch (err) {
      console.error(err);
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Book {service.name}</h2>
      
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Date</label>
        <input
          type="date"
          required
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Time</label>
        <select
          required
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
        >
          <option value="">Select time</option>
          <option value="09:00">9:00 AM</option>
          <option value="10:00">10:00 AM</option>
          <option value="11:00">11:00 AM</option>
          <option value="14:00">2:00 PM</option>
          <option value="15:00">3:00 PM</option>
          <option value="16:00">4:00 PM</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          rows="4"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Card Details</label>
        <CardElement className="px-4 py-3 border rounded-lg" />
      </div>

      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <p className="text-lg font-bold">Total: ${service.price}</p>
      </div>

      <button
        type="submit"
        disabled={loading || !stripe}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Confirm Booking'}
      </button>
    </form>
  );
}

function Booking({ user }) {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/services/${id}`)
      .then(res => res.json())
      .then(data => setService(data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!service) return <div className="text-center py-10">Service not found</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          {service.image && <img src={service.image} alt={service.name} className="w-full rounded-lg" />}
          <h1 className="text-3xl font-bold mt-4 mb-4">{service.name}</h1>
          <p className="text-gray-600 mb-4">{service.description}</p>
          <p className="text-2xl font-bold text-blue-600">Price: ${service.price}</p>
          <p className="text-gray-600 mt-2">Duration: {service.duration} minutes</p>
        </div>
        <div>
          <Elements stripe={stripePromise}>
            <BookingForm service={service} user={user} />
          </Elements>
        </div>
      </div>
    </div>
  );
}

export default Booking;
