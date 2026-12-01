import { renderTool, toolMetadata, toolStaticParams } from "@/lib/page-views";

const locale = "en" as const;

type ToolRouteProps = { params: Promise<{ slug: string }> };

export const generateStaticParams = toolStaticParams;

export async function generateMetadata({ params }: ToolRouteProps) {
  const { slug } = await params;
  return toolMetadata(locale, slug);
}

export default async function ToolRoute({ params }: ToolRouteProps) {
  const { slug } = await params;
  return renderTool(locale, slug);
}
