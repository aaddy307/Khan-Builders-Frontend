"use client";

import { Search } from "lucide-react";

const filters = ["All", "Residential", "Commercial", "Villas", "Plots", "Ongoing", "Completed"];

export default function FilterBar({ activeFilter, onFilterChange, searchQuery, onSearchChange }) {
  return (
    <div className="sticky top-[68px] z-40 py-5 bg-cream/90 backdrop-blur-md border-b border-gold-muted/40 shadow-sm transition-all duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Filter Pills */}
        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-1 md:pb-0 w-full md:w-auto">
          <span className="font-sans text-[11px] font-bold text-muted uppercase tracking-widest whitespace-nowrap">
            Filter by:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {filters.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => onFilterChange(f)}
                  className={`uppercase whitespace-nowrap px-4 py-2 font-sans text-[11px] font-semibold tracking-wider rounded-[2px] border transition-all duration-300 ${
                    isActive
                      ? "bg-gold border-gold text-charcoal-dark shadow-[0_2px_10px_rgba(197,160,89,0.15)] font-bold"
                      : "bg-white/80 border-charcoal-dark/10 text-muted hover:border-gold/40 hover:text-gold hover:bg-white"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-transparent border-b border-charcoal-dark/20 text-charcoal-dark placeholder:text-muted/50 text-[13px] font-sans outline-none rounded-none focus:border-gold transition-colors duration-300"
          />
          <Search
            size={15}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gold pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
