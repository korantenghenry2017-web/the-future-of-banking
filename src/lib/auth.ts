import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth, { type NextAuthConfig } from "next-auth";
import Github from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { prismaClient } from "@/lib/prisma";

const providers: NonNullable<NextAuthConfig["providers"]> = [];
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
if (process.env.EMAIL_SERVER_HOST) {
	const { default: EmailProvider } = await import("next-auth/providers/email");
	providers.push(
		EmailProvider({
			server: {
				host: process.env.EMAIL_SERVER_HOST,
				port: Number(process.env.EMAIL_SERVER_PORT ?? 587),
				auth: {
					user: process.env.EMAIL_SERVER_USER,
					pass: process.env.EMAIL_SERVER_PASSWORD,
				},
			},
			from: process.env.EMAIL_FROM,
		})
	);
}

export const authConfig: NextAuthConfig = {
	adapter: PrismaAdapter(prismaClient),
	session: { strategy: "database" },
	providers,
	callbacks: {
		session: async ({ session, user }) => {
			if (session?.user) {
				session.user.id = user.id;
			}
			return session;
		},
	},
	// Important with app router
	trustHost: true,
	secret: process.env.NEXTAUTH_SECRET,
};

export const { handlers, signIn, signOut, auth } = NextAuth(authConfig);

