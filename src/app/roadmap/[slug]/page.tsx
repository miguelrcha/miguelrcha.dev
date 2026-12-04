import { notFound } from "next/navigation";
import { ROADMAPS, getRoadmap } from "@/lib/roadmaps";
import RoadmapView from "./roadmap-view";

export function generateStaticParams() {
  return ROADMAPS.map((roadmap) => ({ slug: roadmap.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);
  if (!roadmap) return {};
  return { title: roadmap.title, description: roadmap.description };
}

export default async function RoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);
  if (!roadmap) notFound();
  return <RoadmapView roadmap={roadmap} all={ROADMAPS.map(({ slug, shortTitle }) => ({ slug, shortTitle }))} />;
}
