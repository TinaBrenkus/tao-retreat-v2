'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Building {
  id: string;
  name: string;
  description: string;
  capacity: string;
  amenities: string[];
  price: string;
  color: string;
}

interface MapProps {
  onRoomSelect?: (building: Building) => void;
}

const buildings: Building[] = [
  {
    id: 'main-event-space',
    name: 'Main Event Space',
    description: 'Spacious studio and comfortable lounge perfect for large gatherings, workshops, yoga, meditation, dance, and movement-based activities.',
    capacity: '30-40 people',
    amenities: ['Sound System', 'Yoga Mats', 'Meditation Cushions', 'Open Studio Space', 'Lounge Area'],
    price: '$450/day',
    color: '#9CAF88'
  },
  {
    id: 'the-lodge',
    name: 'The Lodge',
    description: 'Larger lodge with enhanced amenities, perfect for bigger groups or providing private spaces. Comfortable accommodation with all the comforts of home.',
    capacity: '12-16 guests',
    amenities: ['Full Kitchen', 'Private Bedrooms', 'Lake Access', 'Living Room', 'Dining Area'],
    price: '$325/day',
    color: '#8B7355'
  },
  {
    id: 'big-pine-lodge',
    name: 'Big Pine Lodge',
    description: 'Intimate and cozy atmosphere near the Big Pine, complete with amenities designed to enhance your group\'s comfort and connection to nature.',
    capacity: '6-8 guests',
    amenities: ['Kitchenette', 'Fireplace', 'Private Patio', 'Forest Views', 'Cozy Bedrooms'],
    price: '$225/day',
    color: '#D4AF37'
  }
];

export default function InteractiveLodgeMap({ onRoomSelect }: MapProps) {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null);

  const handleBuildingClick = (building: Building) => {
    setSelectedBuilding(building);
    onRoomSelect?.(building);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto bg-texture/50 rounded-lg p-8 backdrop-blur-sm border border-primary/20">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="headline-secondary text-center mb-8 text-depth"
      >
        Three Distinctive Lodge Buildings on Teal Lake
      </motion.h2>

      {/* SVG Lodge Site Map */}
      <div className="relative bg-paper-texture rounded-lg p-4 mb-6">
        <svg
          viewBox="0 0 800 600"
          className="w-full h-auto max-h-96 drop-shadow-lg"
          style={{ filter: 'sepia(20%) saturate(80%)' }}
        >
          {/* Lake Background */}
          <ellipse 
            cx="400" cy="100" rx="350" ry="80" 
            fill="#5C8DAD" 
            opacity="0.3"
          />
          <text x="400" y="100" textAnchor="middle" className="fill-depth/60 font-serif text-sm">
            Teal Lake
          </text>
          
          {/* Main Event Space Building */}
          <motion.g
            whileHover={{ scale: 1.05 }}
            style={{ transformOrigin: '200px 300px' }}
          >
            <rect
              x="100" y="220" width="200" height="160"
              fill={hoveredBuilding === 'main-event-space' ? "#B8CBA8" : buildings[0].color}
              stroke="#6B5A44"
              strokeWidth="3"
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHoveredBuilding('main-event-space')}
              onMouseLeave={() => setHoveredBuilding(null)}
              onClick={() => handleBuildingClick(buildings[0])}
            />
            <rect x="110" y="230" width="80" height="60" fill="#F5F1E8" opacity="0.5"/>
            <rect x="200" y="230" width="80" height="60" fill="#F5F1E8" opacity="0.5"/>
            <polygon points="100,220 200,180 300,220" fill="#8B4513" stroke="#6B5A44" strokeWidth="2"/>
            <text x="200" y="310" textAnchor="middle" className="fill-depth font-serif text-sm font-bold">
              Main Event Space
            </text>
            <text x="200" y="330" textAnchor="middle" className="fill-depth/70 font-serif text-xs">
              Studio & Lounge
            </text>
          </motion.g>

          {/* The Lodge Building */}
          <motion.g
            whileHover={{ scale: 1.05 }}
            style={{ transformOrigin: '400px 350px' }}
          >
            <rect
              x="340" y="280" width="120" height="140"
              fill={hoveredBuilding === 'the-lodge' ? "#A68B6F" : buildings[1].color}
              stroke="#6B5A44"
              strokeWidth="3"
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHoveredBuilding('the-lodge')}
              onMouseLeave={() => setHoveredBuilding(null)}
              onClick={() => handleBuildingClick(buildings[1])}
            />
            <rect x="350" y="290" width="40" height="40" fill="#F5F1E8" opacity="0.5"/>
            <rect x="410" y="290" width="40" height="40" fill="#F5F1E8" opacity="0.5"/>
            <rect x="350" y="340" width="40" height="40" fill="#F5F1E8" opacity="0.5"/>
            <rect x="410" y="340" width="40" height="40" fill="#F5F1E8" opacity="0.5"/>
            <polygon points="340,280 400,250 460,280" fill="#8B4513" stroke="#6B5A44" strokeWidth="2"/>
            <text x="400" y="370" textAnchor="middle" className="fill-depth font-serif text-sm font-bold">
              The Lodge
            </text>
            <text x="400" y="390" textAnchor="middle" className="fill-depth/70 font-serif text-xs">
              Main Accommodation
            </text>
          </motion.g>

          {/* Big Pine Lodge Building */}
          <motion.g
            whileHover={{ scale: 1.05 }}
            style={{ transformOrigin: '580px 330px' }}
          >
            <rect
              x="520" y="270" width="120" height="120"
              fill={hoveredBuilding === 'big-pine-lodge' ? "#E5C967" : buildings[2].color}
              stroke="#6B5A44"
              strokeWidth="3"
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHoveredBuilding('big-pine-lodge')}
              onMouseLeave={() => setHoveredBuilding(null)}
              onClick={() => handleBuildingClick(buildings[2])}
            />
            <rect x="530" y="280" width="45" height="35" fill="#F5F1E8" opacity="0.5"/>
            <rect x="585" y="280" width="45" height="35" fill="#F5F1E8" opacity="0.5"/>
            <polygon points="520,270 580,240 640,270" fill="#8B4513" stroke="#6B5A44" strokeWidth="2"/>
            <text x="580" y="350" textAnchor="middle" className="fill-depth font-serif text-sm font-bold">
              Big Pine Lodge
            </text>
            <text x="580" y="370" textAnchor="middle" className="fill-depth/70 font-serif text-xs">
              Cozy Retreat
            </text>
          </motion.g>

          {/* Pine Trees */}
          <g className="opacity-60">
            <polygon points="550,450 560,420 570,450" fill="#2F4F2F"/>
            <rect x="558" y="450" width="4" height="15" fill="#8B4513"/>
            
            <polygon points="600,460 610,430 620,460" fill="#2F4F2F"/>
            <rect x="608" y="460" width="4" height="15" fill="#8B4513"/>
            
            <polygon points="150,450 160,420 170,450" fill="#2F4F2F"/>
            <rect x="158" y="450" width="4" height="15" fill="#8B4513"/>
          </g>

          {/* Walking Paths */}
          <path d="M200,380 Q250,400 340,400" stroke="#8B7355" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.5"/>
          <path d="M460,400 Q490,400 520,390" stroke="#8B7355" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.5"/>

          {/* Vintage Compass Rose */}
          <g transform="translate(50, 50)">
            <circle cx="0" cy="0" r="25" fill="none" stroke="#D4AF37" strokeWidth="1.5"/>
            <path d="M0,-20 L5,-5 L0,0 L-5,-5 Z" fill="#FF6B35"/>
            <text x="0" y="-35" textAnchor="middle" className="fill-accent font-serif text-xs">N</text>
          </g>
        </svg>
      </div>

      {/* Building Information Panel */}
      <AnimatePresence mode="wait">
        {selectedBuilding && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-depth text-texture p-6 rounded-lg shadow-lodge hover-vintage-lift"
          >
            <h3 className="headline-secondary text-2xl mb-3">{selectedBuilding.name}</h3>
            <p className="body-text mb-4">{selectedBuilding.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <span className="technical-text text-accent">Capacity:</span>
                <p className="font-medium">{selectedBuilding.capacity}</p>
              </div>
              <div>
                <span className="technical-text text-accent">Rate:</span>
                <p className="font-medium">{selectedBuilding.price}</p>
              </div>
              <div>
                <span className="technical-text text-accent">Amenities:</span>
                <ul className="text-sm mt-1">
                  {selectedBuilding.amenities.map((amenity, index) => (
                    <li key={index} className="text-texture/80">• {amenity}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedBuilding(null)}
                className="px-4 py-2 border border-accent/50 text-accent hover-ink-underline transition-all duration-300"
              >
                Close
              </button>
              <button className="btn-cinematic">
                Reserve This Space
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Building Hover Info */}
      {hoveredBuilding && !selectedBuilding && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-4 right-4 bg-accent/90 text-depth px-3 py-2 rounded shadow-lg backdrop-blur-sm"
        >
          <span className="technical-text font-medium">
            {buildings.find(b => b.id === hoveredBuilding)?.name}
          </span>
        </motion.div>
      )}
    </div>
  );
}