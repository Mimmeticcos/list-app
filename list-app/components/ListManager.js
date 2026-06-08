'use client'

import { useState } from 'react'
import styles from './ListManager.module.css'

export default function ListManager() {
  const [items, setItems] = useState([
    { id: 1, text: 'Buy groceries' },
    { id: 2, text: 'Read a book' },
    { id: 3, text: 'Go for a walk' },
  ])
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')
  const [removingId, setRemovingId] = useState(null)

  // Add a new item to the list
  const handleAddItem = () => {
    const trimmed = inputValue.trim()

    // Input validation — prevent empty entries
    if (!trimmed) {
      setError('Please enter an item before adding.')
      return
    }

    // Prevent duplicate entries
    const isDuplicate = items.some(
      (item) => item.text.toLowerCase() === trimmed.toLowerCase()
    )
    if (isDuplicate) {
      setError('This item is already in your list.')
      return
    }

    // Immutable state update using spread operator
    const newItem = { id: Date.now(), text: trimmed }
    setItems((prev) => [...prev, newItem])
    setInputValue('')
    setError('')
  }

  // Remove an item by id — filter creates a new array (immutable)
  const handleRemoveItem = (id) => {
    setRemovingId(id)
    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id))
      setRemovingId(null)
    }, 250)
  }

  // Handle Enter key press on input
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAddItem()
    if (error) setError('')
  }

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>List Manager</h1>
        <p className={styles.subtitle}>
          Add, track, and remove your items with ease.
        </p>
      </div>

      {/* Input area */}
      <div className={styles.inputSection}>
        <div className={styles.inputRow}>
          <input
            type="text"
            className={`${styles.input} ${error ? styles.inputError : ''}`}
            placeholder="Add a new item…"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              if (error) setError('')
            }}
            onKeyDown={handleKeyDown}
            maxLength={80}
            aria-label="New list item"
          />
          <button
            className={styles.addButton}
            onClick={handleAddItem}
            aria-label="Add item"
          >
            <span className={styles.plusIcon}>+</span>
            Add
          </button>
        </div>

        {/* Error message */}
        {error && (
          <p className={styles.errorMsg} role="alert">
            {error}
          </p>
        )}

        {/* Character count */}
        <p className={styles.charCount}>{inputValue.length}/80</p>
      </div>

      {/* List stats */}
      <div className={styles.stats}>
        <span className={styles.statBadge}>
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Dynamic list rendering using map() */}
      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📋</span>
          <p>Your list is empty.</p>
          <p className={styles.emptyHint}>Add your first item above to get started.</p>
        </div>
      ) : (
        <ul className={styles.list} aria-label="Your items">
          {items.map((item, index) => (
            <li
              key={item.id}
              className={`${styles.listItem} ${
                removingId === item.id ? styles.removing : ''
              }`}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <span className={styles.itemIndex}>{index + 1}</span>
              <span className={styles.itemText}>{item.text}</span>
              <button
                className={styles.removeButton}
                onClick={() => handleRemoveItem(item.id)}
                aria-label={`Remove "${item.text}"`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Clear all button — only show when list has items */}
      {items.length > 0 && (
        <button
          className={styles.clearButton}
          onClick={() => setItems([])}
        >
          Clear all items
        </button>
      )}
    </div>
  )
}
