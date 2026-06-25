'use client';

import { useEffect, useState } from 'react';
import axiosInstance from '@/services/axiosInstance';
import { Building2, MessageSquare, Tags, MapPin, Star, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axiosInstance.get('/admin/dashboard').then((res) => setStats(res.data.data));
  }, []);

  const cards = stats
    ? [
        { label: 'Total Properties', value: stats.stats.totalProperties, icon: Building2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Total Enquiries', value: stats.stats.totalEnquiries, icon: MessageSquare, color: 'text-green-500', bg: 'bg-green-500/10' },
        { label: 'Categories', value: stats.stats.totalCategories, icon: Tags, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { label: 'Places', value: stats.stats.totalPlaces, icon: MapPin, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        { label: 'New Enquiries', value: stats.stats.newEnquiries, icon: TrendingUp, color: 'text-red-500', bg: 'bg-red-500/10' },
        { label: 'Featured', value: stats.stats.featuredCount, icon: Star, color: 'text-gold', bg: 'bg-gold/10' },
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-charcoal-dark mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="bg-white border border-gold-muted/30 rounded p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full ${card.bg} flex items-center justify-center`}>
              <card.icon size={24} className={card.color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-charcoal-dark">{card.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {stats?.propertiesByType && (
        <div className="bg-white border border-gold-muted/30 rounded p-6 mb-6">
          <h2 className="text-lg font-serif font-bold text-charcoal-dark mb-4">Properties by Type</h2>
          <div className="flex flex-wrap gap-3">
            {stats.propertiesByType.map((item) => (
              <span key={item._id} className="bg-gold/10 text-gold px-4 py-2 rounded text-sm font-medium">
                {item._id}: {item.count}
              </span>
            ))}
          </div>
        </div>
      )}

      {stats?.recentEnquiries?.length > 0 && (
        <div className="bg-white border border-gold-muted/30 rounded p-6">
          <h2 className="text-lg font-serif font-bold text-charcoal-dark mb-4">Recent Enquiries</h2>
          <div className="space-y-3">
            {stats.recentEnquiries.map((enq) => (
              <div key={enq._id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-charcoal-dark">{enq.name}</p>
                  <p className="text-xs text-gray-500">{enq.email} — {enq.interest}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded font-medium ${
                  enq.status === 'new' ? 'bg-red-100 text-red-700' :
                  enq.status === 'read' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
