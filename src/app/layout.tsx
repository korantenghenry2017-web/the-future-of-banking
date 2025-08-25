import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { auth, signIn, signOut } from "@/lib/auth";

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10">
          <Link href="/" className="font-semibold">Dating</Link>
          <div className="flex items-center gap-3">
            {session?.user ? (
              <form action={async () => { "use server"; await signOut(); }}>
                <button type="submit" className="px-3 py-1.5 rounded bg-foreground text-background text-sm">Sign out</button>
              </form>
            ) : (
              <form action={async () => { "use server"; await signIn(); }}>
                <button type="submit" className="px-3 py-1.5 rounded bg-foreground text-background text-sm">Sign in</button>
              </form>
            )}
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
