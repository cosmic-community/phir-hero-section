'use client'

import { useEffect, useState } from 'react'
import { getMetafieldValue } from '@/lib/cosmic'
import type { HeroSection, Navbar as NavbarType } from '@/types'
import Navbar from '@/components/Navbar'
import LanyardBadge from '@/components/LanyardBadge'

interface HeroProps {
  hero: HeroSection | null
  navbar: NavbarType | null
}

const DEFAULT_ARTWORK =
  'https://imgix.cosmicjs.com/7ad4a920-7083-11f1-a87f-d72293b1048a-autopilot-text_and_ye_bada_light_202605221918-jpeg-1782384542887.jpeg'

export default function Hero({ hero, navbar }: HeroProps) {
  const [scrollY, setScrollY] = useState(0)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const metadata = hero?.metadata
  const artworkUrl = metadata?.hero_artwork_image?.imgix_url || DEFAULT_ARTWORK
  const darkBg = getMetafieldValue(metadata?.dark_background_color) || '#050505'
  const glowColor = getMetafieldValue(metadata?.light_glow_color) || '#ffd9a0'
  const glowIntensity =
    typeof metadata?.glow_intensity === 'number' ? metadata.glow_intensity : 0.6
  const minHeight = getMetafieldValue(metadata?.min_height) || '100vh'
  const mouseParallaxEnabled = metadata?.mouse_parallax !== false
  const scrollEffectEnabled = metadata?.scroll_effect !== false

  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mouseParallaxEnabled) return
    function handleMouse(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 40
      // clamp to max 20px translate
      setMouse({
        x: Math.max(-20, Math.min(20, x)),
        y: Math.max(-20, Math.min(20, y)),
      })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [mouseParallaxEnabled])

  // Scroll scaling: 1 -> 1.15
  const scrollProgress = Math.min(scrollY / 800, 1)
  const artworkScale = scrollEffectEnabled ? 1 + scrollProgress * 0.15 : 1
  const glowScale = scrollEffectEnabled ? 1 + scrollProgress * 0.6 : 1

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight, backgroundColor: darkBg }}
    >
      <Navbar navbar={navbar} />

      {/* Layer 3: Large Light Glow */}
      <div
        className="animate-glowPulse pointer-events-none absolute left-1/2 top-1/2 z-10 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          opacity: glowIntensity,
          transform: `translate(-50%, -50%) scale(${glowScale})`,
          transition: 'transform 0.2s linear',
        }}
      />

      {/* Layer 2: Hero Artwork Image as background */}
      <div
        className="animate-artworkEntrance absolute inset-0 z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${artworkUrl}?w=2400&auto=format,compress)`,
          transform: `scale(${artworkScale}) translate(${mouse.x}px, ${mouse.y}px)`,
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'transform',
        }}
      />

      {/* Subtle dark vignette over artwork for depth */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

      {/* Layer 4: Lanyard Badge */}
      <LanyardBadge
        badgeImage={metadata?.badge_image}
        scrollY={scrollY}
        scrollEnabled={scrollEffectEnabled}
      />
    </section>
  )
}