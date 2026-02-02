# SN-ERP — Web (Next.js)

## Reseña (qué hace)
Aplicación web para **automatizar y auditar** el proceso de **actualización de precios** de servicios de transporte de Servinorte.

Primera fase: **Mansfield**, con cálculos de **fórmula polinómica** para:
- **Transporte Convencional** (salida final: precios actualizados por mes, por **vuelta** y **km**).
- **Refrigerios / Snacks** (cálculo con variables/índices propios).

Objetivos:
- **Exactitud y velocidad** en los cálculos
- **Trazabilidad** (insumos, fórmulas, resultados)
- **Historial y seguimiento** por periodo

## Tecnologías
- **Next.js** (App Router) + **React** + **TypeScript**
- **Tailwind CSS**
- **Prisma** (ORM)
- **PostgreSQL**

## Estructura (alto nivel)
- `src/app/`: rutas y UI (App Router)
- `src/app/globals.css`: estilos globales (Tailwind)
- `prisma/`: `schema.prisma` y migraciones (Prisma)
- `.env`: variables de entorno (**no commitear**)

## Requisitos
- **Node.js** (Node 20)
- **Docker** (recomendado para Postgres local)

## Base de datos (Postgres + Prisma)
Configurar `DATABASE_URL` en `.env`.

Ejemplo:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sn_erp?schema=public"
```

Luego (cuando el schema esté definido) ejecutar migraciones:

```bash
npx prisma migrate dev
```

## Cómo iniciar el proyecto (desarrollo)
Desde `apps/web`:

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000`.

## Autenticación (Google)
Este proyecto usa **NextAuth** con proveedor **Google**.

- **Restricción por correo (MVP)**: configurar `AUTHORIZED_EMAILS` con una lista separada por comas.
- **Template de variables**: ver `env.sample` (copiar a `.env` o `.env.local` y completar).

## Documentación funcional del negocio
Ver `DOCUMENTACION/README.md` en la raíz del repositorio.
