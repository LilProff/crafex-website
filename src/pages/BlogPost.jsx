import { Link, useParams } from 'react-router-dom'
import CtaBand from '../components/CtaBand.jsx'
import NotFound from './NotFound.jsx'
import { posts, postBySlug, formatDate, readingMinutes } from '../content/posts.js'
import { useTitle } from '../lib/motion.js'

function Block({ block }) {
  if (block.type === 'h2') return <h2 className="display t-md mt-12">{block.text}</h2>
  if (block.type === 'list') {
    return (
      <ul className="post-list mt-5 space-y-2">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  if (block.type === 'steps') {
    return (
      <ol className="mt-8 space-y-7">
        {block.items.map((item, index) => (
          <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
            <span className="display t-md text-purple">{index + 1}</span>
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="mt-1">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    )
  }
  return <p className="mt-5">{block.text}</p>
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = postBySlug(slug)
  useTitle(post ? `${post.title} | Craféx Creative` : 'Page not found | Craféx Creative')
  if (!post) return <NotFound />

  const others = posts.filter((p) => p.slug !== post.slug)

  return (
    <>
      <header className="wrap pb-[clamp(2rem,5vw,4rem)] pt-[calc(var(--nav-h)+clamp(2.5rem,8vw,6rem))]">
        <Link to="/blog" className="link mute font-semibold">
          All posts
        </Link>
        <p className="mt-8 font-semibold text-purple">{post.tag}</p>
        <h1 className="display t-xl mt-3 max-w-[14em]">{post.title}</h1>
        <p className="mute mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{formatDate(post.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(post)} min read</span>
          {post.sample && <span className="sample-tag">Sample post</span>}
        </p>
      </header>

      <article className="wrap pb-[clamp(4rem,9vw,8rem)]">
        <div className="post-body t-lead max-w-[40rem]">
          {post.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </div>
      </article>

      {others.length > 0 && (
        <section className="band" aria-labelledby="more-posts">
          <div className="wrap">
            <h2 id="more-posts" className="display t-lg">
              More from the blog
            </h2>
            <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link to={`/blog/${p.slug}`} className="post-row">
                    <span className="display t-md">{p.title}</span>
                    <span className="mute">{p.tag}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
