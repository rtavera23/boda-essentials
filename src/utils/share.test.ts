import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { sharePage } from './share'
import { SITE } from '../data/essentials'

describe('sharePage', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('uses navigator.share when available', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { share, clipboard: { writeText: vi.fn() } })

    const result = await sharePage(SITE.url, SITE.title, SITE.shareText)
    expect(result).toEqual({ method: 'share', ok: true })
    expect(share).toHaveBeenCalled()
  })

  it('treats AbortError as cancelled share', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('Nope', 'AbortError'))
    vi.stubGlobal('navigator', { share, clipboard: { writeText: vi.fn() } })

    const result = await sharePage(SITE.url, SITE.title, SITE.shareText)
    expect(result).toEqual({ method: 'share', ok: false, aborted: true })
  })

  it('copies to clipboard as fallback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const result = await sharePage(SITE.url, SITE.title, SITE.shareText)
    expect(result).toEqual({ method: 'clipboard', ok: true })
    expect(writeText).toHaveBeenCalledWith(SITE.url)
  })
})
