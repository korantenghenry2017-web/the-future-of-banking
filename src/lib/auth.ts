import { PrismaAdapter } from "@auth/prisma-adapter";
import { getServerSession } from "next-auth/next";
import Github from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { prismaClient } from "@/lib/prisma";

const providers: any[] = [];
if (process.env.GITHUB_ID && process.env.GITHUB_SECRET) {
	providers.push(
		Github({
			clientId: process.env.GITHUB_ID,
			clientSecret: process.env.GITHUB_SECRET,
		})
	);
}
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
	providers.push(
		Google({
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET,
		})
	);
}

export const authOptions: any = {
	adapter: PrismaAdapter(prismaClient),
	session: { strategy: "database" },
	providers,
	callbacks: {
		session: async ({ session, user }: any) => {
			if (session?.user) {
				session.user.id = user.id;
			}
			return session;
		},
	},
	secret: process.env.NEXTAUTH_SECRET,
};

export function getServerAuthSession() {
	return getServerSession(authOptions);
}

