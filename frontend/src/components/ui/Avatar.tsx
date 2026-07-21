import React from "react";
import { cn } from "./utils";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14"
};

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = "md" }) => {
  const [imageFailed, setImageFailed] = React.useState(false);
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  React.useEffect(() => setImageFailed(false), [src]);

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary font-bold text-secondaryForeground ring-1 ring-inset ring-white/15",
        sizes[size]
      )}
    >
      {src && !imageFailed ? (
        <img src={src} alt={name} className="h-full w-full object-cover" onError={() => setImageFailed(true)} />
      ) : (
        initials || "G"
      )}
    </div>
  );
};
