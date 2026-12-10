import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useStore } from "@/store/AppStore";
import { DemoBar } from "@/components/layout/DemoBar";
import { BottomNav } from "@/components/layout/BottomNav";

export default function AppShell() {
  const { state } = useStore();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  if (!state) return <Navigate to="/" replace />;
  return (
    <div className="min-h-screen bg-[#EFE4DD]">
      <div className="relative mx-auto min-h-screen max-w-[430px] bg-berdua-cream shadow-[0_0_60px_rgba(43,33,30,0.12)]">
        <DemoBar />
        <main className="page-enter">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
