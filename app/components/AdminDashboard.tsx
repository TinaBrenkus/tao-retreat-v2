'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Booking {
  id: string;
  guest: string;
  email: string;
  checkIn: string;
  checkOut: string;
  buildings: string[];
  status: 'confirmed' | 'pending' | 'cancelled';
  total: number;
  groupSize: number;
}

interface DashboardStats {
  totalBookings: number;
  revenue: number;
  occupancyRate: number;
  upcomingArrivals: number;
}

const mockBookings: Booking[] = [
  {
    id: 'TLL-A1B2C3D4E',
    guest: 'Sarah Chen',
    email: 'sarah@example.com',
    checkIn: '2025-09-15',
    checkOut: '2025-09-18',
    buildings: ['Main Event Space', 'The Lodge'],
    status: 'confirmed',
    total: 2325,
    groupSize: 25
  },
  {
    id: 'TLL-F5G6H7I8J',
    guest: 'Michael Rodriguez',
    email: 'michael@example.com',
    checkIn: '2025-09-20',
    checkOut: '2025-09-22',
    buildings: ['Big Pine Lodge'],
    status: 'confirmed',
    total: 450,
    groupSize: 6
  },
  {
    id: 'TLL-K9L0M1N2O',
    guest: 'Emma Thompson',
    email: 'emma@example.com',
    checkIn: '2025-09-25',
    checkOut: '2025-09-30',
    buildings: ['Main Event Space', 'The Lodge', 'Big Pine Lodge'],
    status: 'pending',
    total: 4250,
    groupSize: 45
  }
];

const stats: DashboardStats = {
  totalBookings: 24,
  revenue: 48500,
  occupancyRate: 73,
  upcomingArrivals: 3
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'calendar' | 'messages'>('overview');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showQuickActions, setShowQuickActions] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-secondary text-white';
      case 'pending': return 'bg-accent text-depth';
      case 'cancelled': return 'bg-depth/40 text-white';
      default: return 'bg-texture text-depth';
    }
  };

  return (
    <div className="min-h-screen bg-paper-texture">
      {/* Header */}
      <div className="bg-depth text-texture p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="headline-secondary text-3xl mb-2">Lodge Admin Dashboard</h1>
            <p className="body-text text-texture/80">Welcome back, Tina</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowQuickActions(!showQuickActions)}
            className="bg-accent text-depth px-6 py-3 rounded-lg font-medium"
          >
            Quick Actions
          </motion.button>
        </div>
      </div>

      {/* Quick Actions Dropdown */}
      <AnimatePresence>
        {showQuickActions && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute right-6 top-24 bg-white shadow-lg rounded-lg p-4 z-50 w-64"
          >
            <button className="w-full text-left p-3 hover:bg-primary/10 rounded">Block Dates</button>
            <button className="w-full text-left p-3 hover:bg-primary/10 rounded">Update Pricing</button>
            <button className="w-full text-left p-3 hover:bg-primary/10 rounded">Send Guest Message</button>
            <button className="w-full text-left p-3 hover:bg-primary/10 rounded">Generate Report</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {(['overview', 'bookings', 'calendar', 'messages'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-accent text-accent'
                    : 'border-transparent text-depth/60 hover:text-depth'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <p className="technical-text text-depth/60 mb-2">Total Bookings</p>
                  <p className="headline-secondary text-3xl text-primary">{stats.totalBookings}</p>
                  <p className="text-sm text-secondary mt-2">+12% from last month</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <p className="technical-text text-depth/60 mb-2">Revenue (Month)</p>
                  <p className="headline-secondary text-3xl text-primary">
                    ${stats.revenue.toLocaleString()}
                  </p>
                  <p className="text-sm text-secondary mt-2">+18% from last month</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <p className="technical-text text-depth/60 mb-2">Occupancy Rate</p>
                  <p className="headline-secondary text-3xl text-primary">{stats.occupancyRate}%</p>
                  <p className="text-sm text-secondary mt-2">Above average</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-lg shadow-md"
                >
                  <p className="technical-text text-depth/60 mb-2">Upcoming Arrivals</p>
                  <p className="headline-secondary text-3xl text-accent">{stats.upcomingArrivals}</p>
                  <p className="text-sm text-depth/60 mt-2">Next 7 days</p>
                </motion.div>
              </div>

              {/* Recent Bookings */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="headline-secondary text-2xl text-depth mb-4">Recent Bookings</h2>
                <div className="space-y-3">
                  {mockBookings.slice(0, 3).map((booking) => (
                    <div key={booking.id} className="flex justify-between items-center p-4 bg-texture/20 rounded-lg">
                      <div>
                        <p className="font-medium text-depth">{booking.guest}</p>
                        <p className="text-sm text-depth/60">
                          {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">${booking.total}</p>
                        <span className={`text-xs px-2 py-1 rounded ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="headline-secondary text-xl text-depth mb-4">Popular Buildings</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Main Event Space</span>
                      <span className="font-bold">85% booked</span>
                    </div>
                    <div className="flex justify-between">
                      <span>The Lodge</span>
                      <span className="font-bold">72% booked</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Big Pine Lodge</span>
                      <span className="font-bold">68% booked</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="headline-secondary text-xl text-depth mb-4">Today's Tasks</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4" />
                      <span>Send check-in instructions to Sarah Chen</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4" />
                      <span>Update September availability</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4" />
                      <span>Review pending booking request</span>
                    </label>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <motion.div
              key="bookings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="bg-white rounded-lg shadow-md">
                <div className="p-6 border-b">
                  <div className="flex justify-between items-center">
                    <h2 className="headline-secondary text-2xl text-depth">All Bookings</h2>
                    <div className="flex gap-3">
                      <input
                        type="search"
                        placeholder="Search bookings..."
                        className="px-4 py-2 border rounded-lg"
                      />
                      <select className="px-4 py-2 border rounded-lg">
                        <option>All Status</option>
                        <option>Confirmed</option>
                        <option>Pending</option>
                        <option>Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-texture/20">
                      <tr>
                        <th className="text-left p-4">Booking ID</th>
                        <th className="text-left p-4">Guest</th>
                        <th className="text-left p-4">Dates</th>
                        <th className="text-left p-4">Buildings</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Total</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockBookings.map((booking) => (
                        <tr key={booking.id} className="border-b hover:bg-texture/10">
                          <td className="p-4 font-mono text-sm">{booking.id}</td>
                          <td className="p-4">
                            <div>
                              <p className="font-medium">{booking.guest}</p>
                              <p className="text-sm text-depth/60">{booking.email}</p>
                            </div>
                          </td>
                          <td className="p-4 text-sm">
                            {new Date(booking.checkIn).toLocaleDateString()} -<br />
                            {new Date(booking.checkOut).toLocaleDateString()}
                          </td>
                          <td className="p-4 text-sm">
                            {booking.buildings.join(', ')}
                          </td>
                          <td className="p-4">
                            <span className={`text-xs px-2 py-1 rounded ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="p-4 font-bold">${booking.total}</td>
                          <td className="p-4">
                            <button
                              onClick={() => setSelectedBooking(booking)}
                              className="text-accent hover:underline"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Calendar Tab */}
          {activeTab === 'calendar' && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <h2 className="headline-secondary text-2xl text-depth mb-6">Availability Calendar</h2>
              
              <div className="mb-6 flex gap-4">
                <button className="px-4 py-2 bg-primary text-white rounded-lg">Block Dates</button>
                <button className="px-4 py-2 bg-accent text-depth rounded-lg">Update Pricing</button>
                <button className="px-4 py-2 border border-depth/30 rounded-lg">Sync Calendars</button>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center font-medium p-2">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 30 }, (_, i) => (
                  <div
                    key={i}
                    className={`
                      p-4 border rounded-lg text-center cursor-pointer
                      ${i % 7 === 0 || i % 7 === 6 ? 'bg-texture/20' : 'bg-white'}
                      ${i === 14 || i === 15 || i === 16 ? 'bg-red-100 border-red-300' : ''}
                      ${i === 20 || i === 21 ? 'bg-green-100 border-green-300' : ''}
                      hover:bg-primary/10
                    `}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
                  <span>Booked</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-texture/20 border rounded"></div>
                  <span>Blocked</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <motion.div
              key="messages"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-3 gap-6"
            >
              <div className="md:col-span-1 bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold mb-4">Recent Messages</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-texture/20 rounded cursor-pointer hover:bg-texture/30">
                    <p className="font-medium">Sarah Chen</p>
                    <p className="text-sm text-depth/60">Question about amenities...</p>
                    <p className="text-xs text-depth/40 mt-1">2 hours ago</p>
                  </div>
                  <div className="p-3 bg-texture/20 rounded cursor-pointer hover:bg-texture/30">
                    <p className="font-medium">Michael Rodriguez</p>
                    <p className="text-sm text-depth/60">Thank you for the quick...</p>
                    <p className="text-xs text-depth/40 mt-1">1 day ago</p>
                  </div>
                  <div className="p-3 bg-texture/20 rounded cursor-pointer hover:bg-texture/30">
                    <p className="font-medium">Emma Thompson</p>
                    <p className="text-sm text-depth/60">Dietary restrictions for...</p>
                    <p className="text-xs text-depth/40 mt-1">2 days ago</p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
                <h3 className="font-bold mb-4">Message Templates</h3>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium mb-2">Pre-Arrival Instructions</h4>
                    <p className="text-sm text-depth/60 mb-3">
                      Automatically sent 3 days before check-in
                    </p>
                    <button className="text-accent hover:underline text-sm">Edit Template</button>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium mb-2">Booking Confirmation</h4>
                    <p className="text-sm text-depth/60 mb-3">
                      Sent immediately after booking
                    </p>
                    <button className="text-accent hover:underline text-sm">Edit Template</button>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium mb-2">Post-Stay Thank You</h4>
                    <p className="text-sm text-depth/60 mb-3">
                      Sent 1 day after check-out
                    </p>
                    <button className="text-accent hover:underline text-sm">Edit Template</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Booking Detail Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setSelectedBooking(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-lg p-6 max-w-lg w-full m-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="headline-secondary text-2xl mb-4">Booking Details</h3>
              
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-depth/60">Booking ID:</span>
                  <p className="font-mono">{selectedBooking.id}</p>
                </div>
                <div>
                  <span className="text-sm text-depth/60">Guest:</span>
                  <p>{selectedBooking.guest} ({selectedBooking.groupSize} guests)</p>
                  <p className="text-sm">{selectedBooking.email}</p>
                </div>
                <div>
                  <span className="text-sm text-depth/60">Dates:</span>
                  <p>
                    {new Date(selectedBooking.checkIn).toLocaleDateString()} - 
                    {new Date(selectedBooking.checkOut).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-depth/60">Buildings:</span>
                  <p>{selectedBooking.buildings.join(', ')}</p>
                </div>
                <div>
                  <span className="text-sm text-depth/60">Total:</span>
                  <p className="text-2xl font-bold text-primary">${selectedBooking.total}</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button className="flex-1 px-4 py-2 bg-accent text-depth rounded-lg">
                  Send Message
                </button>
                <button className="flex-1 px-4 py-2 bg-secondary text-white rounded-lg">
                  Modify Booking
                </button>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}