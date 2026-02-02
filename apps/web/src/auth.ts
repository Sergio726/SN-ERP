import type { NextAuthOptions } from "next-auth"
import { getServerSession } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

function parseAllowedEmails(raw: string | undefined): Set<string> {
  if (!raw) return new Set()
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  )
}

const allowedEmails = parseAllowedEmails(process.env.AUTHORIZED_EMAILS)

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, profile }) {
      // Restringe el acceso por correo (MVP).
      // Si AUTHORIZED_EMAILS está vacío, permitimos el login (para no bloquear entornos nuevos).
      if (allowedEmails.size === 0) return true

      const email =
        (user.email ?? undefined) ||
        (typeof profile?.email === "string" ? profile.email : undefined)

      if (!email) return false
      return allowedEmails.has(email.toLowerCase())
    },
  },
}

export function auth() {
  return getServerSession(authOptions)
}

