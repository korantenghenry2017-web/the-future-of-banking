import { AuthCard } from "@/components/auth/AuthCard";
import { prismaClient } from "@/lib/prisma";
import { SwipeDeck } from "@/components/swipe/SwipeDeck";
import { getServerAuthSession } from "@/lib/auth";

export default async function Home() {
	const session = (await getServerAuthSession()) as { user?: { id?: string | null } } | null;

	type ProfileRow = { id: string; name: string | null; age: number | null; bio: string | null; photos: string[] };
	let candidates: { id: string; name?: string | null; age?: number | null; bio?: string | null; photo?: string | null }[] = [];
	if (session?.user?.id) {
		const profiles: ProfileRow[] = await prismaClient.profile.findMany({
			where: { userId: { not: session.user.id } },
			orderBy: { createdAt: "desc" },
			select: { id: true, name: true, age: true, bio: true, photos: true },
		});
		candidates = profiles.map((p: ProfileRow) => ({ id: p.id, name: p.name, age: p.age ?? undefined, bio: p.bio, photo: p.photos[0] ?? null }));
	}

	return (
		<main className="min-h-[calc(100vh-65px)] grid place-items-center px-6">
			<div className="max-w-xl w-full text-center space-y-6">
				<h1 className="text-4xl font-bold tracking-tight">Find your match</h1>
				<p className="text-balance text-black/70 dark:text-white/70">
					Join our community and start connecting. Create an account or log in to continue.
				</p>

				{session?.user ? (
					<div className="space-y-6">
						<SwipeDeck cards={candidates} />
					</div>
				) : (
					<AuthCard />
				)}
			</div>
		</main>
	);
}
