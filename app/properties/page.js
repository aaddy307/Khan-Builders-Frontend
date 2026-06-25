'use client';

import { useEffect, useState } from 'react';
import FilterBar from '@/components/properties/FilterBar';
import PropertyCard from '@/components/properties/PropertyCard';
import ScrollReveal from '@/components/ScrollReveal';
import { getPublicProperties } from '@/services/publicService';

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 6 };

        if (activeFilter !== 'All') {
          if (['Residential', 'Commercial', 'Villas', 'Plots'].includes(activeFilter)) {
            params.type = activeFilter;
          } else {
            params.status = activeFilter;
          }
        }

        if (searchQuery) params.search = searchQuery;

        const res = await getPublicProperties(params);
        setProperties(res.data.properties);
        setPagination(res.data.pagination);
      } catch {
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProperties, 300);
    return () => clearTimeout(timer);
  }, [activeFilter, searchQuery, page]);

  return (
    <>
      <section className="relative overflow-hidden flex flex-col justify-center bg-charcoal-dark h-[45vh] min-h-[360px]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/Properties.jpg')",
              backgroundAttachment: "fixed",
            }}
          />
          <div className="absolute inset-0 bg-charcoal-dark/84" />
          <div className="absolute inset-0 grid-bg opacity-30" />
        </div>

        <div className="absolute bottom-0 right-0 pointer-events-none p-16 opacity-15 z-10">
          <svg width="220" height="220" viewBox="0 0 100 100" fill="none">
            <polygon points="50,0 100,50 50,100 0,50" stroke="#C5A059" strokeWidth="1" fill="rgba(197,160,89,0.1)" />
            <polygon points="50,10 90,50 50,90 10,50" stroke="#C5A059" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 px-6 md:px-16 w-full max-w-[1440px] mx-auto">
          <ScrollReveal delay={100}>
            <p className="mb-6 uppercase font-sans text-[11px] font-semibold tracking-[0.2em] text-gold/60">
              <span className="text-white">Home</span> / Properties
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h1 className="font-serif text-5xl md:text-[64px] font-bold text-white leading-[1.1] tracking-tight mb-6">
              Our <span className="text-gold italic font-medium">Properties</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={(f) => { setActiveFilter(f); setPage(1); }}
        searchQuery={searchQuery}
        onSearchChange={(q) => { setSearchQuery(q); setPage(1); }}
      />

      <section className="py-16 md:py-24" style={{ background: '#F8F4EF' }}>
        <div className="px-6 md:px-16" style={{ maxWidth: '1440px', margin: '0 auto' }}>
          <div className="flex justify-between items-end mb-8 pb-4" style={{ borderBottom: '1px solid rgba(201,168,76,0.3)' }}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#7A7A7A', fontStyle: 'italic' }}>
              {loading ? 'Loading...' : `Showing ${properties.length} ${properties.length === 1 ? 'Property' : 'Properties'}`}
            </p>
          </div>

          {loading ? (
            <div className="py-24 text-center">
              <div className="animate-spin w-8 h-8 border-2 border-gold border-t-transparent rounded-full mx-auto" />
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {properties.map((prop) => (
                <PropertyCard key={prop._id} property={prop} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', color: '#7A7A7A' }}>
                No properties found for this filter.
              </p>
            </div>
          )}

          {pagination && pagination.pages > 1 && (
            <div className="mt-16 flex justify-center items-center gap-2">
              {Array.from({ length: Math.min(pagination.pages, 8) }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: page === n ? '1px solid #C9A84C' : '1px solid rgba(17,17,17,0.12)',
                    background: page === n ? '#F8F4EF' : 'transparent',
                    color: page === n ? '#C9A84C' : '#7A7A7A',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    fontWeight: '600',
                    borderRadius: '2px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
