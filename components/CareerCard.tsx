import Link from "next/link";
import { CareerProfile } from "@/lib/types";

type CareerCardProps = {
  career: CareerProfile;
  highlight?: boolean;
};

export default function CareerCard({
  career,
  highlight = false,
}: CareerCardProps) {
  return (
    <Link
      href={`/careers/${career.slug}`}
      className={`block rounded-xl border p-5 transition hover:shadow-md ${
        highlight
          ? "border-teal-500 bg-teal-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <h3 className="text-lg font-semibold text-slate-900">
        {career.title}
      </h3>
      <p className="mt-2 text-sm text-slate-600">{career.summary}</p>
    </Link>
  );
}
