import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Booking = {
  id: string;
  turfId: number;
  turfName: string;
  slotId: string;
  time: string;
  price: number;
  createdAt: string;
};

type State = {
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  removeBooking: (bookingId: string) => void;
  clearBookings: () => void;
};

export const useBookingStore = create<State>()(persist(
  (set) => ({
    bookings: [],
    addBooking: (b: Booking) => set((s) => ({ bookings: [...s.bookings, b] })),
    removeBooking: (bookingId: string) => set((s) => ({ bookings: s.bookings.filter(b => b.id !== bookingId) })),
    clearBookings: () => set({ bookings: [] }),
  }),
  { name: "devturf-bookings" }
));
