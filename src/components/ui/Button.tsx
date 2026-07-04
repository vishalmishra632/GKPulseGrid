import Link from "next/link";
import { LoaderCircle, type LucideIcon } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium " +
  "transition-[transform,background-color,box-shadow,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-expo)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-[image:var(--gradient-signal)] text-canvas shadow-glow-sm hover:shadow-glow-md",
  secondary:
    "border border-border bg-surface-raised text-foreground hover:border-foreground/15 hover:bg-surface-raised/70",
  ghost: "text-muted hover:bg-surface hover:text-foreground",
  outline: "border border-accent/40 text-foreground hover:border-accent hover:shadow-glow-sm",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps | "href"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** The primary action primitive. Renders a `<button>`, or a Next `<Link>` when
 *  given an `href`. Supports variants, sizes, icons, and a loading state. */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    fullWidth = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);

  const content = (
    <>
      {loading ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden />
      ) : LeftIcon ? (
        <LeftIcon className="size-4" aria-hidden />
      ) : null}
      <span>{children}</span>
      {!loading && RightIcon ? <RightIcon className="size-4" aria-hidden /> : null}
    </>
  );

  if (isLink(props)) {
    const { href, ...anchorRest } = rest as Omit<ButtonAsLink, keyof CommonProps>;
    return (
      <Link
        href={href}
        {...anchorRest}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
      >
        {content}
      </Link>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button
      {...buttonRest}
      type={buttonRest.type ?? "button"}
      className={classes}
      disabled={loading || buttonRest.disabled}
      aria-busy={loading || undefined}
    >
      {content}
    </button>
  );
}

function isLink(props: ButtonProps): props is ButtonAsLink {
  return typeof props.href === "string" && props.href.length > 0;
}
