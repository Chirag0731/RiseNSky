import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero, TrustBar, ServiceCard, AssessmentForm } from '@/components/ui/index'
import { SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Immigration Services | Rise N Sky Immigration',
  description: 'Comprehensive Canadian immigration services: study visas, work permits, permanent residency, spousal sponsorship, LMIA, super visa, citizenship and more. Regulated consultants (RCIC).',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Services"
        title="Every Canadian Immigration Pathway -- Covered"
        subtitle="From your first visa to permanent residency and citizenship, we provide expert guidance for every stage of your Canadian immigration journey."
      />
      <TrustBar />

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <ServiceCard key={s.href} icon={s.icon} title={s.label} description={s.description} href={s.href} />
            ))}
          </div>
        </div>
      </section>

      {/* Not sure? */}
      <section className="section-padding bg-navy-50">
        <div className="section-container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label mb-3">Not Sure Where to Start?</p>
              <h2 className="section-title mb-4">Let Us Find the Right Pathway for You</h2>
              <p className="section-subtitle mb-6">
                Every immigration journey is unique. Submit a free assessment and a qualified consultant will review your profile and recommend the best options.
              </p>
              <p className="font-body text-navy-500 text-sm">No fees. No commitment. Just honest guidance.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-card p-8">
              <AssessmentForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
