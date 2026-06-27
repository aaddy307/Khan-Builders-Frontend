'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  MapPin,
  Tag,
  CheckCircle2,
  Phone,
  Mail,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Share2,
  Star,
} from 'lucide-react';
import { getPublicPropertyBySlug, getPublicProperties, submitEnquiry } from '@/services/publicService';
import ScrollReveal from '@/components/ScrollReveal';

const formatPrice = (p) => {
  if (!p) return '—';
  const str = String(p).trim();
  if (str.includes('₹') || /^(Rs\.?|INR)/i.test(str)) {
    return str;
  }
  return `₹${str}`;
};

/* ─── Mini Enquiry Form ─── */
function EnquiryPanel({ propertyName }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      await submitEnquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        interest: propertyName || 'General Enquiry',
        message: form.message || `I am interested in ${propertyName}.`,
      });
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Submission failed. Please try again.');
      setStatus('error');
    }
  };

  const inputBase =
    'w-full bg-transparent border-b border-charcoal-dark/20 py-2.5 text-[14px] text-charcoal-dark placeholder:text-[#AAAAAA] outline-none focus:border-gold transition-colors duration-200 font-sans';

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10">
        <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4">
          <CheckCircle2 size={28} className="text-gold" />
        </div>
        <h4 className="font-serif text-xl font-bold text-charcoal-dark mb-2">Enquiry Sent!</h4>
        <p className="font-sans text-[13px] text-muted">Our team will contact you within 24 hours.</p>
        <button
          onClick={() => { setStatus('idle'); setForm({ name: '', phone: '', email: '', message: '' }); }}
          className="mt-6 uppercase font-sans text-[11px] font-bold text-gold tracking-widest border-b border-gold pb-0.5 hover:text-gold-dark transition-colors"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === 'error' && (
        <p className="text-[12px] text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-[2px]">{errorMsg}</p>
      )}
      <div>
        <label className="block uppercase font-sans text-[10px] font-bold text-[#AAAAAA] tracking-[0.15em] mb-1">Full Name *</label>
        <input required placeholder="Ahmed Khan" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputBase} />
      </div>
      <div>
        <label className="block uppercase font-sans text-[10px] font-bold text-[#AAAAAA] tracking-[0.15em] mb-1">Phone *</label>
        <input required placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputBase} />
      </div>
      <div>
        <label className="block uppercase font-sans text-[10px] font-bold text-[#AAAAAA] tracking-[0.15em] mb-1">Email *</label>
        <input required type="email" placeholder="you@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputBase} />
      </div>
      <div>
        <label className="block uppercase font-sans text-[10px] font-bold text-[#AAAAAA] tracking-[0.15em] mb-1">Message</label>
        <textarea
          rows={3}
          placeholder={`I am interested in ${propertyName || 'this property'}...`}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputBase} resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full py-3 bg-gold text-charcoal-dark uppercase font-sans font-bold text-[11px] tracking-[0.15em] rounded-[2px] hover:bg-gold-dark transition-colors duration-300 disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  );
}

/* ─── Image Gallery ─── */
function Gallery({ images, name }) {
  const [current, setCurrent] = useState(0);
  const validImages = (images || []).filter((img) => img?.url);

  if (validImages.length === 0) {
    return (
      <div className="w-full h-[480px] md:h-[600px] bg-cream-dark flex items-center justify-center rounded-[2px]">
        <span className="font-sans text-[11px] text-[#AAAAAA] uppercase tracking-[0.15em]">No Image Available</span>
      </div>
    );
  }

  const prev = () => setCurrent((c) => (c - 1 + validImages.length) % validImages.length);
  const next = () => setCurrent((c) => (c + 1) % validImages.length);

  return (
    <div className="relative w-full h-[480px] md:h-[600px] rounded-[2px] overflow-hidden group">
      {validImages.map((img, i) => (
        <img
          key={i}
          src={img.url}
          alt={`${name} – view ${i + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}

      {/* Gradient overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-charcoal-dark/60 to-transparent pointer-events-none" />

      {validImages.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal-dark/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-gold hover:text-charcoal-dark transition-all duration-300 opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal-dark/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-gold hover:text-charcoal-dark transition-all duration-300 opacity-0 group-hover:opacity-100"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
            {validImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-gold w-5' : 'bg-white/60'}`}
              />
            ))}
          </div>

          {/* Counter */}
          <span className="absolute bottom-5 right-5 font-sans text-[11px] text-white/80 tracking-wider">
            {current + 1} / {validImages.length}
          </span>
        </>
      )}
    </div>
  );
}

/* ─── Stat Pill ─── */
function StatPill({ label, value, icon: Icon }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-1 p-5 bg-cream border border-charcoal-dark/8 rounded-[2px]">
      <p className="uppercase font-sans text-[10px] font-bold text-[#AAAAAA] tracking-[0.15em]">{label}</p>
      <p className="font-serif text-lg font-bold text-charcoal-dark leading-tight">{value}</p>
    </div>
  );
}

/* ─── Related Property Card ─── */
function RelatedCard({ property }) {
  const imageUrl = property.images?.[0]?.url || '';
  return (
    <Link href={`/properties/${property.slug}`} className="group block bg-white border border-charcoal-dark/10 rounded-[2px] overflow-hidden hover:border-gold/50 transition-all duration-300 shadow-sm hover:shadow-md">
      <div className="relative aspect-video overflow-hidden">
        {imageUrl ? (
          <img src={imageUrl} alt={property.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-cream-dark flex items-center justify-center">
            <span className="text-[#AAAAAA] font-sans text-[11px] uppercase tracking-widest">No Image</span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`uppercase font-sans text-[9px] font-bold px-2 py-1 tracking-wider rounded-[2px] ${property.status === 'Ongoing' ? 'bg-gold text-charcoal-dark' : 'bg-charcoal-dark text-white'}`}>
            {property.status}
          </span>
        </div>
      </div>
      <div className="p-5 bg-cream relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-gold" />
        <h4 className="mt-2 font-serif text-[18px] font-bold text-charcoal-dark group-hover:text-gold transition-colors duration-300 leading-tight">{property.name}</h4>
        <div className="flex items-center gap-1 mt-1 mb-3">
          <MapPin size={12} className="text-gold" />
          <span className="uppercase font-sans text-[10px] text-muted tracking-widest">{property.location}</span>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="uppercase font-sans text-[9px] text-[#AAAAAA] tracking-wider">Config</p>
            <p className="font-sans text-[13px] font-semibold text-charcoal-dark">{property.config || '—'}</p>
          </div>
          <div className="text-right">
            <p className="uppercase font-sans text-[9px] text-[#AAAAAA] tracking-wider">From</p>
            <p className="font-serif text-[16px] font-bold text-charcoal-dark">{formatPrice(property.price)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ─── Main Page ─── */
export default function PropertyDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const load = async () => {
      setLoading(true);
      try {
        const res = await getPublicPropertyBySlug(slug);
        const prop = res.data;
        setProperty(prop);

        // Fetch related (same type, exclude current)
        const relRes = await getPublicProperties({ type: prop.type, limit: 4 });
        setRelated((relRes.data?.properties || []).filter((p) => p._id !== prop._id).slice(0, 3));
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  /* Loading */
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] bg-cream">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          <p className="font-sans text-[12px] text-muted uppercase tracking-widest">Loading Property</p>
        </div>
      </div>
    );
  }

  /* Not found */
  if (notFound || !property) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-cream text-center px-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold mb-4">404 — Not Found</p>
        <h1 className="font-serif text-4xl font-bold text-charcoal-dark mb-6">Property Not Found</h1>
        <p className="font-sans text-muted mb-8">This property may have been removed or the link is incorrect.</p>
        <Link href="/properties" className="uppercase font-sans font-bold text-[11px] tracking-[0.2em] border border-charcoal-dark/20 px-8 py-4 rounded-[2px] hover:bg-charcoal-dark hover:text-white transition-all duration-300">
          Back to Properties
        </Link>
      </div>
    );
  }

  const statusColor = property.status === 'Ongoing' ? 'bg-gold text-charcoal-dark' : 'bg-charcoal-dark text-white';

  return (
    <>
      {/* ── Hero Banner ── */}
      <section className="relative flex flex-col justify-end bg-charcoal-dark h-[42vh] min-h-[320px] overflow-hidden">
        {property.images?.[0]?.url && (
          <img
            src={property.images[0].url}
            alt={property.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-charcoal-dark via-charcoal-dark/60 to-charcoal-dark/20" />
        <div className="absolute inset-0 grid-bg opacity-20" />

        {/* Geometric SVG */}
        <div className="absolute bottom-0 right-0 pointer-events-none p-16 opacity-10 z-10">
          <svg width="200" height="200" viewBox="0 0 100 100" fill="none">
            <polygon points="50,0 100,50 50,100 0,50" stroke="#C5A059" strokeWidth="1" fill="rgba(197,160,89,0.1)" />
            <polygon points="50,10 90,50 50,90 10,50" stroke="#C5A059" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 px-6 md:px-16 pb-10 max-w-[1440px] w-full mx-auto">
          {/* Breadcrumb */}
          <p className="mb-3 uppercase font-sans text-[11px] font-semibold tracking-[0.2em] text-gold/60">
            <Link href="/" className="text-white/70 hover:text-white transition-colors">Home</Link>
            {' / '}
            <Link href="/properties" className="text-white/70 hover:text-white transition-colors">Properties</Link>
            {' / '}
            <span className="text-gold/80">{property.name}</span>
          </p>

          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`uppercase font-sans text-[10px] font-bold px-3 py-1.5 tracking-[0.12em] rounded-[2px] ${statusColor}`}>{property.status}</span>
                <span className="uppercase font-sans text-[10px] font-bold px-3 py-1.5 tracking-[0.12em] rounded-[2px] bg-white/10 text-white border border-white/20">{property.type}</span>
                {property.isFeatured && (
                  <span className="flex items-center gap-1 uppercase font-sans text-[10px] font-bold px-3 py-1.5 tracking-[0.12em] rounded-[2px] bg-gold/20 text-gold border border-gold/40">
                    <Star size={10} fill="currentColor" /> Featured
                  </span>
                )}
              </div>
              <h1 className="font-serif text-4xl md:text-[52px] font-bold text-white leading-[1.1] tracking-tight">{property.name}</h1>
              <div className="flex items-center gap-2 mt-3">
                <MapPin size={14} className="text-gold" />
                <span className="uppercase font-sans text-[12px] text-white/70 tracking-widest">{property.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="flex items-center gap-2 border border-white/20 text-white/70 hover:border-gold hover:text-gold px-4 py-2.5 rounded-[2px] uppercase font-sans text-[11px] font-bold tracking-widest transition-all duration-300"
              >
                <Share2 size={14} />
                {copied ? 'Copied!' : 'Share'}
              </button>
              <Link
                href="/properties"
                className="flex items-center gap-2 border border-white/20 text-white/70 hover:border-gold hover:text-gold px-4 py-2.5 rounded-[2px] uppercase font-sans text-[11px] font-bold tracking-widest transition-all duration-300"
              >
                <ArrowLeft size={14} />
                Back
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 xl:gap-16">

            {/* ── Left Column: Gallery + Details ── */}
            <div className="lg:col-span-2 space-y-10">

              {/* Gallery */}
              <ScrollReveal delay={100}>
                <Gallery images={property.images} name={property.name} />
              </ScrollReveal>

              {/* Quick Stats */}
              <ScrollReveal delay={150}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <StatPill label="Type" value={property.type} />
                  <StatPill label="Status" value={property.status} />
                  <StatPill label="Configuration" value={property.config} />
                  <StatPill label="Starting Price" value={formatPrice(property.price)} />
                </div>
              </ScrollReveal>

              {/* Gold Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-charcoal-dark/10" />
                <div className="w-8 h-[2px] bg-gold" />
                <div className="flex-1 h-px bg-charcoal-dark/10" />
              </div>

              {/* About / Description */}
              {property.description && (
                <ScrollReveal delay={200}>
                  <div className="bg-white border border-charcoal-dark/8 rounded-[2px] p-8">
                    <p className="uppercase font-sans text-[11px] font-bold tracking-[0.2em] text-gold border-l-2 border-gold pl-3 mb-5">
                      About This Property
                    </p>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal-dark mb-4 leading-tight">
                      {property.name}
                    </h2>
                    {(property.location || property.category?.name) && (
                      <div className="flex flex-wrap gap-2 mb-5">
                        {property.location && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-cream border border-charcoal-dark/8 rounded-[2px]">
                            <MapPin size={12} className="text-gold" />
                            <span className="font-sans text-[12px] text-charcoal-dark font-medium">{property.location}</span>
                          </div>
                        )}
                        {property.category?.name && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-cream border border-charcoal-dark/8 rounded-[2px]">
                            <Tag size={12} className="text-gold" />
                            <span className="font-sans text-[12px] text-charcoal-dark font-medium">{property.category.name}</span>
                          </div>
                        )}
                      </div>
                    )}
                    <p className="font-sans text-[15px] text-muted leading-[1.8]">
                      {property.description}
                    </p>
                  </div>
                </ScrollReveal>
              )}

              {/* Location + Category Tags (shown when no description) */}
              {!property.description && (property.location || property.category?.name) && (
                <ScrollReveal delay={200}>
                  <div className="flex flex-wrap gap-3">
                    {property.location && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-white border border-charcoal-dark/10 rounded-[2px]">
                        <MapPin size={14} className="text-gold" />
                        <span className="font-sans text-[13px] text-charcoal-dark font-medium">{property.location}</span>
                      </div>
                    )}
                    {property.category?.name && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-white border border-charcoal-dark/10 rounded-[2px]">
                        <Tag size={14} className="text-gold" />
                        <span className="font-sans text-[13px] text-charcoal-dark font-medium">{property.category.name}</span>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              )}

              {/* Contact CTA Strip */}
              <ScrollReveal delay={300}>
                <div className="bg-charcoal-dark rounded-[2px] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div>
                    <p className="uppercase font-sans text-[10px] font-bold text-gold tracking-[0.2em] mb-2">Ready to Know More?</p>
                    <h3 className="font-serif text-xl font-bold text-white">Connect with our sales team</h3>
                    <p className="font-sans text-[13px] text-white/50 mt-1">Response guaranteed within 24 hours</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    <Link
                      href="tel:+919876543210"
                      className="flex items-center gap-2 border border-gold/40 text-gold px-5 py-3 rounded-[2px] uppercase font-sans text-[11px] font-bold tracking-widest hover:bg-gold hover:text-charcoal-dark transition-all duration-300"
                    >
                      <Phone size={14} />
                      Call Us
                    </Link>
                    <Link
                      href="/contact"
                      className="flex items-center gap-2 bg-gold text-charcoal-dark px-5 py-3 rounded-[2px] uppercase font-sans text-[11px] font-bold tracking-widest hover:bg-gold-dark transition-all duration-300"
                    >
                      <Mail size={14} />
                      Contact Us
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* ── Right Column: Sticky Enquiry Panel ── */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">

                {/* Price Card */}
                {property.price && (
                  <ScrollReveal delay={100}>
                    <div className="bg-charcoal-dark rounded-[2px] p-6 border border-gold/20">
                      <p className="uppercase font-sans text-[10px] font-bold text-gold/70 tracking-[0.2em] mb-1">Starting From</p>
                      <p className="font-serif text-3xl font-bold text-white mb-1">{formatPrice(property.price)}</p>
                      <p className="font-sans text-[12px] text-white/40">*Prices are indicative. Contact us for actual pricing.</p>
                    </div>
                  </ScrollReveal>
                )}

                {/* Enquiry Card */}
                <ScrollReveal delay={150}>
                  <div className="bg-white border border-charcoal-dark/10 rounded-[2px] p-6 shadow-sm">
                    <div className="mb-1 w-8 h-[2px] bg-gold" />
                    <h3 className="font-serif text-xl font-bold text-charcoal-dark mt-3 mb-1">Express Interest</h3>
                    <p className="font-sans text-[13px] text-muted mb-6">Fill in your details and we&apos;ll get back to you promptly.</p>
                    <EnquiryPanel propertyName={property.name} />
                  </div>
                </ScrollReveal>

                {/* Property Quick Info */}
                <ScrollReveal delay={200}>
                  <div className="bg-cream border border-charcoal-dark/10 rounded-[2px] p-6 space-y-4">
                    <p className="uppercase font-sans text-[10px] font-bold text-gold tracking-[0.2em]">Quick Info</p>
                    <div className="space-y-3 divide-y divide-charcoal-dark/8">
                      {[
                        { label: 'Property Type', value: property.type },
                        { label: 'Status', value: property.status },
                        { label: 'Configuration', value: property.config },
                        { label: 'Location', value: property.location },
                        { label: 'Category', value: property.category?.name },
                      ].map(({ label, value }) =>
                        value ? (
                          <div key={label} className="flex justify-between items-center pt-3 first:pt-0">
                            <span className="font-sans text-[12px] text-muted">{label}</span>
                            <span className="font-sans text-[13px] font-semibold text-charcoal-dark text-right max-w-[55%]">{value}</span>
                          </div>
                        ) : null
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Properties ── */}
      {related.length > 0 && (
        <section className="py-16 md:py-20 bg-white border-t border-charcoal-dark/8">
          <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
            <ScrollReveal delay={100}>
              <p className="mb-4 uppercase font-sans text-[11px] font-bold tracking-[0.2em] text-gold border-l-2 border-gold pl-3">
                Similar Properties
              </p>
              <h2 className="font-serif text-3xl md:text-[40px] font-bold text-charcoal-dark mb-10 leading-tight">
                You Might Also Like
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {related.map((prop, i) => (
                <ScrollReveal key={prop._id} delay={100 + i * 100}>
                  <RelatedCard property={prop} />
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-12 text-center">
              <ScrollReveal delay={300}>
                <Link
                  href="/properties"
                  className="inline-block uppercase border border-charcoal-dark/20 text-charcoal-dark px-9 py-4 font-sans font-bold text-[11px] tracking-[0.2em] rounded-[2px] transition-all duration-300 hover:bg-charcoal-dark hover:text-white"
                >
                  View All Properties
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
