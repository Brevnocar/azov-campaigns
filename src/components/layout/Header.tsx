import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../../data/content'
import { cn } from '../../lib/cn'
import { Logo, QuizButton } from './Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[border-color,backdrop-filter] duration-500',
          scrolled || open ? 'border-b border-line/80 bg-ink/95 backdrop-blur-xl' : 'border-b border-transparent bg-gradient-to-b from-ink/60 to-transparent',
        )}
      >
        <div className="container-luxe flex h-[76px] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6" aria-label="Основная навигация">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => cn('nav-link', isActive && 'active')}
              >
                {item.label}
              </NavLink>
            ))}
            <span className="h-5 w-px bg-line" />
            <QuizButton />
          </nav>

          <div className="flex items-center gap-3 xl:hidden">
            <div className="hidden sm:block">
              <QuizButton />
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center border border-line text-silver transition hover:border-gold/50 hover:text-gold"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-[76px]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-luxe flex min-h-[calc(100svh-76px)] flex-col justify-between py-10">
              <nav className="flex flex-col" aria-label="Мобильная навигация">
                <motion.div
                  initial={reduce ? false : 'hidden'}
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } } }}
                >
                  <motion.div variants={{ hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0 } }}>
                    <Link to="/" className="flex items-baseline gap-4 border-b border-line/70 py-4">
                      <span className="text-[10px] tracking-[0.2em] text-gold/70">00</span>
                      <span className="font-display text-3xl text-[#eef0f3]">Главная</span>
                    </Link>
                  </motion.div>
                  {NAV.map((item, idx) => (
                    <motion.div key={item.to} variants={{ hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0 } }}>
                      <NavLink to={item.to} className="flex items-baseline gap-4 border-b border-line/70 py-4">
                        {({ isActive }) => (
                          <>
                            <span className={cn('text-[10px] tracking-[0.2em]', isActive ? 'text-gold' : 'text-gold/60')}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className={cn('font-display text-3xl transition-colors', isActive ? 'text-gold-soft' : 'text-[#eef0f3]')}>
                              {item.label}
                            </span>
                          </>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}
                </motion.div>
              </nav>

              <div className="mt-10 flex flex-col gap-6 border-t border-line/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-dim">Исторический проект</p>
                  <p className="mt-1 font-display text-xl text-silver/90">Азовские походы Петра I</p>
                </div>
                <QuizButton onClick={() => setOpen(false)} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
