import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./auth.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.shell}>
      <div className={styles.stadium}>
        <Link href="/" className={styles.brand}>
          <Image src="/icons/football.svg" alt="" width={44} height={44} />
          PlaySlot
        </Link>
        <Image
          className={styles.player}
          src="/banner/banner-1.png"
          width={469}
          height={704}
          alt=""
          preload
          unoptimized
        />
        <div className={styles.slogan} aria-hidden="true">
          Own <span>the</span> <em>pitch</em>
        </div>
      </div>
      <div className={styles.content}>
        <Link className={styles.back} href="/">
          <ArrowLeft size={17} />
          Back to home
        </Link>
        <div className={styles.inner}>{children}</div>
      </div>
    </main>
  );
}
