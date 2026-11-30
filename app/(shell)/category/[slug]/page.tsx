import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryClient } from "@/components/directory-client";
import { categories, getCategory } from "@/data/categories";
import { toolRegistry } from "@/lib/tool-registry";
import { toDirectorySummaries } from "@/lib/tool-summary";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.id }));
}

type CategoryPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.label,
    description: `${category.description}，工具均在浏览器本地处理。`,
    alternates: { canonical: `/category/${category.id}` },
    openGraph: {
      title: category.label,
      description: `${category.description}，工具均在浏览器本地处理。`,
      type: "website",
      url: `/category/${category.id}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  return (
    <DirectoryClient
      description={category.description}
      heading={category.label}
      tools={toDirectorySummaries(toolRegistry.byCategory(category.id))}
    />
  );
}
