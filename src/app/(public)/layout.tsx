import Header from "./components/header";
import Footer from "./components/footer";
import { turfs } from "@/dummy-data/turfs";
import "./home.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="home">
      <div className="playslot sticky top-0 z-50 shadow-sm">
        <Header />
      </div>
      {children}
      <div className="playslot">
        <Footer turfs={turfs} />
      </div>
    </div>
  );
}
