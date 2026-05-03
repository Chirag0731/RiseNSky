import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero, TrustBar } from '@/components/ui/index'

export const metadata: Metadata = {
  title: 'Vision & Mission | Rise N Sky Immigration',
  description: 'Learn about the vision and mission that drives Rise N Sky Immigration -- ethical, accessible, and world-class Canadian immigration consulting.',
  alternates: { canonical: '/vision-mission' },
}

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        label="Our Purpose"
        title="Why We Do What We Do"
        subtitle="Rise N Sky Immigration was built on a belief: that every person deserves honest, dignified guidance when pursuing a life in Canada."
        cta={false}
      />
      <TrustBar />

      <section className="section-padding bg-white">
        <div className="section-container max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-hero-gradient rounded-3xl p-10 text-white">
              <div className="text-5xl mb-6">🌅</div>
              <p className="section-label text-red-300 mb-3">Our Vision</p>
              <h2 className="font-heading text-white text-3xl font-bold mb-5">A World Where Borders Don't Define Potential</h2>
              <p className="font-body text-navy-200 leading-relaxed">
                We envision a world where every qualified individual has a fair, clear, and supported path to build a life in Canada -- regardless of where they come from or how complex their situation.
              </p>
            </div>
            <div className="bg-navy-50 rounded-3xl p-10">
              <div className="text-5xl mb-6">🎯</div>
              <p className="section-label mb-3">Our Mission</p>
              <h2 className="font-heading text-navy-900 text-3xl font-bold mb-5">To Guide Every Client with Integrity and Excellence</h2>
              <p className="font-body text-navy-600 leading-relaxed">
                Our mission is to deliver world-class Canadian immigration consulting through ethical practice, transparent communication, and a genuine commitment to every client's success -- from the first inquiry to the day they arrive.
              </p>
            </div>
          </div>

          <div className="text-center mb-14">
            <p className="section-label mb-3">Our Commitments</p>
            <h2 className="section-title mb-4">The Promises We Make to Every Client</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { num: '01', title: 'Honest Advice', desc: 'We tell you the truth about your case -- including when we think an application has low chances. False hope harms people. We choose honesty every time.' },
              { num: '02', title: 'Registered Expertise', desc: 'All our consultants are registered RCICs with the CICC. You can verify our credentials publicly. We never employ unlicensed "ghost consultants."' },
              { num: '03', title: 'Clear Communication', desc: 'You\'ll always know the status of your application. No black holes. No unanswered calls. We respond within 24 business hours, always.' },
              { num: '04', title: 'Client-First Approach', desc: 'Every decision we make is in your best interest, not ours. We recommend the right pathway for you -- not the most expensive one.' },
              { num: '05', title: 'Continuous Learning', desc: 'Immigration law changes constantly. Our team continuously updates its knowledge to give you the most current, accurate guidance available.' },
              { num: '06', title: 'Community Impact', desc: 'We are proud to serve diverse communities across Canada and India. We give back through community education, free webinars, and pro bono support where possible.' },
            ].map((item) => (
              <div key={item.num} className="flex gap-5 p-6 border border-navy-100 rounded-2xl hover:border-navy-300 transition-colors">
                <div className="font-heading text-crimson-500 text-3xl font-bold flex-shrink-0 leading-none">{item.num}</div>
                <div>
                  <h3 className="font-heading text-navy-900 text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="font-body text-navy-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link href="/free-assessment" className="inline-flex items-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white font-body font-bold px-8 py-4 rounded-lg transition-colors shadow-cta">
              Experience the Rise N Sky Difference <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
