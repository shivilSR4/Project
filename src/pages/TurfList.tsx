import { useEffect, useState } from "react";
import { getTurfs } from "../api/api";
import { Link } from "react-router-dom";

type Turf = { id: number; name: string; location: string; price: number; image: string };

export default function TurfList() {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"asc" | "desc" | "none">("none");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getTurfs()
      .then(data => { 
        setTurfs(data); 
        setLoading(false); 
      })
      .catch(() => { 
        setError("Failed to load turfs"); 
        setLoading(false);
      });
  }, []);

  let filtered = turfs.filter(t => 
    t.name.toLowerCase().includes(q.toLowerCase()) || 
    t.location.toLowerCase().includes(q.toLowerCase())
  );
  
  if (sort === "asc") filtered = filtered.sort((a, b) => a.price - b.price);
  if (sort === "desc") filtered = filtered.sort((a, b) => b.price - a.price);

  if (loading) return (
    <div className="p-6 flex justify-center items-center min-h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400"></div>
    </div>
  );
  
  if (error) return (
    <div className="p-6 text-center">
      <div className="text-red-500 dark:text-red-400 text-lg">{error}</div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Discover Amazing Turfs
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Find and book the perfect sports turf for your game
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <input 
            value={q} 
            onChange={(e) => setQ(e.target.value)} 
            placeholder="Search by name or location" 
            className="flex-1 border border-gray-300 dark:border-gray-600 p-3 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select 
            value={sort} 
            onChange={e => setSort(e.target.value as "asc" | "desc" | "none")} 
            className="border border-gray-300 dark:border-gray-600 p-3 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="none">Sort by Price</option>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(t => (
          <div key={t.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
            <img src={t.image} alt={t.name} className="w-full h-40 object-cover rounded-lg mb-3" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">📍 {t.location}</p>
            <p className="text-xl font-bold text-green-600 dark:text-green-400 mb-4">₹{t.price}/hour</p>
            <Link 
              to={`/turf/${t.id}`} 
              className="block w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg text-center font-medium transition-colors"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No turfs found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
}
