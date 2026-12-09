import WelcomeBar from "../Marquee"
import {
  BigStoriesSection,
  EventsSection,
  LatestArticlesSection,
  VideosSection,
} from "../sections/HomeSections"
import FostLogoMarquee from "../FostLogoMarquee"
import Resources from "../Resources"
import NewsletterBanner from "../NewsletterBanner"

/** Homepage sections, in order. Used by app/page.tsx and the Storybook preview. */
export default function HomePage() {
  return (
    <>
      <WelcomeBar />
      <BigStoriesSection />
      <VideosSection />
      <LatestArticlesSection limit={5} />
      <FostLogoMarquee />
      <EventsSection />
      <Resources />
      <NewsletterBanner />
    </>
  )
}
