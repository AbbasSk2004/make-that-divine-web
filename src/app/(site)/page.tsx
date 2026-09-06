import { getSiteContent } from "@/api/public/content";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";

/**
 * Route-level ISR window, matching the tagged content fetch. Acts as a safety
 * net: even if a build-time fetch fell back to bundled content (and so never
 * registered the cache tag), the page still refreshes within the hour.
 */
export const revalidate = 3600;

export default async function Home() {
  const content = await getSiteContent();

  return (
    <main>
      <Hero hero={content.hero} bookingUrl={content.settings.bookingUrl} />
      <Services services={content.services} />
      <Process steps={content.process} />
      <Portfolio items={content.portfolio} />
      <About about={content.about} />
      <Testimonials testimonials={content.testimonials} />
      <FAQ faqs={content.faq} />
      <Contact socialLinks={content.socialLinks} />
    </main>
  );
}
