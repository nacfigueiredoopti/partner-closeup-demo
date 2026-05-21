import { useEffect } from 'react'
import { OptimizelyProvider } from '@optimizely/react-sdk'
import { optimizely, optimizelyUser } from './optimizely'
import Header from './components/Header'
import Banner from './components/Banner'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Agenda from './components/Agenda'
import Tracks from './components/Tracks'
import Audience from './components/Audience'
import Speakers from './components/Speakers'
import Venue from './components/Venue'
import Testimonials from './components/Testimonials'
import CtaStrip from './components/CtaStrip'
import Footer from './components/Footer'
import AiAssistant from './components/AiAssistant'
import ThemeBoot from './components/ThemeBoot'
import FlagDebug from './components/FlagDebug'
import './App.css'

export default function App() {
  useEffect(() => {
    document.title = 'Partner Close-up — A Private Gathering'
  }, [])

  return (
    <OptimizelyProvider optimizely={optimizely} user={optimizelyUser} timeout={500}>
      <ThemeBoot />
      <div className="app">
        <Header />
        <Banner />
        <main>
          <Hero />
          <Overview />
          <Agenda />
          <Tracks />
          <Audience />
          <Speakers />
          <Venue />
          <Testimonials />
          <section className="section">
            <div className="container">
              <CtaStrip />
            </div>
          </section>
        </main>
        <Footer />
        <AiAssistant />
        <FlagDebug />
      </div>
    </OptimizelyProvider>
  )
}
