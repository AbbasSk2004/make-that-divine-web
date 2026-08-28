"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";

const links = ["Services", "Portfolio", "Process", "About"];

export default function Navbar({ bookingUrl = "" }: { bookingUrl?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const scrollPositionRef = useRef(0);
  const pointerStartRef = useRef({ x: 0, y: 0 });
  const pointerMovedRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      scrollPositionRef.current = window.scrollY;
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.overscrollBehavior = "none";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollPositionRef.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.body.style.overscrollBehavior = "none";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.body.style.overscrollBehavior = "";
      if (isOpen) window.scrollTo(0, scrollPositionRef.current);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  // The global booking URL wins when set; otherwise fall back to the on-page form.
  const booking = bookingUrl.trim();
  const bookingProps = booking
    ? { href: booking, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#contact" };

  const startMenuPointer = (event: ReactPointerEvent<HTMLButtonElement>) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    pointerMovedRef.current = false;
  };

  const trackMenuPointer = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const deltaX = Math.abs(event.clientX - pointerStartRef.current.x);
    const deltaY = Math.abs(event.clientY - pointerStartRef.current.y);
    if (deltaX > 8 || deltaY > 8) pointerMovedRef.current = true;
  };

  const toggleMenuFromClick = () => {
    if (pointerMovedRef.current) {
      pointerMovedRef.current = false;
      return;
    }
    setIsOpen((open) => !open);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-foreground/5 bg-white/70 backdrop-blur-md">
      <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <a
          href="#"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2 text-foreground sm:gap-3"
        >
          <Image
            src="/logo-without_text.png"
            alt="Make That Divine microphone logo"
            width={997}
            height={1390}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="mt-1 flex shrink-0 flex-col items-center justify-center leading-none">
            <span className="font-sans text-[15px] font-bold tracking-[0.2em] text-foreground sm:text-lg sm:tracking-[0.25em]">
              MAKE
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="h-px w-3 bg-copper" />
              <span className="font-sans text-[7px] font-bold uppercase tracking-[0.2em] text-foreground sm:text-[8px] sm:tracking-widest">
                That
              </span>
              <span aria-hidden className="h-px w-3 bg-copper" />
            </span>
            <span className="-mt-1.5 font-script text-xl text-foreground sm:text-2xl">
              Divine
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex lg:gap-10">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-sans text-sm text-dark-gray transition-colors duration-300 hover:text-foreground"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            {...bookingProps}
            className="hidden bg-copper px-4 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-background transition-colors duration-300 hover:bg-copper/90 sm:inline-flex sm:px-5 sm:text-xs sm:tracking-wider"
          >
            Book a Call
          </a>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            onPointerDown={startMenuPointer}
            onPointerMove={trackMenuPointer}
            onClick={toggleMenuFromClick}
            className="inline-flex h-10 w-10 touch-manipulation items-center justify-center border border-foreground/10 text-foreground transition-colors hover:border-copper hover:text-copper md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      </header>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 top-16 z-40 touch-none bg-foreground/35 md:hidden"
            onClick={closeMenu}
          />

          <aside
            aria-label="Mobile navigation"
            className="fixed right-0 top-16 z-50 flex h-[calc(100dvh-4rem)] w-[min(20rem,88vw)] touch-none flex-col overflow-hidden overscroll-contain border-l border-foreground/10 bg-white px-6 py-7 shadow-2xl md:hidden"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-copper">
              Explore Make That Divine
            </p>
            <ul className="mt-7 space-y-1">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={closeMenu}
                    className="flex items-center justify-between border-b border-foreground/10 py-4 font-serif text-2xl text-foreground transition-colors hover:text-copper"
                  >
                    {link}
                    <ArrowUpRight aria-hidden className="h-4 w-4 text-copper" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              {...bookingProps}
              onClick={closeMenu}
              className="mt-auto inline-flex items-center justify-center bg-copper px-5 py-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-background transition-colors hover:bg-copper/90"
            >
              Book a Call
            </a>
          </aside>
        </>
      )}
    </>
  );
}
