'use client'

import { useEffect, useRef, useState } from 'react'
import type { CosmicFile } from '@/types'

interface LanyardBadgeProps {
  badgeImage?: CosmicFile
  scrollY: number
  scrollEnabled: boolean
}

export default function LanyardBadge({ badgeImage, scrollY, scrollEnabled }: LanyardBadgeProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function handleMouse(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 30
      setOffset({ x, y })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  // Badge moves slower than content (parallax depth)
  const scrollOffset = scrollEnabled ? scrollY * 0.25 : 0

  if (!badgeImage?.imgix_url) {
    return null
  }

  return (
    <div
      ref={ref}
      className="animate-badgeDrop pointer-events-none absolute left-1/2 top-1/2 z-30"
      style={{
        transform: `translate(${offset.x}px, ${offset.y - scrollOffset}px)`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div className="animate-sway origin-top">
        {/* Lanyard string */}
        <div className="mx-auto h-24 w-[2px] bg-gradient-to-b from-white/10 to-white/40" />
        {/* Card */}
        <div className="pointer-events-auto -mt-1 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md">
          <img
            src={`${badgeImage.imgix_url}?w=560&h=720&fit=crop&auto=format,compress`}
            alt="Lanyard badge"
            className="h-auto w-56 object-cover sm:w-64"
            width={280}
            height={360}
          />
        </div>
      </div>
    </div>
  )
}