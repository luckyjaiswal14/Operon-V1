import Link from "next/link";
import type { ReactNode } from "react";

export type CardProps = {
  title: string;
  description: string;
  image?: ReactNode;
  action?: { label: string; href: string };
};
export default function Card({ title, description, image, action }: CardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-line bg-white p-5 sm:p-6">
      {image && <div className="mb-5">{image}</div>}
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      {action && <Link href={action.href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-moss hover:underline">{action.label}<span aria-hidden="true">→</span></Link>}
    </article>
  );
}
