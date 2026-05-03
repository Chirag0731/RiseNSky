import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { PageHero, TrustBar, AssessmentForm } from '@/components/ui/index'
import { PROCESS_STEPS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Canadian Immigration Process Guide | Rise N Sky Immigration',
  description: 'Step-by-step guide to the Canadian immigration process. Learn how Rise N Sky Immigration guides you from assessment to arrival in Canada.',
  alternates: { canonical: '/immigration-process' },
}

export default function ImmigrationProcessPage() {
  return (
    <>
      <PageHero
        label="Immigration Process"
        title="Your Roadmap to Canada -- Step by Step"
        subtitle="We simplify the complex. Here's exactly how the immigration process works when you partner with Rise N Sky -- from your first inquiry to landing in Canada."
      />
      <TrustBar />

      {/* Steps */}
      <section className="section-padding bg-white">
        <div className="section-container max-w-4xl mx-auto">
          <div className="space-y-8">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.step} className="flex gap-6 md:gap-10 items-start">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-hero-gradient flex items-center justify-center text-2xl shadow-card">
                    {step.icon}
                  </div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <div className="w-0.5 h-12 bg-gradient-to-b from-navy-800 to-transparent mt-3" />
                  )}
                </div>
                <div className="pt-2 pb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-crimson-500 text-white font-body font-bold text-xs px-2.5 py-0.5 rounded-full">Step {step.step}</span>
                    <h3 className="font-heading text-navy-900 text-xl font-semibold">{step.title}</h3>
                  </div>
                  <p className="font-body text-navy-600 leading-relaxed mb-4">{step.description}</p>
                  <div className="bg-navy-50 rounded-xl p-4">
                    <p className="font-body text-navy-700 text-sm font-semibold mb-2">What we do at this stage:</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {[
                        step.step === '01' ? ['Review your full profile', 'Assess all eligible pathways', 'Provide honest eligibility feedback', 'Recommend the best strategy'] :
                        step.step === '02' ? ['Deep-dive consultation call', 'Explain costs & timelines', 'Identify risk factors', 'Create your personalized plan'] :
                        step.step === '03' ? ['Provide tailored document checklist', 'Review every document', 'Prepare supporting letters', 'Ensure IRCC compliance'] :
                        step.step === '04' ? ['Complete IRCC forms accurately', 'Pay fees on your behalf', 'Submit via official IRCC portal', 'Confirm receipt of application'] :
                        step.step === '05' ? ['Monitor application status', 'Respond to IRCC requests', 'Biometrics appointment support', 'Regular updates to you'] :
                        ['Guide port of entry process', 'Explain PR card timeline', 'Settlement resources & tips', 'Ongoing post-landing support']
                      ].flat().map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle size={14} className="text-green-600 flex-shrink-0" />
                          <span className="font-body text-navy-600 text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Timelines */}
      <section className="section-padding bg-navy-50">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">Typical Timelines</p>
            <h2 className="section-title mb-4">How Long Does Immigration Take?</h2>
            <p className="section-subtitle">These are approximate processing times based on current IRCC data. Actual timelines may vary.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { visa: 'Study Permit', time: '8–16 weeks', note: 'SDS stream: ~20 business days' },
              { visa: 'Visitor Visa (TRV)', time: '4–16 weeks', note: 'Varies significantly by country' },
              { visa: 'Work Permit (LMIA-based)', time: '3–6 months', note: 'Includes LMIA processing' },
              { visa: 'Express Entry PR', time: '~6 months', note: 'After Invitation to Apply (ITA)' },
              { visa: 'Spousal Sponsorship', time: '12–20 months', note: 'Inland vs. outland varies' },
              { visa: 'Super Visa', time: '8–26 weeks', note: 'Multi-year processing targets' },
              { visa: 'Canadian Citizenship', time: '12–24 months', note: 'After meeting residency requirements' },
              { visa: 'PGWP', time: '~5 months', note: 'Apply before study permit expires' },
              { visa: 'PNP (Provincial Nominee)', time: '15–19 months', note: 'Varies by province & stream' },
            ].map((item) => (
              <div key={item.visa} className="bg-white rounded-xl p-5 border border-navy-100">
                <h4 className="font-body font-bold text-navy-900 text-sm mb-1">{item.visa}</h4>
                <p className="stat-number text-2xl mb-1">{item.time}</p>
                <p className="font-body text-navy-500 text-xs">{item.note}</p>
              </div>
            ))}
          </div>
          <p className="text-center font-body text-navy-500 text-xs mt-6">
            * Timelines are estimates based on IRCC service standards and may change. Source: IRCC.gc.ca
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy-950">
        <div className="section-container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-white text-3xl md:text-4xl font-bold mb-4">Ready to Begin Your Process?</h2>
              <p className="font-body text-navy-300 text-lg leading-relaxed">Submit your free assessment and we'll walk you through the exact steps for your specific immigration pathway.</p>
            </div>
            <div className="bg-white rounded-2xl p-8"><AssessmentForm compact /></div>
          </div>
        </div>
      </section>
    </>
  )
}
