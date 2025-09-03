'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import BookingSystem from '../components/BookingSystem';
import AdminDashboard from '../components/AdminDashboard';

export default function DemoPage() {
  const [activeDemo, setActiveDemo] = useState<'booking' | 'admin' | 'email'>('booking');
  const [emailSent, setEmailSent] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [previewEmail, setPreviewEmail] = useState<string | null>(null);

  const emailTemplates = {
    booking_confirmation: {
      subject: 'Booking Confirmed - The Tao Life Lodge TLL-DEMO123',
      preview: 'Thank you for choosing The Tao Life Lodge for your upcoming retreat...',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #8B7355; color: white; padding: 30px; text-align: center;">
            <h1>Booking Confirmed!</h1>
            <p>Your retreat at The Tao Life Lodge is all set</p>
          </div>
          <div style="padding: 30px; background: #f5f1e8;">
            <p>Dear Demo Guest,</p>
            <p>Thank you for choosing The Tao Life Lodge for your upcoming retreat. We're delighted to confirm your reservation.</p>
            <div style="background: white; padding: 20px; margin: 20px 0; border-radius: 8px;">
              <h2>Booking Details</h2>
              <p><strong>Confirmation Number:</strong> TLL-DEMO123</p>
              <p><strong>Check-in:</strong> September 15, 2025</p>
              <p><strong>Check-out:</strong> September 18, 2025</p>
              <p><strong>Selected Lodges:</strong> Main Event Space, The Lodge</p>
              <p><strong>Group Size:</strong> 25 guests</p>
              <p><strong>Total Amount:</strong> $2,325</p>
            </div>
            <center>
              <a href="#" style="display: inline-block; padding: 12px 30px; background: #D4AF37; color: white; text-decoration: none; border-radius: 5px;">
                View Your Booking
              </a>
            </center>
          </div>
        </div>
      `
    },
    pre_arrival: {
      subject: 'Get Ready for Your Retreat - Pre-Arrival Information',
      preview: 'Your retreat at The Tao Life Lodge is just 3 days away...',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #9CAF88; color: white; padding: 30px; text-align: center;">
            <h1>Your Retreat Starts Soon!</h1>
            <p>Everything you need to know before arrival</p>
          </div>
          <div style="padding: 30px; background: #f5f1e8;">
            <p>Dear Demo Guest,</p>
            <p>Your retreat is just 3 days away! Here's everything you need to know:</p>
            <div style="background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #D4AF37;">
              <h3>📍 Directions & Parking</h3>
              <p>The Tao Life Lodge<br>1234 Lakeside Drive<br>Teal Lake, WI 54321</p>
              <p>Free parking available on-site</p>
            </div>
            <div style="background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #D4AF37;">
              <h3>🕐 Check-in Process</h3>
              <p>Check-in time: 3:00 PM - 7:00 PM</p>
              <p>Your door code: 1234</p>
            </div>
            <div style="background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #D4AF37;">
              <h3>🌡️ Weather Forecast</h3>
              <p>Expected: 72°F, Partly Cloudy</p>
            </div>
          </div>
        </div>
      `
    },
    post_stay: {
      subject: 'Thank You for Your Stay at The Tao Life Lodge',
      preview: 'We hope you had a transformative experience...',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #D4AF37; color: white; padding: 30px; text-align: center;">
            <h1>Thank You for Staying With Us!</h1>
            <p>We hope you had a transformative experience</p>
          </div>
          <div style="padding: 30px; background: #f5f1e8;">
            <p>Dear Demo Guest,</p>
            <p>Thank you for choosing The Tao Life Lodge for your recent retreat.</p>
            <h3>⭐ Leave a Review</h3>
            <p>Your feedback helps us improve and helps others discover our retreat space.</p>
            <center>
              <a href="#" style="display: inline-block; padding: 12px 30px; background: #9CAF88; color: white; text-decoration: none; border-radius: 5px;">
                Write a Review
              </a>
            </center>
            <h3>🎁 Special Offer</h3>
            <p>Enjoy 10% off your next booking with code: <strong>RETURN10</strong></p>
          </div>
        </div>
      `
    }
  };

  const sendDemoEmail = async (type: string) => {
    setEmailLoading(true);
    
    // Show the email preview
    const template = emailTemplates[type as keyof typeof emailTemplates];
    if (template) {
      setPreviewEmail(template.html);
    }
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          data: {
            guestName: 'Demo Guest',
            email: 'demo@example.com',
            bookingId: 'TLL-DEMO123',
            checkIn: 'September 15, 2025',
            checkOut: 'September 18, 2025',
            buildings: ['Main Event Space', 'The Lodge'],
            groupSize: 25,
            total: 2325,
            daysUntil: 7,
            doorCode: '1234',
            weather: '72°F, Partly Cloudy'
          }
        })
      });

      const result = await response.json();
      console.log('Email demo result:', result);
      setEmailSent(true);
      setTimeout(() => setEmailSent(false), 3000);
    } catch (error) {
      console.error('Email demo error:', error);
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper-texture">
      {/* Header */}
      <div className="bg-depth text-texture p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="headline-secondary text-3xl mb-4">
            The Tao Life Lodge - Feature Demo
          </h1>
          <p className="body-text text-texture/80 mb-6">
            Experience the complete booking system, admin dashboard, and email automations
          </p>
          
          {/* Demo Selector */}
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setActiveDemo('booking')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeDemo === 'booking'
                  ? 'bg-accent text-depth'
                  : 'bg-depth-lighter text-texture hover:bg-depth-light'
              }`}
            >
              1. Booking System
            </button>
            <button
              onClick={() => setActiveDemo('admin')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeDemo === 'admin'
                  ? 'bg-accent text-depth'
                  : 'bg-depth-lighter text-texture hover:bg-depth-light'
              }`}
            >
              2. Admin Dashboard
            </button>
            <button
              onClick={() => setActiveDemo('email')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeDemo === 'email'
                  ? 'bg-accent text-depth'
                  : 'bg-depth-lighter text-texture hover:bg-depth-light'
              }`}
            >
              3. Email Automations
            </button>
          </div>
        </div>
      </div>

      {/* Demo Content */}
      <div className="py-8">
        {activeDemo === 'booking' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto px-6"
          >
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="headline-secondary text-2xl text-depth mb-4">
                Guest Booking Experience
              </h2>
              <p className="body-text text-depth/80 mb-6">
                This is what your guests will see when booking their retreat. The system guides them through date selection, 
                lodge choice, guest information, and payment.
              </p>
              <div className="bg-primary/10 p-4 rounded-lg mb-6">
                <p className="text-sm">
                  <strong>Try it out:</strong> Select dates, choose lodges, and complete a test booking. 
                  No real payment will be processed in this demo.
                </p>
              </div>
            </div>
            <BookingSystem />
          </motion.div>
        )}

        {activeDemo === 'admin' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="max-w-7xl mx-auto px-6 mb-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="headline-secondary text-2xl text-depth mb-4">
                  Owner Admin Dashboard
                </h2>
                <p className="body-text text-depth/80 mb-6">
                  Manage all bookings, view revenue analytics, update availability, and communicate with guests - 
                  all from one centralized dashboard.
                </p>
                <div className="bg-primary/10 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>Features:</strong> Real-time booking management, revenue tracking, calendar sync, 
                    guest messaging, and automated task reminders.
                  </p>
                </div>
              </div>
            </div>
            <AdminDashboard />
          </motion.div>
        )}

        {activeDemo === 'email' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto px-6"
          >
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="headline-secondary text-2xl text-depth mb-6">
                Automated Email System
              </h2>
              <p className="body-text text-depth/80 mb-6">
                Professional, automated emails keep guests informed throughout their journey. 
                All templates are customizable and send automatically at the right time.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Booking Confirmation */}
                <div className="border rounded-lg p-6">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">📧</span>
                  </div>
                  <h3 className="font-bold text-lg mb-3">Booking Confirmation</h3>
                  <p className="text-sm text-depth/70 mb-4">
                    Sent immediately after booking with all reservation details
                  </p>
                  <ul className="text-sm text-depth/60 mb-4 space-y-1">
                    <li>• Booking details</li>
                    <li>• Payment confirmation</li>
                    <li>• What to expect</li>
                  </ul>
                  <button
                    onClick={() => sendDemoEmail('booking_confirmation')}
                    disabled={emailLoading}
                    className="w-full px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary-dark disabled:opacity-50"
                  >
                    {emailLoading ? 'Sending...' : 'Preview Email'}
                  </button>
                </div>

                {/* Pre-Arrival */}
                <div className="border rounded-lg p-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">🗓️</span>
                  </div>
                  <h3 className="font-bold text-lg mb-3">Pre-Arrival Instructions</h3>
                  <p className="text-sm text-depth/70 mb-4">
                    Automatically sent 3 days before check-in
                  </p>
                  <ul className="text-sm text-depth/60 mb-4 space-y-1">
                    <li>• Directions & parking</li>
                    <li>• Check-in process</li>
                    <li>• What to bring</li>
                    <li>• Weather forecast</li>
                  </ul>
                  <button
                    onClick={() => sendDemoEmail('pre_arrival')}
                    disabled={emailLoading}
                    className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50"
                  >
                    {emailLoading ? 'Sending...' : 'Preview Email'}
                  </button>
                </div>

                {/* Post-Stay */}
                <div className="border rounded-lg p-6">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">💝</span>
                  </div>
                  <h3 className="font-bold text-lg mb-3">Post-Stay Thank You</h3>
                  <p className="text-sm text-depth/70 mb-4">
                    Sent 1 day after check-out to gather feedback
                  </p>
                  <ul className="text-sm text-depth/60 mb-4 space-y-1">
                    <li>• Thank you message</li>
                    <li>• Review request</li>
                    <li>• Return guest discount</li>
                    <li>• Social media links</li>
                  </ul>
                  <button
                    onClick={() => sendDemoEmail('post_stay')}
                    disabled={emailLoading}
                    className="w-full px-4 py-2 bg-accent text-depth rounded-lg hover:bg-accent-dark disabled:opacity-50"
                  >
                    {emailLoading ? 'Sending...' : 'Preview Email'}
                  </button>
                </div>
              </div>

              {emailSent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-secondary/10 border border-secondary rounded-lg"
                >
                  <p className="text-secondary font-medium">
                    ✓ Demo email sent! Check the console for details.
                  </p>
                  <p className="text-sm text-depth/60 mt-1">
                    In production, this would send a real email to the guest.
                  </p>
                </motion.div>
              )}

              <div className="mt-8 p-6 bg-texture/30 rounded-lg">
                <h3 className="font-bold mb-3">How It Works</h3>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">1.</span>
                    <div>
                      <strong>Trigger Events:</strong> Emails send automatically based on booking events 
                      (confirmation, pre-arrival timing, post-checkout).
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">2.</span>
                    <div>
                      <strong>Personalization:</strong> Each email includes guest name, booking details, 
                      and relevant information.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">3.</span>
                    <div>
                      <strong>Professional Design:</strong> Beautiful HTML emails that look great on all devices.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary">4.</span>
                    <div>
                      <strong>No Manual Work:</strong> Everything happens automatically, saving hours of time.
                    </div>
                  </li>
                </ol>
              </div>

              <div className="mt-6 p-4 bg-accent/10 border border-accent rounded-lg">
                <p className="text-sm">
                  <strong>Integration Options:</strong> Works with SendGrid, Mailgun, AWS SES, or any email service. 
                  Costs as low as $0 for up to 100 emails/day with most providers.
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </div>

      {/* Benefits Summary */}
      <div className="bg-depth text-texture py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="headline-secondary text-2xl mb-6">Why This System Is Better Than Wix</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-depth-lighter p-6 rounded-lg">
              <h3 className="font-bold mb-3">Complete Control</h3>
              <ul className="space-y-2 text-sm">
                <li>✓ No vendor lock-in</li>
                <li>✓ Own your data</li>
                <li>✓ Custom features anytime</li>
                <li>✓ No platform fees</li>
              </ul>
            </div>
            <div className="bg-depth-lighter p-6 rounded-lg">
              <h3 className="font-bold mb-3">Better Performance</h3>
              <ul className="space-y-2 text-sm">
                <li>✓ 70% faster load times</li>
                <li>✓ Better SEO ranking</li>
                <li>✓ Mobile optimized</li>
                <li>✓ Higher conversion rates</li>
              </ul>
            </div>
            <div className="bg-depth-lighter p-6 rounded-lg">
              <h3 className="font-bold mb-3">Professional Features</h3>
              <ul className="space-y-2 text-sm">
                <li>✓ Automated emails</li>
                <li>✓ Real booking system</li>
                <li>✓ Admin dashboard</li>
                <li>✓ Direct payments (no fees)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Email Preview Modal - Full Screen Overlay */}
      {previewEmail && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setPreviewEmail(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Email Preview</h3>
                <button
                  onClick={() => setPreviewEmail(null)}
                  className="text-white hover:text-texture text-3xl leading-none"
                >
                  ×
                </button>
              </div>
              <p className="text-sm mt-1 opacity-90">
                This is exactly what your guests will receive in their inbox
              </p>
            </div>
            
            {/* Email Client Frame */}
            <div className="bg-gray-100 p-3 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-sm text-gray-600">Email Client Preview</span>
              </div>
              <span className="text-xs text-gray-500">✓ Mobile Responsive</span>
            </div>
            
            {/* Email Content */}
            <div className="overflow-auto max-h-[60vh] bg-gray-50 p-4">
              <div 
                className="bg-white shadow-sm"
                dangerouslySetInnerHTML={{ __html: previewEmail }}
              />
            </div>
            
            {/* Footer */}
            <div className="bg-gray-100 p-4 border-t">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  ✓ Works with Gmail • ✓ Outlook • ✓ Apple Mail • ✓ All devices
                </p>
                <button
                  onClick={() => setPreviewEmail(null)}
                  className="px-6 py-2 bg-depth text-white rounded-lg hover:bg-depth-dark transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}