'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GuestInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  groupSize: number;
  specialRequests?: string;
}

interface BookingData {
  startDate: string;
  endDate: string;
  buildings: string[];
  totalPrice: number;
  guestInfo?: GuestInfo;
}

const buildingPrices = {
  'main-event': { name: 'Main Event Space', price: 450, capacity: 40 },
  'the-lodge': { name: 'The Lodge', price: 325, capacity: 16 },
  'big-pine': { name: 'Big Pine Lodge', price: 225, capacity: 8 }
};

export default function BookingSystem() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    startDate: '',
    endDate: '',
    buildings: [],
    totalPrice: 0
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const calculateNights = () => {
    if (!bookingData.startDate || !bookingData.endDate) return 0;
    const start = new Date(bookingData.startDate);
    const end = new Date(bookingData.endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const buildingTotal = bookingData.buildings.reduce((sum, building) => {
      return sum + (buildingPrices[building as keyof typeof buildingPrices]?.price || 0);
    }, 0);
    
    // Package discount for all three buildings
    const discount = bookingData.buildings.length === 3 ? 150 : 0;
    return (buildingTotal - discount) * nights;
  };

  const handleBuildingToggle = (buildingId: string) => {
    setBookingData(prev => ({
      ...prev,
      buildings: prev.buildings.includes(buildingId)
        ? prev.buildings.filter(b => b !== buildingId)
        : [...prev.buildings, buildingId]
    }));
  };

  const handleGuestSubmit = (guestInfo: GuestInfo) => {
    setBookingData(prev => ({
      ...prev,
      guestInfo,
      totalPrice: calculateTotal()
    }));
    setStep(4);
  };

  const processBooking = () => {
    // Here we would integrate with payment and calendar APIs
    console.log('Processing booking:', bookingData);
    setShowConfirmation(true);
    
    // Simulate email sending
    setTimeout(() => {
      console.log('Confirmation email sent to:', bookingData.guestInfo?.email);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((stepNum) => (
          <div key={stepNum} className="flex items-center">
            <motion.div
              animate={{
                backgroundColor: step >= stepNum ? '#D4AF37' : '#8B7355',
                scale: step === stepNum ? 1.1 : 1
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
            >
              {stepNum}
            </motion.div>
            {stepNum < 4 && (
              <div className={`w-full h-1 ${step > stepNum ? 'bg-accent' : 'bg-depth/20'} mx-2`} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Select Dates */}
        {step === 1 && (
          <motion.div
            key="dates"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="headline-secondary text-3xl text-depth mb-6">Select Your Dates</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="technical-text text-depth/80 block mb-2">Check-in Date</label>
                <input
                  type="date"
                  value={bookingData.startDate}
                  onChange={(e) => setBookingData({...bookingData, startDate: e.target.value})}
                  className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div>
                <label className="technical-text text-depth/80 block mb-2">Check-out Date</label>
                <input
                  type="date"
                  value={bookingData.endDate}
                  onChange={(e) => setBookingData({...bookingData, endDate: e.target.value})}
                  className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  min={bookingData.startDate || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            {bookingData.startDate && bookingData.endDate && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-primary/10 p-4 rounded-lg"
              >
                <p className="body-text text-depth">
                  <span className="font-bold">{calculateNights()} nights</span> selected
                </p>
              </motion.div>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={!bookingData.startDate || !bookingData.endDate}
              className="btn-cinematic w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Lodge Selection
            </button>
          </motion.div>
        )}

        {/* Step 2: Select Buildings */}
        {step === 2 && (
          <motion.div
            key="buildings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="headline-secondary text-3xl text-depth mb-6">Choose Your Lodges</h2>
            
            <div className="space-y-4">
              {Object.entries(buildingPrices).map(([id, building]) => (
                <motion.div
                  key={id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleBuildingToggle(id)}
                  className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                    bookingData.buildings.includes(id)
                      ? 'border-accent bg-accent/10'
                      : 'border-depth/20 bg-texture/30'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="headline-secondary text-xl text-depth mb-2">{building.name}</h3>
                      <p className="body-text text-depth/70">Capacity: {building.capacity} guests</p>
                    </div>
                    <div className="text-right">
                      <p className="headline-secondary text-2xl text-primary">${building.price}</p>
                      <p className="technical-text text-depth/60">per night</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {bookingData.buildings.length === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-accent/20 p-4 rounded-lg border border-accent"
              >
                <p className="body-text text-depth font-bold">
                  Complete Package Discount Applied! Save $150/night
                </p>
              </motion.div>
            )}

            <div className="bg-depth/10 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <span className="technical-text text-depth/80">Estimated Total:</span>
                <span className="headline-secondary text-3xl text-primary">
                  ${calculateTotal()}
                </span>
              </div>
              <p className="technical-text text-depth/60 text-sm">
                for {calculateNights()} nights
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="btn-outline"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={bookingData.buildings.length === 0}
                className="btn-cinematic disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Guest Information
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Guest Information */}
        {step === 3 && (
          <motion.div
            key="guest"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="headline-secondary text-3xl text-depth mb-6">Guest Information</h2>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleGuestSubmit({
                firstName: formData.get('firstName') as string,
                lastName: formData.get('lastName') as string,
                email: formData.get('email') as string,
                phone: formData.get('phone') as string,
                groupSize: parseInt(formData.get('groupSize') as string),
                specialRequests: formData.get('specialRequests') as string
              });
            }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="technical-text text-depth/80 block mb-2">First Name</label>
                  <input
                    name="firstName"
                    type="text"
                    required
                    className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="technical-text text-depth/80 block mb-2">Last Name</label>
                  <input
                    name="lastName"
                    type="text"
                    required
                    className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="technical-text text-depth/80 block mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="technical-text text-depth/80 block mb-2">Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="technical-text text-depth/80 block mb-2">Group Size</label>
                  <input
                    name="groupSize"
                    type="number"
                    min="1"
                    max="64"
                    required
                    className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="technical-text text-depth/80 block mb-2">Special Requests (Optional)</label>
                  <textarea
                    name="specialRequests"
                    rows={3}
                    className="w-full p-3 rounded-lg border border-primary/30 bg-texture/50 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-outline"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="btn-cinematic"
                >
                  Review Booking
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Step 4: Review & Confirm */}
        {step === 4 && !showConfirmation && (
          <motion.div
            key="review"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="headline-secondary text-3xl text-depth mb-6">Review Your Booking</h2>
            
            <div className="bg-texture/30 p-6 rounded-lg space-y-4">
              <div className="border-b border-depth/20 pb-4">
                <h3 className="headline-secondary text-xl text-depth mb-3">Stay Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <span className="technical-text text-depth/60">Check-in:</span>
                    <p className="body-text text-depth">
                      {new Date(bookingData.startDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="technical-text text-depth/60">Check-out:</span>
                    <p className="body-text text-depth">
                      {new Date(bookingData.endDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-b border-depth/20 pb-4">
                <h3 className="headline-secondary text-xl text-depth mb-3">Selected Lodges</h3>
                {bookingData.buildings.map(id => (
                  <div key={id} className="flex justify-between mb-2">
                    <span className="body-text text-depth">
                      {buildingPrices[id as keyof typeof buildingPrices].name}
                    </span>
                    <span className="body-text text-depth">
                      ${buildingPrices[id as keyof typeof buildingPrices].price}/night
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-b border-depth/20 pb-4">
                <h3 className="headline-secondary text-xl text-depth mb-3">Guest Information</h3>
                <p className="body-text text-depth">
                  {bookingData.guestInfo?.firstName} {bookingData.guestInfo?.lastName}
                </p>
                <p className="body-text text-depth/70">
                  {bookingData.guestInfo?.email}
                </p>
                <p className="body-text text-depth/70">
                  {bookingData.guestInfo?.phone}
                </p>
                <p className="body-text text-depth/70">
                  Group size: {bookingData.guestInfo?.groupSize} guests
                </p>
              </div>

              <div className="bg-primary/10 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="headline-secondary text-xl text-depth">Total Amount:</span>
                  <span className="headline-secondary text-3xl text-primary">
                    ${calculateTotal()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(3)}
                className="btn-outline"
              >
                Back
              </button>
              <button
                onClick={processBooking}
                className="btn-cinematic"
              >
                Confirm & Pay
              </button>
            </div>
          </motion.div>
        )}

        {/* Confirmation */}
        {showConfirmation && (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 mx-auto bg-secondary rounded-full flex items-center justify-center"
            >
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </motion.div>

            <h2 className="headline-secondary text-3xl text-depth">Booking Confirmed!</h2>
            
            <p className="body-text text-depth/80 max-w-2xl mx-auto">
              Thank you for choosing The Tao Life Lodge. A confirmation email has been sent to {bookingData.guestInfo?.email} with all your booking details.
            </p>

            <div className="bg-texture/30 p-6 rounded-lg max-w-md mx-auto">
              <p className="technical-text text-depth/60 mb-2">Booking Reference:</p>
              <p className="headline-secondary text-xl text-primary">
                TLL-{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </p>
            </div>

            <div className="space-y-3">
              <p className="body-text text-depth/70">Next steps:</p>
              <ul className="text-left max-w-md mx-auto space-y-2">
                <li className="body-text text-depth/70">• Check your email for confirmation</li>
                <li className="body-text text-depth/70">• Pre-arrival information will be sent 1 week before</li>
                <li className="body-text text-depth/70">• Contact us anytime at info@taolifelodge.com</li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}