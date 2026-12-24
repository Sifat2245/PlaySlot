import { Suspense } from "react";
import { publicAreas } from "@/lib/public-turfs";
import { hasSessionCookie } from "@/lib/session";
import Header from "./components/header";
import Footer from "./components/footer";

import "./home.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="home">
      <div className="playslot sticky top-0 z-50 shadow-sm">
        <Suspense fallback={<Header hasSession={false} />}>
          <PublicHeader />
        </Suspense>
      </div>
      {children}
      <div className="playslot">
        <Suspense fallback={<Footer turfs={[]} />}>
          <PublicFooter />
        </Suspense>
      </div>
    </div>
  );
}

async function PublicHeader() {
  return <Header hasSession={await hasSessionCookie()} />;
}

async function PublicFooter() {
  const turfs = await publicAreas().catch(() => []);
  return <Footer turfs={turfs} />;
}
