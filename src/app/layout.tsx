import LoadingScreen from "@/components/loading-screen";
import "@fontsource-variable/oswald";
import "@fontsource-variable/outfit";
import type { Metadata } from "next";
import { QueryProvider } from "./query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlaySlot",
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
