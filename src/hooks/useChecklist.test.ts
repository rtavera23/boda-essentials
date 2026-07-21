import { describe, expect, it } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useChecklist } from './useChecklist'
import { CHECKLIST_STORAGE_KEY } from '../data/essentials'

describe('useChecklist', () => {
  it('toggles, completes and resets checklist state', () => {
    localStorage.clear()
    const { result } = renderHook(() => useChecklist())

    act(() => {
      result.current.toggle('fan')
      result.current.toggle('shoes')
    })

    expect(result.current.completed).toBe(2)
    expect(result.current.isChecked('fan')).toBe(true)
    expect(JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) ?? '[]')).toEqual(
      expect.arrayContaining(['fan', 'shoes']),
    )

    act(() => {
      result.current.reset()
    })

    expect(result.current.completed).toBe(0)
    expect(result.current.isComplete).toBe(false)
  })
})
