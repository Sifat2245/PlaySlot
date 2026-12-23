import { ArrowRight, RotateCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ui/action.module.css";

export default function StatusPage({ retry }: { retry?: () => void }) {
  const homeClass = retry ? `${styles.action} ${styles.light}` : styles.action;

  return (
    <main className="relative isolate overflow-hidden flex min-h-svh flex-col items-center justify-center bg-navy px-5 py-16 text-center font-heading text-white">
      <Image
        src="/banner/banner-bg.jpg"
        alt=""
        fill
        unoptimized
        className="-z-20 object-fill max-sm:scale-x-150"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy/30 via-navy/65 to-navy/95" />
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-[0.03em] text-[min(29vw,28svh,16rem)] leading-none font-bold text-lime-brand drop-shadow-xl"
      >
        {!retry && "4"}
        <Image
          src="/icons/football.svg"
          alt=""
          width={210}
          height={210}
          className="size-[0.81em] translate-y-[5%]"
        />
        {retry ? "OPS!" : "4"}
      </div>
      <h1 className="mt-8 text-4xl font-bold uppercase sm:text-5xl">
        {retry ? (
          "Something went wrong"
        ) : (
          <>
            <span className="sr-only">404 — </span>Page not found
          </>
        )}
      </h1>
      <p className="mt-4 max-w-md font-sans text-base text-slate-100 sm:text-lg">
        {retry
          ? "PlaySlot couldn’t load this page. Try again or return to the homepage."
          : "The page you’re looking for may have moved or the link may be incorrect."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {retry && (
          <button
            type="button"
            className={styles.action}
            onClick={() => retry()}
          >
            Try again <RotateCw size={36} aria-hidden />
          </button>
        )}
        <Link href="/" className={homeClass}>
          Back to home <ArrowRight size={36} aria-hidden />
        </Link>
      </div>
    </main>
  );
}
