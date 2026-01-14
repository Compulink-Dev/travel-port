import React from 'react'
import Link from 'next/link'
import { Calendar, User, ArrowRight } from 'lucide-react'

const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Adventure Destinations for Thrill Seekers',
    excerpt: 'Discover the most exciting adventure destinations for adrenaline junkies in 2024.',
    author: 'Travel Expert',
    date: 'May 18, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=2073',
    category: 'Adventure',
  },
  {
    id: 2,
    title: 'Sustainable Travel in 2024: The Ultimate Guide',
    excerpt: 'Learn how to travel responsibly and reduce your environmental footprint.',
    author: 'Eco Traveler',
    date: 'May 18, 2024',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074',
    category: 'Sustainability',
  },
  {
    id: 3,
    title: 'Luxury Travel Trends for 2024',
    excerpt: 'Explore the latest luxury travel trends and experiences for discerning travelers.',
    author: 'Luxury Guide',
    date: 'May 18, 2024',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080',
    category: 'Luxury',
  },
]

const BlogSection = () => {
  return (
    <section className="section-padding py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Travel Insights & Tips
            </h2>
            <p className="text-lg text-gray-600">
              Stay updated with the latest travel trends and expert advice
            </p>
          </div>
          <Link
            href="/blog"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:text-[var(--primary)]/80"
          >
            View All Articles
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-gray-500 text-sm">{post.readTime}</span>
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-1 text-[var(--primary)] font-medium hover:text-[var(--primary)]/80"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-2xl p-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Get Travel Updates & Exclusive Deals
            </h3>
            <p className="text-gray-100 mb-6">
              Subscribe to our newsletter for the latest travel tips and special offers
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[var(--primary)]"
              />
              <button
                type="submit"
                className="bg-white text-[var(--primary)] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogSection
