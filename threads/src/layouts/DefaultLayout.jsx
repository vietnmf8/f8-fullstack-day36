import { FloatingActionButton } from "@/components/common";
import { Header } from "@/components/header";
import { FooterNav, Sidebar } from "@/components/navigation";
import { Outlet } from "react-router";

function DefaultLayout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Sidebar */}
      <Sidebar />

      {/* Header (Mobile) */}
      <Header className="sm:hidden" />

      {/* Main Content */}
      <main className="min-h-screen flex-1 pb-14 sm:mx-auto sm:pb-0">
        <Outlet />
      </main>

      {/* Footer Nav (Mobile) */}
      <FooterNav className="sm:hidden" />

      {/* FAB (Desktop) */}
      <FloatingActionButton />
    </div>
  );
}

export default DefaultLayout;
