import DashboardShell from "./components/dashboard-shell";
import "./dashboard.css";

export const metadata = {
  title: { default: "Player dashboard | PlaySlot", template: "%s | PlaySlot" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
