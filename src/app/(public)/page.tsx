import About from "./components/about";
import Articles from "./components/articles";
import Booking from "./components/booking";
import BookingCta from "./components/booking-cta";
import Coaches from "./components/coaches";
import FeatureBanner from "./components/feature-banner";
import Footer from "./components/footer";
import Header from "./components/header";
import Hero from "./components/hero";
import Highlights from "./components/highlights";
import MatchResults from "./components/match-results";
import Services from "./components/services";
import Tournaments from "./components/tournaments";
import * as demo from "./demo-data";
import "./home.css";

export default function Home() {
  return (
    <div className="playslot">
      <Header />
      <main>
        <Hero stats={demo.stats} />
        <Highlights />
        <Booking turfs={demo.turfs} />
        <Services services={demo.services} />
        <Tournaments tournaments={demo.tournaments} />
        <FeatureBanner />
        <About />
        <MatchResults matches={demo.matches} />
        <Coaches coaches={demo.coaches} />
        <BookingCta />
        <Articles articles={demo.articles} />
      </main>
      <Footer turfs={demo.turfs} />
    </div>
  );
}
