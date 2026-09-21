import { Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import PageLoader from '../components/ui/PageLoader'
import { ROUTES } from '../constants/routes'
import {
  About,
  Awards,
  Certificates,
  Contact,
  Experience,
  Home,
  NotFound,
  Projects,
} from './LazyPages'

function load(Page) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Page />
    </Suspense>
  )
}

export const appRouter = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Layout />,
    children: [
      { index: true, element: load(Home) },
      { path: ROUTES.ABOUT.slice(1), element: load(About) },
      { path: ROUTES.PROJECTS.slice(1), element: load(Projects) },
      { path: ROUTES.EXPERIENCE.slice(1), element: load(Experience) },
      { path: ROUTES.AWARDS.slice(1), element: load(Awards) },
      { path: ROUTES.CERTIFICATES.slice(1), element: load(Certificates) },
      { path: ROUTES.CONTACT.slice(1), element: load(Contact) },
      { path: '*', element: load(NotFound) },
    ],
  },
])

export default appRouter
