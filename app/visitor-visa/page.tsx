import type { Metadata } from 'next'
import { PageHero, TrustBar, AssessmentForm, FAQAccordion } from '@/components/ui/index'
export const metadata: Metadata = { title: 'Canada Visitor Visa (TRV) | Rise N Sky Immigration', description: 'Apply for a Canadian Temporary Resident Visa with expert RCIC guidance.', alternates: { canonical: '/visitor-visa' } }
const faqs = [
  { q: 'Who needs a visitor visa to enter Canada?', a: 'Citizens of most countries outside the US require a Temporary Resident Visa (TRV). Citizens of eTA-eligible countries require an Electronic Travel Authorization instead.' },
  { q: 'How long can I stay on a visitor visa?', a: 'Most visitors are authorized to stay up to 6 months. The exact duration is determined by a border officer at your port of entry.' },
  { q: 'My visitor visa was refused. Can you help?', a: 'Absolutely. We analyze the refusal reason, address deficiencies, and build a stronger application for resubmission.' },
]
export default function VisitorVisaPage() {
  return (<>
    <PageHero label="Visitor Visa" title="Visit Canada -- We'll Handle the Paperwork" subtitle="Whether you're visiting family, attending an event, or exploring Canada as a tourist, our consultants ensure your application is complete and compelling." />
    <TrustBar />
    <section className="section-padding bg-white"><div className="section-container max-w-3xl mx-auto"><div className="text-center mb-12"><h2 className="section-title">Visitor Visa FAQs</h2></div><FAQAccordion faqs={faqs} /></div></section>
    <section className="section-padding bg-navy-950"><div className="section-container max-w-5xl mx-auto"><div className="grid lg:grid-cols-2 gap-12 items-center"><div><h2 className="font-heading text-white text-3xl font-bold mb-4">Apply for Your Visitor Visa</h2><p className="font-body text-navy-300 text-lg">Get a free assessment from our registered consultants today.</p></div><div className="bg-white rounded-2xl p-8"><AssessmentForm compact /></div></div></div></section>
  </>)
}
