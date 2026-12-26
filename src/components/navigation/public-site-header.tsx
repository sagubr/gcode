import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Brand } from '@/components/brand'
import { AnimatedLinkButton } from '@/components/patterns/animated-link-button'

export function PublicSiteHeader({ page = 'home' }: { page?: 'home' | 'about' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const links = [
    { label: 'Projetos', href: '/#projetos', key: 'projects' },
    { label: 'Diário', href: '/#diario', key: 'journal' },
    { label: 'Sobre', href: '/about', key: 'about' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#090c10]/90 shadow-[0_8px_30px_-25px_rgba(0,0,0,.9)] backdrop-blur-xl supports-[backdrop-filter]:bg-[#090c10]/75">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-5 px-4 sm:px-8">
        <Brand href={page === 'home' ? '#inicio' : '/#inicio'} />
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 text-sm font-medium text-muted-foreground sm:flex"
        >
          {links.map((link) => {
            const active =
              (page === 'about' && link.key === 'about') ||
              (page === 'home' && link.key === 'projects')
            return (
              <a
                key={link.key}
                aria-current={page === 'about' && link.key === 'about' ? 'page' : undefined}
                className={`relative isolate rounded-full px-4 py-2 transition-colors hover:text-foreground ${active ? 'text-foreground' : ''}`}
                href={link.href}
              >
                {active && (
                  <motion.span
                    layoutId="public-nav-active"
                    className="absolute inset-0 z-0 rounded-full bg-white/[.07]"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 32 }
                    }
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
          <AnimatedLinkButton
            href={page === 'about' ? '/#contato' : '#contato'}
            className="ml-3 min-h-10 gap-2 rounded-full px-4 text-sm shadow-none"
          >
            Contato <ArrowUpRight aria-hidden="true" className="size-4" />
          </AnimatedLinkButton>
        </nav>
        <div className="flex items-center gap-2 sm:hidden">
          <AnimatedLinkButton
            href={page === 'about' ? '/#contato' : '#contato'}
            className="min-h-10 rounded-full px-3 text-xs shadow-none"
          >
            Contato
          </AnimatedLinkButton>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-public-nav"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-xl border border-white/10 text-foreground transition-colors hover:bg-white/[.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-public-nav"
            aria-label="Navegação principal"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/[.07] bg-[#090c10] px-4 py-2 sm:hidden"
          >
            {links.map((link, index) => (
              <motion.a
                key={link.key}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-foreground/80 transition-colors hover:bg-white/[.06] hover:text-foreground"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-4 text-(--leaf)" />
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
