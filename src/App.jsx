import SiteHeader from './components/SiteHeader.jsx'
import HeroSection from './components/HeroSection.jsx'
import ApproachSection from './components/ApproachSection.jsx'
import BenefitsSection from './components/BenefitsSection.jsx'
import ClosingSection from './components/ClosingSection.jsx'
import SiteFooter from './components/SiteFooter.jsx'

function App() {
  return (
    <div className="min-h-screen min-w-[320px] bg-paper font-sans text-ink antialiased">
      <SiteHeader />
      <main>
        <HeroSection />
        <ApproachSection />
        <BenefitsSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
