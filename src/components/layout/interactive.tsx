"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useRef, useState, useEffect } from "react";
import { menus } from "@/data/navigation";
import { SymbolIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      className="icon-control theme"
      aria-label="Toggle light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SymbolIcon name="Moon" />
      <SymbolIcon name="Sun" />
    </button>
  );
}
export function BackToTop() {
  return (
    <button
      className="icon-control"
      aria-label="Back to top"
      onClick={() => {
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
        document
          .querySelector<HTMLAnchorElement>("header a")
          ?.focus({ preventScroll: true });
      }}
    >
      <SymbolIcon name="ArrowUp" />
    </button>
  );
}
type Slides = readonly (readonly [string, string, string])[];
export function Gallery({ slides, label }: { slides: Slides; label: string }) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const stop = () => window.clearTimeout(timer.current);
  useEffect(() => stop, []);
  function move(n: number) {
    stop();
    setIndex((i) => (i + n + slides.length) % slides.length);
  }
  const [alt, backgroundImage, backgroundPosition] = slides[index];
  return (
    <div
      className="gallery"
      onMouseEnter={() => {
        if (
          matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)")
            .matches
        )
          timer.current = window.setTimeout(() => move(1), 550);
      }}
      onMouseLeave={stop}
      onFocus={stop}
      role="group"
      aria-label={label}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 45) move(d < 0 ? 1 : -1);
      }}
    >
      <div
        className="editorial"
        role="img"
        aria-label={alt}
        style={{ backgroundImage, backgroundPosition }}
      />
      <div className="controls">
        <button aria-label="Previous image" onClick={() => move(-1)}>
          <SymbolIcon name="ChevronLeft" />
        </button>
        <span aria-live="polite">
          {index + 1} / {slides.length}
        </span>
        <button aria-label="Next image" onClick={() => move(1)}>
          <SymbolIcon name="ChevronRight" />
        </button>
      </div>
    </div>
  );
}
function Drop({
  group,
  close,
}: {
  group: (typeof menus)[number];
  close: () => void;
}) {
  const [index, setIndex] = useState(0),
    [open, setOpen] = useState(false);
  const current = group.links[index];
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="drop"
      onMouseEnter={() => {
        if (matchMedia("(width > 1180px) and (hover:hover)").matches)
          setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <Link
        onClick={() => {
          close();
          setOpen(false);
        }}
        href={group.href}
      >
        {group.label}
      </Link>
      <button
        ref={trigger}
        aria-label={"Toggle " + group.label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <SymbolIcon name="ChevronDown" size={16} />
      </button>
      {open && (
        <div className="flyout">
          <div>
            {group.links.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                onClick={() => {
                  close();
                  setOpen(false);
                }}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
              >
                {label}
              </Link>
            ))}
          </div>
          <Gallery
            key={index}
            slides={current.slides}
            label={current.label + " photos"}
          />
        </div>
      )}
    </div>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header
      className="site-head"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="wrap">
        <Link className="logo" href="/" onClick={close}>
          <img src="/logos/techaven.png" alt="Techaven Group" width="165" />
        </Link>
        <nav aria-label="Main" id="main-nav" className={open ? "open" : ""}>
          <Link href="/" onClick={close}>
            Home
          </Link>
          {menus.map((group) => (
            <Drop key={group.label} group={group} close={close} />
          ))}
          {Object.entries({
            work: "Projects",
            pricing: "Pricing",
            builder: "Build a quote",
            about: "Company",
          }).map(([key, label]) => (
            <Link key={key} onClick={close} href={"/" + key}>
              {label}
            </Link>
          ))}
        </nav>
        <ThemeButton />
        <Button asChild>
          <Link onClick={close} href="/consultation">
            Let’s talk <SymbolIcon name="ArrowUpRight" />
          </Link>
        </Button>
        <button
          className="icon-control menu"
          aria-label="Toggle menu"
          aria-controls="main-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <SymbolIcon name={open ? "Close" : "Menu"} />
        </button>
      </div>
    </header>
  );
}
