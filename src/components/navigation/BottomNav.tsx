"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Sword, BarChart3, User } from "lucide-react";
import { cn } from "@/utils/cn";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/quests", label: "Quests", icon: Sword },
  { href: "/stats", label: "Stats", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-safe-bottom">
      <div
        className="mx-auto max-w-lg rounded-2xl border border-white/10 backdrop-blur-xl mb-3"
        style={{
          background: "rgba(10, 10, 15, 0.9)",
          boxShadow: "0 -4px 30px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center gap-1 flex-1 py-2 min-h-[52px] rounded-xl transition-all duration-200"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active-bg"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: "rgba(121, 32, 255, 0.15)",
                      boxShadow: "0 0 20px rgba(121,32,255,0.2)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <motion.div
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    className={cn(
                      "transition-colors duration-200",
                      isActive ? "text-void-400" : "text-gray-500"
                    )}
                    style={
                      isActive
                        ? {
                            filter: "drop-shadow(0 0 6px rgba(121,32,255,0.8))",
                            color: "#a87aff",
                          }
                        : {}
                    }
                  />
                </motion.div>

                <span
                  className={cn(
                    "text-[10px] font-medium transition-colors duration-200 relative z-10",
                    isActive ? "text-void-300" : "text-gray-600"
                  )}
                >
                  {item.label}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="nav-active-dot"
                    className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-void-400"
                    style={{ boxShadow: "0 0 6px rgba(121,32,255,0.9)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
