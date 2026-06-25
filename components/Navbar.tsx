import { getMetafieldValue } from '@/lib/cosmic'
import type { Navbar as NavbarType } from '@/types'

interface NavbarProps {
  navbar: NavbarType | null
}

export default function Navbar({ navbar }: NavbarProps) {
  const logo = navbar?.metadata?.logo
  const ctaLabel = getMetafieldValue(navbar?.metadata?.cta_button_label) || "Let's Talk"
  const ctaLink = getMetafieldValue(navbar?.metadata?.cta_button_link) || '#contact'

  return (
    <nav className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center">
          {logo?.imgix_url ? (
            <img
              src={`${logo.imgix_url}?w=240&h=80&fit=max&auto=format,compress`}
              alt={navbar?.title || 'Logo'}
              className="h-8 w-auto object-contain"
              width={120}
              height={40}
            />
          ) : (
            <span className="text-lg font-semibold tracking-tight text-white">
              {navbar?.title || 'Phir'}
            </span>
          )}
        </div>

        <a
          href={ctaLink}
          className="rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/15"
        >
          {ctaLabel}
        </a>
      </div>
    </nav>
  )
}