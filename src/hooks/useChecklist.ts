import { useCallback, useState } from 'react'
import { CHECKLIST_STORAGE_KEY, essentials } from '../data/essentials'

function readStored(): Set<string> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY)
    if (!raw) return new Set()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((id): id is string => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

function writeStored(ids: Set<string>) {
  localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify([...ids]))
}

export function useChecklist() {
  const [checked, setChecked] = useState<Set<string>>(() => readStored())

  const total = essentials.length
  const completed = essentials.filter((item) => checked.has(item.id)).length
  const isComplete = completed === total && total > 0

  const toggle = useCallback((id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      writeStored(next)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    const empty = new Set<string>()
    writeStored(empty)
    setChecked(empty)
  }, [])

  const isChecked = useCallback((id: string) => checked.has(id), [checked])

  return {
    checked,
    completed,
    total,
    isComplete,
    toggle,
    reset,
    isChecked,
  }
}
