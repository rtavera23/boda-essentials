export type ShareResult =
  | { method: 'share'; ok: true; aborted?: undefined }
  | { method: 'share'; ok: false; aborted: true }
  | { method: 'clipboard'; ok: boolean; aborted?: undefined }

export async function sharePage(url: string, title: string, text: string): Promise<ShareResult> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url })
      return { method: 'share', ok: true }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return { method: 'share', ok: false, aborted: true }
      }
    }
  }

  try {
    await navigator.clipboard.writeText(url)
    return { method: 'clipboard', ok: true }
  } catch {
    return { method: 'clipboard', ok: false }
  }
}
