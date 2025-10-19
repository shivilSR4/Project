import { Link } from "react-router-dom";
import { useBookingStore } from "../store/bookingStore";

export default function Bookings() {
  const { bookings, removeBooking } = useBookingStore();

  const handleCancelBooking = (bookingId: string, turfName: string, time: string) => {
    if (confirm(`Are you sure you want to cancel booking for ${turfName} at ${time}?`)) {
      removeBooking(bookingId);
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📅</div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">No Bookings Yet</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">You haven't made any bookings yet. Browse our turfs to get started!</p>
          <Link 
            to="/" 
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Browse Turfs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">My Bookings</h2>
        <Link 
          to="/" 
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back to Turfs
        </Link>
      </div>

      <div className="space-y-4">
        {bookings.map(booking => (
          <div key={booking.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{booking.turfName}</h3>
                <div className="space-y-1 text-gray-600 dark:text-gray-300">
                  <p>🕒 <strong>Time:</strong> {booking.time}</p>
                  <p>💰 <strong>Price:</strong> ₹{booking.price}</p>
                  <p>📅 <strong>Booked on:</strong> {new Date(booking.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Link
                  to={`/turf/${booking.turfId}`}
                  className="px-4 py-2 border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors"
                >
                  View Turf
                </Link>
                <button 
                  onClick={() => handleCancelBooking(booking.id, booking.turfName, booking.time)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
        <p className="text-blue-800 dark:text-blue-200">
          <strong>Total Bookings:</strong> {bookings.length} | 
          <strong> Total Amount:</strong> ₹{bookings.reduce((sum, b) => sum + b.price, 0)}
        </p>
      </div>
    </div>
  );
}