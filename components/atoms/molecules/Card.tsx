
import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  description: string;
  icon?: ReactNode;
};

export default function Card({
  title,
  description,
  icon,
  className = "",
  ...props
}: CardProps) {
  return (
    <article
      className={`rounded-2xl border border-[#e1eae3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${className}`}
      {...props}
    >
      {icon && (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f2eb] text-2xl text-[#477963]">
          {icon}
        </div>
      )}

      <h3 className="text-xl font-bold text-[#244c40]">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-[#78877f]">
        {description}
      </p>
    </article>
  );
}
