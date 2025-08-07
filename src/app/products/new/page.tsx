'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from '../style.module.scss'

const mockMedia = [
  '/images/product1.jpg',
  '/images/product2.jpg',
  '/images/product3.jpg',
]

export default function NewProductPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')
  const [showGallery, setShowGallery] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price: Number(price), description, image }),
    })

    router.push('/admin/products')
  }

  return (
    <div className={styles.wrapper}>
      <h1>Новий продукт</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Назва</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="price">Ціна (грн)</label>
          <input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Опис</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <div className={styles.formGroup}>
          <label>Зображення</label>
          {image && <img src={image} alt="preview" className={styles.imagePreview} />}
          <button type="button" onClick={() => setShowGallery(true)}>Обрати з галереї</button>
        </div>

        <button type="submit" className={styles.addButton}>Зберегти</button>
      </form>

      {showGallery && (
        <div className={styles.modalOverlay} onClick={() => setShowGallery(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2>Оберіть зображення</h2>
            <div className={styles.gallery}>
              {mockMedia.map((url) => (
                <img
                  key={url}
                  src={url}
                  alt="media"
                  onClick={() => {
                    setImage(url)
                    setShowGallery(false)
                  }}
                  className={styles.galleryItem}
                />
              ))}
            </div>
            <button onClick={() => setShowGallery(false)}>Закрити</button>
          </div>
        </div>
      )}
    </div>
  )
}

