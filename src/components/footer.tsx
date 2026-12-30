import logo from "@/assets/logo-full.png";
import logoDark from "@/assets/logo-full-dark.png";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="bg-tint">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <Logo
          light={logo}
          dark={logoDark}
          alt="Dwar Designs. Established 2025. Architecture and interior design."
          sizes="224px"
          className="h-auto w-56"
        />
        <p>Bengaluru, working across India</p>
      </div>
    </footer>
  );
}
