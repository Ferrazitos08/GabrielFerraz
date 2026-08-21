import { notFound } from "next/navigation";
import { projects } from "../../data/projects";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="project-page">

      <section className="project-content">

        <div className="project-poster">
          <img
            src={project.thumbnail}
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

    </main>
  );
}
