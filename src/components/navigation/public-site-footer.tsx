import { Code2, Mail } from 'lucide-react'
import { Brand } from '@/components/brand'

export function PublicSiteFooter() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-border px-4 py-6 sm:px-8">
      <Brand />
      <p className="order-3 m-0 w-full text-xs text-muted-foreground sm:order-none sm:w-auto">
        Feito com intenção e um pouco de café.
      </p>
      <nav aria-label="Links externos" className="flex items-center gap-4 text-muted-foreground">
        <a
          className="rounded-md transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href="mailto:SEU_EMAIL_AQUI"
          aria-label="Enviar e-mail"
        >
          <Mail aria-hidden="true" className="size-4" />
        </a>
        <a
          className="rounded-md transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href="https://github.com/SEU_USUARIO"
          aria-label="GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 aria-hidden="true" className="size-4" />
        </a>
      </nav>
      <p className="m-0 w-full text-xs text-muted-foreground sm:w-auto">
        © {new Date().getFullYear()} Gustavo
      </p>
    </footer>
  )
}
