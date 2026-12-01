import { categoryMetadata, categoryStaticParams, renderCategory } from "@/lib/page-views";

const locale = "zh-CN" as const;

type CategoryPageProps = { params: Promise<{ slug: string }> };

export const generateStaticParams = categoryStaticParams;

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  return categoryMetadata(locale, slug);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  return renderCategory(locale, slug);
}
