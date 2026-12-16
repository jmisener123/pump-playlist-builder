import React, { useState } from 'react'
import { getTagDisplayName } from '../utils/trackUtils'

const STORAGE_KEY = 'pump-playlist-whats-new'
const UPDATE_VERSION = '2026-12-16'

export function WhatsNew({ onThemeSelect }) {
  const [visible, setVisible] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== UPDATE_VERSION
    } catch {
      return true
    }
  })

  const dismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, UPDATE_VERSION)
    } catch {
      // The notice can still be dismissed for this visit.
    }
  }

  if (!visible) return null

  const themeLink = 'underline underline-offset-4 decoration-ink-300 dark:decoration-ink-600 hover:text-accent'

  return (
    <aside aria-label="What's new" className="mb-8 border border-ink-200 dark:border-ink-800 rounded px-4 py-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="eyebrow mb-1">What's new</h2>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Release 139 is here, plus new{' '}
            <button type="button" className={themeLink} onClick={() => onThemeSelect('90s')}>💿 {getTagDisplayName('90s')}</button>
            {' '}and{' '}
            <button type="button" className={themeLink} onClick={() => onThemeSelect('4th of July')}>🇺🇸 4th of July</button>
            {' '}themes.
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss what's new"
          className="shrink-0 text-sm text-ink-500 dark:text-ink-400 hover:text-accent"
        >
          Dismiss
        </button>
      </div>
    </aside>
  )
}
