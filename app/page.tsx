import { AppShell } from "@/src/platform/shell/AppShell";
import { ROUTES } from "@/src/config/routes";

export default function HomePage() {
	return <AppShell activeRoute={ROUTES.home} />;
}
