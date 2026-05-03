import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Phone, Shield, Award, Users } from 'lucide-react'
import {
  ServiceCard,
  TestimonialCard,
  StatBadge,
  TrustBar,
  AssessmentForm,
  BlogCard,
  ProcessStep,
  FAQAccordion,
} from '@/components/ui/index'
import { SERVICES, STATS, TESTIMONIALS, BLOG_POSTS, PROCESS_STEPS, FAQS, SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Rise N Sky Immigration | Trusted Canadian Immigration Consultants',
  description:
    'Rise N Sky Immigration -- Regulated Canadian immigration consultants (RCIC) with 15+ years of experience. Study visas, work permits, Express Entry, spousal sponsorship & more. Free assessment available.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="bg-hero-gradient hero-pattern relative overflow-hidden">
        {/* Decorative rings */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-5 pointer-events-none">
          <div className="absolute inset-0 border border-white rounded-full scale-75 translate-x-1/4 -translate-y-1/4" />
          <div className="absolute inset-0 border border-white rounded-full scale-100 translate-x-1/4 -translate-y-1/4" />
          <div className="absolute inset-0 border border-white rounded-full scale-125 translate-x-1/4 -translate-y-1/4" />
        </div>

        <div className="section-container py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 font-body text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow"></span>
                CICC Registered · IRCC Aligned
              </div>
              <h1 className="font-heading text-white text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight mb-6">
                Your Journey to
                <span className="block text-red-300 italic">Canada Starts Here.</span>
              </h1>
              <p className="font-body text-navy-200 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
                Trusted by 5,000+ individuals and families. Rise N Sky Immigration provides expert, regulated guidance for every Canadian immigration pathway -- with integrity and care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/free-assessment"
                  className="inline-flex items-center justify-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white font-body font-semibold px-8 py-4 rounded-lg transition-all duration-200 shadow-cta hover:-translate-y-0.5 text-sm"
                >
                  Get Free Visa Assessment <ArrowRight size={18} />
                </Link>
                <a
                  href={`tel:${SITE.phone1}`}
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:bg-white/10 font-body font-semibold px-8 py-4 rounded-lg transition-all duration-200 text-sm backdrop-blur-sm"
                >
                  <Phone size={16} /> {SITE.phone1}
                </a>
              </div>

              <div className="flex flex-wrap gap-6 mt-10">
                {[
                  '15+ Years Experience',
                  'Registered Consultants (RCIC)',
                  'Canada & India Offices',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                    <span className="font-body text-navy-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Quick Assessment Card */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md ml-auto">
                <h2 className="font-heading text-navy-900 text-xl font-bold mb-1">Free Immigration Assessment</h2>
                <p className="font-body text-navy-500 text-sm mb-6">Tell us about your situation -- we'll find the best path.</p>
                <AssessmentForm compact />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-crimson-500 text-white px-4 py-2 rounded-xl shadow-cta text-xs font-body font-semibold hidden lg:block">
                🇨🇦 5,000+ Success Stories
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────────── */}
      <TrustBar />

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {STATS.map((s) => (
              <StatBadge key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section className="section-padding bg-off-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">What We Do</p>
            <h2 className="section-title mb-4">Complete Immigration Services for Every Pathway</h2>
            <p className="section-subtitle">
              Whether you're a student, worker, family member, or entrepreneur -- we have the expertise to guide your specific immigration journey.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <ServiceCard key={s.href} icon={s.icon} title={s.label} description={s.description} href={s.href} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-3">Why Rise N Sky</p>
              <h2 className="section-title mb-6">
                Immigration Guidance You Can Trust -- Every Step of the Way
              </h2>
              <p className="section-subtitle mb-8">
                We don't just process paperwork. We build a tailored immigration strategy for every client, backed by deep knowledge of Canadian immigration law and policy.
              </p>
              <div className="space-y-5">
                {[
                  {
                    icon: <Shield className="text-crimson-500" size={22} />,
                    title: 'Regulated & Trustworthy',
                    desc: 'Our consultants are registered RCICs with the College of Immigration and Citizenship Consultants (CICC).',
                  },
                  {
                    icon: <Award className="text-crimson-500" size={22} />,
                    title: '15+ Years of Excellence',
                    desc: 'Over a decade and a half of successfully navigating Canada\'s evolving immigration landscape.',
                  },
                  {
                    icon: <Users className="text-crimson-500" size={22} />,
                    title: 'Canada & India Coverage',
                    desc: 'Offices in Etobicoke (ON) and Ahmedabad (Gujarat) -- we serve clients from both sides of the world.',
                  },
                  {
                    icon: <CheckCircle className="text-crimson-500" size={22} />,
                    title: 'Transparent Process',
                    desc: 'No hidden fees, no false promises. We give you honest assessments and realistic timelines.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="font-body font-bold text-navy-900 text-base mb-1">{item.title}</h4>
                      <p className="font-body text-navy-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/about" className="btn-outline">
                  Learn About Our Team <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Decorative grid of badges */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { bg: 'bg-hero-gradient', text: 'text-white', icon: '🇨🇦', title: 'Canadian Immigration Experts', sub: 'Etobicoke, Ontario' },
                  { bg: 'bg-crimson-500', text: 'text-white', icon: '🎓', title: 'Study Visa Specialists', sub: '1000s of students guided' },
                  { bg: 'bg-navy-50', text: 'text-navy-900', icon: '💼', title: 'Work & LMIA Experts', sub: 'Employer & worker support' },
                  { bg: 'bg-navy-100', text: 'text-navy-900', icon: '🌟', title: 'PR & Citizenship', sub: 'Express Entry & PNP' },
                ].map((card) => (
                  <div key={card.title} className={`${card.bg} ${card.text} rounded-2xl p-6`}>
                    <div className="text-3xl mb-3">{card.icon}</div>
                    <h4 className={`font-heading font-semibold text-base mb-1`}>{card.title}</h4>
                    <p className={`font-body text-sm opacity-75`}>{card.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────── */}
      <section className="section-padding bg-navy-950">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label text-red-300 mb-3">How It Works</p>
            <h2 className="font-heading text-white text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
              From Assessment to Arrival -- We Guide Every Step
            </h2>
            <p className="font-body text-navy-300 text-lg">
              A structured, transparent process designed to maximize your chances of success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl mb-4">
                  {step.icon}
                </div>
                <div className="bg-crimson-500 text-white font-body font-bold text-xs px-2.5 py-0.5 rounded-full mb-3">
                  Step {step.step}
                </div>
                <h3 className="font-heading text-white text-base font-semibold mb-2">{step.title}</h3>
                <p className="font-body text-navy-400 text-xs leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/immigration-process" className="btn-secondary">
              Full Process Guide <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="section-padding bg-off-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">Client Stories</p>
            <h2 className="section-title mb-4">Real People. Real Results.</h2>
            <p className="section-subtitle">
              We measure our success by the lives we've helped transform. Here are just a few of thousands of stories.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/testimonials" className="btn-outline">
              Read More Stories <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="bg-crimson-500 py-16">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h2 className="font-heading text-white text-3xl md:text-4xl font-bold mb-4">
            Ready to Begin Your Immigration Journey?
          </h2>
          <p className="font-body text-red-100 text-lg mb-8">
            Book a free assessment today. Our team will review your eligibility and outline the best path to Canada -- no obligation, no jargon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/free-assessment"
              className="inline-flex items-center justify-center gap-2 bg-white text-crimson-500 hover:bg-navy-50 font-body font-bold px-8 py-4 rounded-lg transition-all duration-200 text-sm"
            >
              Get Free Assessment <ArrowRight size={18} />
            </Link>
            <a
              href={`https://wa.me/${SITE.whatsapp.replace(/\D/g,'')}?text=Hello, I'd like to inquire about immigration services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white/10 font-body font-semibold px-8 py-4 rounded-lg transition-all duration-200 text-sm"
            >
              WhatsApp Us {SITE.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ── BLOG ─────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label mb-3">Immigration News</p>
            <h2 className="section-title mb-4">Stay Informed. Stay Ahead.</h2>
            <p className="section-subtitle">
              The latest updates from IRCC, policy changes, and expert insights from our team.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/blog" className="btn-outline">
              All Articles <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ PREVIEW ──────────────────────────────────────── */}
      <section className="section-padding bg-navy-50">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="section-label mb-3">Got Questions?</p>
              <h2 className="section-title mb-6">Frequently Asked Questions</h2>
              <p className="section-subtitle mb-8">
                Answers to the most common questions we receive about Canadian immigration, visas, and our services.
              </p>
              <Link href="/faq" className="btn-outline">
                See All FAQs <ArrowRight size={16} />
              </Link>
            </div>
            <FAQAccordion faqs={FAQS.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* ── CONTACT BAR ──────────────────────────────────────── */}
      <section className="bg-navy-900 py-12">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white flex-shrink-0">📍</div>
              <div>
                <p className="font-body font-semibold text-white text-sm mb-1">Canada Office</p>
                <p className="font-body text-navy-300 text-sm">{SITE.address.full}</p>
                <p className="font-body text-navy-400 text-xs mt-0.5">{SITE.hours}</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white flex-shrink-0">📞</div>
              <div>
                <p className="font-body font-semibold text-white text-sm mb-1">Call or WhatsApp</p>
                <a href={`tel:${SITE.phone1}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.phone1}</a>
                <a href={`tel:${SITE.phone2}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.phone2}</a>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white flex-shrink-0">✉️</div>
              <div>
                <p className="font-body font-semibold text-white text-sm mb-1">Email Us</p>
                <a href={`mailto:${SITE.email}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.email}</a>
                <a href={`mailto:${SITE.emailStudent}`} className="block font-body text-navy-300 hover:text-white text-sm transition-colors">{SITE.emailStudent}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
