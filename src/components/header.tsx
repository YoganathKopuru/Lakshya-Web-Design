'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { services } from '@/data/content';
import { ThemeSwitcher } from './theme-switcher';

export function Header() {
  const pathname = usePathname();
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const expertiseTrigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);
  // The full-screen mobile menu owns the viewport while it is open, so the
  // page underneath must not scroll behind it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (mega) {
        setMega(false);
        expertiseTrigger.current?.focus();
      } else if (open) {
        setOpen(false);
        menuTrigger.current?.focus();
      }
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open, mega]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Lakshya home">
          {/* Each theme shows the logo exactly as supplied for it: the
              original artwork on Midnight's night sky, the existing reverse
              artwork on Clean's navy bar. CSS shows one at a time. */}
          <img
            className="brand-logo brand-logo-midnight"
            src="/logo.png"
            alt="Lakshya Software Technologies"
            width="164"
            height="52"
          />
          <img
            className="brand-logo brand-logo-clean"
            src="/logo-reverse.png"
            alt="Lakshya Software Technologies"
            width="164"
            height="52"
          />
        </Link>
        <ThemeSwitcher />
        <button
          ref={menuTrigger}
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => {
            setOpen(!open);
            setMega(false);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-nav"
          className={open ? 'nav open' : 'nav'}
          aria-label="Main navigation"
          // Choosing the page you are already on changes no pathname, so the
          // menu has to close on the choice itself, not only on navigation.
          onClick={(event) => {
            if (!(event.target as Element).closest('a')) return;
            setOpen(false);
            setMega(false);
          }}
        >
          <div className="expertise-nav">
            <button
              ref={expertiseTrigger}
              onClick={() => setMega(!mega)}
              aria-expanded={mega}
              aria-controls="expertise-menu"
              className={
                pathname.startsWith('/services')
                  ? 'nav-button active'
                  : 'nav-button'
              }
            >
              Expertise <ChevronDown size={13} />
            </button>
            {mega && (
              <div className="mega-menu" id="expertise-menu">
                <div className="mega-intro">
                  <span className="eyebrow">OUR EXPERTISE</span>
                  <h3>
                    Ideas into
                    <br />
                    real-world impact.
                  </h3>
                  <Link href="/services/" onClick={() => setMega(false)}>
                    Explore all services <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="mega-links">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      aria-current={
                        pathname.replace(/\/$/, '') === `/services/${s.slug}`
                          ? 'page'
                          : undefined
                      }
                      href={`/services/${s.slug}/`}
                    >
                      {s.name}
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {[
            ['Work', '/work/'],
            ['Industries', '/industries/'],
            ['Company', '/company/'],
            ['Why Lakshya', '/why-lakshya/'],
            ['Careers', '/careers/'],
          ].map(([label, href]) => (
            <Link
              className={
                pathname === href || pathname === href.slice(0, -1)
                  ? 'active'
                  : ''
              }
              aria-current={
                pathname.replace(/\/$/, '') === href.replace(/\/$/, '')
                  ? 'page'
                  : undefined
              }
              key={href}
              href={href}
            >
              {label}
            </Link>
          ))}
          <Link className="button button-dark header-cta" href="/contact/">
            Let’s talk <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
      {mega && (
        <button
          className="menu-scrim"
          aria-label="Close services menu"
          onClick={() => {
            setMega(false);
            expertiseTrigger.current?.focus();
          }}
        />
      )}
    </header>
  );
}
