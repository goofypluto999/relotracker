"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home, FileText, Calculator, Landmark, Truck, Heart,
  Wifi, Calendar, DollarSign, Search, Building, BookOpen, Menu, MapPin,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

export type NavItem = {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Visa & Legal", href: "/visa", icon: FileText },
  { label: "Income & Tax", href: "/income-tax", icon: Calculator },
  { label: "Banking", href: "/banking", icon: Landmark },
  { label: "Housing", href: "/housing", icon: MapPin },
  { label: "Shipping & Travel", href: "/shipping", icon: Truck },
  { label: "Health Insurance", href: "/health", icon: Heart },
  { label: "Utilities", href: "/utilities", icon: Wifi },
  { label: "Timeline", href: "/timeline", icon: Calendar },
  { label: "Cost Matrix", href: "/costs", icon: DollarSign },
  { label: "Research", href: "/research", icon: Search },
  { label: "Providers", href: "/providers", icon: Building },
  { label: "Notes & Decisions", href: "/notes", icon: BookOpen },
]

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-0.5 px-2">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href))

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className="size-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-60 lg:flex-col lg:fixed lg:inset-y-0 bg-slate-900">
      <div className="flex h-14 items-center gap-2 px-4 border-b border-white/10">
        <span className="text-lg font-bold text-white tracking-tight">RT</span>
        <span className="text-xs text-slate-400 font-medium">Relocation Tracker</span>
      </div>
      <div className="flex-1 overflow-y-auto py-3">
        <NavLinks />
      </div>
    </aside>
  )
}

export function MobileSidebar() {
  const [open, setOpen] = React.useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="lg:hidden" />}
      >
        <Menu className="size-5" />
        <span className="sr-only">Open navigation</span>
      </SheetTrigger>
      <SheetContent side="left" className="w-60 bg-slate-900 p-0 border-r-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="flex h-14 items-center gap-2 px-4 border-b border-white/10">
          <span className="text-lg font-bold text-white tracking-tight">RT</span>
          <span className="text-xs text-slate-400 font-medium">Relocation Tracker</span>
        </div>
        <div className="py-3">
          <NavLinks onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
