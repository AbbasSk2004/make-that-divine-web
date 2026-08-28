import { getSiteContent } from "@/api/public/content";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Same tagged fetch the page uses, so this costs no extra request.
  const { settings } = await getSiteContent();

  return (
    <>
      <Navbar bookingUrl={settings.bookingUrl} />
      {children}
      <Footer />
    </>
  );
}
