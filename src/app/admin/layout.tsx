export const metadata = {
  title: "Admin · Make That Divine",
  description: "Content management workspace for Make That Divine.",
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-[#f7f6f2]">{children}</div>;
}
