import { Link } from 'react-router-dom'
import { usePremiumContent } from '../../content/premium'
import { useLocalePath } from '../../lib/locale'
import { Container, PageHero } from '../../components/premium/Sections'
import { NoIndex } from '../../components/premium/Seo'

export default function NotFound() {
  const c = usePremiumContent()
  const to = useLocalePath()
  return (
    <>
      <NoIndex title={`${c.notFound.title} | NOW GLOBAL`} />
      <PageHero title={c.notFound.title} body={c.notFound.body} />
      <section className="bg-ivory py-20">
        <Container>
          <Link to={to('/')} className="btn-gold">
            {c.notFound.button}
          </Link>
        </Container>
      </section>
    </>
  )
}
