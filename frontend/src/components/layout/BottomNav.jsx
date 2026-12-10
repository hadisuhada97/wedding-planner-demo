import { NavLink } from "react-router-dom";
import { Home, Wallet, Target, ClipboardCheck, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { to: "/app", label: "Home", icon: Home, end: true, id: "home" },
  { to: "/app/budget", label: "Budget", icon: Wallet, id: "budget" },
  { to: "/app/tabungan", label: "Tabungan", icon: Target, id: "tabungan" },
  { to: "/app/checklist", label: "Checklist", icon: ClipboardCheck, id: "checklist" },
  { to: "/app/lainnya", label: "Lainnya", icon: Menu, id: "lainnya" },
];

export const BottomNav = () => (
  <nav
    data-testid="bottom-nav"
    className="fixed bottom-4 left-1/2 z-40 grid w-[calc(100%-2rem)] max-w-[398px] -translate-x-1/2 grid-cols-5 rounded-[26px] border border-berdua-line/60 bg-white/95 px-1 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl"
  >
    {ITEMS.map(({ to, label, icon: Icon, end, id }) => (
      <NavLink
        key={to}
        to={to}
        end={end}
        data-testid={`nav-${id}`}
        className={({ isActive }) =>
          cn(
            "flex flex-col items-center gap-1 rounded-2xl py-1 text-[11px] font-semibold transition-colors duration-200",
            isActive ? "text-berdua-rose" : "text-[#9A8E88] hover:text-berdua-ink",
          )
        }
      >
        {({ isActive }) => (
          <>
            <span className={cn("grid h-8 w-11 place-items-center rounded-full transition-[background-color,transform] duration-200", isActive && "-translate-y-0.5 bg-berdua-primary-soft")}>
              <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2.2 : 1.7} />
            </span>
            {label}
          </>
        )}
      </NavLink>
    ))}
  </nav>
);
