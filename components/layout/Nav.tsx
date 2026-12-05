"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import MobileNav from "@/components/layout/MobileNav";
import { SITE_ICON_PATH } from "@/lib/constants";
import { cn } from "@/lib/utils";

const contactHref = "/#contact";
const navItems = [
  { href: "/work", label: "Work" },
  { href: "/ai-consulting", label: "AI Consulting" },
  { href: contactHref, label: "Contact" },
] as const;

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function isContactSelected() {
  return window.location.hash === "#contact";
}

function getInitialContactSelection() {
  return false;
}

export default function Nav({ editorial = false }: { editorial?: boolean }) {
  const pathname = usePathname();
  const contactSelected = useSyncExternalStore(
    subscribeToHash,
    isContactSelected,
    getInitialContactSelection,
  );
  const HomeLink = pathname === "/" ? "a" : Link;
  const items = navItems.map((item) => {
    let current: "page" | "location" | undefined;
    if (item.href === pathname) {
      current = "page";
    } else if (
      item.href === contactHref
        ? pathname === "/" && contactSelected
        : pathname?.startsWith(`${item.href}/`)
    ) {
      current = "location";
    }

    return { ...item, current, isAnchor: item.href === contactHref };
  });

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur",
        editorial
          ? "border-[#d9d7cc] bg-[#f8f7f1]/95"
          : "border-slate-800/60 bg-slate-950/70",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-4 py-3",
          editorial ? "portfolio-wrap" : "container px-6",
        )}
      >
        <HomeLink href="/" className="inline-flex items-center gap-3">
          <Image
            src={SITE_ICON_PATH}
            alt=""
            width={36}
            height={36}
            className="shrink-0"
          />
          <span
            className={cn(
              "text-base font-semibold",
              editorial ? "text-[#21231c]" : "text-slate-100",
            )}
          >
            Steven Zimmer
          </span>
        </HomeLink>
        <MobileNav items={items} editorial={editorial} />
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium lg:gap-3">
            {items.map(({ href, label, current, isAnchor }) => {
              const NavLink = isAnchor ? "a" : Link;
              return (
                <li key={href}>
                  <NavLink
                    href={href}
                    aria-current={current}
                    className={cn(
                      "inline-flex rounded-md px-3 py-2",
                      editorial
                        ? "text-[#34382f] hover:bg-[#ebecef] hover:text-[#2343c2]"
                        : "text-slate-200 hover:text-white",
                      isAnchor &&
                        (editorial
                          ? "border border-[#cccbd1]"
                          : "border border-slate-700 bg-slate-900/70"),
                      current &&
                        (editorial
                          ? "bg-[#e9edf9] font-semibold text-[#2343c2]"
                          : "bg-slate-800 font-semibold text-sky-200"),
                    )}
                  >
                    {label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
