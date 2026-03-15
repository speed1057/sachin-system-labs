import { AppShell } from "@/src/platform/shell/AppShell";

interface DynamicRoutePageProps {
	params: Promise<{
		slug: string[];
	}>;
}

export default async function DynamicRoutePage({
	params,
}: DynamicRoutePageProps) {
	const { slug } = await params;
	const activeRoute = `/${slug.join("/")}`;

	return <AppShell activeRoute={activeRoute} />;
}
