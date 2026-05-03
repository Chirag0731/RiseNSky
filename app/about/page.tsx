import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { PageHero, TrustBar, StatBadge, AssessmentForm } from '@/components/ui/index'
import { STATS, SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us -- Rise N Sky Immigration',
  description: 'Learn about Rise N Sky Immigration -- our story, our team, and our commitment to ethical, regulated Canadian immigration consulting since 2009.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Rise N Sky"
        title="15+ Years of Trusted Immigration Guidance"
        subtitle="Founded with a mission to make Canadian immigration accessible, transparent, and dignified -- for every individual and family we serve."
      />

      <TrustBar />

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-3">Our Story</p>
              <h2 className="section-title mb-6">Built on Trust. Driven by Purpose.</h2>
              <p className="font-body text-navy-600 text-lg leading-relaxed mb-5">
                Rise N Sky Immigration was established with a singular purpose: to guide individuals and families through Canada's complex immigration system with clarity, honesty, and compassion.
              </p>
              <p className="font-body text-navy-600 leading-relaxed mb-5">
                Over 15 years, we have built a reputation as one of the most trusted immigration consulting practices serving clients from Canada, India, and across the globe. Our clients come to us because they've heard our name from a friend, a family member, or a colleague who trusted us with the most important decision of their lives.
              </p>
              <p className="font-body text-navy-600 leading-relaxed mb-8">
                From our offices in Etobicoke, Ontario and Ahmedabad, Gujarat, we have helped over 5,000 individuals successfully navigate study visas, work permits, permanent residency, family sponsorships, and more -- always with integrity at the centre.
              </p>
              <div className="space-y-3">
                {[
                  'CICC-Registered Regulated Canadian Immigration Consultants (RCICs)',
                  'IRCC-aligned processes and best practices',
                  'Transparent fee structures -- no hidden costs',
                  'Dedicated case manager for every client',
                  'Canada & India office network',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="font-body text-navy-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-navy-50 rounded-2xl p-8 text-center">
                  <StatBadge value={s.value} label={s.label} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-off-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">Our Values</p>
            <h2 className="section-title mb-4">What Guides Everything We Do</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Honesty First', desc: 'We tell you the truth about your case -- even when it\'s not what you want to hear. False hope helps no one.' },
              { icon: '🔒', title: 'Confidentiality', desc: 'Every piece of your information is handled with strict privacy and security. Your trust is our highest obligation.' },
              { icon: '⚖️', title: 'Ethical Practice', desc: 'All our consultants operate in full compliance with CICC standards. We never cut corners.' },
              { icon: '❤️', title: 'Client-Centred', desc: 'We remember that behind every application is a person with dreams, family, and a future. We treat every case with that in mind.' },
            ].map((v) => (
              <div key={v.title} className="card p-6 text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-heading text-navy-900 text-lg font-semibold mb-2">{v.title}</h3>
                <p className="font-body text-navy-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">Our Locations</p>
            <h2 className="section-title mb-4">Two Offices. One Commitment.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🇨🇦</span>
                <div>
                  <h3 className="font-heading text-navy-900 text-xl font-semibold">Canada -- Head Office</h3>
                  <p className="font-body text-navy-500 text-sm">Etobicoke, Ontario</p>
                </div>
              </div>
              <p className="font-body text-navy-600 text-sm mb-4">{SITE.address.full}</p>
              <p className="font-body text-navy-600 text-sm mb-1">📞 {SITE.phone1} · {SITE.phone2}</p>
              <p className="font-body text-navy-600 text-sm mb-4">✉️ {SITE.email}</p>
              <p className="font-body text-navy-500 text-xs">🕐 {SITE.hours}</p>
            </div>
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🇮🇳</span>
                <div>
                  <h3 className="font-heading text-navy-900 text-xl font-semibold">India -- Branch Office</h3>
                  <p className="font-body text-navy-500 text-sm">Ahmedabad, Gujarat</p>
                </div>
              </div>
              <p className="font-body text-navy-600 text-sm mb-4">{SITE.india.address}</p>
              <p className="font-body text-navy-600 text-sm">📞 {SITE.india.phone}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment CTA */}
      <section className="section-padding bg-navy-950">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-white text-3xl md:text-4xl font-bold mb-4">Get Your Free Immigration Assessment</h2>
              <p className="font-body text-navy-300 text-lg leading-relaxed mb-6">
                Not sure which immigration pathway is right for you? Submit your details and our team will review your profile and suggest the best route to Canada.
              </p>
              <p className="font-body text-navy-400 text-sm">No fees. No commitment. Just honest guidance.</p>
            </div>
            <div className="bg-white rounded-2xl p-8">
              <AssessmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
