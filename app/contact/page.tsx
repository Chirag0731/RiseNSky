import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { PageHero, TrustBar } from '@/components/ui/index'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us | Rise N Sky Immigration',
  description: 'Contact Rise N Sky Immigration in Etobicoke, Ontario or Ahmedabad, India. Call, email, or WhatsApp our registered immigration consultants today.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Get in Touch"
        title="We're Here to Help You"
        subtitle="Whether you have a quick question or are ready to start your application, our team is ready to hear from you. Reach us by phone, email, WhatsApp, or visit our office."
        cta={false}
      />
      <TrustBar />

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Phone size={24} />,
                title: 'Call or WhatsApp',
                lines: [SITE.phone1, SITE.phone2],
                sub: `WhatsApp: ${SITE.whatsappDisplay}`,
                href: `tel:${SITE.phone1}`,
                cta: 'Call Now',
              },
              {
                icon: <Mail size={24} />,
                title: 'Email Us',
                lines: [SITE.email, SITE.emailStudent],
                sub: 'We respond within 24 business hours',
                href: `mailto:${SITE.email}`,
                cta: 'Send Email',
              },
              {
                icon: <MapPin size={24} />,
                title: 'Visit Our Office',
                lines: [SITE.address.line1, SITE.address.line2],
                sub: SITE.hours,
                href: 'https://maps.google.com/?q=7001+Steeles+Ave+W+%2318+Etobicoke+ON',
                cta: 'Get Directions',
              },
            ].map((card) => (
              <div key={card.title} className="card p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-navy-50 flex items-center justify-center text-navy-800 mx-auto mb-5">
                  {card.icon}
                </div>
                <h3 className="font-heading text-navy-900 text-xl font-semibold mb-3">{card.title}</h3>
                {card.lines.map((line) => (
                  <p key={line} className="font-body text-navy-700 text-sm mb-1">{line}</p>
                ))}
                <p className="font-body text-navy-400 text-xs mt-2 mb-5">{card.sub}</p>
                <a
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-body font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
                >
                  {card.cta}
                </a>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="section-title mb-2">Send Us a Message</h2>
              <p className="section-subtitle mb-8">Fill out the form and we'll get back to you within 24 business hours.</p>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input required className="form-input" type="text" placeholder="John Smith" />
                  </div>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input required className="form-input" type="email" placeholder="john@email.com" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Phone / WhatsApp</label>
                    <input className="form-input" type="tel" placeholder="+1 647 000 0000" />
                  </div>
                  <div>
                    <label className="form-label">Subject *</label>
                    <select required className="form-input">
                      <option value="">Select a topic...</option>
                      <option>Study Visa Inquiry</option>
                      <option>Work Permit</option>
                      <option>Permanent Residency</option>
                      <option>Spousal Sponsorship</option>
                      <option>Visitor Visa</option>
                      <option>Super Visa</option>
                      <option>PGWP</option>
                      <option>LMIA / Employer Services</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="form-label">Your Message *</label>
                  <textarea
                    required
                    className="form-input min-h-[140px] resize-none"
                    placeholder="Tell us about your situation, your goals, or any questions you have..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-crimson-500 hover:bg-crimson-600 text-white font-body font-semibold py-3.5 rounded-lg transition-colors shadow-cta"
                >
                  Send Message
                </button>
                <p className="font-body text-navy-400 text-xs text-center">
                  Your information is kept strictly confidential. We respond within 24 business hours.
                </p>
              </form>
            </div>

            {/* Right: Offices + WhatsApp */}
            <div className="space-y-6">
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🇨🇦</span>
                  <div>
                    <h3 className="font-heading text-navy-900 text-lg font-semibold">Canada -- Head Office</h3>
                    <p className="font-body text-navy-500 text-sm">Etobicoke, Ontario</p>
                  </div>
                </div>
                <div className="space-y-2 font-body text-navy-600 text-sm">
                  <p className="flex items-start gap-2"><MapPin size={14} className="text-crimson-500 mt-0.5 flex-shrink-0" />{SITE.address.full}</p>
                  <p className="flex items-center gap-2"><Phone size={14} className="text-crimson-500 flex-shrink-0" />{SITE.phone1} · {SITE.phone2}</p>
                  <p className="flex items-center gap-2"><Mail size={14} className="text-crimson-500 flex-shrink-0" />{SITE.email}</p>
                  <p className="flex items-center gap-2"><Clock size={14} className="text-crimson-500 flex-shrink-0" />{SITE.hours}</p>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🇮🇳</span>
                  <div>
                    <h3 className="font-heading text-navy-900 text-lg font-semibold">India -- Branch Office</h3>
                    <p className="font-body text-navy-500 text-sm">Ahmedabad, Gujarat</p>
                  </div>
                </div>
                <div className="space-y-2 font-body text-navy-600 text-sm">
                  <p className="flex items-start gap-2"><MapPin size={14} className="text-crimson-500 mt-0.5 flex-shrink-0" />{SITE.india.address}</p>
                  <p className="flex items-center gap-2"><Phone size={14} className="text-crimson-500 flex-shrink-0" />{SITE.india.phone}</p>
                </div>
              </div>

              <a
                href={`https://wa.me/${SITE.whatsapp.replace(/\D/g,'')}?text=Hello, I have an immigration inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#075E54] hover:bg-[#054d45] text-white rounded-2xl p-6 transition-colors"
              >
                <div className="w-12 h-12 bg-[#25d366] rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="font-body font-bold text-base">Chat on WhatsApp</p>
                  <p className="font-body text-green-200 text-sm">{SITE.whatsappDisplay} -- Typically replies in minutes</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
