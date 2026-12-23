import OwnerProvider from "./components/owner-provider";
import "./owner.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <OwnerProvider>{children}</OwnerProvider>;
}
