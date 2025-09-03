'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingActivity {
  id: string;
  type: 'booking' | 'review' | 'inquiry';
  message: string;
  location: string;
  timestamp: string;
  rating?: number;
}

export default function SocialProofTicker() {
  const [currentActivity, setCurrentActivity] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const recentActivities: BookingActivity[] = [
    {
      id: '1',
      type: 'booking',
      message: 'Sarah from Minneapolis just booked a 3-day retreat',
      location: 'Minneapolis, MN',
      timestamp: '2 minutes ago'
    },
    {
      id: '2', 
      type: 'review',
      message: 'Michael left a 5-star review: "Life-changing experience"',
      location: 'Chicago, IL',
      timestamp: '8 minutes ago',
      rating: 5
    },
    {
      id: '3',
      type: 'booking', 
      message: 'Lisa & David booked the Master Suite for October',
      location: 'Madison, WI',
      timestamp: '12 minutes ago'
    },
    {
      id: '4',
      type: 'inquiry',
      message: 'Jennifer is viewing the Pine Forest Room',
      location: 'St. Paul, MN',
      timestamp: '15 minutes ago'
    },
    {
      id: '5',
      type: 'review',
      message: 'Robert shared: "Anna\'s guidance was transformational"',
      location: 'Milwaukee, WI', 
      timestamp: '18 minutes ago',
      rating: 5
    },
    {
      id: '6',
      type: 'booking',
      message: 'The Johnson family reserved a group retreat',
      location: 'Des Moines, IA',
      timestamp: '25 minutes ago'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivity((prev) => (prev + 1) % recentActivities.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [recentActivities.length]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'booking': return '📅';
      case 'review': return '⭐';
      case 'inquiry': return '👁️';
      default: return '🌲';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'booking': return 'border-accent/60 bg-accent/10';
      case 'review': return 'border-highlight/60 bg-highlight/10';
      case 'inquiry': return 'border-secondary/60 bg-secondary/10';
      default: return 'border-primary/60 bg-primary/10';
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-40 max-w-sm"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentActivity}
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.9 }}
          transition={{ duration: 0.5 }}
          className={`
            relative p-4 rounded-lg backdrop-blur-sm shadow-lodge border-2 cursor-pointer
            hover-vintage-lift transition-all duration-300
            ${getActivityColor(recentActivities[currentActivity].type)}
          `}
        >
          {/* Close Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsVisible(false)}
            className="absolute -top-2 -right-2 w-6 h-6 bg-depth text-texture rounded-full flex items-center justify-center text-xs hover-vintage-glow"
          >
            ×
          </motion.button>

          <div className="flex items-start gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-2xl flex-shrink-0 mt-1"
            >
              {getActivityIcon(recentActivities[currentActivity].type)}
            </motion.div>

            <div className="flex-1 min-w-0">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="body-text text-sm text-depth font-medium leading-snug mb-1"
              >
                {recentActivities[currentActivity].message}
              </motion.p>

              <div className="flex items-center justify-between">
                <span className="technical-text text-xs text-depth/70">
                  {recentActivities[currentActivity].location}
                </span>
                <span className="technical-text text-xs text-accent">
                  {recentActivities[currentActivity].timestamp}
                </span>
              </div>

              {/* Rating Stars for Reviews */}
              {recentActivities[currentActivity].rating && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-1 mt-2"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, rotate: -180 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className={`text-xs ${
                        i < (recentActivities[currentActivity].rating || 0) 
                          ? 'text-accent' 
                          : 'text-depth/30'
                      }`}
                    >
                      ⭐
                    </motion.span>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-1 mt-3 justify-center">
            {recentActivities.map((_, index) => (
              <motion.div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === currentActivity ? 'bg-accent' : 'bg-depth/30'
                }`}
                animate={{
                  scale: index === currentActivity ? 1.2 : 1,
                }}
              />
            ))}
          </div>

          {/* Pulsing Border Effect */}
          <motion.div
            className="absolute inset-0 rounded-lg border-2 border-accent/30 pointer-events-none"
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Floating Particles Effect */}
      <div className="absolute -top-4 -left-4 w-2 h-2 bg-accent/60 rounded-full animate-pulse opacity-60" />
      <div className="absolute -bottom-2 -right-6 w-1 h-1 bg-secondary/60 rounded-full animate-pulse opacity-40" />
      <div className="absolute top-1/2 -left-6 w-1.5 h-1.5 bg-highlight/60 rounded-full animate-pulse opacity-50" />
    </motion.div>
  );
}