'use client';

import { useEffect, useState, useCallback } from 'react';
import * as propertyService from '@/services/propertyService';
import * as categoryService from '@/services/categoryService';
import * as placeService from '@/services/placeService';
import { Search, Plus, Edit2, Trash2, Star, StarOff, X, ChevronLeft, ChevronRight, Loader } from 'lucide-react';

const emptyForm = {
  name: '', location: '', type: 'Residential', status: 'Ongoing',
  config: '', price: '', description: '', category: '', place: '',
};

const formatPrice = (p) => {
  if (!p) return '—';
  const str = String(p).trim();
  if (str.includes('₹') || /^(Rs\.?|INR)/i.test(str)) {
    return str;
  }
  return `₹${str}`;
};

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterPlace, setFilterPlace] = useState('');
  const [filterType, setFilterType] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [places, setPlaces] = useState([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [error, setError] = useState('');

  const fetchMeta = useCallback(async () => {
    const [catRes, placeRes] = await Promise.all([
      categoryService.getAllCategories(),
      placeService.getAllPlaces(),
    ]);
    setCategories(catRes.data);
    setPlaces(placeRes.data);
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (filterCategory) params.category = filterCategory;
      if (filterPlace) params.place = filterPlace;
      if (filterType) params.type = filterType;

      const propRes = await propertyService.getProperties(params);
      setProperties(propRes.data.properties);
      setPagination(propRes.data.pagination);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [page, search, filterCategory, filterPlace, filterType]);

  useEffect(() => { fetchMeta(); }, [fetchMeta]);
  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSearch = () => {
    setPage(1);
    fetchData();
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setUploadedImage(null);
    setShowModal(true);
  };

  const openEdit = async (id) => {
    try {
      const res = await propertyService.getPropertyById(id);
      const p = res.data;
      setEditingId(id);
      setForm({
        name: p.name || '',
        location: p.location || '',
        type: p.type || 'Residential',
        status: p.status || 'Ongoing',
        config: p.config || '',
        price: p.price || '',
        description: p.description || '',
        category: p.category?._id || '',
        place: p.place?._id || '',
      });
      setUploadedImage(p.images?.[0] || null);
      setShowModal(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form };
      if (!payload.category) payload.category = undefined;
      if (!payload.place) payload.place = undefined;
      if (uploadedImage?.url) {
        payload.images = [{ url: uploadedImage.url, publicId: uploadedImage.publicId || '' }];
      }
      if (editingId) {
        await propertyService.updateProperty(editingId, payload);
      } else {
        await propertyService.createProperty(payload);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to save property');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this property?')) return;
    try {
      await propertyService.deleteProperty(id);
      fetchData();
    } catch {
    }
  };

  const handleToggleFeatured = async (id) => {
    try {
      await propertyService.toggleFeatured(id);
      fetchData();
    } catch {
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await propertyService.uploadImage(file);
      setUploadedImage(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-serif font-bold text-charcoal-dark">Properties</h1>
        <button onClick={openCreate} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gold text-charcoal-dark px-4 py-2 rounded text-sm font-bold uppercase tracking-wider hover:bg-gold-dark transition-colors">
          <Plus size={16} /> Add Property
        </button>
      </div>

      <div className="bg-white border border-gold-muted/30 rounded p-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap md:flex-nowrap gap-4 items-stretch sm:items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Search</label>
            <div className="flex gap-2">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search by name or location..."
                className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold"
              />
              <button onClick={handleSearch} className="bg-charcoal-dark text-white px-3.5 py-2 rounded hover:bg-charcoal transition-colors">
                <Search size={16} />
              </button>
            </div>
          </div>
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Type</label>
            <select value={filterType} onChange={(e) => { setFilterType(e.target.value); setPage(1); }} className="w-full sm:w-auto border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
              <option value="">All Types</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Villas">Villas</option>
              <option value="Plots">Plots</option>
            </select>
          </div>
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Category</label>
            <select value={filterCategory} onChange={(e) => { setFilterCategory(e.target.value); setPage(1); }} className="w-full sm:w-auto border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Location</label>
            <select value={filterPlace} onChange={(e) => { setFilterPlace(e.target.value); setPage(1); }} className="w-full sm:w-auto border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
              <option value="">All Locations</option>
              {places.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader className="animate-spin text-gold" size={32} /></div>
      ) : (
        <div className="bg-white border border-gold-muted/30 rounded overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Location</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Type</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Price</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Featured</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {properties.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3 text-gray-500">{p.location}</td>
                    <td className="px-4 py-3"><span className="bg-gold/10 text-gold px-2 py-0.5 rounded text-xs">{p.type}</span></td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded text-xs font-medium ${p.status === 'Ongoing' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{p.status}</span></td>
                    <td className="px-4 py-3 text-gray-500">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleToggleFeatured(p._id)} className={`transition-colors ${p.isFeatured ? 'text-gold' : 'text-gray-300 hover:text-gold'}`}>
                        {p.isFeatured ? <Star size={18} fill="currentColor" /> : <StarOff size={18} />}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => openEdit(p._id)} className="text-blue-500 hover:text-blue-700 mr-2"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pagination && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              <span className="text-sm text-gray-500">Page {pagination.page} of {pagination.pages} ({pagination.total} total)</span>
              <div className="flex gap-2">
                <button disabled={page <= 1} onClick={() => setPage(page - 1)}
                  className="flex items-center gap-1 px-3 py-1.5 border rounded text-sm disabled:opacity-30 hover:bg-gray-50">
                  <ChevronLeft size={16} /> Prev
                </button>
                <button disabled={page >= pagination.pages} onClick={() => setPage(page + 1)}
                  className="flex items-center gap-1 px-3 py-1.5 border rounded text-sm disabled:opacity-30 hover:bg-gray-50">
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-serif font-bold">{editingId ? 'Edit Property' : 'Add Property'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-600 text-sm px-4 py-3 rounded">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Name *</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Type *</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Villas">Villas</option>
                    <option value="Plots">Plots</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Status *</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Config</label>
                  <input value={form.config} onChange={(e) => setForm({ ...form, config: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="3BHK | 4BHK" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Price</label>
                  <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" placeholder="₹4.5Cr" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
                    <option value="">None</option>
                    {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Location *</label>
                  <select required value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
                    <option value="">Select a location...</option>
                    {places.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Description</label>
                  <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold resize-vertical" />
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Image</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gold/10 file:text-gold hover:file:bg-gold/20" />
                  {uploading && <p className="text-xs text-gold mt-1">Uploading...</p>}
                  {uploadedImage?.url && (
                    <div className="mt-2 relative inline-block">
                      <img src={uploadedImage.url} alt="Preview" className="h-20 w-30 object-cover rounded" />
                      <button type="button" onClick={() => setUploadedImage(null)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-200 rounded text-sm hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving}
                  className="px-6 py-2 bg-gold text-charcoal-dark rounded text-sm font-bold uppercase tracking-wider hover:bg-gold-dark disabled:opacity-50">
                  {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
