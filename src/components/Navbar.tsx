"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import PlasteraLogo from "./PlasteraLogo";
import s from "./Navbar.module.css";

const links = [
  ["/machines", "Machines Shibaura"],
  ["/matieres-premieres", "Matières premières"],
  ["/applications", "Applications"],
  ["/expertise", "À propos"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLAnchorElement>("a");
    first?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const nodes = panel.current?.querySelectorAll<HTMLAnchorElement>("a");
        if (!nodes?.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          toggle.current?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          toggle.current?.focus();
        } else if (document.activeElement === toggle.current) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <header className={"site-header " + s.header}>
      <div className={s.inner}>
        <PlasteraLogo className={s.brand} />
        <nav className={s.desktopNav} aria-label="Navigation principale">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path.startsWith(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className={s.cta}>
          Parlons de votre projet <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          ref={toggle}
          type="button"
          className={s.menuToggle}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          ref={panel}
          className={s.mobileNav}
          data-lenis-prevent
          aria-label="Navigation mobile"
        >
          {links.map(([href, label]) => (
            <Link
              href={href}
              key={href}
              aria-current={path.startsWith(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/contact"
            aria-current={path === "/contact" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight aria-hidden="true" />
          </Link>
          <p>Shibaura Machine · Représentation exclusive en France</p>
        </nav>
      )}
    </header>
  );
}
