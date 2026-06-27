import Link from 'next/link';
import { MapPin } from 'lucide-react';

const formatPrice = (p) => {
  if (!p) return '—';
  const str = String(p).trim();
  if (str.includes('₹') || /^(Rs\.?|INR)/i.test(str)) {
    return str;
  }
  return `₹${str}`;
};

export default function PropertyCard({ property }) {
  const { name, location, type, status, config, price, desc, description, image, images } = property;

  const imageUrl = images?.[0]?.url || image || '';
  const descText = description || desc || '';

  const statusColor = status === 'Ongoing'
    ? 'bg-gold text-charcoal-dark'
    : 'bg-charcoal-dark text-white border border-white/20';

  return (
    <article className="property-card group flex flex-col h-full bg-white border border-charcoal-dark/10 rounded-[2px] overflow-hidden hover:border-gold/50 transition-colors duration-300 shadow-sm hover:shadow-md">
      <div className="relative overflow-hidden aspect-video">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-cream-dark flex items-center justify-center">
            <span className="font-sans text-[11px] text-[#9A9A9A] uppercase tracking-[0.15em]">
              Property Image
            </span>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className={`uppercase font-sans text-[10px] font-semibold px-2.5 py-1 tracking-wider rounded-[2px] shadow-sm ${statusColor}`}>
            {status}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="uppercase bg-charcoal-dark/80 backdrop-blur-xs text-white font-sans text-[10px] font-semibold px-2.5 py-1 tracking-wider rounded-[2px] border border-white/25">
            {type}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col grow relative bg-cream">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-gold" />

        <h3 className="mt-3 mb-2 font-serif text-[22px] font-bold text-charcoal-dark leading-tight transition-colors duration-300 group-hover:text-gold">
          {name}
        </h3>

        <div className="flex items-center gap-1 mb-3 text-gold">
          <MapPin size={14} />
          <span className="uppercase font-sans text-[11px] font-semibold text-muted tracking-widest">
            {location}
          </span>
        </div>

        <p className="mb-5 font-sans text-[14px] text-muted leading-relaxed grow">
          {descText}
        </p>

        <hr className="border-charcoal-dark/10 mb-4" />

        <div className="flex justify-between items-center mt-auto">
          <div>
            <p className="uppercase font-sans text-[10px] text-[#AAAAAA] tracking-wider mb-1">
              {config ? 'Config' : 'Space'}
            </p>
            <p className="font-sans text-sm font-semibold text-charcoal-dark">
              {config || '—'}
            </p>
          </div>
          <div className="text-right">
            <p className="uppercase font-sans text-[10px] text-[#AAAAAA] tracking-wider mb-1">
              Starting From
            </p>
            <p className="font-serif text-lg font-bold text-charcoal-dark">
              {formatPrice(price)}
            </p>
          </div>
        </div>

        <Link
          href={`/properties/${property.slug}`}
          className="mt-5 flex items-center justify-end gap-1 uppercase font-sans text-[11px] font-bold text-gold tracking-widest transition-colors duration-300 hover:text-gold-dark"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}
