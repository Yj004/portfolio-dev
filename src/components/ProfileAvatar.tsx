import Image from "next/image";
import { PROFILE_IMAGE, profile } from "@/data/portfolio";

const sizeMap = {
  sm: { className: "h-8 w-8", pixels: 64 },
  md: { className: "h-20 w-20", pixels: 160 },
  lg: { className: "h-28 w-28", pixels: 224 },
} as const;

type ProfileAvatarProps = {
  size?: keyof typeof sizeMap;
  className?: string;
  rounded?: "full" | "lg";
};

export function ProfileAvatar({
  size = "md",
  className = "",
  rounded = "lg",
}: ProfileAvatarProps) {
  const { className: sizeClass, pixels } = sizeMap[size];
  const radius = rounded === "full" ? "rounded-full" : "rounded-lg";

  return (
    <Image
      src={PROFILE_IMAGE}
      alt={profile.name}
      width={pixels}
      height={pixels}
      className={`${sizeClass} ${radius} object-cover object-top border border-[#dadce0] bg-[#f8f9fa] shrink-0 ${className}`}
      priority={size === "lg"}
    />
  );
}
