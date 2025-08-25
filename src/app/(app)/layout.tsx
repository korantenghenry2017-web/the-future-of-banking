export default function AppLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return <div className="container mx-auto px-6 py-8">{children}</div>;
}