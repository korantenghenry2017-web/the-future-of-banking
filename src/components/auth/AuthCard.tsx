"use client";

import { useState, useTransition } from "react";

export function AuthCard({ onSignInOAuth, onSignInEmail }: { onSignInOAuth: (provider: "github" | "google") => Promise<void>; onSignInEmail: (email: string) => Promise<void>; }) {
	const [isPending, startTransition] = useTransition();
	const [email, setEmail] = useState("");
	return (
		<div className="grid gap-3 max-w-sm mx-auto">
			<div className="grid gap-2 text-left">
				<label htmlFor="email" className="text-sm">Email</label>
				<input
					id="email"
					type="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="you@example.com"
					className="w-full px-3 py-2 rounded border border-black/10 dark:border-white/15 bg-transparent"
				/>
				<button
					onClick={() => startTransition(() => onSignInEmail(email))}
					disabled={isPending || !email}
					className="w-full px-4 py-2 rounded bg-foreground text-background text-sm disabled:opacity-60"
				>
					Continue with Email
				</button>
			</div>
			<div className="h-px bg-black/10 dark:bg-white/15 my-2" />
			<button
				onClick={() => startTransition(() => onSignInOAuth("github"))}
				disabled={isPending}
				className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/15 text-sm disabled:opacity-60"
			>
				Continue with GitHub
			</button>
			<button
				onClick={() => startTransition(() => onSignInOAuth("google"))}
				disabled={isPending}
				className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/15 text-sm disabled:opacity-60"
			>
				Continue with Google
			</button>
		</div>
	);
}

