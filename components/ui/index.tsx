'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Star, CheckCircle, ArrowRight, ChevronDown } from 'lucide-react'

// ─── AssessmentForm ────────────────────────────────────────
export function AssessmentForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-green-600" size={32} />
        </div>
        <h3 className="font-heading text-navy-900 text-xl font-semibold mb-2">Assessment Submitted!</h3>
        <p className="font-body text-navy-600 text-sm">Our team will review your profile and contact you within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label className="form-label">Full Name *</label>
          <input required className="form-input" type="text" placeholder="John Smith" />
        </div>
        <div>
          <label className="form-label">Email Address *</label>
          <input required className="form-input" type="email" placeholder="john@email.com" />
        </div>
        <div>
          <label className="form-label">Phone / WhatsApp</label>
          <input className="form-input" type="tel" placeholder="+1 647 000 0000" />
        </div>
        <div>
          <label className="form-label">Country of Residence *</label>
          <select required className="form-input">
            <option value="">Select country...</option>
            <option>India</option>
            <option>Philippines</option>
            <option>Nigeria</option>
            <option>China</option>
            <option>Mexico</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="form-label">Visa Type *</label>
          <select required className="form-input">
            <option value="">Select visa type...</option>
            <option>Study Visa</option>
            <option>Work Permit</option>
            <option>Permanent Residency</option>
            <option>Visitor Visa</option>
            <option>Spousal Sponsorship</option>
            <option>Super Visa</option>
            <option>PGWP</option>
            <option>Citizenship</option>
            <option>LMIA</option>
            <option>Other / Not Sure</option>
          </select>
        </div>
        <div>
          <label className="form-label">Highest Education</label>
          <select className="form-input">
            <option value="">Select...</option>
            <option>High School</option>
            <option>Diploma / Certificate</option>
            <option>Bachelor's Degree</option>
            <option>Master's Degree</option>
            <option>PhD / Doctorate</option>
          </select>
        </div>
      </div>
      {!compact && (
        <div>
          <label className="form-label">Tell us more about your situation</label>
          <textarea
            className="form-input min-h-[100px] resize-none"
            placeholder="Briefly describe your immigration goals, previous applications, or any concerns..."
          />
        </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-crimson-500 hover:bg-crimson-600 disabled:opacity-70 text-white font-body font-semibold py-3.5 px-6 rounded-lg transition-all duration-200 shadow-cta flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Submitting...
          </>
        ) : (
          <>Submit Free Assessment <ArrowRight size={18} /></>
        )}
      </button>
      <p className="text-xs font-body text-navy-400 text-center">
        No obligation. We respond within 24 business hours.
      </p>
    </form>
  )
}

// ─── ServiceCard ───────────────────────────────────────────
export function ServiceCard({
  icon,
  title,
  description,
  href,
}: {
  icon: string
  title: string
  description: string
  href: string
}) {
  return (
    <Link
      href={href}
      className="card p-6 block group cursor-pointer"
    >
      <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center text-2xl mb-4 group-hover:bg-navy-900 transition-colors duration-300">
        {icon}
      </div>
      <h3 className="font-heading text-navy-900 text-lg font-semibold mb-2">{title}</h3>
      <p className="font-body text-navy-600 text-sm leading-relaxed mb-4">{description}</p>
      <div className="flex items-center gap-1.5 text-crimson-500 font-body font-semibold text-sm group-hover:gap-2.5 transition-all">
        Learn more <ArrowRight size={14} />
      </div>
    </Link>
  )
}

// ─── TestimonialCard ───────────────────────────────────────
export function TestimonialCard({
  name,
  location,
  visa,
  rating,
  text,
}: {
  name: string
  location: string
  visa: string
  rating: number
  text: string
}) {
  return (
    <div className="card p-6 h-full flex flex-col">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
        ))}
      </div>
      <p className="font-body text-navy-700 text-sm leading-relaxed flex-1 mb-5 italic">"{text}"</p>
      <div className="border-t border-navy-100 pt-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-hero-gradient flex items-center justify-center text-white font-heading font-semibold text-sm flex-shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-body font-semibold text-navy-900 text-sm">{name}</p>
          <p className="font-body text-navy-500 text-xs">{location}</p>
          <span className="inline-block mt-0.5 bg-navy-50 text-navy-600 text-xs font-body font-medium px-2 py-0.5 rounded-full">{visa}</span>
        </div>
      </div>
    </div>
  )
}

// ─── StatBadge ─────────────────────────────────────────────
export function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="stat-number">{value}</div>
      <div className="font-body text-navy-600 text-sm mt-1">{label}</div>
    </div>
  )
}

// ─── PageHero ──────────────────────────────────────────────
export function PageHero({
  label,
  title,
  subtitle,
  cta = true,
}: {
  label: string
  title: string
  subtitle: string
  cta?: boolean
}) {
  return (
    <section className="bg-hero-gradient hero-pattern py-20 md:py-28">
      <div className="section-container text-center max-w-3xl mx-auto">
        <p className="section-label text-red-300 mb-4">{label}</p>
        <h1 className="font-heading text-white text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-6">{title}</h1>
        <p className="font-body text-navy-200 text-lg md:text-xl leading-relaxed mb-8">{subtitle}</p>
        {cta && (
          <Link
            href="/free-assessment"
            className="inline-flex items-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white font-body font-semibold px-8 py-4 rounded-lg transition-all duration-200 shadow-cta text-sm md:text-base"
          >
            Get Free Visa Assessment <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </section>
  )
}

// ─── TrustBar ──────────────────────────────────────────────
export function TrustBar() {
  const items = [
    { icon: '🏛️', text: 'CICC Registered RCICs' },
    { icon: '✅', text: 'IRCC-Aligned Process' },
    { icon: '🔒', text: 'Confidential & Secure' },
    { icon: '🇨🇦', text: '15+ Years in Canada' },
    { icon: '🌏', text: 'Canada & India Offices' },
    { icon: '⭐', text: '5,000+ Cases Handled' },
  ]

  return (
    <section className="bg-navy-50 border-y border-navy-100 py-5">
      <div className="section-container">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {items.map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span className="text-base">{item.icon}</span>
              <span className="font-body text-navy-700 text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FAQ Accordion ─────────────────────────────────────────
export function FAQAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="border border-navy-100 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-navy-50 transition-colors"
          >
            <span className="font-body font-semibold text-navy-800 text-sm md:text-base">{faq.q}</span>
            <ChevronDown
              size={18}
              className={`text-navy-500 flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
            />
          </button>
          <div className={`faq-answer ${open === i ? 'open' : ''}`}>
            <p className="font-body text-navy-600 text-sm leading-relaxed px-6 pb-5">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── ProcessStep ───────────────────────────────────────────
export function ProcessStep({
  step,
  title,
  description,
  icon,
  isLast = false,
}: {
  step: string
  title: string
  description: string
  icon: string
  isLast?: boolean
}) {
  return (
    <div className="flex flex-col items-center text-center relative">
      {!isLast && <div className="step-connector hidden lg:block" />}
      <div className="w-16 h-16 rounded-2xl bg-hero-gradient flex items-center justify-center text-2xl mb-4 shadow-card z-10">
        {icon}
      </div>
      <div className="bg-crimson-500 text-white font-body font-bold text-xs px-2.5 py-0.5 rounded-full mb-3">
        Step {step}
      </div>
      <h3 className="font-heading text-navy-900 text-lg font-semibold mb-2">{title}</h3>
      <p className="font-body text-navy-600 text-sm leading-relaxed max-w-[180px]">{description}</p>
    </div>
  )
}

// ─── BlogCard ──────────────────────────────────────────────
export function BlogCard({
  slug,
  title,
  excerpt,
  date,
  category,
  readTime,
}: {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
}) {
  return (
    <Link href={`/blog/${slug}`} className="card block group overflow-hidden">
      <div className="h-44 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="font-heading text-white text-9xl font-bold">{category.charAt(0)}</div>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-crimson-500 text-white font-body font-semibold text-xs px-3 py-1 rounded-full">{category}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-body text-navy-400 text-xs">{new Date(date).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          <span className="text-navy-300">·</span>
          <span className="font-body text-navy-400 text-xs">{readTime}</span>
        </div>
        <h3 className="font-heading text-navy-900 text-base font-semibold mb-2 group-hover:text-navy-700 transition-colors line-clamp-2">{title}</h3>
        <p className="font-body text-navy-600 text-sm leading-relaxed line-clamp-2 mb-4">{excerpt}</p>
        <div className="flex items-center gap-1.5 text-crimson-500 font-body font-semibold text-sm group-hover:gap-3 transition-all">
          Read more <ArrowRight size={14} />
        </div>
      </div>
    </Link>
  )
}
