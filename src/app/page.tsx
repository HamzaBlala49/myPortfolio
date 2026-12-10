import { StoryExperience } from "@/components/story/story-experience";
import { site } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.portfolio,
  sameAs: [site.github, site.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mukalla",
    addressCountry: "YE",
  },
  knowsAbout: [
    "Frontend architecture",
    "React",
    "Next.js",
    "TypeScript",
    "Design systems",
    "Accessibility",
    "Monorepos",
    "CI/CD",
  ],
};

export default function HomePage() {
  return (
    <>
      <StoryExperience />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
