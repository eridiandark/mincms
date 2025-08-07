'use client'

import Link from 'next/link'
import styles from './style.module.scss'

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>Адмінка</h2>
      <nav className={styles.nav}>
        <ul>
          <li>
            <Link href="/products">Продукти</Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
