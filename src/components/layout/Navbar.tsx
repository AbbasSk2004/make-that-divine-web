import Image from "next/image";

const links = ["Services", "Portfolio", "Process", "About"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/5 bg-white/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-3 text-foreground"
        >
          <Image
            src="/logo-without_text.png"
            alt="Make That Divine microphone logo"
            width={997}
            height={1390}
            priority
            className="h-10 w-auto object-contain"
          />
          <span className="mt-1 flex flex-col items-center justify-center leading-none">
            <span className="font-sans text-lg font-bold tracking-[0.25em] text-foreground">
              MAKE
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="h-px w-3 bg-copper" />
              <span className="font-sans text-[8px] font-bold uppercase tracking-widest text-foreground">
                That
              </span>
              <span aria-hidden className="h-px w-3 bg-copper" />
            </span>
            <span className="-mt-1.5 font-script text-2xl text-foreground">
              Divine
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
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

        <a
          href="#contact"
          className="bg-copper px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-background transition-colors duration-300 hover:bg-copper/90"
        >
          Book a Call
        </a>
      </nav>
    </header>
  );
}
