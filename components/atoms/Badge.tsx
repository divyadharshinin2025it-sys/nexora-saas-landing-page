
import type { HTMLAttributes } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "success" | "info" | "warning";
};

export default function Badge({
  children,
  variant = "success",
  className = "",
  ...props
}: BadgeProps) {
  const styles = {
    success: "bg-[#e8f2eb] text-[#477963]",
    info: "bg-[#eaf0f8] text-[#47658a]",
    warning: "bg-[#fff3dc] text-[#946b27]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
