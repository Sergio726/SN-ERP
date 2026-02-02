"use client"

import Link from "next/link"
import { signOut } from "next-auth/react"

import { ModeToggle } from "@/components/mode-toggle"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  BarChart3,
  Bell,
  LayoutGrid,
  Menu,
  Settings,
} from "lucide-react"

function initials(name?: string | null) {
  if (!name) return "U"
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((p) => p[0]?.toUpperCase()).join("")
}

function NavLinks({ className }: { className?: string }) {
  return (
    <nav className={cn("grid gap-1", className)}>
      <Link
        href="/dashboard"
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <LayoutGrid className="size-4" />
        Dashboard
      </Link>
      <Link
        href="/dashboard/estadisticas"
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <BarChart3 className="size-4" />
        Estadísticas
        <Badge variant="secondary" className="ml-auto">
          Próx.
        </Badge>
      </Link>
      <Link
        href="/dashboard/configuracion"
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <Settings className="size-4" />
        Configuración
        <Badge variant="secondary" className="ml-auto">
          Próx.
        </Badge>
      </Link>
    </nav>
  )
}

export function DashboardShell({
  children,
  user,
}: {
  children: React.ReactNode
  user: { name?: string | null; email?: string | null; image?: string | null }
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sidebar via-background to-background">
      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar desktop */}
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-sidebar-border/70 bg-sidebar/80 p-4 backdrop-blur lg:block">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-sidebar-foreground/70">
                Servinorte
              </p>
              <p className="text-lg font-semibold tracking-tight text-sidebar-foreground">
                SN-ERP
              </p>
            </div>
            <Badge className="bg-sidebar-primary text-sidebar-primary-foreground">
              Mansfield
            </Badge>
          </div>
          <Separator className="my-4 bg-sidebar-border/70" />
          <NavLinks />
          <Separator className="my-4 bg-sidebar-border/70" />
          <div className="rounded-md border border-sidebar-border/70 bg-background/20 p-3 text-xs text-sidebar-foreground/70">
            Base de cálculo: <span className="font-medium">Julio 2025</span>
          </div>
        </aside>

        {/* Content */}
        <div className="flex min-h-screen flex-1 flex-col">
          {/* Topbar */}
          <header className="sticky top-0 z-20 border-b border-border/60 bg-background/70 backdrop-blur">
            <div className="flex h-14 items-center justify-between px-4 lg:px-6">
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="lg:hidden"
                      aria-label="Abrir menú"
                    >
                      <Menu className="size-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 bg-sidebar">
                    <SheetHeader>
                      <SheetTitle>SN-ERP</SheetTitle>
                    </SheetHeader>
                    <div className="mt-4">
                      <NavLinks />
                      <Separator className="my-4 bg-sidebar-border/70" />
                      <div className="rounded-md border border-sidebar-border/70 bg-background/20 p-3 text-xs text-sidebar-foreground/70">
                        Base de cálculo:{" "}
                        <span className="font-medium">Julio 2025</span>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>

                <div className="hidden sm:block">
                  <p className="text-sm font-medium">Dashboard</p>
                  <p className="text-xs text-muted-foreground">
                    Notificaciones y accesos rápidos
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" aria-label="Notificaciones">
                  <Bell className="size-4" />
                </Button>
                <ModeToggle />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="gap-2 px-2">
                      <Avatar className="size-7">
                        <AvatarImage src={user.image ?? undefined} />
                        <AvatarFallback>{initials(user.name)}</AvatarFallback>
                      </Avatar>
                      <span className="hidden max-w-[160px] truncate text-sm sm:inline">
                        {user.name ?? user.email ?? "Usuario"}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="space-y-1">
                      <div className="text-sm font-medium leading-none">
                        {user.name ?? "Usuario"}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {user.email ?? ""}
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => signOut({ callbackUrl: "/login" })}
                    >
                      Cerrar sesión
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 lg:px-6">{children}</main>
        </div>
      </div>
    </div>
  )
}

