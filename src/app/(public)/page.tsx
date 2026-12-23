import Hero from "./components/hero";
import Booking from "./components/booking";
import { Services, Events, Community } from "./components/sections";
import "./home.css";
export default function Home() {
  return (
    <div className="playslot">
      <Hero />
      <main>
        <Booking />
        <Services />
        <Events />
        <Community />
      </main>
    </div>
  );
}
