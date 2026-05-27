"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { hasCompletedSetup } from "@/lib/store"

export function SetupGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (pathname === "/setup" || pathname === "/login") {
      setReady(true)
      return
    }

    if (!hasCompletedSetup()) {
      router.replace("/setup")
      return
    }

    setReady(true)
  }, [pathname, router])

  if (!ready) return null

  return <>{children}</>
}
