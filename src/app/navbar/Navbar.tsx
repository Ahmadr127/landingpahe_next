"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[.08] dark:border-white/[.12] bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-lg">
            Ahmad Rifai<span className="text-foreground/60"> · TI</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="#about" className="hover:opacity-80">About</Link>
            <Link href="#projects" className="hover:opacity-80">Projects</Link>
            <Link href="#skills" className="hover:opacity-80">Skills</Link>
            <Link href="#contact" className="hover:opacity-80">Contact</Link>
            <Link
              href="#contact"
              className="rounded-full border border-black/[.08] dark:border-white/[.16] px-4 py-2 hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]"
            >
              Hire Me
            </Link>
          </nav>

          <button
            aria-label="Toggle Menu"
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/[.08] dark:border-white/[.16]"
          >
            <span className="i-[hamburger]">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-black/[.08] dark:border-white/[.12]">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-4 text-sm">
            <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="#projects" onClick={() => setIsOpen(false)}>Projects</Link>
            <Link href="#skills" onClick={() => setIsOpen(false)}>Skills</Link>
            <Link href="#contact" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full border border-black/[.08] dark:border-white/[.16] px-4 py-2 w-fit"
            >
              Hire Me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


