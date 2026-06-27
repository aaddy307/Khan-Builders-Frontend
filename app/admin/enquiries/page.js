'use client';

import { useEffect, useState, useCallback } from 'react';
import * as enquiryService from '@/services/enquiryService';
import { Search, Trash2, ChevronLeft, ChevronRight, Loader, Eye, X } from 'lucide-react';

const statusColors = {
  new: 'bg-red-100 text-red-700',
  read: 'bg-yellow-100 text-yellow-700',
  replied: 'bg-green-100 text-green-700',
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterInterest, setFilterInterest] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (filterStatus) params.status = filterStatus;
      if (filterInterest) params.interest = filterInterest;
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;

      const res = await enquiryService.getEnquiries(params);
      setEnquiries(res.data.enquiries);
      setPagination(res.data.pagination);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [page, search, filterStatus, filterInterest, dateFrom, dateTo]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSearch = () => {
    setPage(1);
    // page is already 1 on first search — force re-fetch via fetchData directly
    fetchData();
  };


  const handleStatusChange = async (id, status) => {
    try {
      await enquiryService.updateEnquiry(id, { status });
      fetchData();
      if (viewing?._id === id) {
        setViewing({ ...viewing, status });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this enquiry?')) return;
    try {
      await enquiryService.deleteEnquiry(id);
      setViewing(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-charcoal-dark mb-6">Enquiries</h1>

      <div className="bg-white border border-gold-muted/30 rounded p-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap md:flex-nowrap gap-4 items-stretch sm:items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Search</label>
            <div className="flex gap-2">
              <input value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Name, email, or phone..." className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
              <button onClick={handleSearch} className="bg-charcoal-dark text-white px-3.5 py-2 rounded hover:bg-charcoal transition-colors"><Search size={16} /></button>
            </div>
          </div>
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">Status</label>
            <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
              className="w-full sm:w-auto border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold">
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
            </select>
          </div>
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">From</label>
            <input type="date" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setPage(1); }}
              className="w-full sm:w-auto border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
          </div>
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wider">To</label>
            <input type="date" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setPage(1); }}
              className="w-full sm:w-auto border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-gold" />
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
                  <th className="px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Interest</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Date</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {enquiries.map((enq) => (
                  <tr key={enq._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{enq.name}</td>
                    <td className="px-4 py-3 text-gray-500">{enq.email}</td>
                    <td className="px-4 py-3 text-gray-500">{enq.interest}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{new Date(enq.createdAt).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <select value={enq.status} onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded font-medium border-0 outline-none cursor-pointer ${statusColors[enq.status] || 'bg-gray-100 text-gray-700'}`}>
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setViewing(enq)} className="text-blue-500 hover:text-blue-700 mr-2"><Eye size={16} /></button>
                      <button onClick={() => handleDelete(enq._id)} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
                {enquiries.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No enquiries found</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {pagination && pagination.pages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              <span className="text-sm text-gray-500">Page {pagination.page} of {pagination.pages}</span>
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

      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-serif font-bold">Enquiry Details</h2>
              <button onClick={() => setViewing(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Name</p>
                  <p className="text-sm font-medium">{viewing.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm font-medium">{viewing.phone}</p>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-sm font-medium">{viewing.email}</p>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Interest</p>
                  <p className="text-sm font-medium">{viewing.interest}</p>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Message</p>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{viewing.message}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Status</p>
                  <select value={viewing.status} onChange={(e) => handleStatusChange(viewing._id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded font-medium border ${statusColors[viewing.status]}`}>
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                  </select>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Received</p>
                  <p className="text-sm text-gray-500">{new Date(viewing.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="flex justify-between p-6 border-t border-gray-100">
              <button onClick={() => handleDelete(viewing._id)} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700">
                <Trash2 size={16} /> Delete
              </button>
              <button onClick={() => setViewing(null)} className="px-4 py-2 border border-gray-200 rounded text-sm hover:bg-gray-50">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
