import { getLocale, getTranslations } from "next-intl/server";
import { getAllProjects } from "@/lib/content";
import { CasesGrid } from "./CasesGrid";

export default async function Cases() {
  const locale = await getLocale();
  const t = await getTranslations("Cases");
  const projects = getAllProjects(locale);

  const projectData = projects.map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    client: p.frontmatter.client,
    description: p.frontmatter.description,
    tags: p.frontmatter.tags,
    year: p.frontmatter.year,
    gradient: p.frontmatter.gradient,
    coverImage: p.frontmatter.protected ? undefined : p.frontmatter.coverImage,
    coverPosition: p.frontmatter.coverPosition,
    award: p.frontmatter.award,
    protected: p.frontmatter.protected,
  }));

  return (
    <section
      id="projects"
      className="px-6 md:px-8 lg:px-12 py-20 border-t border-border"
    >
      <div>
        <h2 className="text-sm text-muted-foreground uppercase tracking-wide mb-8">
          {t("title")}
        </h2>

        <CasesGrid projects={projectData} />
      </div>
    </section>
  );
}
