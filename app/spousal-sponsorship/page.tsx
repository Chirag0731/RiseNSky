import type { Metadata } from 'next'
import { PageHero, TrustBar, AssessmentForm, FAQAccordion } from '@/components/ui/index'
export const metadata: Metadata = { title: 'Spousal & Partner Sponsorship Canada | Rise N Sky', description: 'Reunite with your spouse or partner in Canada. Expert spousal sponsorship guidance from registered immigration consultants.', alternates: { canonical: '/spousal-sponsorship' } }
const faqs = [
  { q: 'Who can I sponsor under spousal sponsorship?', a: 'Canadian citizens or permanent residents can sponsor a spouse, common-law partner (12+ months cohabitation), or conjugal partner (exceptional circumstances preventing cohabitation).' },
  { q: 'How long does spousal sponsorship take?', a: 'Inland spousal sponsorship typically takes 12–18 months. Outland processing times vary by country of origin but is generally 12–20 months. Timelines are subject to IRCC processing volumes.' },
  { q: 'Can my sponsored spouse work while waiting for PR?', a: 'Yes. In many cases, a sponsored inland spouse can apply for an open spousal work permit, allowing them to work in Canada while their PR application is in process.' },
  { q: 'What documents are needed for spousal sponsorship?', a: 'Key documents include proof of relationship (photos, messages, visits), identity documents, financial information for the sponsor, police clearance certificates, and medical exams for the sponsored person.' },
]
export default function SpousalPage() {
  return (<>
    <PageHero label="Spousal Sponsorship" title="Reunite with Your Loved One in Canada" subtitle="Family separation is one of the hardest parts of immigration. Our consultants handle every detail of your spousal sponsorship application so you can focus on what matters -- being together." />
    <TrustBar />
    <section className="section-padding bg-white"><div className="section-container max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        {[{icon:'❤️',title:'Inland Sponsorship',desc:'Sponsor a spouse already living in Canada. They may be eligible for an open work permit while waiting for PR approval.'},{icon:'✈️',title:'Outland Sponsorship',desc:'Sponsor a spouse living outside Canada. Processing occurs in the sponsored spouse\'s home country.'},{icon:'🤝',title:'Common-Law Partners',desc:'12+ months of continuous cohabitation qualifies a partner for sponsorship, same as a spouse.'},{icon:'💑',title:'Conjugal Partners',desc:'For couples who cannot cohabit due to exceptional circumstances such as legal restrictions in the home country.'}].map(c=>(
        <div key={c.title} className="card p-6"><div className="text-3xl mb-3">{c.icon}</div><h3 className="font-heading text-navy-900 text-lg font-semibold mb-2">{c.title}</h3><p className="font-body text-navy-600 text-sm leading-relaxed">{c.desc}</p></div>
        ))}
      </div>
    </div></section>
    <section className="section-padding bg-navy-50"><div className="section-container max-w-3xl mx-auto"><div className="text-center mb-12"><h2 className="section-title">Sponsorship FAQs</h2></div><FAQAccordion faqs={faqs} /></div></section>
    <section className="section-padding bg-navy-950"><div className="section-container max-w-5xl mx-auto"><div className="grid lg:grid-cols-2 gap-12 items-center"><div><h2 className="font-heading text-white text-3xl font-bold mb-4">Start Your Sponsorship Application</h2><p className="font-body text-navy-300 text-lg">Get your free assessment and let our team guide your family reunification.</p></div><div className="bg-white rounded-2xl p-8"><AssessmentForm compact /></div></div></div></section>
  </>)
}
