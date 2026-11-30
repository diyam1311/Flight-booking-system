import Hero from '../components/Hero'
import PopularRoutes from '../components/PopularRoutes'
import TrendingGateways from '../components/TrendingGateways'
import airlines from '../assets/airlines.svg'
import LastMinuteDeals from '../components/LastMinuteDeals'
import TrustStrip from '../components/TrustStrip'
import worldMap from '@/assets/images/world-map.png'
import doodleLoop from '../assets/doodle-loop.png'

export default function HomePage() {
  return (
    <main className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full max-w-[1440px]">
        <img src={worldMap} alt="" className="absolute right-0 top-[642px] hidden w-[532px] lg:block" />
        <img src={doodleLoop} alt="" className="absolute left-[3px] top-[727px] hidden w-[72px] min-[1440px]:block" />
      </div>

      <Hero />
      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-6 px-4 md:px-6 lg:gap-[37px] xl:px-0">
        <PopularRoutes />
        <TrendingGateways />
      </div>
      <div className="relative mb-8 mt-2 h-12 overflow-hidden lg:mb-[58px] lg:mt-5">
        <img loading="lazy" decoding="async" src={airlines} alt="Partner airlines" className="absolute left-1/2 top-0 h-12 w-auto max-w-none -translate-x-1/2" />
      </div>
      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-8 px-4 md:px-6 xl:px-0">
        <LastMinuteDeals />
        <TrustStrip />
      </div>
    </main>
  )
}
