import { ReactNode } from "react";
import TopNav from "./TopNav";

export default function AppShell({
  children,
  sidebar,
}: {
  children: ReactNode;
  sidebar?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <TopNav />

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">{sidebar}</aside>
          <main className="min-w-0 pb-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
