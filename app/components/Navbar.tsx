"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "خانه" },
    { href: "/features", label: "ویژگی‌ها" },
    { href: "/about", label: "درباره ما" },
    { href: "/contact", label: "تماس" },
  ];

  return (
    <nav className="flex items-center justify-between px-10 py-6 max-w-7xl mx-auto mt-6 
    bg-white/[0.02] backdrop-blur-xl 
    border border-emerald-900/30 
    rounded-2xl shadow-lg shadow-emerald-900/10">

      {/* Logo */}
      <div className="flex items-center gap-2">


        
      <div className="w-16 h-18 rounded-xl overflow-hidden">
      <img
    src="/img/logo.png"
    alt="logo"
    className="w-full h-full object-cover"
  />
</div>        <span className="font-bold text-xl " >نورینو</span>
      </div>

      {/* Menu */}
      <div className="hidden md:flex gap-8 text-base">
        {navItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-3 py-1 rounded-lg transition-all duration-300
                ${
                  active
                    ? "text-emerald-300 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                    : "text-gray-400 hover:text-emerald-300"
                }
              `}
            >
              {item.label}

              {/* underline */}
              <span
                className={`absolute -bottom-1 right-0 h-[2px] bg-emerald-400 transition-all duration-300
                ${active ? "w-full shadow-[0_0_10px_rgba(16,185,129,0.6)]" : "w-0"}`}
              />
            </Link>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-lg border border-white/20">
          ورود
        </button>
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-black">
          ثبت نام
        </button>
      </div>
    </nav>
  );
}