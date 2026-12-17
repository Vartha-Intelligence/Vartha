import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NOT_FOUND_PAGE } from "@content";
import { Mark } from "../brand/mark";

export function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <Mark className="h-10 w-10" />
      <p className="mt-8 text-xs uppercase tracking-[0.3em] text-ash">{NOT_FOUND_PAGE.eyebrow}</p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">{NOT_FOUND_PAGE.title}</h1>
      <p className="mt-4 max-w-md text-ash">{NOT_FOUND_PAGE.body}</p>
      <Link href="/" className="btn btn-primary mt-10">
        {NOT_FOUND_PAGE.cta} <ArrowRight size={18} />
      </Link>
    </main>
  );
}
