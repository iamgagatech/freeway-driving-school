import type { ComponentType } from 'react'
import { Layout } from './components/Layout'
import type { PageId } from './pages'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { LearnerGuide } from './pages/LearnerGuide'
import { NotFound } from './pages/NotFound'
import { Training } from './pages/Training'

const views: Record<PageId, ComponentType> = {
  home: Home,
  about: About,
  training: Training,
  guide: LearnerGuide,
  contact: Contact,
  notFound: NotFound,
}

export function Site({ page }: { page: PageId }) {
  const View = views[page]
  return (
    <Layout page={page}>
      <View />
    </Layout>
  )
}
