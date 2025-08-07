"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import styles from "./style.module.scss"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    })

    if (res?.error) {
      setError("Невірний email або пароль")
    } else {
      router.push("/admin")
    }
  }

  return (
    <main className={styles["login-container"]}>
      <h1 className={styles["login-title"]}>Вхід</h1>
      <form onSubmit={handleSubmit} className={styles["login-form"]}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className={styles["login-input"]}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className={styles["login-input"]}
        />
        {error && <p className={styles["login-error"]}>{error}</p>}
        <button type="submit" className={styles["login-button"]}>
          Увійти
        </button>
      </form>
    </main>
  )
}
