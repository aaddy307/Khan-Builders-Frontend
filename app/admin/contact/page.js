'use client';

import { useEffect, useState } from 'react';
import * as contactService from '@/services/contactService';
import { Loader, Plus, X } from 'lucide-react';

export default function AdminContactPage() {

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    phone: [],
    email: [],
    address: '',
    mapLink: '',
    businessHours: [],
    socialLinks: { facebook: '', twitter: '', instagram: '', linkedin: '' },
  });

  const fetchContact = async () => {
    setLoading(true);
    try {
      const res = await contactService.getContact();
      const c = res.data;
      setForm({
        phone: c.phone || [],
        email: c.email || [],
        address: c.address || '',
        mapLink: c.mapLink || '',
        businessHours: c.businessHours || [],
        socialLinks: c.socialLinks || { facebook: '', twitter: '', instagram: '', linkedin: '' },
      });
    } catch {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContact(); }, []);

  const addItem = (field) => setForm({ ...form, [field]: [...form[field], ''] });

  const removeItem = (field, index) => setForm({
    ...form,
    [field]: form[field].filter((_, i) => i !== index),
  });

  const updateItem = (field, index, value) => {
    const arr = [...form[field]];
    arr[index] = value;
    setForm({ ...form, [field]: arr });
  };

  const addHour = () => setForm({
    ...form,
    businessHours: [...form.businessHours, { day: '', hours: '' }],
  });

  const updateHour = (index, field, value) => {
    const hours = [...form.businessHours];
    hours[index] = { ...hours[index], [field]: value };
    setForm({ ...form, businessHours: hours });
  };

  const removeHour = (index) => setForm({
    ...form,
    businessHours: form.businessHours.filter((_, i) => i !== index),
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await contactService.updateContact(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12"><Loader className="animate-spin text-gold" size={32} /></div>;

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-charcoal-dark mb-6">Contact Details</h1>
      <p className="text-sm text-gray-500 mb-6">Manage contact information shown in the footer and contact page.</p>

      <form onSubmit={handleSave} className="bg-white border border-gold-muted/30 rounded p-4 sm:p-6 space-y-8 max-w-2xl">
        {/* Phone */}
        <div>
          <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wider font-medium">Phone Numbers</label>
          <div className="space-y-2">
            {form.phone.map((ph, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input value={ph} onChange={(e) => updateItem('phone', i, e.target.value)}
                  className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="+91 98765 43210" />
                <button type="button" onClick={() => removeItem('phone', i)} className="text-red-400 hover:text-red-600"><X size={16} /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => addItem('phone')} className="mt-2 flex items-center gap-1 text-xs text-gold hover:text-gold-dark"><Plus size={14} /> Add Phone</button>
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wider font-medium">Email Addresses</label>
          <div className="space-y-2">
            {form.email.map((em, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input value={em} onChange={(e) => updateItem('email', i, e.target.value)}
                  className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="info@khanbuilders.com" />
                <button type="button" onClick={() => removeItem('email', i)} className="text-red-400 hover:text-red-600"><X size={16} /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => addItem('email')} className="mt-2 flex items-center gap-1 text-xs text-gold hover:text-gold-dark"><Plus size={14} /> Add Email</button>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wider font-medium">Address</label>
          <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="123 Prestige Avenue, Banjara Hills, Hyderabad" />
        </div>

        {/* Map Link */}
        <div>
          <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wider font-medium">Google Maps Embed Link / URL</label>
          <input value={form.mapLink} onChange={(e) => setForm({ ...form, mapLink: e.target.value })}
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="https://www.google.com/maps/embed?pb=..." />
        </div>

        {/* Business Hours */}
        <div>
          <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wider font-medium">Business Hours</label>
          <div className="space-y-3">
            {form.businessHours.map((h, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center pb-3 border-b border-gray-100 last:border-0 sm:pb-0 sm:border-b-0">
                <input value={h.day} onChange={(e) => updateHour(i, 'day', e.target.value)}
                  className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="Monday – Friday" />
                <div className="flex flex-1 gap-2 items-center">
                  <input value={h.hours} onChange={(e) => updateHour(i, 'hours', e.target.value)}
                    className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="9:00 AM – 7:00 PM" />
                  <button type="button" onClick={() => removeHour(i)} className="text-red-400 hover:text-red-600"><X size={16} /></button>
                </div>
              </div>
            ))}
          </div>
          <button type="button" onClick={addHour} className="mt-2 flex items-center gap-1 text-xs text-gold hover:text-gold-dark"><Plus size={14} /> Add Hours</button>
        </div>

        {/* Social Links */}
        <div>
          <label className="block text-xs text-gray-500 mb-2 uppercase tracking-wider font-medium">Social Links</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Facebook</label>
              <input value={form.socialLinks.facebook} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, facebook: e.target.value } })}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Twitter</label>
              <input value={form.socialLinks.twitter} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, twitter: e.target.value } })}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Instagram</label>
              <input value={form.socialLinks.instagram} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, instagram: e.target.value } })}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">LinkedIn</label>
              <input value={form.socialLinks.linkedin} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, linkedin: e.target.value } })}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
          <button type="submit" disabled={saving}
            className="px-6 py-2 bg-gold text-charcoal-dark rounded text-sm font-bold uppercase tracking-wider hover:bg-gold-dark disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          {saved && <span className="text-sm text-green-600">Saved successfully!</span>}
        </div>
      </form>
    </div>
  );
}
