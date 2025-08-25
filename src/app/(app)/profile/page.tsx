import { getServerAuthSession } from "@/lib/auth";
import { prismaClient } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

type Gender = "MALE" | "FEMALE" | "NON_BINARY" | "OTHER";

type SessionShape = { user?: { id?: string | null } } | null;

export default async function ProfilePage() {
	const session = (await getServerAuthSession()) as SessionShape;
	if (!session?.user?.id) {
		redirect("/api/auth/signin");
	}

	const profile = await prismaClient.profile.findUnique({ where: { userId: session.user!.id! } });

	async function updateProfile(formData: FormData) {
		"use server";
		const userId = session?.user?.id || null;
		if (!userId) return;
		const name = String(formData.get("name") || "");
		const age = formData.get("age") ? Number(formData.get("age")) : null;
		const genderValue = String(formData.get("gender") || "");
		const gender = (genderValue || null) as Gender | null;
		const bio = String(formData.get("bio") || "");
		await prismaClient.profile.upsert({
			where: { userId },
			update: { name: name || null, age: age ?? null, gender: gender ?? null, bio: bio || null },
			create: { userId, name: name || null, age: age ?? null, gender: gender ?? null, bio: bio || null },
		});
		revalidatePath("/profile");
	}

	return (
		<main className="max-w-2xl mx-auto px-6 py-8">
			<h1 className="text-2xl font-semibold mb-6">Your Profile</h1>
			<form action={updateProfile} className="grid gap-4">
				<label className="grid gap-2">
					<span className="text-sm">Name</span>
					<input name="name" defaultValue={profile?.name ?? ""} className="px-3 py-2 rounded border border-black/10 dark:border-white/15 bg-transparent" />
				</label>
				<label className="grid gap-2">
					<span className="text-sm">Age</span>
					<input name="age" type="number" defaultValue={profile?.age ?? ""} className="px-3 py-2 rounded border border-black/10 dark:border-white/15 bg-transparent" />
				</label>
				<label className="grid gap-2">
					<span className="text-sm">Gender</span>
					<select name="gender" defaultValue={profile?.gender ?? ""} className="px-3 py-2 rounded border border-black/10 dark:border-white/15 bg-transparent">
						<option value="">Select</option>
						<option value="MALE">Male</option>
						<option value="FEMALE">Female</option>
						<option value="NON_BINARY">Non-binary</option>
						<option value="OTHER">Other</option>
					</select>
				</label>
				<label className="grid gap-2">
					<span className="text-sm">Bio</span>
					<textarea name="bio" defaultValue={profile?.bio ?? ""} rows={5} className="px-3 py-2 rounded border border-black/10 dark:border-white/15 bg-transparent" />
				</label>
				<button className="px-4 py-2 rounded bg-foreground text-background text-sm w-fit">Save</button>
			</form>
		</main>
	);
}