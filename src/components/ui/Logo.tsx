import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

const imageClass = "h-full w-auto object-contain";

/** Brand logo lockup. Shows the transparent (dark-text) mark on the light theme
 *  and the dark-background (light-text) mark on the dark theme, toggled purely by
 *  the theme class so it works in server components (footer) with no flash.
 *  next/image optimises the source PNGs down to the rendered size. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex h-9 items-center sm:h-10", className)}>
      <Image
        src="/brand/logo-light-t.png"
        alt="GKPulseGrid"
        width={1076}
        height={312}
        priority
        className={cn(imageClass, "dark:hidden")}
      />
      <Image
        src="/brand/logo-dark-t.png"
        alt="GKPulseGrid"
        width={1420}
        height={402}
        priority
        className={cn(imageClass, "hidden dark:block")}
      />
    </span>
  );
}
