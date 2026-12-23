"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Action from "./action";
import Brand from "./brand";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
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
  );
}
