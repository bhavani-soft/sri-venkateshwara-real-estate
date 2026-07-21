import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Sri Venkateshwara Real Estate | Plots & Land in Mansanpally, Maheshwaram',
  description: 'Sri Venkateshwara Real Estate - Prime DTCP & HMDA open plots, residential land, and villas near Mansanpally X Road, Mansanpally, Maheshwaram. Clear titles & pocket-friendly prices.',
  keywords: 'Sri Venkateshwara Real Estate, plots in Mansanpally, open plots Maheshwaram, land for sale Mansanpally X road, real estate Hyderabad, Sri Venkateswara real estate, plots near Mansanpally',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Sri Venkateshwara Real Estate",
    "image": "https://srivenkateshwararealestate.com/logo.png",
    "@id": "https://maps.google.com/?cid=13100378036224352141",
    "url": "https://srivenkateshwararealestate.com",
    "telephone": ["+919966695266", "+919704229996"],
    "priceRange": "₹12L - ₹1.5Cr",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Mansanpally X Road, Mansanpally",
      "addressLocality": "Maheshwaram",
      "addressRegion": "Telangana",
      "postalCode": "501359",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "17.13779",
      "longitude": "78.3804817"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    },
    "sameAs": [
      "https://maps.google.com/?cid=13100378036224352141"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fsrivenkate7779back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.19" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" />
      </body>
    </html>
  );
}
