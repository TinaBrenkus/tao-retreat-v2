import { NextResponse } from 'next/server';

// Email templates
const emailTemplates = {
  bookingConfirmation: (data: any) => ({
    subject: `Booking Confirmed - The Tao Life Lodge ${data.bookingId}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #8B7355; color: white; padding: 30px; text-align: center; }
            .content { padding: 30px; background: #f5f1e8; }
            .booking-details { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; }
            .footer { text-align: center; padding: 20px; color: #666; }
            .button { 
              display: inline-block; 
              padding: 12px 30px; 
              background: #D4AF37; 
              color: white; 
              text-decoration: none; 
              border-radius: 5px; 
              margin: 20px 0;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Booking Confirmed!</h1>
              <p>Your retreat at The Tao Life Lodge is all set</p>
            </div>
            
            <div class="content">
              <p>Dear ${data.guestName},</p>
              
              <p>Thank you for choosing The Tao Life Lodge for your upcoming retreat. We're delighted to confirm your reservation and look forward to welcoming you to our peaceful sanctuary on Teal Lake.</p>
              
              <div class="booking-details">
                <h2>Booking Details</h2>
                <p><strong>Confirmation Number:</strong> ${data.bookingId}</p>
                <p><strong>Check-in:</strong> ${data.checkIn}</p>
                <p><strong>Check-out:</strong> ${data.checkOut}</p>
                <p><strong>Selected Lodges:</strong> ${data.buildings.join(', ')}</p>
                <p><strong>Group Size:</strong> ${data.groupSize} guests</p>
                <p><strong>Total Amount:</strong> $${data.total}</p>
              </div>
              
              <h3>What's Next?</h3>
              <ul>
                <li>You'll receive pre-arrival instructions 1 week before check-in</li>
                <li>Check-in time is 3:00 PM, check-out is 11:00 AM</li>
                <li>Full payment is due 7 days before arrival</li>
              </ul>
              
              <center>
                <a href="https://taolifelodge.com/my-booking/${data.bookingId}" class="button">
                  View Your Booking
                </a>
              </center>
              
              <p>If you have any questions or special requests, please don't hesitate to reach out to us at info@taolifelodge.com or call (555) 123-4567.</p>
              
              <p>We can't wait to host you!</p>
              
              <p>Warm regards,<br>
              The Tao Life Lodge Team</p>
            </div>
            
            <div class="footer">
              <p>The Tao Life Lodge | Teal Lake, Wisconsin</p>
              <p>This is an automated confirmation. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `
  }),

  preArrival: (data: any) => ({
    subject: 'Get Ready for Your Retreat - Pre-Arrival Information',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #9CAF88; color: white; padding: 30px; text-align: center; }
            .content { padding: 30px; background: #f5f1e8; }
            .info-box { background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #D4AF37; }
            .footer { text-align: center; padding: 20px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Your Retreat Starts Soon!</h1>
              <p>Everything you need to know before arrival</p>
            </div>
            
            <div class="content">
              <p>Dear ${data.guestName},</p>
              
              <p>Your retreat at The Tao Life Lodge is just ${data.daysUntil} days away! We're excited to welcome you and have prepared everything for your arrival.</p>
              
              <div class="info-box">
                <h3>📍 Directions & Parking</h3>
                <p>The Tao Life Lodge<br>
                1234 Lakeside Drive<br>
                Teal Lake, WI 54321</p>
                <p>GPS Coordinates: 45.1234, -89.5678</p>
                <p>Free parking available on-site</p>
              </div>
              
              <div class="info-box">
                <h3>🕐 Check-in Process</h3>
                <p>Check-in time: 3:00 PM - 7:00 PM</p>
                <p>Late arrival? Text us at (555) 123-4567</p>
                <p>Your door code will be: ${data.doorCode}</p>
              </div>
              
              <div class="info-box">
                <h3>🎒 What to Bring</h3>
                <ul>
                  <li>Comfortable clothing for indoor/outdoor activities</li>
                  <li>Personal toiletries (we provide towels & linens)</li>
                  <li>Water bottle</li>
                  <li>Any special dietary items</li>
                  <li>Your sense of adventure!</li>
                </ul>
              </div>
              
              <div class="info-box">
                <h3>🌡️ Weather Forecast</h3>
                <p>Expected temperature: ${data.weather}</p>
                <p>Don't forget appropriate clothing!</p>
              </div>
              
              <p>If you have any last-minute questions, please call us at (555) 123-4567.</p>
              
              <p>Safe travels!<br>
              The Tao Life Lodge Team</p>
            </div>
            
            <div class="footer">
              <p>The Tao Life Lodge | Teal Lake, Wisconsin</p>
            </div>
          </div>
        </body>
      </html>
    `
  }),

  postStay: (data: any) => ({
    subject: 'Thank You for Your Stay at The Tao Life Lodge',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #D4AF37; color: white; padding: 30px; text-align: center; }
            .content { padding: 30px; background: #f5f1e8; }
            .review-button { 
              display: inline-block; 
              padding: 12px 30px; 
              background: #9CAF88; 
              color: white; 
              text-decoration: none; 
              border-radius: 5px; 
              margin: 20px 0;
            }
            .footer { text-align: center; padding: 20px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank You for Staying With Us!</h1>
              <p>We hope you had a transformative experience</p>
            </div>
            
            <div class="content">
              <p>Dear ${data.guestName},</p>
              
              <p>Thank you for choosing The Tao Life Lodge for your recent retreat. We hope your time with us was restorative and memorable.</p>
              
              <h3>📸 Share Your Experience</h3>
              <p>We'd love to see your photos and hear about your experience! Tag us @TaoLifeLodge on social media.</p>
              
              <h3>⭐ Leave a Review</h3>
              <p>Your feedback helps us improve and helps others discover our retreat space.</p>
              
              <center>
                <a href="https://taolifelodge.com/review" class="review-button">
                  Write a Review
                </a>
              </center>
              
              <h3>🎁 Special Offer for Return Guests</h3>
              <p>As a thank you, enjoy 10% off your next booking with code: <strong>RETURN10</strong></p>
              
              <h3>📅 Plan Your Next Retreat</h3>
              <p>Many of our guests make The Tao Life Lodge an annual tradition. We'd love to welcome you back!</p>
              
              <p>Until we meet again,<br>
              The Tao Life Lodge Team</p>
            </div>
            
            <div class="footer">
              <p>The Tao Life Lodge | Teal Lake, Wisconsin</p>
              <p>Stay connected: @TaoLifeLodge</p>
            </div>
          </div>
        </body>
      </html>
    `
  })
};

// Mock email sending function (would integrate with SendGrid/Mailgun/etc)
async function sendEmail(to: string, template: any) {
  // In production, this would use a real email service
  console.log(`Sending email to ${to}:`, template.subject);
  
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    messageId: `msg_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString()
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    let emailContent;
    switch (type) {
      case 'booking_confirmation':
        emailContent = emailTemplates.bookingConfirmation(data);
        break;
      case 'pre_arrival':
        emailContent = emailTemplates.preArrival(data);
        break;
      case 'post_stay':
        emailContent = emailTemplates.postStay(data);
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid email type' },
          { status: 400 }
        );
    }

    // Send the email
    const result = await sendEmail(data.email, emailContent);

    // Log for demo purposes
    console.log('Email automation triggered:', {
      type,
      recipient: data.email,
      subject: emailContent.subject,
      result
    });

    return NextResponse.json({
      ...result,
      message: 'Email sent successfully',
      preview: {
        subject: emailContent.subject,
        recipient: data.email,
        type
      }
    });

  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}