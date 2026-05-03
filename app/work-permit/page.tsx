import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { PageHero, TrustBar, AssessmentForm, FAQAccordion } from '@/components/ui/index'

// ── Work Permit Page ──────────────────────────────────────
export const metadata: Metadata = {
  title: 'Canada Work Permit | Rise N Sky Immigration',
  description: 'Apply for a Canadian work permit with RCIC guidance. Closed & open work permits, IEC, CUSMA, and employer-sponsored permits. Expert support from Rise N Sky.',
  alternates: { canonical: '/work-permit' },
}

const workFAQs = [
  { q: 'What is the difference between a closed and open work permit?', a: 'A closed work permit ties you to a specific employer, location, and job. An open work permit lets you work for most Canadian employers without restriction. Open work permits are available in specific circumstances like Post-Graduate Work Permits or spousal open work permits.' },
  { q: 'Do I need a job offer to get a Canadian work permit?', a: 'Not always. Many work permits require a job offer and an LMIA (Labour Market Impact Assessment), but open work permits and some LMIA-exempt categories do not require a job offer.' },
  { q: 'Can my family come with me on a work permit?', a: 'Yes. Your spouse may be eligible for an open spousal work permit, and your children can apply for student permits to study in Canada while you hold a work permit.' },
  { q: 'How long can I stay in Canada on a work permit?', a: 'Most work permits are issued for the duration of your employment contract plus a short period. They can often be renewed or extended from within Canada if your employment continues.' },
]

export default function WorkPermitPage() {
  return (
    <>
      <PageHero
        label="Work Permit"
        title="Work in Canada -- Legally and Confidently"
        subtitle="Whether you have a job offer or are exploring open work permit options, our team guides you through every work permit pathway available under Canadian immigration law."
      />
      <TrustBar />
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-label mb-3">Work Permit Categories</p>
              <h2 className="section-title mb-6">The Right Work Permit for Your Situation</h2>
              <p className="font-body text-navy-600 text-lg leading-relaxed mb-8">
                Canada offers multiple work permit pathways depending on your situation, your employer, and your immigration goals. We assess your profile and recommend the most suitable category.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: '📋', title: 'LMIA-Based Closed', desc: 'Employer-sponsored permits backed by a positive LMIA.' },
                  { icon: '🔓', title: 'Open Work Permit', desc: 'PGWP, IEC, bridging, spousal & more.' },
                  { icon: '🤝', title: 'LMIA-Exempt', desc: 'CUSMA (NAFTA), intra-company transfers, reciprocal agreements.' },
                  { icon: '🌐', title: 'IEC -- Working Holiday', desc: 'Youth mobility agreements for eligible countries.' },
                ].map((c) => (
                  <div key={c.title} className="card p-5">
                    <div className="text-2xl mb-2">{c.icon}</div>
                    <h4 className="font-body font-bold text-navy-900 text-sm mb-1">{c.title}</h4>
                    <p className="font-body text-navy-600 text-xs">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-heading text-navy-900 text-xl font-semibold">Why Choose Rise N Sky for Your Work Permit?</h3>
              {[
                'We identify the right work permit category for your specific situation',
                'LMIA application support for employers and workers',
                'Expertise in LMIA-exempt categories and CUSMA provisions',
                'Open work permit guidance for PGWP, IEC, and spousal cases',
                'Transparent timelines and honest eligibility assessment',
                'Complete document preparation and application filing',
                'Follow-up with IRCC and response to additional document requests',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="font-body text-navy-700 text-sm">{item}</span>
                </div>
              ))}
              <div className="pt-4">
                <Link href="/free-assessment" className="btn-primary">
                  Get Free Work Permit Assessment <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding bg-navy-50">
        <div className="section-container max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Work Permit FAQs</h2>
          </div>
          <FAQAccordion faqs={workFAQs} />
        </div>
      </section>
      <section className="section-padding bg-navy-950">
        <div className="section-container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-white text-3xl font-bold mb-4">Start Your Work Permit Application</h2>
              <p className="font-body text-navy-300 text-lg">Get a free assessment and let our team identify the best work permit pathway for your unique situation.</p>
            </div>
            <div className="bg-white rounded-2xl p-8"><AssessmentForm compact /></div>
          </div>
        </div>
      </section>
    </>
  )
}
