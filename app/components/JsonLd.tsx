export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LodgeBusinessPlace",
    "name": "The Tao Life Lodge",
    "description": "Luxury wellness retreat center combining ancient wisdom with North Woods tranquility",
    "url": "https://thetaolife.com",
    "logo": "https://thetaolife.com/images/logo.png",
    "image": [
      "https://thetaolife.com/images/lodge-exterior.jpg",
      "https://thetaolife.com/images/lake-view.jpg",
      "https://thetaolife.com/images/great-hall.jpg"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "12433 N Ross Rd",
      "addressLocality": "Hayward",
      "addressRegion": "WI",
      "postalCode": "54843",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 46.0206,
      "longitude": -91.4618
    },
    "telephone": "+1-715-555-0123",
    "email": "anna@thetaolife.com",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "06:00",
        "closes": "22:00"
      }
    ],
    "priceRange": "$280-$480",
    "acceptsReservations": true,
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Great Hall with Fireplace"
      },
      {
        "@type": "LocationFeatureSpecification", 
        "name": "Meditation Spaces"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Nature Trails"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Lakefront Access"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/thetaolifelodge",
      "https://www.instagram.com/thetaolifelodge"
    ]
  };

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "Wellness Retreat Experience",
    "description": "3-day transformative wellness retreat combining ancient wisdom with modern practices",
    "startDate": "2025-09-15T16:00:00-05:00",
    "endDate": "2025-09-18T11:00:00-05:00",
    "location": {
      "@type": "Place",
      "name": "The Tao Life Lodge",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "12433 N Ross Rd",
        "addressLocality": "Hayward",
        "addressRegion": "WI",
        "postalCode": "54843"
      }
    },
    "offers": {
      "@type": "Offer",
      "price": "280",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    "organizer": {
      "@type": "Person",
      "name": "Anna Needham",
      "email": "anna@thetaolife.com"
    }
  };

  const lodgingSchema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "The Tao Life Lodge",
    "description": "Historic lodge offering luxury accommodations with wellness retreat programs",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "12433 N Ross Rd",
      "addressLocality": "Hayward",
      "addressRegion": "WI",
      "postalCode": "54843"
    },
    "checkinTime": "16:00",
    "checkoutTime": "11:00",
    "numberOfRooms": 8,
    "petsAllowed": false,
    "smokingAllowed": false,
    "starRating": {
      "@type": "Rating",
      "ratingValue": "5"
    },
    "priceRange": "$280-$480"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema, null, 2)
        }}
      />
      <script
        type="application/ld+json" 
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventSchema, null, 2)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(lodgingSchema, null, 2)
        }}
      />
    </>
  );
}