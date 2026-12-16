import { pageHead } from "@/config/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { GrowthPlanForm } from "@/components/forms/GrowthPlanForm";
import { Reveal } from "@/components/primitives/Reveal";
import { useT } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/free-growth-plan")({
  head: () => ({
    ...pageHead({
      path: "/free-growth-plan",
      title: "Free Growth Plan for Your Business — Odd Concepts Digital",
      description:
        "Request a free Growth Plan for your UAE business: clear next steps for your website, visibility, content and ads. No pressure, no obligation.",
    }),
  }),
  component: FreeGrowthPlanPage,
});

function FreeGrowthPlanPage() {
  const t = useT();
  return (
    <Section className="pt-32 md:pt-40">
      <div className="max-w-3xl">
        <SectionHeading
          as="h1"
          eyebrow={t.growthPlanPage.eyebrow}
          title={
            <>
              {t.growthPlanPage.title}
              <span className="gradient-text">
                {t.growthPlanPage.titleGradient}
              </span>
              {t.growthPlanPage.titleAfter}
            </>
          }
          subtitle={t.growthPlanPage.subtitle}
        />
        <div className="mt-12">
          <Reveal>
            <GrowthPlanForm />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
