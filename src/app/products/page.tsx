'use client'

import Link from 'next/link'
import styles from './style.module.scss'

export default function ProductsPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1>Продукти</h1>
        <Link href="/products/new" className={styles.addButton}>
          + Додати продукт
        </Link>
      </div>

      {/* Тут будет таблица/список продуктов */}
    </div>
  )
}
