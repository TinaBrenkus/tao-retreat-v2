'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navigation from './components/Navigation';
import HeroMedia from './components/HeroMedia';
import ClientOnlyWrapper from './components/ClientOnlyWrapper';
import InteractiveLodgeMap from './components/InteractiveLodgeMap';
import SmartBookingCalendar from './components/SmartBookingCalendar';
import SocialProofTicker from './components/SocialProofTicker';
import FAQSection from './components/FAQSection';
import { OrganicIcons } from './components/OrganicIcons';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showAvailability, setShowAvailability] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax transforms
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 1.1]);

  useEffect(() => {
    setIsLoaded(true);
    // Show availability after 3 seconds
    const timer = setTimeout(() => setShowAvailability(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleAudio = () => {
    setAudioPlaying(!audioPlaying);
    // Audio implementation would go here
  };

  return (
    <>
      {/* Skip Links for Screen Readers */}
      <div className="skip-links">
        <a 
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-accent-accessible text-texture px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <a 
          href="#journey"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-32 z-50 bg-accent-accessible text-texture px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Skip to journey
        </a>
        <a 
          href="#wisdom"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-56 z-50 bg-accent-accessible text-texture px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Skip to wisdom
        </a>
        <a 
          href="#rhythm"
          className="sr-only focus:not-sr-only focus:absolute focus:top-16 focus:left-4 z-50 bg-accent-accessible text-texture px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Skip to daily rhythm
        </a>
        <a 
          href="#testimonials"
          className="sr-only focus:not-sr-only focus:absolute focus:top-16 focus:left-32 z-50 bg-accent-accessible text-texture px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Skip to testimonials
        </a>
        <a 
          href="#booking"
          className="sr-only focus:not-sr-only focus:absolute focus:top-16 focus:left-56 z-50 bg-accent-accessible text-texture px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Skip to booking
        </a>
      </div>

      <Navigation />
      <main id="main-content" className="relative" role="main" aria-label="The Tao Life Lodge retreat experience">
      {/* Immersive Hero Section with Video Background */}
      <section 
        className="relative h-screen overflow-hidden" 
        role="banner"
        aria-label="Welcome to The Tao Life Lodge"
        id="home"
      >
        {/* Hero Media Background */}
        <div className="absolute inset-0 z-0">
          <HeroMedia 
            type="image"
            imageSrc="/images/hero/hero-main.jpg"
            altText="The Tao Life Lodge on Teal Lake, Wisconsin"
          />
          <div className="video-overlay" />
          
          {/* Vintage Film Grain */}
          <div className="film-grain-overlay" />
          
          {/* Paper Texture */}
          <div className="paper-texture-overlay" />
        </div>

        {/* Floating Firelight Effect */}
        <div className="absolute inset-0 pointer-events-none z-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lodge-ember/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-lodge-copper/20 rounded-full blur-3xl animate-float animation-delay-2000" />
        </div>

        {/* Hero Content */}
        <motion.div 
          className="relative z-30 h-full flex items-center justify-center"
          style={{ opacity: heroOpacity }}
        >
          <div className="text-center px-6 max-w-6xl mx-auto">

            {/* Main Title with Staggered Animation */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
                className="headline-primary text-6xl md:text-8xl text-lodge-cream mb-6"
              >
                <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="inline-block"
                >
                  The Tao
                </motion.span>{" "}
                <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="inline-block"
                >
                  Life
                </motion.span>{" "}
                <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1.1 }}
                  className="inline-block"
                >
                  Lodge
                </motion.span>
              </motion.h1>
            </div>

            {/* Subtitle with Typewriter Effect */}
            <div className="mb-4">
              <motion.p
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, delay: 1.5 }}
                className="typewriter-hero accent-text text-xl md:text-2xl text-lodge-parchment font-light tracking-wider"
              >
WELLNESS & EDUCATIONAL RETREATS
              </motion.p>
            </div>

            {/* Location Badge with Draw-in Effect */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 2.0 }}
              className="inline-flex items-center gap-2 text-lodge-cream/80 text-sm uppercase tracking-widest mb-12 origin-center"
            >
              <span className="w-12 h-px bg-lodge-brass" />
              <span>Teal Lake • Wisconsin</span>
              <span className="w-12 h-px bg-lodge-brass" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <button 
                className="btn-cinematic group"
                aria-label="Start your retreat booking process"
                role="button"
              >
                <span className="relative z-10">Book Your Retreat</span>
                <svg className="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              
              <button 
                className="px-8 py-4 border-2 border-lodge-cream/30 text-lodge-cream hover:bg-lodge-cream/10 transition-all duration-500 uppercase tracking-wider font-medium backdrop-blur-sm"
                aria-label="Watch video about The Tao Life Lodge experience"
                role="button"
              >
Explore Programs
                <svg className="inline-block ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Vintage Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        >
          <div className="text-lodge-cream/60 text-center vintage-scroll-arrow">
            <p className="text-xs uppercase tracking-widest technical-text">Scroll to Explore</p>
          </div>
        </motion.div>
      </section>

      {/* Floating Availability Indicator - Client Only */}
      <ClientOnlyWrapper>
        {showAvailability && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="availability-float"
          >
            <span className="technical-text font-medium">Available Dates</span>
          </motion.div>
        )}
      </ClientOnlyWrapper>

      {/* Audio Control */}
      <ClientOnlyWrapper>
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3 }}
          onClick={toggleAudio}
          className="audio-control hover-vintage-glow"
          title={audioPlaying ? "Pause ambient sounds" : "Play ambient sounds"}
          aria-label={audioPlaying ? "Pause ambient sounds" : "Play ambient sounds"}
          role="button"
        >
          {audioPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-label="Pause audio">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-label="Play audio">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          )}
        </motion.button>
      </ClientOnlyWrapper>

      {/* Chapter 1: The Journey Begins */}
      <section 
        className="relative py-32 bg-gradient-to-b from-texture to-primary/10 overflow-hidden"
        id="journey"
        aria-labelledby="journey-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            
            <motion.h2
              id="journey-heading"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="headline-primary text-depth mb-8"
            >
              The Journey Begins
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
              className="body-text max-w-3xl mx-auto mb-12"
            >
              Where ancient wisdom meets modern wellness on the shores of Teal Lake.
              Discover what it means to truly rewild your soul in our historic North Woods sanctuary.
            </motion.p>
          </motion.div>

          {/* Arrival Timeline */}
          <div className="relative max-w-4xl mx-auto" role="list" aria-label="Arrival day timeline">
            {/* Vertical Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-px bg-accent/30 h-full" />
            
            {[
              {
                time: "4:00 PM",
                title: "Arrival & Welcome Tea",
                description: "Greeted with herbal tea and warm towels as you settle into lodge tranquility",
                side: "left"
              },
              {
                time: "5:30 PM", 
                title: "Lodge Orientation",
                description: "Discover hidden corners, sacred spaces, and the rhythm of retreat life",
                side: "right"
              },
              {
                time: "7:00 PM",
                title: "Community Dinner",
                description: "Farm-to-table cuisine by candlelight, sharing stories with fellow travelers",
                side: "left"
              },
              {
                time: "8:30 PM",
                title: "Fireside Reflection", 
                description: "Gather around the great hearth for intention setting and gentle contemplation",
                side: "right"
              }
            ].map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: event.side === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex ${event.side === 'left' ? 'justify-start' : 'justify-end'} mb-12`}
                role="listitem"
                aria-label={`${event.time}: ${event.title}`}
              >
                <div className={`w-5/12 ${event.side === 'left' ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-texture/80 backdrop-blur-sm p-6 rounded-lg shadow-lodge hover-vintage-lift">
                    <span className="technical-text text-accent-accessible font-medium block mb-2">
                      {event.time}
                    </span>
                    <h3 className="headline-secondary text-xl text-depth mb-3">
                      {event.title}
                    </h3>
                    <p className="body-text text-sm text-depth/80">
                      {event.description}
                    </p>
                  </div>
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accent border-4 border-texture rounded-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 2: Explore Our Lodge Layout & Pricing */}
      <section 
        className="relative py-32 paper-cream overflow-hidden"
        id="accommodations"
        aria-labelledby="accommodations-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            
            <motion.h2
              id="accommodations-heading"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="headline-primary text-depth mb-8"
            >
              Explore Our Lodge Layout & Pricing
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="body-text max-w-3xl mx-auto text-depth/90"
            >
              Three distinctive buildings nestled on Teal Lake. Choose individual spaces or combine all three for your complete retreat experience. Interactive map below shows the historic layout.
            </motion.p>
          </motion.div>

          {/* Interactive Lodge Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-8">
              <h3 className="headline-secondary text-2xl text-depth mb-4">
                Historic Lodge Layout
              </h3>
              <p className="body-text text-depth/80 max-w-2xl mx-auto">
                Click on buildings to explore each space. Our 1920s lakefront property offers unique venues for groups of all sizes.
              </p>
            </div>
            <InteractiveLodgeMap onRoomSelect={(room) => console.log('Selected room:', room)} />
          </motion.div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Main Event Space */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="vintage-modern-card interactive-card"
              role="article"
              aria-labelledby="main-event-heading"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center shadow-lg">
                  <OrganicIcons.Mountain className="text-primary" size={32} />
                </div>
                <h3 id="main-event-heading" className="headline-secondary text-xl text-depth mb-4">
                  Main Event Space
                </h3>
                <p className="body-text text-depth/80 mb-4">
                  Spacious studio and comfortable lounge perfect for large gatherings, workshops, yoga, meditation, dance, and movement-based activities. The heart of transformation unfolds here.
                </p>
                <div className="border-t border-primary/20 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="technical-text text-sm text-depth/70">Capacity:</span>
                    <span className="body-text font-medium text-depth">30-40 people</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="technical-text text-sm text-depth/70">Daily Rate:</span>
                    <span className="body-text font-bold text-primary text-lg">$450/day</span>
                  </div>
                  <div className="text-xs text-depth/60">
                    Includes: Sound system, yoga mats, meditation cushions
                  </div>
                </div>
              </div>
            </motion.div>

            {/* The Lodge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="vintage-modern-card interactive-card"
              role="article"
              aria-labelledby="lodge-heading"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center shadow-lg">
                  <OrganicIcons.Cabin className="text-secondary" size={32} />
                </div>
                <h3 id="lodge-heading" className="headline-secondary text-xl text-depth mb-4">
                  The Lodge
                </h3>
                <p className="body-text text-depth/80 mb-4">
                  Larger lodge with enhanced amenities, perfect for bigger groups or providing private spaces. Comfortable accommodation with all the comforts of home in the north woods.
                </p>
                <div className="border-t border-secondary/20 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="technical-text text-sm text-depth/70">Capacity:</span>
                    <span className="body-text font-medium text-depth">12-16 guests</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="technical-text text-sm text-depth/70">Daily Rate:</span>
                    <span className="body-text font-bold text-secondary text-lg">$325/day</span>
                  </div>
                  <div className="text-xs text-depth/60">
                    Includes: Full kitchen, private bedrooms, lake access
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Big Pine Lodge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="vintage-modern-card interactive-card"
              role="article"
              aria-labelledby="big-pine-heading"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center shadow-lg">
                  <OrganicIcons.Tree className="text-accent" size={32} />
                </div>
                <h3 id="big-pine-heading" className="headline-secondary text-xl text-depth mb-4">
                  Big Pine Lodge
                </h3>
                <p className="body-text text-depth/80 mb-4">
                  Intimate and cozy atmosphere near the Big Pine, complete with amenities designed to enhance your group's comfort and connection to nature's sanctuary.
                </p>
                <div className="border-t border-accent/20 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="technical-text text-sm text-depth/70">Capacity:</span>
                    <span className="body-text font-medium text-depth">6-8 guests</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="technical-text text-sm text-depth/70">Daily Rate:</span>
                    <span className="body-text font-bold text-accent text-lg">$225/day</span>
                  </div>
                  <div className="text-xs text-depth/60">
                    Includes: Kitchenette, fireplace, private patio
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-depth/5 rounded-lg p-8 mb-8 border border-depth/20">
              <h3 className="headline-secondary text-2xl text-depth mb-4">
                Complete Lodge Package
              </h3>
              <p className="body-text text-depth/90 mb-6">
                Rent all three buildings for your ultimate retreat experience
              </p>
              <div className="flex justify-center items-center gap-4 mb-6">
                <span className="body-text text-depth/70 line-through">$1000/day</span>
                <span className="headline-secondary text-3xl text-primary font-bold">$850/day</span>
                <span className="vintage-badge bg-accent/20 text-accent px-3 py-1 text-sm">Save $150</span>
              </div>
              <p className="technical-text text-depth/60 text-sm mb-6">
                Includes: All three buildings, pontoon access, sauna, full amenities for 50+ guests
              </p>
            </div>
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-cinematic group" aria-label="Reserve your lodge dates">
                <span className="relative z-10">Reserve Complete Package</span>
                <svg className="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="btn-outline group" aria-label="Book individual spaces">
                <span className="relative z-10">Book Individual Spaces</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Chapter 3: Your Daily Rhythm */}
      <section 
        className="relative py-32 bg-gradient-to-b from-depth/10 to-texture overflow-hidden"
        id="rhythm"
        aria-labelledby="rhythm-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            
            <motion.h2
              id="rhythm-heading"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="headline-primary text-depth mb-8"
            >
              Your Daily Rhythm
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="body-text max-w-3xl mx-auto text-depth/90"
            >
              Each day unfolds with intentional purpose, balancing restoration with gentle challenge, 
              solitude with community, ancient practice with modern insight.
            </motion.p>
          </motion.div>

          {/* Daily Schedule Visualization */}
          <div className="relative max-w-6xl mx-auto">
            {/* Sun Arc Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg viewBox="0 0 600 300" className="w-full h-64 opacity-20">
                <motion.path
                  d="M50,250 Q300,50 550,250"
                  fill="none"
                  stroke="rgba(212, 175, 55, 0.6)"
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 3, delay: 0.5 }}
                  viewport={{ once: true }}
                />
                {/* Sun */}
                <motion.circle
                  cx="300" cy="80" r="20"
                  fill="rgba(212, 175, 55, 0.8)"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  viewport={{ once: true }}
                />
              </svg>
            </div>

            {/* Schedule Items */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10" role="list" aria-label="Daily schedule of activities">
              {[
                { time: "6:30 AM", activity: "Dawn Meditation", icon: "heart", color: "primary" },
                { time: "8:00 AM", activity: "Mindful Breakfast", icon: "fire", color: "secondary" },
                { time: "10:00 AM", activity: "Nature Immersion", icon: "tree", color: "accent" },
                { time: "1:00 PM", activity: "Nourishing Lunch", icon: "leaf", color: "primary" },
                { time: "3:30 PM", activity: "Wisdom Circle", icon: "wave", color: "secondary" },
                { time: "7:00 PM", activity: "Evening Reflection", icon: "lake", color: "accent" }
              ].map((item, index) => {
                const IconComponent = {
                  heart: OrganicIcons.Heart,
                  fire: OrganicIcons.Fire,
                  tree: OrganicIcons.Tree,
                  leaf: OrganicIcons.Leaf,
                  wave: OrganicIcons.Wave,
                  lake: OrganicIcons.Lake
                }[item.icon] || OrganicIcons.Heart;
                
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="text-center hover-vintage-lift interactive-card cursor-pointer"
                  role="listitem"
                  tabIndex={0}
                  aria-label={`${item.time}: ${item.activity}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      // Schedule item interaction
                      console.log('Schedule item activated:', item.activity);
                    }
                  }}
                >
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg
                    ${item.color === 'primary' ? 'bg-primary/10' : 
                      item.color === 'secondary' ? 'bg-secondary/10' :
                      'bg-accent/10'}`}
                    role="img"
                    aria-label={`${item.activity} at ${item.time}`}
                  >
                    <IconComponent 
                      className={`${
                        item.color === 'primary' ? 'text-primary' :
                        item.color === 'secondary' ? 'text-secondary' :
                        'text-accent'
                      }`}
                      size={32}
                    />
                  </div>
                  <span className="technical-text text-accent-accessible text-sm font-medium block mb-1">
                    {item.time}
                  </span>
                  <h3 className="headline-secondary text-sm text-depth font-medium">
                    {item.activity}
                  </h3>
                </motion.div>
                );
              })}
            </div>

            {/* Flow Descriptions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5 }}
              viewport={{ once: true }}
              className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  title: "Morning Awakening",
                  description: "Begin with gentle movement and meditation as the forest awakens around you.",
                  gradient: "from-primary/20 to-primary/5"
                },
                {
                  title: "Midday Integration",
                  description: "Explore nature trails and engage in meaningful conversations with fellow seekers.",
                  gradient: "from-secondary/20 to-secondary/5"
                },
                {
                  title: "Evening Reflection",
                  description: "Gather insights by firelight, journaling your discoveries and setting intentions.",
                  gradient: "from-accent/20 to-accent/5"
                }
              ].map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 2 + index * 0.2 }}
                  viewport={{ once: true }}
                  className={`bg-gradient-to-br ${phase.gradient} p-6 rounded-lg backdrop-blur-sm border border-accent/20`}
                >
                  <h3 className="headline-secondary text-lg text-depth mb-3">
                    {phase.title}
                  </h3>
                  <p className="body-text text-sm text-depth/80">
                    {phase.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chapter 4: The Transformation - Testimonials */}
      <section 
        className="relative py-32 paper-antique overflow-hidden"
        id="testimonials"
        aria-labelledby="testimonials-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            
            <motion.h2
              id="testimonials-heading"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="headline-primary text-depth mb-8"
            >
              The Transformation
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="body-text max-w-3xl mx-auto text-depth/90"
            >
              Witness the profound changes that unfold when ancient wisdom meets personalized guidance. 
              These are the stories of renewal, discovery, and lasting transformation.
            </motion.p>
          </motion.div>

          {/* Polaroid-Style Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list" aria-label="Guest testimonials">
            {[
              {
                name: "Sarah Chen",
                location: "Chicago, IL", 
                testimonial: "After months of burnout, I was skeptical anything could help quickly. The Tao Life Lodge proved me wrong - I felt like myself again in just one week.",
                transformation: "Complete Restoration Week",
                rating: 5,
                rotation: "rotate-2"
              },
              {
                name: "Michael Rodriguez",
                location: "Minneapolis, MN",
                testimonial: "Three days at the lodge gave me more clarity and energy than months of trying to fix my stress on my own. The lakeside setting was incredibly healing.",
                transformation: "Burnout Breakthrough Weekend", 
                rating: 5,
                rotation: "-rotate-1"
              },
              {
                name: "Emma Thompson",
                location: "Milwaukee, WI",
                testimonial: "The 14-day program didn't just treat my symptoms - it gave me a completely new relationship with stress. The educational approach was exactly what I needed.",
                transformation: "Life Transformation Immersion",
                rating: 5,
                rotation: "rotate-3"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: testimonial.rotation.includes('-') ? -2 : 2 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`polaroid-photo hover:rotate-0 interactive-card transition-transform duration-500 ${testimonial.rotation}`}
                role="listitem"
                aria-label={`Testimonial from ${testimonial.name}, ${testimonial.location}`}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Testimonial interaction - could expand or show more details
                    console.log('Testimonial activated:', testimonial.name);
                  }
                }}
              >
                <div className="bg-primary/20 h-48 mb-4 rounded flex items-center justify-center text-6xl" role="img" aria-label={`Profile photo placeholder for ${testimonial.name}`}>
                  👤
                </div>
                
                <div className="text-center">
                  <h3 className="headline-secondary text-lg text-depth mb-2">
                    {testimonial.name}
                  </h3>
                  <p className="technical-text text-accent-accessible text-sm mb-3">
                    {testimonial.location}
                  </p>
                  
                  {/* Transformation Badge */}
                  <div className="bg-accent/20 rounded-full px-3 py-1 mb-4 inline-block">
                    <span className="technical-text text-xs text-depth font-medium">
                      {testimonial.transformation}
                    </span>
                  </div>
                  
                  <blockquote className="body-text text-sm text-depth/90 italic leading-relaxed mb-4">
                    "{testimonial.testimonial}"
                  </blockquote>
                  
                  {/* Rating Stars */}
                  <div className="flex items-center justify-center gap-1">
                    <div role="img" aria-label="5 out of 5 stars rating">
                    {Array.from({ length: 5 }, (_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, rotate: -180 }}
                        whileInView={{ opacity: 1, rotate: 0 }}
                        transition={{ delay: 0.8 + index * 0.2 + i * 0.1 }}
                        viewport={{ once: true }}
                        className="text-accent-accessible text-sm"
                        aria-hidden="true"
                      >
                        ⭐
                      </motion.span>
                    ))}
                  </div>
                  </div>
                </div>
                
                {/* Vintage Photo Corner Effect */}
                <div className="absolute top-2 right-2 w-4 h-4 bg-depth/20 rounded-full opacity-60" />
                <div className="absolute bottom-2 left-2 w-3 h-3 bg-depth/10 rounded-full opacity-40" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 5: Reserve Your Sanctuary - Smart Booking */}
      <section 
        className="relative py-32 bg-gradient-to-b from-primary/10 to-secondary/20 overflow-hidden"
        id="booking"
        aria-labelledby="booking-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            
            <motion.h2
              id="booking-heading"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="headline-primary text-depth mb-8"
            >
              Reserve Your Sanctuary
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="body-text max-w-3xl mx-auto text-depth/90 mb-12"
            >
              Your transformation awaits. Choose your dates and begin the journey 
              that thousands have taken before you—the path from where you are 
              to who you're meant to become.
            </motion.p>
          </motion.div>

          {/* Smart Booking Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <SmartBookingCalendar onDateSelect={(date) => console.log('Date selected:', date)} />
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Contact Footer with Blueprint Animation */}
      <footer 
        className="bg-depth text-texture py-16 overflow-hidden"
        role="contentinfo"
        aria-label="Contact information and site footer"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="headline-secondary text-3xl text-texture mb-4 hover-ink-underline focus-ring-dark cursor-pointer inline-block rounded px-2 py-1"
            tabIndex={0}
            role="button"
            aria-label="Begin your retreat journey - scroll to booking section"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const bookingSection = document.querySelector('#booking');
                if (bookingSection) {
                  bookingSection.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            onClick={() => {
              const bookingSection = document.querySelector('#booking');
              if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Begin Your Journey
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="body-text text-texture mb-8"
          >
            12433 N Ross Rd, Hayward, WI 54843
          </motion.p>
          
          <motion.a 
            href="mailto:anna@thetaolife.com" 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-accent-accessible hover-vintage-glow hover-ink-underline focus-ring-dark text-lg inline-block cursor-pointer rounded px-2 py-1"
            aria-label="Email Anna at The Tao Life Lodge"
          >
            anna@thetaolife.com
          </motion.a>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 technical-text text-texture"
          >
            © 2025 The Tao Life Lodge • Minneapolis + Wisconsin
          </motion.p>
        </div>
      </footer>
      {/* Social Proof Ticker */}
      <SocialProofTicker />
    </main>
    </>
  );
}
