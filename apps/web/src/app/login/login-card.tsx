"use client"

import { signIn } from "next-auth/react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function LoginCard({
  error,
}: {
  error?: string
}) {
  return (
    <Card className="w-full max-w-md border-border/60 bg-card/60 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-xl">Ingresar</CardTitle>
        <CardDescription>
          Autenticación con Google. Acceso restringido por correo autorizado.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {error ? (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error === "AccessDenied"
              ? "Tu cuenta no está autorizada para usar la app."
              : "No se pudo iniciar sesión. Intentalo nuevamente."}
          </div>
        ) : null}
        <Button
          className="w-full"
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
        >
          Continuar con Google
        </Button>
        <p className="text-xs text-muted-foreground">
          Si tu correo no está en <code className="font-mono">AUTHORIZED_EMAILS</code>, el acceso será denegado.
        </p>
      </CardContent>
    </Card>
  )
}

