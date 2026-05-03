import type { Metadata } from 'next'
import { CheckCircle, Phone, MessageCircle } from 'lucide-react'
import { AssessmentForm, TrustBar } from '@/components/ui/index'
import { SITE, TESTIMONIALS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Free Immigration Assessment | Rise N Sky Immigration',
  description: 'Get a free Canadian immigration assessment from registered consultants. We\'ll review your eligibility across all pathways -- study visa, PR, work permit, and more. No obligation.',
  alternates: { canonical: '/free-assessment' },
}

export default function FreeAssessmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient hero-pattern py-16 md:py-24">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 font-body text-xs font-semibold px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow"></span>
                100% Free -- No Obligation
              </div>
              <h1 className="font-heading text-white text-4xl md:text-5xl font-bold mb-6 text-balance">
                Start with a Free Immigration Assessment
              </h1>
              <p className="font-body text-navy-200 text-lg leading-relaxed mb-8">
                Our registered Canadian immigration consultants will review your profile and identify the best pathways available to you -- completely free of charge.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  'Personal review by a qualified RCIC',
                  'Identify the best immigration pathway for you',
                  'Understand your eligibility and realistic timelines',
                  'No pressure, no commitment required',
                  'Response within 24 business hours',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
                    <span className="font-body text-navy-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <p className="font-body font-bold text-white text-sm mb-4">Prefer to talk to someone right away?</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${SITE.phone1}`}
                    className="flex items-center justify-center gap-2 bg-white text-navy-900 hover:bg-navy-50 font-body font-semibold py-3 px-5 rounded-lg text-sm transition-colors"
                  >
                    <Phone size={16} /> {SITE.phone1}
                  </a>
                  <a
                    href={`https://wa.me/${SITE.whatsapp.replace(/\D/g,'')}?text=Hi, I'd like to discuss my immigration options.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb85a] text-white font-body font-semibold py-3 px-5 rounded-lg text-sm transition-colors"
                  >
                    <MessageCircle size={16} /> WhatsApp Us
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Full Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="font-heading text-navy-900 text-2xl font-bold mb-1">Submit Your Assessment</h2>
              <p className="font-body text-navy-500 text-sm mb-6">Fill in the form and we'll get back to you within 24 hours.</p>
              <AssessmentForm />
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="section-container max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">What Happens Next</p>
            <h2 className="section-title mb-4">Here's What to Expect After You Submit</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', icon: '📋', title: 'We Review Your Profile', desc: 'A qualified RCIC personally reviews your submission and assesses your eligibility across all Canadian immigration programs.' },
              { step: '2', icon: '📞', title: 'We Contact You', desc: 'Within 24 business hours, a consultant will reach out to you via phone, email, or WhatsApp to discuss your options.' },
              { step: '3', icon: '🗺️', title: 'You Get a Clear Plan', desc: 'We outline your best immigration pathway, realistic timeline, required documents, and estimated costs -- transparently.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-navy-50 flex items-center justify-center text-3xl mx-auto mb-4">{item.icon}</div>
                <div className="bg-crimson-500 text-white font-body font-bold text-xs px-3 py-1 rounded-full inline-block mb-3">Step {item.step}</div>
                <h3 className="font-heading text-navy-900 text-lg font-semibold mb-2">{item.title}</h3>
                <p className="font-body text-navy-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof snippet */}
      <section className="bg-navy-50 py-12">
        <div className="section-container max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({length:5}).map((_,i)=>(
              <span key={i} className="text-gold-400 text-xl">★</span>
            ))}
          </div>
          <blockquote className="font-heading text-navy-900 text-xl font-medium italic mb-4">
            "{TESTIMONIALS[0].text.substring(0, 120)}..."
          </blockquote>
          <p className="font-body font-semibold text-navy-700 text-sm">{TESTIMONIALS[0].name} -- {TESTIMONIALS[0].location}</p>
          <p className="font-body text-navy-500 text-xs mt-1">{TESTIMONIALS[0].visa}</p>
        </div>
      </section>
    </>
  )
}
