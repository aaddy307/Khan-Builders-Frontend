'use client';

import { useEffect, useState } from 'react';
import { getPublicContact } from '@/services/publicService';

const extractSrc = (html) => {
  if (!html) return '';
  const trimmed = html.trim();
  if (trimmed.startsWith('http')) return trimmed;
  const match = trimmed.match(/src="([^"]+)"/);
  return match ? match[1] : '';
};

export default function ContactMap() {
  const [mapLink, setMapLink] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublicContact()
      .then((res) => {
        if (res.data?.mapLink) {
          setMapLink(res.data.mapLink);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const embedUrl = extractSrc(mapLink);

  if (loading) {
    return (
      <div
        className="flex items-center justify-center w-full h-full animate-pulse"
        style={{
          background: '#E5DFD6',
          border: '1px solid rgba(17,17,17,0.1)',
          borderRadius: '2px',
        }}
      >
        <span
          className="uppercase"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            color: '#7A7A7A',
            letterSpacing: '0.15em',
          }}
        >
          Loading Map...
        </span>
      </div>
    );
  }

  if (!embedUrl) {
    return (
      <div
        className="flex items-center justify-center w-full h-full"
        style={{
          background: '#E0D9D0',
          border: '1px solid rgba(17,17,17,0.1)',
          borderRadius: '2px',
        }}
      >
        <span
          className="uppercase"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            color: '#7A7A7A',
            letterSpacing: '0.15em',
          }}
        >
          Map / Location
        </span>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full overflow-hidden"
      style={{
        border: '1px solid rgba(17,17,17,0.1)',
        borderRadius: '2px',
      }}
    >
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Khan Builders & Developers Location Map"
      />
    </div>
  );
}
