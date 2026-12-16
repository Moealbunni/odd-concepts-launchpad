import { pageHead } from "@/config/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WeUnderstand } from "@/components/home/WeUnderstand";
import { FinalCta } from "@/components/home/FinalCta";
import { useT } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/services")({
  head: () => ({
    ...pageHead({
      path: "/services",
      title: "Website Design, AI Video Ads & Meta Ads UAE | Services",
      description:
        "Website design, Google Business Profile, UGC content, AI video ads, Meta, TikTok and Google ads, plus AI automation, run as one system for UAE businesses.",
    }),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const t = useT();
  return (
    <>
      <Section className="pt-32 md:pt-40 pb-0">
        <SectionHeading
          as="h1"
          eyebrow={t.servicesPage.eyebrow}
          title={
            <>
              {t.servicesPage.title}
              <span className="gradient-text">{t.servicesPage.titleGradient}</span>
            </>
          }
          subtitle={t.servicesPage.subtitle}
        />
      </Section>
      <ServicesOverview />
      <WeUnderstand />
      <FinalCta />
    </>
  );
}
