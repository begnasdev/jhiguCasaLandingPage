import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Preview from './components/preview/Preview'
import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'
import Shiva from './components/sections/Shiva'
import Meaning from './components/sections/Meaning'
import Suites from './components/sections/Suites'
import Experiences from './components/sections/Experiences'
import Views from './components/sections/Views'
import Nearby from './components/sections/Nearby'
import Gallery from './components/sections/Gallery'
import Contact from './components/sections/Contact'
import { BookingProvider } from './components/booking/BookingContext'
import BookingModal from './components/booking/BookingModal'

/* If a guest has already seen the opening this session, we don't
   make them watch it again — the front door only needs opening once. */
const SEEN_KEY = 'jhigu:entered'

export default function App() {
  const [entered, setEntered] = useState(
    () => typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SEEN_KEY) === '1'
  )

  useSmoothScroll(entered)

  // Lock the page behind the opening so nothing peeks through.
  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [entered])

  const enter = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* ignore private-mode failures */
    }
    setEntered(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <AnimatePresence>
          {!entered && <Preview key="preview" onComplete={enter} />}
        </AnimatePresence>

        {/* No global opacity wrapper: each section reveals on its own,
            so a single stalled animation can never hide the whole page. */}
        {entered && (
          <div className="site">
            <Nav />
            <main>
              {/* Opens on Lord Shiva; the Namaste welcome begins beside him
                  and continues into the host portrait. */}
              <Shiva />
              <Meaning />
              {/* Suites · Services (incl. kitchen) · Gallery of unit views */}
              <Suites />
              <Experiences />
              <Views />
              {/* Places nearby · video gallery · the door is open */}
              <Nearby />
              <Gallery />
              <Contact />
            </main>
            <Footer />
          </div>
        )}

        {/* The enquiry sheet every "Book Your Room" opens. */}
        <BookingModal />
      </BookingProvider>
    </MotionConfig>
  )
}
