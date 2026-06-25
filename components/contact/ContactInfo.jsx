'use client';

import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { getPublicContact } from '@/services/publicService';

export default function ContactInfo() {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    getPublicContact()
      .then((res) => setContact(res.data))
      .catch(() => {});
  }, []);

  const infoCards = [
    {
      Icon: MapPin,
      title: 'Visit Us',
      lines: contact?.address
        ? contact.address.split('\n').map((s) => s.trim())
        : ['Loading...'],
    },
    {
      Icon: Phone,
      title: 'Call Us',
      lines: contact?.phone?.length
        ? [...contact.phone, 'Mon–Sat: 9 AM – 6 PM']
        : ['Loading...'],
    },
    {
      Icon: Mail,
      title: 'Email Us',
      lines: contact?.email?.length
        ? [...contact.email, 'Response within 24 hours']
        : ['Loading...'],
    },
  ];

  return (
    <section className="py-16" style={{ background: '#F8F4EF' }}>
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-16"
        style={{ maxWidth: '1440px', margin: '0 auto' }}
      >
        {infoCards.map(({ Icon, title, lines }, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center p-10"
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17,17,17,0.08)',
              borderRadius: '2px',
            }}
          >
            <div
              className="mb-5 flex items-center justify-center rounded-full"
              style={{
                width: '56px',
                height: '56px',
                border: '1px solid #C9A84C',
                color: '#C9A84C',
              }}
            >
              <Icon size={24} strokeWidth={1.5} />
            </div>
            <h3
              className="mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '20px',
                fontWeight: '700',
                color: '#111111',
              }}
            >
              {title}
            </h3>
            <div
              className="flex flex-col gap-1"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: '#7A7A7A',
                lineHeight: '1.7',
              }}
            >
              {lines.map((line, j) => (
                <p key={j}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
