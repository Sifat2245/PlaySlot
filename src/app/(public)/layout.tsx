import { Suspense } from "react";
import { publicDirectory } from "@/lib/public-turfs";
import Header from "./components/header";
import Footer from "./components/footer";

import "./home.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="home">
      <div className="playslot sticky top-0 z-50 shadow-sm">
        <Header />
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

async function PublicFooter() {
  const turfs = await publicDirectory().catch(() => []);
  return <Footer turfs={turfs} />;
}
