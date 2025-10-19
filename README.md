# DevTurf - Sports Turf Booking Dashboard

A responsive React + Vite web application for booking sports turf slots. Built as a take-home challenge showcasing modern frontend development practices.

## 🚀 Features

- **Browse Turfs**: View available sports turfs with search and sorting functionality
- **Slot Booking**: Book available time slots with real-time availability updates
- **Booking Management**: View and cancel your bookings
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Persistent Storage**: Bookings are saved in localStorage

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **State Management**: Zustand with persistence
- **Routing**: React Router DOM
- **API**: Axios + JSON Server (mock API)
- **Icons**: Emoji-based for simplicity

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd devturf
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the mock API server** (in one terminal)
   ```bash
   npm run mock:api
   ```
   This starts the JSON server at `http://localhost:4000`

4. **Start the development server** (in another terminal)
   ```bash
   npm run dev
   ```
   This starts the Vite dev server at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── api/
│   └── api.ts              # Axios configuration and API functions
├── components/             # Reusable components (future)
├── pages/
│   ├── TurfList.tsx       # Home page with turf listings
│   ├── TurfDetails.tsx    # Individual turf details and booking
│   └── Bookings.tsx       # User's booking management
├── routes/
│   └── AppRouter.tsx      # React Router configuration
├── store/
│   └── bookingStore.ts    # Zustand store for booking state
├── App.tsx                # Main app component
└── main.tsx              # App entry point

mock/
└── db.json               # JSON Server mock database
```

## 🎯 Key Features Implemented

### Core Requirements
- ✅ **Turf List Page**: Browse turfs with search and price sorting
- ✅ **Turf Details Page**: View turf details and book available slots
- ✅ **My Bookings Page**: Manage your bookings with cancel functionality
- ✅ **Responsive Design**: Mobile-first responsive layout
- ✅ **State Management**: Zustand with localStorage persistence

### Bonus Features
- ✅ **Loading States**: Proper loading indicators
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Optimistic UI**: Immediate feedback on booking actions
- ✅ **Clean Architecture**: Modular component structure

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run mock:api` - Start JSON Server mock API
- `npm run lint` - Run ESLint

## 📱 Usage

1. **Browse Turfs**: View all available turfs on the home page
2. **Search & Filter**: Use the search bar to find turfs by name or location
3. **Sort**: Sort turfs by price (low to high or high to low)
4. **Book Slots**: Click on a turf to view details and book available time slots
5. **Manage Bookings**: Visit "My Bookings" to view or cancel your reservations

## 🎨 Design Decisions

- **Zustand over Redux**: Simpler state management for this scope
- **localStorage Persistence**: Bookings survive page refreshes
- **Optimistic UI**: Immediate feedback improves user experience
- **Mobile-First**: Responsive design prioritizes mobile users
- **Component Separation**: Clear separation between pages and reusable components

## 🚀 Deployment

The app can be easily deployed to:
- **Vercel**: `npm run build` then deploy the `dist` folder
- **Netlify**: Connect your GitHub repo for automatic deployments

## 🔮 Future Enhancements

- User authentication system
- Dark/light theme toggle
- Real-time slot availability updates
- Payment integration
- Email notifications
- Advanced filtering options

## 📄 License

This project is created for educational/interview purposes.