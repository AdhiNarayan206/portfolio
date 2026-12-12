import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { ServicesSection } from "@/components/services-section";
import { WorkSection } from "@/components/work-section";
import { hero, principles, site } from "@/content/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}${site.portrait}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chengannur",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "College of Engineering Chengannur",
  },
  knowsAbout: [
    "Backend development",
    "Python",
    "Flask",
    "MySQL",
    "REST APIs",
    "Machine learning",
    "scikit-learn",
  ],
  sameAs: site.socials.map((social) => social.href),
};

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Marquee items={hero.marquee} />
        <WorkSection />
        <AboutSection />
        <Marquee items={principles} variant="paper" reverse />
        <ServicesSection />
        <ContactSection />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
