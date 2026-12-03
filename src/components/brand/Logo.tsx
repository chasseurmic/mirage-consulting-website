import { HorizonMark, PortalMark, ReflectionMark, ShimmerWordmark, VoxelMark, type LogoVariant } from "./marks";
import type { SVGProps } from "react";
import { LOGO_VARIANT } from "@/content/brand";

export const VOXEL_PALETTE = { top: "#ffb48c", left: "#ff6a2b", right: "#a8400f" };

export function Mark({ variant = LOGO_VARIANT, ...props }: { variant?: LogoVariant } & SVGProps<SVGSVGElement>) {
  switch (variant) {
    case "horizon":
      return <HorizonMark {...props} />;
    case "portal":
      return <PortalMark {...props} />;
    case "voxel":
      return <VoxelMark {...props} palette={VOXEL_PALETTE} />;
    case "shimmer":
    case "reflection":
    default:
      return <ReflectionMark {...props} />;
  }
}

/** Horizontal lockup: mark + MIRAGE / CONSULTING. */
export default function Logo({
  variant = LOGO_VARIANT,
  className = "",
  markClassName = "h-9 w-9 text-ember",
  size = "md",
}: {
  variant?: LogoVariant;
  className?: string;
  markClassName?: string;
  size?: "sm" | "md" | "lg";
}) {
  const word = size === "lg" ? "text-[2.1rem]" : size === "sm" ? "text-[1.05rem]" : "text-[1.32rem]";
  const sub = size === "lg" ? "text-[0.72rem] tracking-[0.62em]" : size === "sm" ? "text-[0.5rem] tracking-[0.5em]" : "text-[0.56rem] tracking-[0.56em]";

  if (variant === "shimmer") {
    const w = size === "lg" ? "w-[13rem]" : size === "sm" ? "w-[6.4rem]" : "w-[8rem]";
    return (
      <span className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
        <ShimmerWordmark className={`${w} h-auto`} />
        <span className={`label leading-none text-ember ${sub}`}>Consulting</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark variant={variant} className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className={`display ${word} tracking-[-0.01em]`} style={{ lineHeight: 0.9 }}>
          MIRAGE
        </span>
        <span className={`label mt-1.5 leading-none text-soft ${sub}`}>Consulting</span>
      </span>
    </span>
  );
}
