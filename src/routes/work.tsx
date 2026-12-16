import { pageHead } from "@/config/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { ClientSites } from "@/components/home/ClientSites";
import { InstagramProfiles } from "@/components/home/InstagramProfiles";
import { AutomationWork } from "@/components/home/AutomationWork";
import { MediaShowcase } from "@/components/home/MediaShowcase";
import { AppsWork } from "@/components/home/AppsWork";
import { OurClients } from "@/components/home/OurClients";
import { FinalCta } from "@/components/home/FinalCta";
import { useT } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/work")({
  head: () => ({
    ...pageHead({
      path: "/work",
      title: "Our Work — Websites, Apps, Reels & Video Ads, Dubai",
      description:
        "Live client websites, apps, Instagram accounts we run, reels, AI video ads and cinematic promos produced by Odd Concepts Digital in Dubai.",
    }),
  }),
  component: WorkPage,
});

function WorkPage() {
  const t = useT();
  return (
    <>
      <Section className="pt-32 md:pt-40 pb-0">
        <SectionHeading
          as="h1"
          eyebrow={t.workPage.eyebrow}
          title={
            <>
              {t.workPage.title}
              <span className="gradient-text">{t.workPage.titleGradient}</span>
              {t.workPage.titleAfter}
            </>
          }
          subtitle={t.workPage.subtitle}
        />
      </Section>
      <ClientSites />
      <AutomationWork />
      <InstagramProfiles />
      <AppsWork />
      <MediaShowcase />

      <OurClients />

      <FinalCta />
    </>
  );
}
