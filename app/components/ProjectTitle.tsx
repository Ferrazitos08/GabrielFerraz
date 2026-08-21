"use client";

interface ProjectTitleProps {
  title: string;
}

export default function ProjectTitle({
  title,
}: ProjectTitleProps) {
  return (
    <div className="project-title visible">
      {title}
    </div>
  );
}
