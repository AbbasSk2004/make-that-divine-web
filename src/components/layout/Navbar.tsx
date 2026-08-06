import Image from "next/image";

const links = ["Services", "Portfolio", "Process", "About"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/5 bg-white/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-2.5 font-sans text-sm font-semibold uppercase tracking-widest text-foreground"
        >
          <Image
            src="/logo-without_text.png"
            alt="Make That Divine microphone logo"
            width={997}
            height={1234}
            priority
            className="h-10 w-auto object-contain"
          />
          Make That Divine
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
