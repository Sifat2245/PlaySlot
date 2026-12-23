import styles from "@/components/ui/action.module.css";
import { ArrowRight } from "lucide-react";

export default function Action({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`action ${styles.action} ${light ? styles.light : ""}`}
    >
      {children}
      <ArrowRight aria-hidden size={36} />
    </a>
  );
}
