import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pre-Law Guide",
  description: "Career guidance for high school students interested in law.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link href="/" className="font-semibold text-slate-900">
              Pre-Law Guide
            </Link>
            <nav className="flex gap-6 text-sm text-slate-600">
              <Link href="/careers" className="hover:text-teal-600">
                Careers
              </Link>
              <Link href="/quiz" className="hover:text-teal-600">
                Take the quiz
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
