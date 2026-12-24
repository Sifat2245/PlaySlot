import { Suspense } from "react";
import { hasSessionCookie } from "@/lib/session";
import GoogleOneTap from "./components/google-one-tap";
import About from "./components/about";
import Articles from "./components/articles";
import BookingCta from "./components/booking-cta";
import Coaches from "./components/coaches";
import FeatureBanner from "./components/feature-banner";
import FeaturedTurfs from "./components/featured-turfs";
import Hero from "./components/hero";
import Highlights from "./components/highlights";
import MatchResults from "./components/match-results";
import Services from "./components/services";
import Tournaments from "./components/tournaments";
import * as demo from "@/dummy-data/home";

async function GuestSignIn() {
  return (await hasSessionCookie()) ? null : <GoogleOneTap />;
}

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <GuestSignIn />
      </Suspense>
      <main className="playslot">
        <Hero stats={demo.stats} />
        <Highlights items={demo.highlights} />
        <FeaturedTurfs />
        <Services services={demo.services} />
        <Tournaments tournaments={demo.tournaments} />
        <FeatureBanner />
        <About />
        <MatchResults matches={demo.matches} />
        <Coaches coaches={demo.coaches} />
        <BookingCta />
        <Articles articles={demo.articles} />
      </main>
    </>
  );
}
