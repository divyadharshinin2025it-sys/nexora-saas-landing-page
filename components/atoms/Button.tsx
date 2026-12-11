
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const styles = {
    primary: "bg-[#244c40] text-white hover:bg-[#63967f]",
    secondary: "bg-[#edf5ef] text-[#244c40] hover:bg-[#d5e8da]",
    outline: "border border-[#244c40] text-[#244c40] hover:bg-[#edf5ef]",
  };

  return (
    <button
      className={`rounded-full px-6 py-3 font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
