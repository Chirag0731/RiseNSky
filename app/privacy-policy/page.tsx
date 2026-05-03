import type { Metadata } from 'next'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Privacy Policy | Rise N Sky Immigration',
  description: 'Rise N Sky Immigration privacy policy -- how we collect, use, and protect your personal information.',
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-off-white min-h-screen">
      <div className="bg-hero-gradient py-16">
        <div className="section-container max-w-3xl mx-auto text-center">
          <p className="section-label text-red-300 mb-3">Legal</p>
          <h1 className="font-heading text-white text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="font-body text-navy-300">Last updated: January 1, 2024</p>
        </div>
      </div>

      <div className="section-container max-w-3xl mx-auto py-16">
        <div className="bg-white rounded-2xl shadow-card p-8 md:p-12 space-y-10">
          {[
            {
              title: '1. Introduction',
              content: `Rise N Sky Immigration ("we," "our," or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services. We are governed by the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable provincial privacy laws.`
            },
            {
              title: '2. Information We Collect',
              content: `We may collect the following types of personal information:\n\n• Identity information: name, date of birth, passport number, immigration status\n• Contact information: email address, phone number, mailing address\n• Immigration documentation: education records, employment history, language test results\n• Financial information: for assessment of immigration eligibility only\n• Communication records: emails, form submissions, and chat records\n• Website usage data: IP addresses, browser type, pages visited (via cookies)`
            },
            {
              title: '3. How We Use Your Information',
              content: `We use your personal information to:\n\n• Assess your immigration eligibility and advise on pathways\n• Prepare and submit immigration applications on your behalf\n• Communicate with IRCC and other government bodies regarding your case\n• Send you relevant immigration news and updates (with your consent)\n• Comply with legal and regulatory obligations\n• Improve our website and services`
            },
            {
              title: '4. Disclosure of Your Information',
              content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with:\n\n• Immigration, Refugees and Citizenship Canada (IRCC) as required to process your application\n• Canadian Border Services Agency (CBSA) when required\n• Our authorized staff and registered consultants handling your case\n• Third-party service providers (e.g., secure document storage) under strict confidentiality agreements\n• Law enforcement or regulatory bodies when required by law`
            },
            {
              title: '5. Data Security',
              content: `We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. Your files are stored on encrypted, access-controlled systems. Our staff are trained in privacy best practices.`
            },
            {
              title: '6. Your Rights',
              content: `Under PIPEDA and applicable law, you have the right to:\n\n• Access the personal information we hold about you\n• Request corrections to inaccurate information\n• Withdraw consent for non-essential uses (where applicable)\n• Request deletion of your information, subject to legal retention requirements\n• Lodge a complaint with the Office of the Privacy Commissioner of Canada`
            },
            {
              title: '7. Cookies & Website Analytics',
              content: `Our website uses cookies to improve your experience. We may use Google Analytics to understand how visitors use our site. You can disable cookies through your browser settings. We do not use cookies for advertising targeting.`
            },
            {
              title: '8. Retention of Information',
              content: `We retain client records for a minimum of 7 years as required by CICC regulations and applicable law. Non-client inquiry information is retained for 12 months unless you request deletion.`
            },
            {
              title: '9. Contact Our Privacy Officer',
              content: `For any privacy-related questions, requests, or complaints, please contact:\n\nRise N Sky Immigration\n${SITE.address.full}\nEmail: ${SITE.email}\nPhone: ${SITE.phone1}`
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-navy-900 text-xl font-semibold mb-4">{section.title}</h2>
              <div className="font-body text-navy-600 text-sm leading-relaxed whitespace-pre-line">{section.content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
