import type { Metadata } from 'next'
import { PageHero, TrustBar, AssessmentForm } from '@/components/ui/index'

export const metadata: Metadata = {
  title: 'refugee-services Services | Rise N Sky Immigration',
  description: 'Expert Canadian immigration guidance for refugee-services from registered consultants (RCIC) at Rise N Sky Immigration. Free assessment available.',
  alternates: { canonical: '/refugee-services' },
}

export default function Page() {
  return (
    <>
      <PageHero
        label="Immigration Services"
        title="Expert Guidance for Your Case"
        subtitle="Our registered consultants guide you through every step of the process with transparency, professionalism, and care."
      />
      <TrustBar />
      <section className="section-padding bg-white">
        <div className="section-container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">How We Can Help You</h2>
              <p className="section-subtitle mb-6">
                Rise N Sky Immigration provides expert, regulated guidance for your application.
                Our team will give you honest, personalized advice based on your unique profile.
              </p>
              <p className="font-body text-navy-600">
                Contact us today for your free, no-obligation assessment.
              </p>
            </div>
            <div className="bg-navy-50 rounded-2xl p-8">
              <AssessmentForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
