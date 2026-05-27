import { AppShell } from "@/components/layout/app-shell"
import { StoreProvider } from "@/components/providers/store-provider"
import { SetupGuard } from "@/components/providers/setup-guard"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <StoreProvider>
      <SetupGuard>
        <AppShell>{children}</AppShell>
      </SetupGuard>
    </StoreProvider>
  )
}
