import { auth, signIn } from "@/lib/auth";
import { AuthCard } from "@/components/auth/AuthCard";

export default async function Home() {
	const session = await auth();

	async function signInOAuth(provider: "github" | "google") {
		"use server";
		await signIn(provider);
	}

	async function signInEmail(email: string) {
		"use server";
		await signIn("email", { email });
	}

	return (
		<main className="min-h-[calc(100vh-65px)] grid place-items-center px-6">
			<div className="max-w-xl w-full text-center space-y-6">
				<h1 className="text-4xl font-bold tracking-tight">Find your match</h1>
				<p className="text-balance text-black/70 dark:text-white/70">
					Join our community and start connecting. Create an account or log in to continue.
				</p>

				{session?.user ? (
					<div className="space-y-2">
						<p className="text-sm">Signed in as {session.user.email ?? session.user.name}</p>
					</div>
				) : (
					<AuthCard onSignInOAuth={signInOAuth} onSignInEmail={signInEmail} />
				)}
			</div>
		</main>
	);
}
