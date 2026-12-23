import { ArrowLink } from '../components/ui'
import { mainPages, pages } from '../pages'

export function NotFound() {
  return (
    <section className="wrap py-20 lg:py-28">
      <h1 className="max-w-[12em] text-[clamp(2.6rem,1.7rem+4.4vw,4.9rem)] font-medium leading-[1.02] tracking-[-0.04em]">
        That turning does not lead anywhere
      </h1>
      <p className="lead mt-6 max-w-xl text-muted">The page you asked for is not here. Try one of these.</p>
      <ul className="mt-6">
        {mainPages.map((id) => (
          <li key={id}>
            <ArrowLink href={pages[id].path}>{pages[id].name}</ArrowLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
