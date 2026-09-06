import type { Metadata } from "next";

import { getSiteContent } from "@/api/public/content";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE, SITE_URL } from "@/lib/site";

/**
 * Canonical lives here rather than in the root layout: the root also wraps
 * `/admin`, which must not advertise `/` as its canonical URL. All URLs are
 * relative and resolve against `metadataBase`, so preview deployments never
 * claim to be the real domain.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [{ url: SITE_OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [SITE_OG_IMAGE],
  },
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Same tagged fetch the page uses, so this costs no extra request.
  const { settings, socialLinks } = await getSiteContent();

  // Only the links the operator actually filled in — an empty `sameAs` entry
  // would tell search engines about a profile that does not exist.
  const sameAs = [
    socialLinks.facebook,
    socialLinks.instagram,
    socialLinks.tiktok,
    socialLinks.linkedin,
  ].filter(Boolean);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-rounded.png`,
    image: `${SITE_URL}${SITE_OG_IMAGE}`,
    ...(socialLinks.email ? { email: socialLinks.email } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Values come from our own database and are serialised by JSON.stringify,
        // which escapes the quotes and backslashes that could break out of the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar bookingUrl={settings.bookingUrl} />
      {children}
      <Footer socialLinks={socialLinks} />
    </>
  );
}
