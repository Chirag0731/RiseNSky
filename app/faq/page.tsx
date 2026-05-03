import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero, TrustBar, FAQAccordion } from '@/components/ui/index'
import { FAQS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Rise N Sky Immigration',
  description: 'Answers to the most common Canadian immigration questions -- study visas, work permits, Express Entry, spousal sponsorship, PR, and more. From Rise N Sky\'s registered consultants.',
  alternates: { canonical: '/faq' },
}

const CATEGORY_FAQS = [
  {
    category: 'Study Visa',
    faqs: [
      { q: 'How early should I apply for a Canadian study permit?', a: 'We recommend applying at least 3–4 months before your program start date. SDS-eligible applicants may apply 2–3 months out, but earlier is always safer.' },
      { q: 'Can I apply for a study permit before receiving my acceptance letter?', a: 'No. A valid acceptance letter from a Designated Learning Institution (DLI) is a mandatory requirement for a study permit application.' },
      { q: 'What if I want to change my program or school after getting my study permit?', a: 'You can change your program or DLI in many cases without reapplying, but certain changes may require a new or amended study permit. Contact us to assess your specific situation.' },
    ],
  },
  {
    category: 'Work Permits',
    faqs: [
      { q: 'What is an LMIA and why is it needed?', a: 'A Labour Market Impact Assessment (LMIA) is a document that Canadian employers must obtain before hiring foreign workers in most cases. It confirms that no qualified Canadian citizen or PR was available for the position.' },
      { q: 'Can I change jobs while on a closed work permit?', a: 'A closed work permit ties you to a specific employer. To change jobs, you typically need a new work permit. In some cases, you may be eligible for an open work permit.' },
    ],
  },
  {
    category: 'Permanent Residency',
    faqs: [
      { q: 'What is a CRS score and how is it calculated?', a: 'The Comprehensive Ranking System (CRS) is a points-based system used to rank Express Entry candidates. Points are awarded based on factors including age, education, work experience, language scores, and adaptability.' },
      { q: 'What happens after I receive an ITA (Invitation to Apply)?', a: 'After receiving an ITA, you have 60 days to submit a complete PR application. All documents must be uploaded online through your IRCC account. Our team prepares everything to meet the deadline accurately.' },
    ],
  },
  {
    category: 'Spousal & Family',
    faqs: [
      { q: 'Can my spouse work in Canada while waiting for sponsorship approval?', a: 'In many inland spousal sponsorship cases, the sponsored spouse can apply for an open spousal work permit (OSWP), allowing full work authorization while PR is processing.' },
      { q: 'Can I sponsor my parents to come to Canada?', a: 'Yes. Canadian citizens and PRs can sponsor parents and grandparents. The Super Visa is a temporary option, while the Parents and Grandparents Program (PGP) offers permanent residency. PGP slots are limited and draw-based.' },
    ],
  },
  {
    category: 'Refusals & Appeals',
    faqs: [
      { q: 'My application was refused. Can I reapply?', a: 'Yes, in most cases. Refusals are common and often addressable. Our team analyzes the refusal reason, identifies what was deficient, and prepares a stronger reapplication or GCMS notes request.' },
      { q: 'What is a Judicial Review?', a: 'A Judicial Review is a legal process where a Federal Court reviews an IRCC decision. It is typically pursued when there is a legal or procedural error in how a decision was made. This requires working with an immigration lawyer, which we can coordinate.' },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      <PageHero
        label="FAQ"
        title="Your Immigration Questions -- Answered"
        subtitle="We've compiled answers to the questions our clients ask most often. Can't find what you're looking for? Submit a free assessment and we'll answer personally."
        cta={false}
      />
      <TrustBar />

      <section className="section-padding bg-white">
        <div className="section-container max-w-4xl mx-auto">
          {/* General FAQs */}
          <div className="mb-16">
            <h2 className="font-heading text-navy-900 text-2xl font-semibold mb-6">General Questions</h2>
            <FAQAccordion faqs={FAQS} />
          </div>

          {/* Category FAQs */}
          {CATEGORY_FAQS.map((cat) => (
            <div key={cat.category} className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="font-heading text-navy-900 text-2xl font-semibold">{cat.category}</h2>
                <div className="flex-1 h-px bg-navy-100" />
              </div>
              <FAQAccordion faqs={cat.faqs} />
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="bg-navy-950 py-16">
        <div className="section-container max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-white text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="font-body text-navy-300 text-lg mb-8">
            Every immigration situation is unique. Submit a free assessment and one of our registered consultants will answer your specific questions personally.
          </p>
          <Link href="/free-assessment" className="inline-flex items-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white font-body font-bold px-8 py-4 rounded-lg transition-colors shadow-cta">
            Get Personal Advice -- Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
