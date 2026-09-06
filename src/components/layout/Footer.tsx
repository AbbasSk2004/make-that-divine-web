import type { ReactNode } from "react";

import type { SocialLinks } from "@/types/content";

const DEVELOPER_URL = process.env.NEXT_PUBLIC_DEVELOPER_URL;

if (!DEVELOPER_URL) {
  throw new Error(
    "FATAL: NEXT_PUBLIC_DEVELOPER_URL is not defined in environment variables."
  );
}

/* Brand icons Lucide doesn't ship — kept as inline SVGs so we add no dependency. */
const EmailIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 5-8-5V6l8 5 8-5v2.24Z" />
  </svg>
);

const FacebookIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
  </svg>
);

const InstagramIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.62c-3.15 0-3.52.01-4.76.07-1.15.05-1.77.24-2.19.41-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.42-.36 1.04-.41 2.19-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05 1.15.25 1.77.41 2.19.21.55.47.94.88 1.35.41.41.8.67 1.35.88.42.16 1.04.36 2.19.41 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.15-.05 1.77-.25 2.19-.41.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.42.36-1.04.41-2.19.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.15-.25-1.77-.41-2.19a3.63 3.63 0 0 0-.88-1.35 3.63 3.63 0 0 0-1.35-.88c-.42-.16-1.04-.36-2.19-.41-1.24-.06-1.61-.07-4.76-.07Zm0 2.76a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6Zm0 8.74a3.44 3.44 0 1 1 0-6.88 3.44 3.44 0 0 1 0 6.88Zm6.75-8.94a1.24 1.24 0 1 1-2.48 0 1.24 1.24 0 0 1 2.48 0Z" />
  </svg>
);

const TikTokIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M16.6 5.82a4.28 4.28 0 0 1-1.04-2.82h-3.1v12.4a2.53 2.53 0 0 1-2.53 2.42 2.53 2.53 0 0 1-.53-5 2.53 2.53 0 0 1 .8.05v-3.16a5.66 5.66 0 0 0-.8-.06 5.65 5.65 0 1 0 5.65 5.65V9.01a7.35 7.35 0 0 0 4.3 1.38V7.28a4.28 4.28 0 0 1-2.75-1.46Z" />
  </svg>
);

const LinkedInIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
  </svg>
);

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-background/50 transition-colors hover:text-copper"
    >
      {children}
    </a>
  );
}

export default function Footer({ socialLinks }: { socialLinks: SocialLinks }) {
  const { email, facebook, instagram, tiktok, linkedin } = socialLinks;
  const hasSocial = Boolean(email || facebook || instagram || tiktok || linkedin);

  return (
    <footer className="w-full bg-foreground py-12 text-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
        <p className="font-sans text-sm font-semibold uppercase tracking-[0.3em]">
          Make That Divine
        </p>

        {hasSocial && (
          <div className="flex items-center gap-4">
            {email && (
              <SocialLink href={`mailto:${email}`} label="Email">
                {EmailIcon}
              </SocialLink>
            )}
            {facebook && (
              <SocialLink href={facebook} label="Facebook">
                {FacebookIcon}
              </SocialLink>
            )}
            {instagram && (
              <SocialLink href={instagram} label="Instagram">
                {InstagramIcon}
              </SocialLink>
            )}
            {tiktok && (
              <SocialLink href={tiktok} label="TikTok">
                {TikTokIcon}
              </SocialLink>
            )}
            {linkedin && (
              <SocialLink href={linkedin} label="LinkedIn">
                {LinkedInIcon}
              </SocialLink>
            )}
          </div>
        )}

        <p className="font-sans text-xs text-background/50">
          &copy; {new Date().getFullYear()} Make That Divine. All rights
          reserved.
          <br />
          Powered by{" "}
          <a
            href={DEVELOPER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:text-copper transition-colors underline underline-offset-4 decoration-background/30 hover:decoration-copper"
          >
            Skaiki.dev
          </a>
          .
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
