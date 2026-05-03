import type { Metadata } from 'next'
import Link from 'next/link'
import { Lock, FileText, Bell, Clock, CheckCircle, ArrowRight, Phone } from 'lucide-react'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Client Login | Rise N Sky Immigration',
  description: 'Log in to your Rise N Sky Immigration client portal to track your application status, upload documents, and communicate with your consultant.',
  alternates: { canonical: '/login' },
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-off-white flex flex-col">
      <div className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Login Form */}
            <div className="bg-white rounded-2xl shadow-card p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-hero-gradient flex items-center justify-center font-heading font-bold text-white">R</div>
                <div>
                  <p className="font-heading font-bold text-navy-900">Rise N Sky</p>
                  <p className="font-body text-navy-500 text-xs tracking-widest uppercase">Client Portal</p>
                </div>
              </div>

              <h1 className="font-heading text-navy-900 text-2xl font-bold mb-2">Welcome Back</h1>
              <p className="font-body text-navy-500 text-sm mb-8">Sign in to track your application and communicate with your consultant.</p>

              <form className="space-y-5">
                <div>
                  <label className="form-label">Email Address</label>
                  <input className="form-input" type="email" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="form-label">Password</label>
                  <input className="form-input" type="password" placeholder="••••••••" />
                  <div className="flex justify-end mt-1.5">
                    <button type="button" className="font-body text-xs text-crimson-500 hover:text-crimson-600 transition-colors">Forgot password?</button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="w-4 h-4 rounded accent-navy-900" />
                  <label htmlFor="remember" className="font-body text-navy-600 text-sm">Remember me on this device</label>
                </div>
                <button
                  type="submit"
                  className="w-full bg-navy-900 hover:bg-navy-800 text-white font-body font-semibold py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Lock size={16} /> Sign In to Portal
                </button>
              </form>

              <div className="divider-label my-6">
                <span>Don't have an account yet?</span>
              </div>

              <Link
                href="/free-assessment"
                className="block text-center border-2 border-navy-200 hover:border-navy-900 text-navy-700 hover:text-navy-900 font-body font-semibold py-3 rounded-lg text-sm transition-colors"
              >
                Start with a Free Assessment →
              </Link>

              <p className="font-body text-navy-400 text-xs text-center mt-6">
                Having trouble? Contact us at{' '}
                <a href={`mailto:${SITE.email}`} className="text-crimson-500 hover:underline">{SITE.email}</a>
              </p>
            </div>

            {/* Right: Portal features */}
            <div>
              <p className="section-label mb-3">Client Portal</p>
              <h2 className="font-heading text-navy-900 text-3xl font-bold mb-4">Track Your Case, Anytime</h2>
              <p className="font-body text-navy-600 leading-relaxed mb-8">
                Our secure client portal gives you real-time visibility into your immigration application -- from document uploads to status updates and direct communication with your consultant.
              </p>

              <div className="space-y-5">
                {[
                  { icon: <FileText size={20} />, title: 'Application Tracker', desc: 'See exactly where your application stands in the process, with milestone updates in real time.' },
                  { icon: <Bell size={20} />, title: 'Document Upload', desc: 'Securely upload and share documents with your consultant -- no email attachments needed.' },
                  { icon: <Clock size={20} />, title: 'Appointment Scheduling', desc: 'Book calls or in-person meetings with your dedicated case manager directly from the portal.' },
                  { icon: <CheckCircle size={20} />, title: 'Checklist Management', desc: 'View your personalized document checklist and mark items complete as you gather them.' },
                ].map((feature) => (
                  <div key={feature.title} className="flex items-start gap-4 p-4 bg-navy-50 rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-navy-800 flex-shrink-0 shadow-sm">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-body font-bold text-navy-900 text-sm mb-0.5">{feature.title}</h4>
                      <p className="font-body text-navy-600 text-xs leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-5 bg-crimson-500 rounded-2xl text-white">
                <p className="font-body font-bold text-sm mb-1">Not a client yet?</p>
                <p className="font-body text-red-100 text-xs mb-4">Start with a free assessment and our team will guide you from the very first step.</p>
                <div className="flex gap-3">
                  <Link href="/free-assessment" className="flex-1 text-center bg-white text-crimson-500 font-body font-bold py-2.5 rounded-lg text-xs transition-colors hover:bg-navy-50">
                    Free Assessment
                  </Link>
                  <a href={`tel:${SITE.phone1}`} className="flex-1 flex items-center justify-center gap-1.5 border border-white/40 text-white font-body font-semibold py-2.5 rounded-lg text-xs transition-colors hover:bg-white/10">
                    <Phone size={13} /> Call Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
