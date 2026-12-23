import LoadingScreen from "@/components/loading-screen";
import "@fontsource-variable/oswald";
import "@fontsource-variable/outfit";
import type { Metadata } from "next";
import { QueryProvider } from "./query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlaySlot",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_FRONTEND_URL ??
      (process.env.NODE_ENV === "production"
        ? "https://playslot.sifatbuilds.dev"
        : "http://localhost:3000"),
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <LoadingScreen initial />
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
