"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

type MobileNavProps = {
  items: readonly {
    href: string;
    label: string;
    current?: "page" | "location";
    isAnchor: boolean;
  }[];
  editorial: boolean;
};

const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-md border";

export default function MobileNav({ items, editorial }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const buttonColor = editorial
    ? "border-[#cccbd1] text-[#21231c] hover:bg-[#ebecef]"
    : "border-slate-700 bg-slate-900/80 text-slate-100 hover:border-slate-500";

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={cn(iconButton, buttonColor, "md:hidden")}
        aria-label="Open navigation menu"
      >
        <Menu className="size-5" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/60 md:hidden" />
        <Dialog.Content
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-[min(20rem,calc(100vw-2rem))] flex-col overflow-y-auto border-l px-6 py-5 shadow-2xl md:hidden",
            editorial
              ? "portfolio-drawer border-[#d9d7cc] bg-[#f8f7f1] text-[#21231c]"
              : "border-slate-800 bg-slate-950 text-slate-100",
          )}
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-lg font-semibold">
              Navigation
            </Dialog.Title>
            <Dialog.Close
              className={cn(iconButton, buttonColor)}
              aria-label="Close navigation menu"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile primary" className="mt-8">
            <ul className="space-y-2">
              {items.map(({ href, label, current, isAnchor }) => {
                const NavLink = isAnchor ? "a" : Link;
                return (
                  <li key={href}>
                    <Dialog.Close asChild>
                      <NavLink
                        href={href}
                        aria-current={current}
                        className={cn(
                          "block rounded-md px-3 py-3 text-lg font-semibold",
                          editorial
                            ? "hover:bg-[#ebecef] hover:text-[#2343c2]"
                            : "hover:bg-slate-900/80",
                          current &&
                            (editorial
                              ? "bg-[#e9edf9] text-[#2343c2]"
                              : "bg-slate-800 text-sky-200"),
                        )}
                      >
                        {label}
                      </NavLink>
                    </Dialog.Close>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
