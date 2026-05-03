import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Tag, ArrowRight } from 'lucide-react'
import { AssessmentForm } from '@/components/ui/index'
import { BLOG_POSTS, SITE } from '@/lib/constants'

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  return {
    title: post ? `${post.title} | ${SITE.name}` : 'Blog | Rise N Sky Immigration',
    description: post?.excerpt ?? '',
    alternates: { canonical: `/blog/${params.slug}` },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  const related = BLOG_POSTS.filter((p) => p.slug !== params.slug).slice(0, 2)

  if (!post) {
    return (
      <div className="section-padding text-center">
        <h1 className="section-title mb-4">Article Not Found</h1>
        <Link href="/blog" className="btn-outline">← Back to Blog</Link>
      </div>
    )
  }

  return (
    <>
      {/* Article Hero */}
      <div className="bg-hero-gradient py-16">
        <div className="section-container max-w-3xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-2 text-navy-300 hover:text-white font-body text-sm transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-crimson-500 text-white font-body font-semibold text-xs px-3 py-1 rounded-full">{post.category}</span>
          </div>
          <h1 className="font-heading text-white text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-6">{post.title}</h1>
          <div className="flex items-center gap-6 text-navy-300">
            <span className="flex items-center gap-1.5 font-body text-sm">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm">
              <Clock size={14} /> {post.readTime}
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm">
              <Tag size={14} /> {post.category}
            </span>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <article className="lg:col-span-2 prose prose-navy max-w-none">
              <p className="font-body text-navy-600 text-lg leading-relaxed mb-6">{post.excerpt}</p>

              <div className="bg-navy-50 border-l-4 border-crimson-500 rounded-r-xl p-6 mb-8">
                <p className="font-body text-navy-700 text-sm font-semibold mb-1">⚠️ Important Note</p>
                <p className="font-body text-navy-600 text-sm">
                  Immigration rules and IRCC policies change frequently. The information in this article reflects our understanding as of the publication date. Always consult a registered RCIC for advice specific to your situation.
                </p>
              </div>

              <h2 className="font-heading text-navy-900 text-2xl font-semibold mb-4">Key Highlights</h2>
              <p className="font-body text-navy-600 leading-relaxed mb-6">
                Canada continues to be one of the world's most sought-after destinations for immigration. Whether you're looking to study, work, or settle permanently, understanding the latest policy changes is critical to a successful application.
              </p>
              <p className="font-body text-navy-600 leading-relaxed mb-6">
                Our team of registered immigration consultants monitors IRCC announcements daily to ensure our clients always have the most current, accurate guidance. This article breaks down the key changes and what they mean for prospective applicants.
              </p>

              <h2 className="font-heading text-navy-900 text-2xl font-semibold mb-4">What This Means for Your Application</h2>
              <p className="font-body text-navy-600 leading-relaxed mb-6">
                If you are currently planning an application, these changes may affect your timeline, eligibility, or documentation requirements. We strongly recommend speaking with one of our registered consultants before proceeding.
              </p>
              <p className="font-body text-navy-600 leading-relaxed mb-8">
                Rise N Sky Immigration offers free, no-obligation assessments. Submit your profile below and our team will review your eligibility and advise on how recent changes impact your specific case.
              </p>

              <div className="bg-navy-950 rounded-2xl p-8 text-center">
                <h3 className="font-heading text-white text-xl font-semibold mb-2">Have Questions About Your Application?</h3>
                <p className="font-body text-navy-300 text-sm mb-5">Our registered consultants are here to help. Book a free assessment today.</p>
                <Link href="/free-assessment" className="inline-flex items-center gap-2 bg-crimson-500 hover:bg-crimson-600 text-white font-body font-semibold px-6 py-3 rounded-lg text-sm transition-colors">
                  Get Free Assessment <ArrowRight size={16} />
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-8">
              <div className="bg-navy-50 rounded-2xl p-6">
                <h3 className="font-heading text-navy-900 text-lg font-semibold mb-4">Free Immigration Assessment</h3>
                <p className="font-body text-navy-600 text-sm mb-5">Not sure how this applies to you? Submit your profile and we'll advise you personally.</p>
                <AssessmentForm compact />
              </div>

              <div className="bg-white rounded-2xl border border-navy-100 p-6">
                <h3 className="font-heading text-navy-900 text-lg font-semibold mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="block group">
                      <span className="font-body text-crimson-500 text-xs font-semibold">{r.category}</span>
                      <p className="font-heading text-navy-800 text-sm font-semibold mt-1 group-hover:text-navy-600 transition-colors line-clamp-2">{r.title}</p>
                      <p className="font-body text-navy-400 text-xs mt-1">{r.readTime}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-crimson-500 rounded-2xl p-6 text-white">
                <p className="font-heading text-xl font-semibold mb-2">Talk to an Expert</p>
                <p className="font-body text-red-100 text-sm mb-4">Speak directly with a registered RCIC about your case.</p>
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace(/\D/g,'')}?text=Hi, I have a question about my immigration case.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-white text-crimson-500 font-body font-bold py-2.5 px-4 rounded-lg text-sm hover:bg-navy-50 transition-colors"
                >
                  WhatsApp Us Now
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
