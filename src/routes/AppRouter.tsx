import { BrowserRouter, Routes, Route } from "react-router-dom";
import TurfList from "../pages/TurfList";
import TurfDetails from "../pages/TurfDetails";
import Bookings from "../pages/Bookings";
import Header from "../components/Header";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<TurfList />} />
            <Route path="/turf/:id" element={<TurfDetails />} />
            <Route path="/bookings" element={<Bookings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}