'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingDate {
  date: string;
  availability: 'available' | 'limited' | 'full' | 'premium';
  price: number;
  spotsLeft?: number;
}

interface SmartBookingCalendarProps {
  onDateSelect?: (date: BookingDate) => void;
}

export default function SmartBookingCalendar({ onDateSelect }: SmartBookingCalendarProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<BookingDate | null>(null);
  const [showPricing, setShowPricing] = useState(false);

  // Mock booking data with heat map levels
  const mockAvailability: { [key: string]: BookingDate } = {
    '2025-09-15': { date: '2025-09-15', availability: 'available', price: 280 },
    '2025-09-16': { date: '2025-09-16', availability: 'limited', price: 320, spotsLeft: 3 },
    '2025-09-20': { date: '2025-09-20', availability: 'premium', price: 450 },
    '2025-09-22': { date: '2025-09-22', availability: 'available', price: 280 },
    '2025-09-25': { date: '2025-09-25', availability: 'full', price: 0 },
    '2025-09-28': { date: '2025-09-28', availability: 'limited', price: 350, spotsLeft: 2 },
    '2025-10-03': { date: '2025-10-03', availability: 'available', price: 300 },
    '2025-10-10': { date: '2025-10-10', availability: 'premium', price: 480 },
    '2025-10-15': { date: '2025-10-15', availability: 'limited', price: 380, spotsLeft: 1 },
    '2025-10-20': { date: '2025-10-20', availability: 'available', price: 320 }
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDateKey = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return 'bg-secondary/60 border-secondary/80 hover:bg-secondary/80';
      case 'limited': return 'bg-accent/60 border-accent/80 hover:bg-accent/80';
      case 'premium': return 'bg-highlight/60 border-highlight/80 hover:bg-highlight/80';
      case 'full': return 'bg-depth/40 border-depth/60 cursor-not-allowed';
      default: return 'bg-texture/40 border-texture/60';
    }
  };

  const handleDateClick = (dateData: BookingDate) => {
    if (dateData.availability === 'full') return;
    setSelectedDate(dateData);
    setShowPricing(true);
    onDateSelect?.(dateData);
  };

  const nextMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1));
  };

  const prevMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1));
  };

  const daysInMonth = getDaysInMonth(selectedMonth);
  const firstDay = getFirstDayOfMonth(selectedMonth);
  const monthYear = selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="bg-texture/80 backdrop-blur-sm rounded-lg p-6 shadow-lodge border border-primary/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <motion.h3 
            className="headline-secondary text-2xl text-depth"
            whileHover={{ scale: 1.02 }}
          >
            Select Your Retreat Dates
          </motion.h3>
          
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevMonth}
              className="p-2 text-accent hover-vintage-glow rounded-full"
            >
              ←
            </motion.button>
            <span className="headline-secondary text-lg text-depth min-w-[140px] text-center">
              {monthYear}
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextMonth}
              className="p-2 text-accent hover-vintage-glow rounded-full"
            >
              →
            </motion.button>
          </div>
        </div>

        {/* Heat Map Legend */}
        <div className="flex items-center justify-center gap-4 mb-6 p-3 bg-primary/10 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-secondary/60 rounded border border-secondary/80"></div>
            <span className="technical-text text-xs">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent/60 rounded border border-accent/80"></div>
            <span className="technical-text text-xs">Limited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-highlight/60 rounded border border-highlight/80"></div>
            <span className="technical-text text-xs">Premium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-depth/40 rounded border border-depth/60"></div>
            <span className="technical-text text-xs">Full</span>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center py-2">
              <span className="technical-text text-accent font-medium text-sm">{day}</span>
            </div>
          ))}
        </div>

        <motion.div 
          className="grid grid-cols-7 gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDay }, (_, i) => (
            <div key={`empty-${i}`} className="h-12"></div>
          ))}

          {/* Calendar days */}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateKey = formatDateKey(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
            const dateData = mockAvailability[dateKey] || { 
              date: dateKey, 
              availability: 'unavailable' as const, 
              price: 0 
            };

            return (
              <motion.div
                key={day}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: i * 0.01 }}
                whileHover={{ scale: dateData.availability !== 'full' ? 1.05 : 1 }}
                whileTap={{ scale: dateData.availability !== 'full' ? 0.95 : 1 }}
                onClick={() => handleDateClick(dateData)}
                className={`
                  h-12 border-2 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all duration-200
                  ${getAvailabilityColor(dateData.availability)}
                  ${selectedDate?.date === dateKey ? 'ring-2 ring-accent ring-offset-2' : ''}
                `}
              >
                <span className="text-sm font-medium text-depth">{day}</span>
                {dateData.availability === 'limited' && (
                  <span className="text-xs text-depth/70">{dateData.spotsLeft}</span>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Pricing Display */}
      <AnimatePresence>
        {showPricing && selectedDate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-primary/20 pt-6"
          >
            <div className="bg-depth/10 rounded-lg p-4">
              <h4 className="headline-secondary text-lg text-depth mb-3">
                Selected Date: {new Date(selectedDate.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="technical-text text-accent block mb-1">Base Price</span>
                  <span className="headline-secondary text-2xl text-depth">
                    ${selectedDate.price}
                    <span className="technical-text text-sm text-depth/70 ml-1">/night</span>
                  </span>
                </div>
                
                <div>
                  <span className="technical-text text-accent block mb-1">Availability</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded ${getAvailabilityColor(selectedDate.availability)}`}></div>
                    <span className="body-text capitalize">
                      {selectedDate.availability}
                      {selectedDate.spotsLeft && ` (${selectedDate.spotsLeft} spots left)`}
                    </span>
                  </div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-cinematic w-full mt-4"
              >
                Continue to Package Selection
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}