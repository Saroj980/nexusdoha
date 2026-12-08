push all'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Search, User, LogOut, ChevronDown, LayoutDashboard } from 'lucide-react';
import Image from 'next/image';
import { useAuthStore } from '@/lib/store/useAuthStore';
import api from '@/lib/axios';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import '@/styles/header-nav.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

type NavItem = { name: string; href?: string; items?: { name: string; href: string; divider?: boolean }[] };

/** Main nav — FAQ & Testimonials at top level */
const navItems: NavItem[] = [
  {
    name: 'Tours',
    items: [
      { name: '8+ Hours Transit', href: '/packages?type=transit-8' },
      { name: '12+ Hours Transit', href: '/packages?type=transit-12' },
      { name: 'Stopover in Doha', href: '/packages?type=stopover' },
      { name: 'Holidays in Doha', href: '/packages?type=holidays' },
      { name: 'All Packages', href: '/packages' },
      { name: 'Request Custom Tour', href: '/custom-tour', divider: true },
    ],
  },
  { name: 'Services', href: '/services' },
  { name: 'Corporate', href: '/corporate-mice' },
  {
    name: 'About',
    items: [
      { name: 'About Us', href: '/about' },
      { name: 'Doha Attractions', href: '/attractions' },
    ],
  },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

const dropdownVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: -4,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.2,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -4,
    filter: 'blur(2px)',
    transition: { duration: 0.15, ease: 'easeIn' as const },
  },
} as const;

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 30,
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.25, ease: 'easeIn' as const },
  },
} as const;

const drawerItemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 200, damping: 20 },
  },
} as const;

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
} as const;

const menuPanelVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.96, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.28,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      staggerChildren: 0.04,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    filter: 'blur(4px)',
    transition: { duration: 0.18, ease: 'easeIn' as const },
  },
} as const;

const menuItemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 400, damping: 28 },
  },
} as const;

const mobileAccordionVariants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], staggerChildren: 0.03 },
  },
  exit: { height: 0, opacity: 0, transition: { duration: 0.2 } },
} as const;

function isLinkActive(href: string, pathname: string) {
  const path = href.split('?')[0];
  if (path === '/') return pathname === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}

function isDropdownActive(items: { href: string }[], pathname: string) {
  return items.some((sub) => isLinkActive(sub.href, pathname));
}

function DesktopNavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const active = isLinkActive(href, pathname);
  return (
    <Link href={href} className={`nav-link ${active ? 'is-active' : ''}`}>
      {active && (
        <motion.span
          layoutId="nav-active-pill"
          className="nav-link__bg"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
      {label}
    </Link>
  );
}

function DesktopNavDropdown({
  item,
  pathname,
  isOpen,
  onOpen,
  onClose,
}: {
  item: NavItem;
  pathname: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const active = item.items ? isDropdownActive(item.items, pathname) : false;

  return (
    <div
      className="nav-dropdown"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={`nav-link nav-link--trigger ${isOpen ? 'is-open' : ''} ${active ? 'is-active' : ''}`}
        aria-expanded={isOpen}
      >
        {active && (
          <motion.span
            layoutId="nav-active-pill"
            className="nav-link__bg"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
        <span>{item.name}</span>
        <motion.span
          className="nav-link__chevron"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <ChevronDown size={14} />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && item.items && (
          <motion.div
            className="nav-dropdown__panel"
            variants={menuPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {item.items.map((sub) => (
              <React.Fragment key={sub.href}>
                {sub.divider && <div className="nav-dropdown__divider" />}
                <motion.div variants={menuItemVariants}>
                  <Link
                    href={sub.href}
                    className={`nav-dropdown__link ${sub.divider ? 'is-highlight' : ''}`}
                    onClick={onClose}
                  >
                    <span className="nav-dropdown__dot" />
                    {sub.name}
                  </Link>
                </motion.div>
              </React.Fragment>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const isAdmin = user?.roles?.some(role => role.name === 'admin' || role.name === 'super-admin');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const searchTimer = useRef<NodeJS.Timeout | null>(null);
  const dropdownCloseTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    if (searchQuery.length < 2) {
      setSearchResults(null);
      setSearchOpen(false);
      return;
    }

    searchTimer.current = setTimeout(async () => {
      try {
        const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data);
          setSearchOpen(true);
        }
      } catch {
        // fail silently
      }
    }, 300);
    return () => { if (searchTimer.current) clearTimeout(searchTimer.current); };
  }, [searchQuery]);

  // GSAP-powered smooth scroll transition
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let lastScrolled: boolean | null = null;

    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        setScrolled(isScrolled);

        gsap.to(header, {
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : '#ffffff',
          backdropFilter: isScrolled ? 'blur(16px)' : 'none',
          boxShadow: 'none',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
          duration: 0.6,
          ease: 'power3.out',
        });

        // Smooth padding transition
        const inner = header.querySelector('.header-inner') as HTMLElement;
        if (inner) {
          gsap.to(inner, {
            paddingTop: isScrolled ? '0.5rem' : '1rem',
            paddingBottom: isScrolled ? '0.5rem' : '1rem',
            duration: 0.4,
            ease: 'power2.out',
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
    setOpenDropdown(null);
    setOpenMobileSection(null);
  }, [pathname]);

  const handleDropdownOpen = (name: string) => {
    if (dropdownCloseTimer.current) clearTimeout(dropdownCloseTimer.current);
    setOpenDropdown(name);
  };

  const handleDropdownClose = () => {
    dropdownCloseTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch {
      // Ignore errors — token may have expired
    }
    logout();
    setUserMenuOpen(false);
    router.push('/');
  };

  const userInitials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const isTransparent = false;

  return (
    <>
      <header ref={headerRef} className={`site-header ${scrolled ? 'scrolled' : ''} ${isTransparent ? 'transparent' : ''}`}>
        <div className="header-inner">
          <Link href="/" className="logo-container" style={{ display: 'flex', lineHeight: 0 }}>
            <Image
              src="/nexus-doha-logo.png"
              alt="Nexus Doha Logo"
              width={76}
              height={50}
              style={{ objectFit: 'contain' }}
              priority
            />
          </Link>

          <nav className="nav-desktop">
            {navItems.map((item) => {
              if (item.items) {
                return (
                  <DesktopNavDropdown
                    key={item.name}
                    item={item}
                    pathname={pathname}
                    isOpen={openDropdown === item.name}
                    onOpen={() => handleDropdownOpen(item.name)}
                    onClose={handleDropdownClose}
                  />
                );
              }
              return (
                <DesktopNavLink
                  key={item.href}
                  href={item.href!}
                  label={item.name}
                  pathname={pathname}
                />
              );
            })}
          </nav>

          <div className="header-actions" style={{ position: 'relative' }}>
            <div className="header-search">
              <Search size={14} style={{ color: 'var(--color-gray-500)', marginRight: '4px', flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => { if (searchQuery.length >= 2) setSearchOpen(true); }}
                onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const val = searchQuery.trim();
                    if (val) {
                      router.push(`/packages?search=${encodeURIComponent(val)}`);
                      setSearchQuery('');
                      setSearchOpen(false);
                      e.currentTarget.blur();
                    }
                  }
                }}
              />
            </div>

            <AnimatePresence>
              {searchOpen && searchResults && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={{
                    position: 'absolute', top: 'calc(100% + 8px)', right: '40px',
                    width: '320px', background: '#fff', borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)',
                    overflow: 'hidden', zIndex: 100, transformOrigin: 'top right'
                  }}
                >
                  {(searchResults.packages?.length === 0 && searchResults.destinations?.length === 0 && searchResults.categories?.length === 0) ? (
                    <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280', fontSize: '13px' }}>
                      No results found for "{searchQuery}"
                    </div>
                  ) : (
                    <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                      {searchResults.packages?.length > 0 && (
                        <div>
                          <div style={{ padding: '8px 16px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', color: '#9ca3af', letterSpacing: '0.05em', background: '#f9fafb' }}>Packages</div>
                          {searchResults.packages.map((item: any) => (
                            <Link key={item.id} href={`/packages/${item.slug}`} onClick={() => setSearchOpen(false)} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 16px', fontSize: '13px', color: '#374151', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                              <span>{item.name}</span>
                              <span style={{ fontWeight: 600, color: '#3b82f6' }}>${item.price}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                      {searchResults.destinations?.length > 0 && (
                        <div>
                          <div style={{ padding: '8px 16px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', color: '#9ca3af', letterSpacing: '0.05em', background: '#f9fafb' }}>Destinations</div>
                          {searchResults.destinations.map((item: any) => (
                            <Link key={item.id} href={`/destinations?region=${item.slug}`} onClick={() => setSearchOpen(false)} style={{ display: 'block', padding: '10px 16px', fontSize: '13px', color: '#374151', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                      {searchResults.categories?.length > 0 && (
                        <div>
                          <div style={{ padding: '8px 16px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', color: '#9ca3af', letterSpacing: '0.05em', background: '#f9fafb' }}>Categories</div>
                          {searchResults.categories.map((item: any) => (
                            <Link key={item.id} href={`/packages?category=${item.slug}`} onClick={() => setSearchOpen(false)} style={{ display: 'block', padding: '10px 16px', fontSize: '13px', color: '#374151', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* User Auth Area */}
            {isAuthenticated && user ? (
              <div ref={userMenuRef} style={{ position: 'relative', marginLeft: '0.5rem' }}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '4px 8px', borderRadius: '9999px',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.05)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                  aria-label="User menu"
                >
                  <div style={{
                    width: '34px', height: '34px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0f2b4a, #1a4a7a)',
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: 700, letterSpacing: '0.5px',
                  }}>
                    {userInitials}
                  </div>
                  <ChevronDown size={14} style={{
                    color: 'var(--color-gray-500)',
                    transform: userMenuOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }} />
                </button>

                {/* Animated Dropdown */}
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      style={{
                        position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                        backgroundColor: '#fff', borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)',
                        minWidth: '220px', zIndex: 100, overflow: 'hidden',
                        transformOrigin: 'top right',
                      }}
                    >
                      {/* User Info */}
                      <div style={{ padding: '14px 16px', borderBottom: '1px solid #f3f4f6' }}>
                        <p style={{ fontWeight: 700, color: '#111', fontSize: '14px', margin: 0 }}>{user.name}</p>
                        <p style={{ color: '#888', fontSize: '12px', margin: '2px 0 0' }}>{user.email}</p>
                      </div>
                      {/* Menu Links */}
                      <div style={{ padding: '6px' }}>
                        {isAdmin && (
                          <Link
                            href="/admin/dashboard"
                            onClick={() => setUserMenuOpen(false)}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '10px',
                              padding: '10px 12px', borderRadius: '8px', fontSize: '14px',
                              color: '#333', textDecoration: 'none', transition: 'background 0.15s',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                          >
                            <LayoutDashboard size={16} style={{ color: 'var(--color-gray-400)' }} />
                            Admin Dashboard
                          </Link>
                        )}
                        <Link
                          href="/profile"
                          onClick={() => setUserMenuOpen(false)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '10px 12px', borderRadius: '8px', fontSize: '14px',
                            color: '#333', textDecoration: 'none', transition: 'background 0.15s',
                          }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          <User size={16} style={{ color: 'var(--color-gray-400)' }} />
                          My Profile & Bookings
                        </Link>
                        <button
                          onClick={handleLogout}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
                            padding: '10px 12px', borderRadius: '8px', fontSize: '14px',
                            color: '#dc2626', border: 'none', background: 'none',
                            cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s',
                          }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#fef2f2')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          <LogOut size={16} />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/login" className="header-sign-in">
                <User size={15} />
                Sign In
              </Link>
            )}
          </div>

          <motion.button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: mobileOpen ? 90 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </header>

      {/* Mobile Navigation with Framer Motion */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="nav-mobile-overlay"
              onClick={() => setMobileOpen(false)}
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            />
            <motion.div
              className="nav-mobile-drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                variants={drawerItemVariants}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}
              >
                <Link href="/" className="logo-container" onClick={() => setMobileOpen(false)} style={{ display: 'block', lineHeight: 0, flexShrink: 0 }}>
                  <Image
                    src="/nexus-doha-logo.png"
                    alt="Nexus Doha Logo"
                    width={90}
                    height={60}
                    style={{ objectFit: 'contain' }}
                  />
                </Link>

                <div style={{ flex: 1, margin: '0 0.5rem', display: 'flex', justifyContent: 'center' }}>
                  <div style={{ position: 'relative', width: '100%', maxWidth: '180px' }}>
                    <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-accent-600)' }} />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          const val = searchQuery.trim();
                          if (val) {
                            router.push(`/packages?search=${encodeURIComponent(val)}`);
                            setSearchQuery('');
                            setMobileOpen(false);
                            e.currentTarget.blur();
                          }
                        }
                      }}
                      style={{
                        width: '100%', padding: '6px 12px 6px 30px',
                        border: '1.5px solid var(--color-accent-400)', borderRadius: '99px',
                        fontSize: '13px', outline: 'none', background: 'rgba(255, 255, 255, 0.7)'
                      }}
                      onFocus={e => {
                        e.currentTarget.style.borderColor = 'var(--color-accent-500)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(205, 155, 50, 0.1)';
                      }}
                      onBlur={e => {
                        e.currentTarget.style.borderColor = 'var(--color-accent-400)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>
                <button
                  className="mobile-toggle"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  style={{ color: 'var(--color-gray-600)' }}
                >
                  <X size={24} />
                </button>
              </motion.div>

              {/* Mobile User Info */}
              {isAuthenticated && user && (
                <motion.div
                  variants={drawerItemVariants}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '12px 14px', marginBottom: '1rem',
                    background: '#f9fafb', borderRadius: '10px',
                  }}
                >
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0f2b4a, #1a4a7a)',
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: 700, flexShrink: 0,
                  }}>
                    {userInitials}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, color: '#111', fontSize: '14px', margin: 0 }}>{user.name}</p>
                    <p style={{ color: '#888', fontSize: '12px', margin: 0 }}>{user.email}</p>
                  </div>
                </motion.div>
              )}

              <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {navItems.map((item) => {
                  if (item.items) {
                    const isSectionOpen = openMobileSection === item.name;
                    const sectionActive = isDropdownActive(item.items, pathname);
                    return (
                      <motion.div key={item.name} variants={drawerItemVariants}>
                        <button
                          type="button"
                          className={`nav-mobile-section__trigger ${isSectionOpen ? 'is-open' : ''}`}
                          onClick={() => setOpenMobileSection(isSectionOpen ? null : item.name)}
                        >
                          <span style={{ color: sectionActive ? 'var(--color-primary-700)' : undefined }}>
                            {item.name}
                          </span>
                          <motion.span
                            animate={{ rotate: isSectionOpen ? 180 : 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                          >
                            <ChevronDown size={18} />
                          </motion.span>
                        </button>
                        <AnimatePresence>
                          {isSectionOpen && (
                            <motion.div
                              className="nav-mobile-section__items"
                              variants={mobileAccordionVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                            >
                              {item.items.map((sub) => (
                                <React.Fragment key={sub.href}>
                                  {sub.divider && (
                                    <div style={{ height: 1, background: 'var(--color-gray-200)', margin: '0.5rem 1rem' }} />
                                  )}
                                  <motion.div variants={menuItemVariants}>
                                    <Link
                                      href={sub.href}
                                      className={`nav-mobile-section__link ${isLinkActive(sub.href, pathname) ? 'is-active' : ''}`}
                                      onClick={() => setMobileOpen(false)}
                                      style={sub.divider ? { fontWeight: 600 } : undefined}
                                    >
                                      {sub.name}
                                    </Link>
                                  </motion.div>
                                </React.Fragment>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  }
                  return (
                    <motion.div key={item.href} variants={drawerItemVariants}>
                      <Link
                        href={item.href!}
                        className={`nav-mobile-top-link ${isLinkActive(item.href!, pathname) ? 'is-active' : ''}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  );
                })}


                {/* Mobile Auth Links */}
                <motion.div
                  variants={drawerItemVariants}
                  style={{ borderTop: '1px solid rgba(0,0,0,0.05)', marginTop: '1rem', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
                >
                  {isAuthenticated && user ? (
                    <>
                      {isAdmin && (
                        <Link
                          href="/admin/dashboard"
                          className="nav-link"
                          onClick={() => setMobileOpen(false)}
                        >
                          <LayoutDashboard size={18} style={{ marginRight: '0.5rem', display: 'inline' }} /> Admin Dashboard
                        </Link>
                      )}
                      <Link
                        href="/profile"
                        className="nav-link"
                        onClick={() => setMobileOpen(false)}
                      >
                        <User size={18} style={{ marginRight: '0.5rem', display: 'inline' }} /> My Profile
                      </Link>
                      <button
                        onClick={() => { handleLogout(); setMobileOpen(false); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%',
                          padding: '0.75rem 1rem', border: 'none', background: 'var(--color-error)',
                          cursor: 'pointer', fontSize: '1rem', fontWeight: 500, borderRadius: 'var(--radius-md)',
                          transition: 'all var(--transition-base)', marginTop: '0.5rem', justifyContent: 'center',
                          color: 'white'
                        }}
                      >
                        <LogOut size={18} /> Sign Out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="nav-link"
                      onClick={() => setMobileOpen(false)}
                      style={{
                        fontWeight: 600,
                        background: 'linear-gradient(135deg, var(--color-primary-700), var(--color-primary-900))',
                        color: 'white',
                        justifyContent: 'center'
                      }}
                    >
                      <User size={18} style={{ marginRight: '0.5rem', display: 'inline' }} /> Sign In
                    </Link>
                  )}
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
