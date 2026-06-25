import { getHeroSection, getNavbar } from '@/lib/cosmic'
import Hero from '@/components/Hero'

export default async function HomePage() {
  const [hero, navbar] = await Promise.all([getHeroSection(), getNavbar()])

  return (
    <main>
      <Hero hero={hero} navbar={navbar} />
    </main>
  )
}