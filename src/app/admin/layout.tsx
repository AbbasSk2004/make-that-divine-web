export const metadata = {
  title: "Admin · Make That Divine",
  description: "Content management workspace for Make That Divine.",
  // robots.txt asks crawlers not to fetch /admin; this is what keeps the page
  // out of the index if one reaches it anyway (e.g. via an external link).
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-[#f7f6f2]">{children}</div>;
}
