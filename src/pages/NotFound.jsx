import PageHead from '../components/PageHead.jsx'
import Button from '../components/Button.jsx'
import { useTitle } from '../lib/motion.js'

export default function NotFound() {
  useTitle('Page not found | Craféx Creative')
  return (
    <div className="min-h-[70svh]">
      <PageHead
        title={['Page', 'not found.']}
        size="t-xl"
        lead="That address does not lead anywhere on this site."
        tone="lilac"
      >
        <Button to="/" variant="purple">
          Go to the home page
        </Button>
      </PageHead>
    </div>
  )
}
