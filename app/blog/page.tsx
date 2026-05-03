import type { Metadata } from 'next'
import { PageHero, TrustBar, BlogCard } from '@/components/ui/index'
import { BLOG_POSTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Immigration Blog & News | Rise N Sky Immigration',
  description: 'Stay up to date with the latest Canadian immigration news, IRCC policy changes, Express Entry draws, and expert tips from Rise N Sky Immigration.',
  alternates: { canonical: '/blog' },
}

const CATEGORIES = ['All', 'Study Visa', 'Permanent Residency', 'Work Permit', 'LMIA', 'Super Visa', 'Spousal Sponsorship', 'PGWP']

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="News & Insights"
        title="Canadian Immigration News & Expert Advice"
        subtitle="The latest IRCC updates, policy changes, and practical guidance from our team of registered immigration consultants."
        cta={false}
      />
      <TrustBar />

      <section className="section-padding bg-white">
        <div className="section-container">
          {/* Category filter (static/visual -- add interactivity with client component if needed) */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`font-body text-sm px-4 py-2 rounded-full border transition-colors ${
                  cat === 'All'
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'border-navy-200 text-navy-600 hover:border-navy-900 hover:text-navy-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
