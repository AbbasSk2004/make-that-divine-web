export default function Footer() {
  return (
    <footer className="w-full bg-foreground py-12 text-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
        <p className="font-sans text-sm font-semibold uppercase tracking-[0.3em]">
          Make That Divine
        </p>

        <p className="font-sans text-xs text-background/50">
          &copy; {new Date().getFullYear()} Make That Divine. All rights
          reserved.
        </p>

        <a
          href="#"
          className="mt-2 font-sans text-xs uppercase tracking-wider text-background/50 transition-colors duration-200 hover:text-background"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
