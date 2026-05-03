import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import { SITE, SERVICES } from '@/lib/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-white">
      {/* Pre-footer CTA strip */}
      <div className="bg-crimson-500">
        <div className="section-container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-white text-2xl md:text-3xl font-semibold">Ready to Start Your Canadian Journey?</h3>
            <p className="font-body text-red-100 mt-1">Book your free immigration assessment today -- no obligation.</p>
          </div>
          <Link
            href="/free-assessment"
            className="flex-shrink-0 bg-white text-crimson-500 hover:bg-navy-50 font-body font-bold px-8 py-3.5 rounded-lg transition-all duration-200 text-sm"
          >
            Get Free Assessment →
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-heading font-bold text-white text-lg">
                R
              </div>
              <div>
                <div className="font-heading font-bold text-white text-lg">Rise N Sky</div>
                <div className="font-body text-navy-400 text-xs tracking-widest uppercase">Immigration</div>
              </div>
            </Link>
            <p className="font-body text-navy-300 text-sm leading-relaxed mb-6">
              Regulated Canadian immigration consultants helping individuals and families navigate the journey to Canada -- with clarity, integrity, and care.
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: SITE.social.facebook, label: 'Facebook', icon: 'f' },
                { href: SITE.social.instagram, label: 'Instagram', icon: 'ig' },
                { href: SITE.social.linkedin, label: 'LinkedIn', icon: 'in' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-body font-semibold text-white transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body font-bold text-white text-sm tracking-wider uppercase mb-5">Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 8).map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="font-body text-navy-300 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-crimson-500 group-hover:bg-white transition-colors"></span>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-bold text-white text-sm tracking-wider uppercase mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Vision & Mission', href: '/vision-mission' },
                { label: 'Immigration Process', href: '/immigration-process' },
                { label: 'Free Assessment', href: '/free-assessment' },
                { label: 'Testimonials', href: '/testimonials' },
                { label: 'Blog & News', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Client Login', href: '/login' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-body text-navy-300 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-crimson-500 group-hover:bg-white transition-colors"></span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-bold text-white text-sm tracking-wider uppercase mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-crimson-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-body text-navy-200 text-xs font-semibold uppercase tracking-wide mb-0.5">Canada (Head Office)</p>
                  <p className="font-body text-navy-300 text-sm leading-relaxed">{SITE.address.full}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-crimson-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-body text-navy-200 text-xs font-semibold uppercase tracking-wide mb-0.5">India (Branch)</p>
                  <p className="font-body text-navy-300 text-sm leading-relaxed">{SITE.india.address}</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-crimson-400 flex-shrink-0" />
                <div>
                  <a href={`tel:${SITE.phone1}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.phone1}</a>
                  <a href={`tel:${SITE.phone2}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.phone2}</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-crimson-400 flex-shrink-0" />
                <div>
                  <a href={`mailto:${SITE.email}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.email}</a>
                  <a href={`mailto:${SITE.emailStudent}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.emailStudent}</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-crimson-400 flex-shrink-0" />
                <p className="font-body text-navy-300 text-sm">{SITE.hours}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="section-container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-navy-500 text-xs text-center md:text-left">
            © {currentYear} {SITE.name}. All rights reserved. Regulated Canadian Immigration Consultants (RCIC) -- CICC Member.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="font-body text-navy-500 hover:text-navy-300 text-xs transition-colors">Privacy Policy</Link>
            <span className="text-navy-600">·</span>
            <Link href="/faq" className="font-body text-navy-500 hover:text-navy-300 text-xs transition-colors">FAQ</Link>
            <span className="text-navy-600">·</span>
            <a href="https://www.canada.ca/en/immigration-refugees-citizenship.html" target="_blank" rel="noopener noreferrer" className="font-body text-navy-500 hover:text-navy-300 text-xs transition-colors flex items-center gap-1">
              IRCC <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
