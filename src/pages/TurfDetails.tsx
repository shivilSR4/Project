import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTurf } from "../api/api";
import { useBookingStore } from "../store/bookingStore";
import { v4 as uuidv4 } from "uuid";

type Slot = { id: string; time: string; available: boolean };
type Turf = { id: number; name: string; location: string; price: number; image: string; slots: Slot[] };

export default function TurfDetails() {
  const { id } = useParams();
  const [turf, setTurf] = useState<Turf | null>(null);
  const [loading, setLoading] = useState(true);
  const addBooking = useBookingStore((s) => s.addBooking);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getTurf(id)
      .then(data => { 
        setTurf(data); 
        setLoading(false); 
      })
      .catch(() => setLoading(false));
  }, [id]);

  const bookSlot = (slotId: string) => {
    if (!turf) return;
    const slot = turf.slots.find(s => s.id === slotId);
    if (!slot || !slot.available) {
      alert("Slot not available");
      return;
    }

    // build booking
    const booking = {
      id: uuidv4(),
      turfId: turf.id,
      turfName: turf.name,
      slotId: slot.id,
      time: slot.time,
      price: turf.price,
      createdAt: new Date().toISOString()
    };

    // optimistic UI: update local state (mark slot unavailable)
    setTurf(prev => prev ? ({ 
      ...prev, 
      slots: prev.slots.map(s => s.id === slotId ? { ...s, available: false } : s) 
    }) : prev);

    // add to store (persisted via zustand)
    addBooking(booking);
    
    alert(`Slot ${slot.time} booked successfully!`);
  };

  if (loading) return (
    <div className="p-6 flex justify-center items-center min-h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400"></div>
    </div>
  );
  
  if (!turf) return (
    <div className="p-6 text-center">
      <div className="text-6xl mb-4">🏟️</div>
      <h2 className="text-xl text-gray-600 dark:text-gray-300 mb-2">Turf not found</h2>
      <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline mt-2 inline-block">
        ← Back to Turfs
      </Link>
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block">
        ← Back to Turfs
      </Link>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
        <img src={turf.image} alt={turf.name} className="w-full h-64 object-cover" />
        
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{turf.name}</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-2">📍 {turf.location}</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-6">₹{turf.price}/hour</p>

          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Available Time Slots</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {turf.slots.map(slot => (
              <div key={slot.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-all duration-200 bg-gray-50 dark:bg-gray-700">
                <div>
                  <div className="font-medium text-gray-800 dark:text-white">{slot.time}</div>
                  <div className={`text-sm ${slot.available ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {slot.available ? "✅ Available" : "❌ Booked"}
                  </div>
                </div>
                <button 
                  disabled={!slot.available} 
                  onClick={() => bookSlot(slot.id)} 
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    slot.available 
                      ? 'bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white' 
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {slot.available ? "Book Slot" : "Unavailable"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
