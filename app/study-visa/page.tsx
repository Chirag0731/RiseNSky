import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { PageHero, TrustBar, AssessmentForm, FAQAccordion } from '@/components/ui/index'

export const metadata: Metadata = {
  title: 'Canada Study Visa (Student Permit) | Rise N Sky Immigration',
  description: 'Apply for a Canadian student permit with expert RCIC support. Study visa guidance for international students -- documents, eligibility, SDS stream, and PGWP planning.',
  alternates: { canonical: '/study-visa' },
}

const studyFAQs = [
  { q: 'What is the difference between a study permit and a student visa?', a: 'A study permit authorizes you to study in Canada. A student visa (TRV) allows you to enter Canada. Most international students need both. Some countries (including the US) don\'t need a TRV.' },
  { q: 'What is the Student Direct Stream (SDS)?', a: 'The SDS is a faster processing stream for students from eligible countries (India, China, Philippines, Vietnam, etc.) who meet specific requirements including a valid GIC, IELTS 6.0+, and acceptance to a DLI.' },
  { q: 'Can I work while studying in Canada?', a: 'Yes -- most study permit holders can work up to 20 hours per week off-campus during academic sessions and full-time during scheduled breaks. On-campus work is generally unrestricted.' },
  { q: 'What happens to my study permit if my visa is refused?', a: 'A refusal can often be addressed. Common reasons include insufficient financial proof, ties to home country, and incomplete documents. Our team analyzes the refusal reason and prepares a stronger application.' },
]

export default function StudyVisaPage() {
  return (
    <>
      <PageHero
        label="Study Visa (Student Permit)"
        title="Study in Canada -- We'll Handle the Visa"
        subtitle="Canada is one of the world's top study destinations. We help students from India, the Philippines, Nigeria, and around the globe secure their Canadian student permits."
      />
      <TrustBar />

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-label mb-3">Study Permit Guidance</p>
              <h2 className="section-title mb-6">Expert Support from Application to Arrival</h2>
              <p className="font-body text-navy-600 text-lg leading-relaxed mb-5">
                A Canadian student permit allows international students to study at a Designated Learning Institution (DLI) in Canada. Whether you're attending a college, university, or vocational program, we guide you through every requirement.
              </p>
              <p className="font-body text-navy-600 leading-relaxed mb-8">
                Our consultants are experienced with both the regular stream and the Student Direct Stream (SDS), helping clients from India and other eligible countries benefit from faster processing times.
              </p>
              <div className="space-y-3">
                {[
                  'Acceptance letter from a DLI',
                  'Proof of financial support',
                  'Valid passport',
                  'Language proficiency scores (if applicable)',
                  'Biometrics (required for most countries)',
                  'Medical exam (if required)',
                  'Clean criminal background',
                  'Strong ties to home country',
                ].map((req) => (
                  <div key={req} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                    <span className="font-body text-navy-700 text-sm">{req}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              {[
                { icon: '🎓', title: 'Program Eligibility Check', desc: 'We confirm your program and institution qualify under IRCC guidelines before you apply.' },
                { icon: '📋', title: 'Document Preparation', desc: 'Complete document checklist tailored to your country of residence, program, and profile.' },
                { icon: '⚡', title: 'SDS Stream Guidance', desc: 'For eligible countries, we help you qualify for the faster Student Direct Stream processing.' },
                { icon: '📜', title: 'PGWP Planning', desc: 'We plan your study path with your post-graduation work permit eligibility in mind from day one.' },
                { icon: '🔄', title: 'Refusal Reassessment', desc: 'If previously refused, we analyze your case and build a stronger application strategy.' },
              ].map((s) => (
                <div key={s.title} className="card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{s.icon}</div>
                  <div>
                    <h4 className="font-body font-bold text-navy-900 text-sm mb-1">{s.title}</h4>
                    <p className="font-body text-navy-600 text-sm">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-navy-50">
        <div className="section-container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Our Process</p>
            <h2 className="section-title">How We Process Your Study Permit</h2>
          </div>
          <div className="space-y-4">
            {[
              { n: '01', title: 'Free Assessment', desc: 'We assess your eligibility, confirm your DLI, and identify whether SDS applies to you.' },
              { n: '02', title: 'Document Collection', desc: 'We provide a tailored list of required documents and review everything before submission.' },
              { n: '03', title: 'Application Preparation', desc: 'Our team prepares your IMM forms, cover letters, and financial evidence package professionally.' },
              { n: '04', title: 'Online Submission', desc: 'We submit your application to IRCC through the official portal with all required fees.' },
              { n: '05', title: 'Monitoring & Follow-up', desc: 'We track your application, respond to any IRCC queries, and update you throughout.' },
              { n: '06', title: 'Approval & Pre-Arrival', desc: 'Upon approval, we guide you through your port of entry requirements and Canadian arrival process.' },
            ].map((step) => (
              <div key={step.n} className="bg-white rounded-xl p-5 flex items-start gap-5 border border-navy-100">
                <div className="w-8 h-8 rounded-full bg-crimson-500 text-white font-body font-bold text-sm flex items-center justify-center flex-shrink-0">{step.n}</div>
                <div>
                  <h4 className="font-body font-bold text-navy-900 text-sm mb-1">{step.title}</h4>
                  <p className="font-body text-navy-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="section-container max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Common Questions</p>
            <h2 className="section-title">Study Visa FAQs</h2>
          </div>
          <FAQAccordion faqs={studyFAQs} />
        </div>
      </section>

      {/* Assessment CTA */}
      <section className="section-padding bg-navy-950">
        <div className="section-container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-white text-3xl md:text-4xl font-bold mb-4">Ready to Apply for Your Study Permit?</h2>
              <p className="font-body text-navy-300 text-lg leading-relaxed">Submit your free assessment and we'll review your eligibility and guide you through the entire process.</p>
            </div>
            <div className="bg-white rounded-2xl p-8">
              <AssessmentForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
