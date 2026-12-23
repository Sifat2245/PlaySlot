import { Suspense } from "react";
import { publicDirectory } from "@/lib/owner/public";
import About from "./components/about";
import Articles from "./components/articles";
import Booking from "./components/booking";
import BookingCta from "./components/booking-cta";
import Coaches from "./components/coaches";
import FeatureBanner from "./components/feature-banner";
import Hero from "./components/hero";
import Highlights from "./components/highlights";
import MatchResults from "./components/match-results";
import Services from "./components/services";
import Tournaments from "./components/tournaments";
import * as demo from "@/dummy-data/home";

export default function Home() {
  return (
    <main className="playslot">
      <Hero stats={demo.stats} />
      <Highlights items={demo.highlights} />
      <Suspense
        fallback={
          <div role="status" className="wrap block-space">
            Loading turfs…
          </div>
        }
      >
        <FeaturedTurfs />
      </Suspense>
      <Services services={demo.services} />
      <Tournaments tournaments={demo.tournaments} />
      <FeatureBanner />
      <About />
      <MatchResults matches={demo.matches} />
      <Coaches coaches={demo.coaches} />
      <BookingCta />
      <Articles articles={demo.articles} />
    </main>
  );
}

async function FeaturedTurfs() {
  const listings = await publicDirectory("featured");

  return <Booking turfs={listings.slice(0, demo.featuredTurfs.length)} />;
}
