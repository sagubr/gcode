import { LandingPage } from '@/modules/platform'
import { AboutPage } from '@/modules/platform/pages/about-page'

export function App() {
  return window.location.pathname.replace(/\/$/, '') === '/about' ? <AboutPage /> : <LandingPage />
}
