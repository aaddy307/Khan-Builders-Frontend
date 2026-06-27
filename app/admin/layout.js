'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Building2,
  Tags,
  MapPin,
  Phone,
  MessageSquare,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import useAuthStore from '@/store/authStore';
import { logoutAdmin } from '@/services/authService';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Properties', href: '/admin/properties', icon: Building2 },
  { label: 'Categories', href: '/admin/categories', icon: Tags },
  { label: 'Location', href: '/admin/places', icon: MapPin },
  { label: 'Contact', href: '/admin/contact', icon: Phone },
  { label: 'Enquiries', href: '/admin/enquiries', icon: MessageSquare },
];

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { admin, loading, checkAuth, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname !== '/admin/login') {
      checkAuth();
    } else {
      useAuthStore.setState({ loading: false });
    }
  }, []);

  useEffect(() => {
    if (!loading && !admin && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [loading, admin, router, pathname]);

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch {
    }
    logout();
    router.push('/admin/login');
  };

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-charcoal-dark">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-gold" />
      </div>
    );
  }

  if (!admin) return null;

  return (
    <div className="flex min-h-screen bg-cream">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-charcoal-dark border-r border-gold-muted transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 h-16 border-b border-gold-muted">
            <Link href="/admin" className="font-serif text-lg font-bold text-gold">
              Khan BD Admin
            </Link>
            <button
              className="lg:hidden text-gold"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 py-4 space-y-1 px-3 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gold/10 text-gold border-l-2 border-gold'
                      : 'text-gray-400 hover:text-gold hover:bg-gold/5'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 border-t border-gold-muted">
            <div className="flex items-center gap-3 px-4 py-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">
                {admin?.name?.[0] || 'A'}
              </div>
              <div className="text-sm text-gray-300 truncate">{admin?.name}</div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-2.5 w-full rounded text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <header className="h-16 border-b border-gold-muted bg-white flex items-center px-6 lg:px-8">
          <button
            className="lg:hidden text-charcoal-dark mr-4"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500 font-medium">
              {admin?.email}
            </span>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
