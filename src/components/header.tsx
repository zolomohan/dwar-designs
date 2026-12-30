"use client";

import Link from "next/link";
import { useState } from "react";
import logo from "@/assets/logo.png";
import logoDark from "@/assets/logo-dark.png";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { navigation } from "@/content/studio";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="glass sticky top-0 z-40"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" onClick={close}>
          <Logo
            light={logo}
            dark={logoDark}
            alt="Dwar Designs, home"
            sizes="110px"
            loading="eager"
            className="h-12 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 font-medium text-strong underline-offset-8 hover:text-accent hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <a
            href="#contact"
            className="header-cta rounded-full bg-ruby px-5 py-2.5 font-medium text-white hover:bg-burgundy"
          >
            Let’s talk
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="-mr-3 px-3 py-3 font-medium text-strong"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="glass absolute inset-x-0 top-full px-5 pb-6 md:hidden"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="block border-t border-line py-4 font-display text-2xl font-bold text-strong first:border-t-0"
          >
            {item.label}
          </Link>
        ))}
        <a
          href="#contact"
          onClick={close}
          className="mt-2 block rounded-full bg-ruby px-5 py-3.5 text-center font-medium text-white"
        >
          Let’s talk
        </a>
      </nav>
    </header>
  );
}
