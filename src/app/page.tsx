// app/admin/page.tsx
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const session = await getServerSession(authOptions)

  if (!session || session.user?.role !== "admin") {
    return redirect("/login") // или "/login"
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Адмін-панель</h1>
      <p>Вітаємо, {session.user.name || session.user.email}!</p>
      <p>Тут ви можете керувати контентом сайту.</p>
    </div>
  )
}
