import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { posts, formatDate, readingMinutes } from '../content/posts.js'
import { useTitle } from '../lib/motion.js'

const covers = ['cover-purple', 'cover-sun', 'cover-lilac']

function Cover({ post, index, className = '' }) {
  return (
    <div className={`post-cover cut ${covers[index % covers.length]} ${className}`} aria-hidden="true">
      <span className="display t-lg">{post.tag}</span>
    </div>
  )
}

function Meta({ post }) {
  return (
    <p className="mute t-small flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{formatDate(post.date)}</span>
      <span aria-hidden="true">·</span>
      <span>{readingMinutes(post)} min read</span>
      {post.sample && <span className="sample-tag">Sample post</span>}
    </p>
  )
}

export default function Blog() {
  useTitle('Blog | Craféx Creative')
  const [first, ...rest] = posts

  return (
    <>
      <PageHead
        title="Blog"
        lead="Short, practical notes on social media strategy and content, from the Craféx team."
        tone="lilac"
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]" aria-label="Posts">
        <div className="wrap">
          {first && (
            <article className="post-card grid items-end gap-x-8 gap-y-6 md:grid-cols-12">
              <Link to={`/blog/${first.slug}`} className="md:col-span-7" aria-label={first.title}>
                <Cover post={first} index={0} />
              </Link>
              <div className="md:col-span-5">
                <Meta post={first} />
                <h2 className="display t-lg mt-3">
                  <Link to={`/blog/${first.slug}`} className="post-link">
                    {first.title}
                  </Link>
                </h2>
                <p className="mute mt-3 max-w-[30rem]">{first.excerpt}</p>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <div className="mt-[clamp(3.5rem,8vw,7rem)] grid gap-x-8 gap-y-14 md:grid-cols-2">
              {rest.map((post, index) => (
                <article key={post.slug} className="post-card">
                  <Link to={`/blog/${post.slug}`} aria-label={post.title}>
                    <Cover post={post} index={index + 1} />
                  </Link>
                  <div className="mt-6">
                    <Meta post={post} />
                    <h2 className="display t-md mt-3">
                      <Link to={`/blog/${post.slug}`} className="post-link">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mute mt-3 max-w-[30rem]">{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
