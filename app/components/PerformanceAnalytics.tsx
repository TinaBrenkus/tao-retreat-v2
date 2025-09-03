'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

export function PerformanceAnalytics() {
  useEffect(() => {
    // Core Web Vitals tracking
    function reportWebVitals(metric: any) {
      // Send to Google Analytics
      if (typeof window.gtag === 'function') {
        window.gtag('event', metric.name, {
          event_category: 'Web Vitals',
          event_label: metric.id,
          value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
          non_interaction: true,
        });
      }

      // Send to custom analytics endpoint
      fetch('/api/analytics/web-vitals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: metric.name,
          value: metric.value,
          id: metric.id,
          url: window.location.pathname,
          timestamp: Date.now()
        })
      }).catch(console.error);
    }

    // Dynamic import of web-vitals
    import('web-vitals').then((webVitals) => {
      if (webVitals.onCLS) webVitals.onCLS(reportWebVitals);
      if (webVitals.onINP) webVitals.onINP(reportWebVitals); // FID replaced with INP in v5
      if (webVitals.onFCP) webVitals.onFCP(reportWebVitals);
      if (webVitals.onLCP) webVitals.onLCP(reportWebVitals);
      if (webVitals.onTTFB) webVitals.onTTFB(reportWebVitals);
    }).catch(console.error);

    // Conversion tracking
    const trackConversion = (event: string, data: any) => {
      // Google Analytics conversion tracking
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          event_category: 'Booking',
          event_label: event,
          value: data.value || 0,
          currency: 'USD'
        });
      }

      // Custom conversion tracking
      fetch('/api/analytics/conversions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event,
          data,
          url: window.location.pathname,
          timestamp: Date.now(),
          userAgent: navigator.userAgent
        })
      }).catch(console.error);
    };

    // Booking funnel tracking
    const trackFunnelStep = (step: string, data?: any) => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'booking_funnel', {
          event_category: 'Conversion Funnel',
          event_label: step,
          custom_parameter_1: data?.roomType || '',
          custom_parameter_2: data?.dateSelected || ''
        });
      }

      fetch('/api/analytics/funnel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step,
          data,
          url: window.location.pathname,
          timestamp: Date.now()
        })
      }).catch(console.error);
    };

    // Make tracking functions globally available
    (window as any).trackConversion = trackConversion;
    (window as any).trackFunnelStep = trackFunnelStep;

    // Performance observer for monitoring
    if ('PerformanceObserver' in window) {
      // Long task monitoring
      const longTaskObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            fetch('/api/analytics/performance', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                type: 'longtask',
                duration: entry.duration,
                startTime: entry.startTime,
                url: window.location.pathname
              })
            }).catch(console.error);
          }
        }
      });
      
      try {
        longTaskObserver.observe({ entryTypes: ['longtask'] });
      } catch (e) {
        // Long task API not supported
      }

      // Layout shift monitoring
      const layoutShiftObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if ((entry as any).hadRecentInput) continue;
          
          fetch('/api/analytics/performance', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'layout-shift',
              value: (entry as any).value,
              sources: (entry as any).sources?.length || 0,
              url: window.location.pathname
            })
          }).catch(console.error);
        }
      });

      try {
        layoutShiftObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        // Layout shift API not supported
      }
    }

    // Image loading performance
    const trackImageLoading = () => {
      const images = document.querySelectorAll('img');
      images.forEach((img) => {
        if (!img.complete) {
          const startTime = performance.now();
          img.addEventListener('load', () => {
            const loadTime = performance.now() - startTime;
            if (loadTime > 1000) { // Report slow loading images
              fetch('/api/analytics/performance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  type: 'slow-image',
                  loadTime,
                  src: img.src,
                  url: window.location.pathname
                })
              }).catch(console.error);
            }
          });
        }
      });
    };

    // Monitor image loading after component mounts
    setTimeout(trackImageLoading, 1000);

    return () => {
      // Cleanup observers if needed
    };
  }, []);

  return null; // This component doesn't render anything
}

export function trackBookingStart(roomType?: string) {
  if (typeof window !== 'undefined' && (window as any).trackFunnelStep) {
    (window as any).trackFunnelStep('booking_started', { roomType });
  }
}

export function trackDateSelection(date: string, price: number) {
  if (typeof window !== 'undefined' && (window as any).trackFunnelStep) {
    (window as any).trackFunnelStep('date_selected', { date, price });
  }
}

export function trackBookingComplete(data: { 
  roomType: string; 
  dates: string; 
  totalPrice: number;
  guestCount: number;
}) {
  if (typeof window !== 'undefined' && (window as any).trackConversion) {
    (window as any).trackConversion('booking_completed', data);
  }
}