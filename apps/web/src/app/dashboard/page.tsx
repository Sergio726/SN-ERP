import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Panel de control
          </h2>
          <p className="text-sm text-muted-foreground">
            Accesos rápidos, notificaciones y métricas del proceso.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Entregable: Mensual</Badge>
          <Badge className="bg-primary text-primary-foreground">
            Base: Julio 2025
          </Badge>
        </div>
      </div>

      <Separator />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="bg-card/60 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Periodo en curso
            </CardTitle>
            <CardDescription>Actualización de precios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">2025-11</div>
            <p className="text-xs text-muted-foreground">
              Mansfield · Transporte Convencional
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card/60 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Último envío
            </CardTitle>
            <CardDescription>Word + Excel</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">Pendiente</div>
            <p className="text-xs text-muted-foreground">
              (se conectará con Drive)
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card/60 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Aprobación</CardTitle>
            <CardDescription>Por correo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">Sin evidencia</div>
            <p className="text-xs text-muted-foreground">
              Respuesta típica: “valores correctos”
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card/60 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Servicios modelados
            </CardTitle>
            <CardDescription>MVP Mansfield</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">2</div>
            <p className="text-xs text-muted-foreground">
              Convencional · Refrigerios/Snacks
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card/60 backdrop-blur">
          <CardHeader>
            <CardTitle>Accesos rápidos</CardTitle>
            <CardDescription>
              A futuro: cálculos, periodos, evidencias y reportes.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border/60 bg-background/30 p-4">
              <div className="text-sm font-medium">Transporte Convencional</div>
              <div className="text-xs text-muted-foreground">
                Resumen de precios actualizados (vuelta/km)
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/30 p-4">
              <div className="text-sm font-medium">Refrigerios / Snacks</div>
              <div className="text-xs text-muted-foreground">
                Actualización por IPC + Convenio 329-2000
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/30 p-4">
              <div className="text-sm font-medium">Reportes (Word)</div>
              <div className="text-xs text-muted-foreground">
                Variaciones mensuales y últimos 3 meses
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/30 p-4">
              <div className="text-sm font-medium">Evidencias</div>
              <div className="text-xs text-muted-foreground">
                Correo completo (.msg) + adjuntos
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur">
          <CardHeader>
            <CardTitle>Notificaciones</CardTitle>
            <CardDescription>Actividad reciente</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border border-border/60 bg-background/30 p-3">
              <div className="text-sm font-medium">
                Definir AUTHORIZED_EMAILS
              </div>
              <div className="text-xs text-muted-foreground">
                Configurá correos permitidos para usar la app.
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/30 p-3">
              <div className="text-sm font-medium">Configurar OAuth Google</div>
              <div className="text-xs text-muted-foreground">
                Agregar CLIENT_ID/SECRET y callback URL.
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-background/30 p-3">
              <div className="text-sm font-medium">Conectar Drive</div>
              <div className="text-xs text-muted-foreground">
                Guardar entregables y evidencia por periodo.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

