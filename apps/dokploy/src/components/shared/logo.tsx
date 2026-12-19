import { useTheme } from "next-themes";
import { cn } from "~/lib/utils";

interface Props {
	className?: string;
	logoUrl?: string;
	logoLightUrl?: string;
}

export const Logo = ({
	className = "size-14",
	logoUrl,
	logoLightUrl,
}: Props) => {
	const { resolvedTheme } = useTheme();
	const effectiveUrl =
		resolvedTheme === "light" && logoLightUrl ? logoLightUrl : logoUrl;

	if (effectiveUrl) {
		return (
			<img
				src={effectiveUrl}
				alt="Organization Logo"
				className={cn(className, "object-contain rounded-sm")}
			/>
		);
	}

	return (
		<>
			<img
				src="/logo-light.png"
				alt="Logo"
				className={cn(className, "object-contain rounded-sm dark:hidden")}
			/>
			<img
				src="/logo-dark.png"
				alt="Logo"
				className={cn(className, "object-contain rounded-sm hidden dark:block")}
			/>
		</>
	);
};
