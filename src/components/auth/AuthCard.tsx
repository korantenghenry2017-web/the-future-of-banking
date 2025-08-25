"use client";

import Link from "next/link";

export function AuthCard() {
	return (
		<div className="grid gap-3 max-w-sm mx-auto">
			<Link href="/api/auth/signin" className="w-full px-4 py-2 text-center rounded bg-foreground text-background text-sm">
				Continue with Email / OAuth
			</Link>
		</div>
	);
}

