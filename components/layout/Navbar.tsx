'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'
import { NAV_LINKS, SITE } from '@/lib/constants'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="bg-navy-950 text-white text-xs py-2 hidden md:block">
        <div className="section-container flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-navy-200">
              <span>📍</span> {SITE.address.full}
            </span>
            <span className="text-navy-400">|</span>
            <span className="text-navy-200">{SITE.hours}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${SITE.phone1}`} className="flex items-center gap-1.5 text-navy-200 hover:text-white transition-colors">
              <Phone size={12} /> {SITE.phone1}
            </a>
            <a href={`mailto:${SITE.email}`} className="text-navy-200 hover:text-white transition-colors">
              {SITE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 bg-white transition-all duration-300 ${scrolled ? 'shadow-nav' : 'border-b border-navy-100'}`}>
        <div className="section-container flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-hero-gradient flex items-center justify-center text-white font-heading font-bold text-lg">
                R
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-crimson-500 rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="font-heading font-bold text-navy-900 text-lg leading-tight">Rise N Sky</div>
              <div className="font-body text-navy-500 text-xs tracking-widest uppercase">Immigration</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div key={link.label} className="nav-item relative group">
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-body font-medium text-navy-700 hover:text-navy-900 transition-colors rounded-lg hover:bg-navy-50">
                    {link.label}
                    <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="nav-dropdown group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
                    <div className="grid grid-cols-2 gap-0.5 p-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-navy-50 transition-colors group/item"
                        >
                          <span className="text-base mt-0.5">{child.icon}</span>
                          <div>
                            <div className="text-xs font-body font-semibold text-navy-800 group-hover/item:text-navy-900">{child.label}</div>
                            <div className="text-xs text-navy-500 leading-tight mt-0.5">{child.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-body font-medium text-navy-700 hover:text-navy-900 transition-colors rounded-lg hover:bg-navy-50"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/free-assessment"
              className="hidden md:inline-flex items-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white text-sm font-body font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-cta hover:-translate-y-0.5"
            >
              Free Assessment
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-navy-700 hover:text-navy-900 hover:bg-navy-50 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-navy-100 bg-white max-h-screen overflow-y-auto">
            <div className="section-container py-4 space-y-1">
              {/* Mobile contact info */}
              <div className="bg-navy-50 rounded-lg p-3 mb-4">
                <a href={`tel:${SITE.phone1}`} className="flex items-center gap-2 text-sm font-body font-semibold text-navy-800 mb-1">
                  <Phone size={14} /> {SITE.phone1}
                </a>
                <p className="text-xs text-navy-500">{SITE.hours}</p>
              </div>

              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-body font-semibold text-navy-800 hover:bg-navy-50 rounded-lg"
                    >
                      {link.label}
                      <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {servicesOpen && (
                      <div className="ml-3 mt-1 space-y-0.5">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 text-sm font-body font-medium text-navy-600 hover:text-navy-900 hover:bg-navy-50 rounded-lg"
                          >
                            <span className="text-sm">{child.icon}</span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm font-body font-semibold text-navy-800 hover:bg-navy-50 rounded-lg"
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="pt-3">
                <Link
                  href="/free-assessment"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center bg-crimson-500 text-white font-body font-semibold py-3 px-4 rounded-lg text-sm"
                >
                  Get Free Visa Assessment →
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
