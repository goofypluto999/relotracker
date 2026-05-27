"use client"

import { useMemo } from "react"
import { useRouter, usePathname } from "next/navigation"
import { hasCompletedSetup } from "@/lib/store"

export function SetupGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  const ready = useMemo(() => {
    if (typeof window === "undefined") return false
    if (pathname === "/setup" || pathname === "/login") return true
    if (!hasCompletedSetup()) {
      router.replace("/setup")
      return false
    }
    return true
  }, [pathname, router])

  if (!ready) return null

  return <>{children}</>
}
