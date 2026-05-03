import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import { PageHero, TrustBar, TestimonialCard, AssessmentForm } from '@/components/ui/index'
import { TESTIMONIALS, STATS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Client Testimonials & Success Stories | Rise N Sky Immigration',
  description: 'Read real stories from clients who successfully immigrated to Canada with Rise N Sky Immigration. Study visas, PR, work permits, spousal sponsorship and more.',
  alternates: { canonical: '/testimonials' },
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        label="Client Stories"
        title="Real People. Real Results. Real Canada."
        subtitle="We measure our success by the lives we've helped transform. Here are some of the thousands of families, students, and workers we've guided to Canada."
        cta={false}
      />
      <TrustBar />

      {/* Stats bar */}
      <section className="bg-white py-10 border-b border-navy-100">
        <div className="section-container">
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="stat-number">{s.value}</p>
                <p className="font-body text-navy-600 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-off-white">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
            {/* Duplicate for fuller grid */}
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={`${t.name}-2`} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Video testimonials placeholder */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="section-label mb-3">Video Stories</p>
            <h2 className="section-title mb-4">Watch Our Clients' Stories</h2>
            <p className="section-subtitle">Hear directly from the people whose lives were changed by a successful immigration journey.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {['Gurpreet Study Visa Journey', 'Maria Work Permit Story', 'The Sharma Family PR Approval'].map((title) => (
              <div key={title} className="bg-navy-950 rounded-2xl aspect-video flex flex-col items-center justify-center cursor-pointer group hover:bg-navy-800 transition-colors">
                <div className="w-14 h-14 rounded-full bg-crimson-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <p className="font-body text-white text-sm font-semibold text-center px-4">{title}</p>
                <p className="font-body text-navy-400 text-xs mt-1">2:30 min</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews badge */}
      <section className="bg-navy-50 py-12">
        <div className="section-container max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            {Array.from({length:5}).map((_,i)=>(
              <Star key={i} size={28} className="fill-gold-400 text-gold-400" />
            ))}
          </div>
          <p className="font-heading text-navy-900 text-2xl font-semibold mb-2">Rated 5.0 on Google Reviews</p>
          <p className="font-body text-navy-600 mb-6">Based on 200+ verified client reviews</p>
          <Link href="/free-assessment" className="inline-flex items-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white font-body font-semibold px-8 py-4 rounded-lg transition-colors shadow-cta">
            Join Our Success Stories <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
