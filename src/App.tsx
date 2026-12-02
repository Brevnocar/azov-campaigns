import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { PeterContinuation } from './components/layout/PeterContinuation'
import { ScrollToTop } from './components/layout/ScrollToTop'
import Home from './pages/Home'
import Background from './pages/Background'
import FirstCampaign from './pages/FirstCampaign'
import SecondCampaign from './pages/SecondCampaign'
import TimelinePage from './pages/TimelinePage'
import People from './pages/People'
import Gallery from './pages/Gallery'
import Legacy from './pages/Legacy'
import AdditionalInfo from './pages/AdditionalInfo'
import Quiz from './pages/Quiz'
import Sources from './pages/Sources'
import NotFound from './pages/NotFound'

const TITLES: Record<string, string> = {
  '/': 'Азовские походы Петра I (1695–1696) — исторический проект',
  '/background': 'Предпосылки — Азовские походы Петра I',
  '/first-campaign': 'Первый Азовский поход 1695 года',
  '/second-campaign': 'Второй Азовский поход 1696 года',
  '/timeline': 'Хронология — Азовские походы Петра I',
  '/people': 'Исторические личности — Азовские походы',
  '/gallery': 'Галерея — Азов в изображениях',
  '/legacy': 'Итоги и значение — Азовские походы',
  '/more': 'Дополнительная информация — Азовские походы',
  '/quiz': 'Викторина — Азовские походы Петра I',
  '/sources': 'Источники и лицензии — Азовские походы',
}

function AppRoutes() {
  const location = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    document.title = TITLES[location.pathname] ?? 'Страница не найдена — Азовские походы Петра I'
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/background" element={<Background />} />
          <Route path="/first-campaign" element={<FirstCampaign />} />
          <Route path="/second-campaign" element={<SecondCampaign />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/people" element={<People />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/more" element={<AdditionalInfo />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-gold/60 focus:bg-ink focus:px-5 focus:py-3 focus:text-[10px] focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-gold-soft"
      >
        Перейти к содержанию
      </a>
      <Header />
      <ScrollToTop />
      <main id="main" className="flex-1">
        <AppRoutes />
      </main>
      <PeterContinuation />
      <Footer />
    </div>
  )
}
