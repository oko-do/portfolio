"use client";

import type { Locale } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { about } from "@/lib/portfolio-data";
import { FadeIn } from "./FadeIn";

export default function About() {
  const locale = useLocale() as Locale;
  const t = useTranslations("About");

  return (
    <section
      id="about"
      className="px-6 pt-8 pb-20 md:px-8 lg:px-12 border-t border-border"
    >
      <div>
        <FadeIn>
          <h2 className="text-sm text-muted-foreground uppercase tracking-wide mb-8">
            {t("title")}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/90 mb-8">
            {t("bio")}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-wrap gap-2">
            {about.expertise[locale].map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="bg-secondary text-secondary-foreground px-3 py-1.5 text-sm"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
