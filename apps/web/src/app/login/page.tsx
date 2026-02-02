import { auth } from "@/auth"
import { ModeToggle } from "@/components/mode-toggle"
import { LoginCard } from "@/app/login/login-card"
import { redirect } from "next/navigation"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const session = await auth()
  if (session?.user) redirect("/dashboard")

  const { error } = await searchParams

  return (
    <div className="min-h-screen bg-gradient-to-br from-sidebar via-background to-background">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">SN-ERP</p>
              <h1 className="text-2xl font-semibold tracking-tight">
                Actualización de precios
              </h1>
            </div>
            <ModeToggle />
          </div>

          <div className="flex justify-center">
            <LoginCard error={error} />
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Diseño moderno, responsive y con modo oscuro (shadcn/ui).
          </p>
        </div>
      </div>
    </div>
  )
}

