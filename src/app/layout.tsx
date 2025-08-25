import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { getServerAuthSession } from "@/lib/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dating App",
  description: "Find your match",
};

type SessionShape = { user?: { id?: string | null } } | null;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = (await getServerAuthSession()) as SessionShape;
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10">
          <Link href="/" className="font-semibold">Dating</Link>
          <div className="flex items-center gap-3">
            {session?.user ? (
              <>
                <Link href="/profile" className="text-sm hover:underline">Profile</Link>
                <Link href="/api/auth/signout" className="px-3 py-1.5 rounded bg-foreground text-background text-sm">Sign out</Link>
              </>
            ) : (
              <Link href="/api/auth/signin" className="px-3 py-1.5 rounded bg-foreground text-background text-sm">Sign in</Link>
            )}
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
