import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero, TrustBar, AssessmentForm, FAQAccordion } from '@/components/ui/index'

export const metadata: Metadata = {
  title: 'Permanent Residency Canada (Express Entry & PNP) | Rise N Sky',
  description: 'Apply for Canadian permanent residency through Express Entry, Provincial Nominee Program (PNP), or family sponsorship. RCIC-guided PR applications.',
  alternates: { canonical: '/permanent-residency' },
}

const prFAQs = [
  { q: 'What is Express Entry?', a: 'Express Entry is Canada\'s flagship permanent residency management system. It covers three programs: Federal Skilled Worker (FSW), Canadian Experience Class (CEC), and Federal Skilled Trades (FST). Candidates are ranked by CRS score and top-ranked candidates receive Invitations to Apply (ITAs) in regular draws.' },
  { q: 'What is the minimum CRS score needed?', a: 'CRS cutoffs vary by draw type and are not fixed. They fluctuate based on the volume of candidates and IRCC\'s priorities. Our team will assess your current CRS score and advise on strategies to improve it.' },
  { q: 'What is a Provincial Nominee Program (PNP)?', a: 'PNPs allow individual Canadian provinces to nominate skilled workers, graduates, and entrepreneurs for permanent residency based on local economic needs. A provincial nomination adds 600 points to your CRS score, virtually guaranteeing an ITA.' },
  { q: 'How long does it take to get PR through Express Entry?', a: 'Once you receive an ITA and submit a complete application, IRCC aims to process most Express Entry applications within 6 months. Timeline varies depending on completeness and IRCC workload.' },
]

export default function PRPage() {
  return (
    <>
      <PageHero
        label="Permanent Residency"
        title="Make Canada Your Permanent Home"
        subtitle="From Express Entry to Provincial Nominees -- we guide you to the permanent residency pathway that best matches your profile, experience, and goals."
      />
      <TrustBar />
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">PR Pathways</p>
            <h2 className="section-title mb-4">Multiple Routes to Canadian Permanent Residency</h2>
            <p className="section-subtitle">Canada offers over 80 immigration programs. We'll identify the right one for you.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '⚡', title: 'Express Entry', subtitle: 'Federal Skilled Worker / CEC / FST', desc: 'The primary points-based system for skilled foreign nationals. Fastest route to PR for qualifying candidates.' },
              { icon: '🏛️', title: 'Provincial Nominee Program', subtitle: 'PNP -- All Provinces & Territories', desc: 'Provinces nominate candidates based on local labour market needs. Adds 600 CRS points -- highly sought after.' },
              { icon: '👨‍👩‍👧', title: 'Family Sponsorship', subtitle: 'Spouses, Children, Parents', desc: 'Canadian citizens and PRs can sponsor eligible family members for permanent residency.' },
              { icon: '🇫🇷', title: 'Quebec Skilled Worker', subtitle: 'Quebec Immigration Programs', desc: 'Quebec operates its own immigration selection system with unique requirements and programs.' },
              { icon: '🏙️', title: 'Atlantic Immigration Program', subtitle: 'Atlantic Provinces', desc: 'Employer-driven program for skilled workers and international graduates in Atlantic Canada.' },
              { icon: '🌾', title: 'Rural & Northern Immigration', subtitle: 'Smaller Communities', desc: 'Community-driven pilot for communities outside major urban centres looking for permanent residents.' },
            ].map((p) => (
              <div key={p.title} className="card p-6">
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className="font-heading text-navy-900 text-lg font-semibold mb-1">{p.title}</h3>
                <p className="font-body text-crimson-500 text-xs font-semibold mb-3">{p.subtitle}</p>
                <p className="font-body text-navy-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-padding bg-navy-50">
        <div className="section-container max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Permanent Residency FAQs</h2>
          </div>
          <FAQAccordion faqs={prFAQs} />
        </div>
      </section>
      <section className="section-padding bg-navy-950">
        <div className="section-container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-white text-3xl font-bold mb-4">Check Your PR Eligibility -- Free</h2>
              <p className="font-body text-navy-300 text-lg">Our consultants will assess your CRS score, identify the best pathway, and build a strategy to maximize your chances of receiving an ITA.</p>
            </div>
            <div className="bg-white rounded-2xl p-8"><AssessmentForm compact /></div>
          </div>
        </div>
      </section>
    </>
  )
}
