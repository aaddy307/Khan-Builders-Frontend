'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getPublicContact } from '@/services/publicService';

const Facebook = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Youtube = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Properties', href: '/properties' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    getPublicContact()
      .then((res) => setContact(res.data))
      .catch(() => {});
  }, []);

  const socialLinks = [
    { Icon: Facebook, href: contact?.socialLinks?.facebook || '#', label: 'Facebook' },
    { Icon: Instagram, href: contact?.socialLinks?.instagram || '#', label: 'Instagram' },
    { Icon: Linkedin, href: contact?.socialLinks?.linkedin || '#', label: 'LinkedIn' },
    { Icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-charcoal-dark border-t border-gold-muted">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col">
          <div className="font-serif font-bold text-[16px] tracking-[0.04em] text-gold mb-4 uppercase">
            Khan Builders &amp; Developers
          </div>
          <p className="font-sans text-[13px] text-muted mb-6">
            Building dreams with trust and excellence.
          </p>
          <div className="font-sans text-[13px] text-[#888888] flex flex-col gap-2 leading-relaxed">
            {contact?.address ? (
              contact.address.split('\n').map((line, i) => <p key={i}>{line.trim()}</p>)
            ) : (
              <p>123 Prestige Avenue, Banjara Hills, Hyderabad 500034</p>
            )}
          </div>
        </div>

        <div>
          <h4 className="font-sans text-[10px] font-bold text-gold mb-6 tracking-[0.18em] uppercase">
            Quick Links
          </h4>
          <nav className="flex flex-col gap-3.5">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-sans text-[13px] text-[#888888] hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="font-sans text-[10px] font-bold text-gold mb-6 tracking-[0.18em] uppercase">
            Contact Us
          </h4>
          <div className="font-sans text-[13px] text-[#888888] flex flex-col gap-3.5">
            {contact?.phone?.length > 0 ? (
              contact.phone.map((ph, i) => <p key={i}>{ph}</p>)
            ) : (
              <p>+91 86766 45210</p>
            )}
            {contact?.email?.length > 0 ? (
              contact.email.map((em, i) => <p key={i}>{em}</p>)
            ) : (
              <p>info@khanbuilders.com</p>
            )}
            {contact?.businessHours?.find((h) => h.day?.toLowerCase().includes('sat'))
              ? <p>{contact.businessHours.find((h) => h.day?.toLowerCase().includes('sat'))?.day}: {contact.businessHours.find((h) => h.day?.toLowerCase().includes('sat'))?.hours}</p>
              : <p>Mon - Sat: 9:00 AM - 6:00 PM</p>
            }
          </div>
        </div>

        <div>
          <h4 className="font-sans text-[10px] font-bold text-gold mb-6 tracking-[0.18em] uppercase">
            Follow Us
          </h4>
          <div className="flex gap-3">
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gold rounded-full flex items-center justify-center text-gold transition-all duration-300 hover:bg-gold hover:text-charcoal-dark hover:scale-105"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gold-muted bg-charcoal-dark">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 md:px-16 py-6 max-w-[1440px] mx-auto">
          <p className="font-sans text-[12px] text-[#555555]">
            &copy; 2025 Khan Builders &amp; Developers. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {[{ label: 'Privacy Policy', href: '#' }, { label: 'Terms of Service', href: '#' }].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-[12px] text-[#555555] hover:text-gold transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
