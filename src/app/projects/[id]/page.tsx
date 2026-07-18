import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import ProjectDetailClient from "./ProjectDetailClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {};
  }

  const rawBaseUrl = process.env.NEXT_PUBLIC_APP_URL
    ? process.env.NEXT_PUBLIC_APP_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://ajaydangi.dev";

  const baseUrl = rawBaseUrl.replace(/\/$/, "");

  const projectUrl = `${baseUrl}/projects/${project.id}`;
  const imageUrl = project.image ? `${baseUrl}${project.image}` : `${baseUrl}/og-image.png`;

  return {
    title: `${project.title} | Ajay Dangi Project`,
    description: project.shortDescription || project.fullDescription,
    openGraph: {
      title: `${project.title} | Ajay Dangi Project`,
      description: project.shortDescription || project.fullDescription,
      url: projectUrl,
      siteName: "Ajay Dangi Portfolio",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} Project Preview`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Ajay Dangi Project`,
      description: project.shortDescription || project.fullDescription,
      images: [imageUrl],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}

