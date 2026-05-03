import Link from 'next/link'
import { Phone } from 'lucide-react'
import { SITE } from '@/lib/constants'

export function MobileCTA() {
  return (
    <div className="mobile-cta-bar">
      <a
        href={`tel:${SITE.phone1}`}
        className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-body font-semibold py-2.5 rounded-lg text-sm transition-colors"
      >
        <Phone size={16} /> Call Now
      </a>
      <Link
        href="/free-assessment"
        className="flex-1 flex items-center justify-center bg-crimson-500 hover:bg-crimson-600 text-white font-body font-semibold py-2.5 rounded-lg text-sm transition-colors"
      >
        Free Assessment →
      </Link>
    </div>
  )
}
