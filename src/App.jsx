import AppShell from './AppShell'
import HomePage from './components/home/HomePage'
import PrivacyPolicyPage from './components/PrivacyPolicyPage'
import ReleasesPage from './components/ReleasesPage'
import PricingPage from './components/PricingPage'
import ComparePage from './components/ComparePage'
import ContactPage from './components/ContactPage'
import TermsOfServicePage from './components/TermsOfServicePage'
import BlogIndexPage from './components/BlogIndexPage'
import BlogPostPage from './components/BlogPostPage'
import { parsePath } from './lib/localePath'
import { getPathname } from './lib/serverContext'

// Synchronous SSR entry wrapper for public prerendered routes.
// The browser entry (src/main.jsx) dynamically imports only the active route.
export default function App() {
  const { route } = parsePath(getPathname())
  const Page = resolveStaticPage(route)
  return <AppShell page={Page} />
}

function resolveStaticPage(route) {
  if (route === '/privacy') return PrivacyPolicyPage
  if (route === '/releases') return ReleasesPage
  if (route === '/pricing') return PricingPage
  if (route === '/compare') return ComparePage
  if (route === '/contact') return ContactPage
  if (route === '/terms') return TermsOfServicePage
  if (route === '/blog') return BlogIndexPage
  if (route.startsWith('/blog/')) return BlogPostPage
  return HomePage
}
