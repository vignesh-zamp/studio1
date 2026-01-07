import { AppHeader } from "@/components/core/header";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <AppHeader />
      <main className="flex-1">{children}</main>
    </div>
  );
}
