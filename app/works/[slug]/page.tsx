import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { projects, roleLabel } from "../../data/projects";
import Link from "next/link";

import ProjectPlayerPage from "../../components/ProjectPlayerPage";
import ProjectHero from "../../components/ProjectHero";
import { PROJECT_VIEW } from "../../components/projectView";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Gera todas as páginas de projeto no build (carregam na hora)
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Título e descrição de cada projeto (aba do navegador,
// Google e prévia do link no WhatsApp / LinkedIn)
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) return {};

  const description = `${project.title} — ${project.category}, ${project.year}. ${roleLabel(project)}: Gabriel Ferraz.`;

  return {
    title: project.title,
    description,
    alternates: {
      canonical: `/works/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Gabriel Ferraz`,
      description,
      url: `/works/${project.slug}`,
      images: [project.videoPoster],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  // Modo "player": projetos com vídeo público abrem no player
  if (PROJECT_VIEW === "player" && project.published) {
    return <ProjectPlayerPage />;
  }

  const index = projects.indexOf(project);
  const total = projects.length;
  const previousProject = projects[(index - 1 + total) % total];
  const nextProject = projects[(index + 1) % total];

  return (
    <main className="film-page">

      <ProjectHero project={project} />

    <div className="project-page" id="film-details">

      <section className="project-content">

        <div className="project-poster">
          <img
            src={project.poster}
            alt={project.title}
          />
        </div>

        <div className="project-information">

          <h1>
            {project.title}
          </h1>

          <p className="project-meta">
            {project.category}
            {" • "}
            {project.year}
          </p>

          <div className="project-credits">

            <div className="project-credit-group">

              <span>Roles</span>

              {project.roles.map((role) => (
                <p key={role}>
                  {role}
                </p>
              ))}

            </div>

            <div className="project-credit-group">

              <span>Client</span>

              <p>
                {project.client}
              </p>

            </div>

          </div>

          <p className="project-description">
            {project.description}
          </p>

          <p className="project-synopsis">
            {project.synopsis}
          </p>

          {/* Filmes sem vídeo público: ainda em circulação */}
          {!project.published && (
            <p className="project-circulation">
              This film is still in circulation, so only a
              preview is available here.
            </p>
          )}

        </div>

      </section>

      <section className="project-gallery">

        {project.gallery.slice(0, 3).map((image, index) => (

          <div
            className="project-frame"
            key={image}
          >

            <img
              src={image}
              alt={`${project.title} frame ${index + 1}`}
            />

          </div>

        ))}

      </section>

      <section className="film-credits">

        <h2>Credits</h2>

        <dl>
          {project.credits.map((credit) => (
            <div key={credit.role}>
              <dt>{credit.role}</dt>
              <dd>{credit.name}</dd>
            </div>
          ))}
        </dl>

      </section>

      <nav className="film-nav" aria-label="More projects">

        <Link
          href={`/works/${previousProject.slug}`}
          className="film-nav-link film-nav-previous"
        >
          <span>Previous project</span>
          <strong>
            <span aria-hidden="true">← </span>
            {previousProject.title}
          </strong>
        </Link>

        <Link
          href={`/works/${nextProject.slug}`}
          className="film-nav-link film-nav-next"
        >
          <span>Next project</span>
          <strong>
            {nextProject.title}
            <span aria-hidden="true"> →</span>
          </strong>
        </Link>

      </nav>

    </div>

    </main>
  );
}