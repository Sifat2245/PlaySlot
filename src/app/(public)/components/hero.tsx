"use client";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

export function Action({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <a href={href} className={light ? "action light" : "action"}>
      {children}
      <ArrowRight aria-hidden size={36} />
    </a>
  );
}
export function Brand() {
  return (
    <a className="brand" href="#home">
      <Image src="/icons/football.svg" alt="" width={44} height={44} />
      PlaySlot
    </a>
  );
}
export default function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header id="home">
        <Brand />
        <nav
          className={open ? "expanded" : ""}
          id="navigation"
          onClick={() => setOpen(false)}
        >
          {["Home", "Turfs", "Tournaments", "About", "Coaches", "Blog"].map(
            (label) => (
              <a key={label} href={"#" + label.toLowerCase()}>
                {label}
              </a>
            ),
          )}
        </nav>
        <Action href="#turfs">Get Started</Action>
        <button
          className="toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          aria-controls="navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <section className="stadium">
        <div className="wrap pitch">
          <div>
            <h1>
              Own <span>The</span> <em>Pitch</em>
            </h1>
            <p>
              Find a football turf,{" "}
              <strong>choose your time slot and get your team together</strong>{" "}
              for a five, seven or eleven-a-side match.
            </p>
          </div>
          <Image
            className="player"
            src="/banner/banner-1.png"
            alt="Footballer dribbling down the pitch"
            width={469}
            height={704}
            preload
            unoptimized
          />
          <div className="stats">
            <dl>
              {[
                ["48", "Premium Courts"],
                ["89+", "Verified Coaches"],
                ["12+", "Active Players"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="actions">
              <Action href="#turfs">Book a Turf</Action>
              <Action light href="#tournaments">
                View Tournaments
              </Action>
            </div>
          </div>
        </div>
      </section>
      <div className="strip">
        {[
          "Book turfs online",
          "Certified coaches",
          "City tournaments",
          "Match scores",
          "5 aside • 7 aside • 11 aside",
          "Training sessions",
        ].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </>
  );
}
