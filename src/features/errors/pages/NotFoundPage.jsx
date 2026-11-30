import { Link } from 'react-router-dom'
import { PATHS } from '@/config/paths'
import NotFoundIllustration from '../components/NotFoundIllustration'

// "Whoops! PAGE NOT FOUND": shown for every URL that does not exist (the last <Route path="*"> in AppRoutes.jsx).
// Figma "error" frame: picture 436 x 304, heading 40px, text 20px, button 252 x 50 (radius 5, orange).
// The button goes to the homepage (the app has no separate dashboard).
export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-10 text-center">
      <NotFoundIllustration />

      <h1 className="mt-[39px] text-3xl font-semibold leading-[1.2] text-[#124AA1] sm:text-[40px] sm:leading-[49px]">
        Whoops!
        <br />
        PAGE NOT FOUND
      </h1>

      <p className="mt-[35px] max-w-[963px] text-base leading-[27px] text-[#202020] sm:text-xl">
        We couldn&apos;t find the page you&apos;re looking for. Please try again or head back to the homepage.
      </p>

      <Link
        to={PATHS.home}
        className="mt-[66px] inline-flex h-[50px] w-[252px] items-center justify-center rounded-[5px] bg-[#F49200] text-lg text-[#1E1200] transition hover:brightness-95"
      >
        Go to your dashboard
      </Link>
    </main>
  )
}
