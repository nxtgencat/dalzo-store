let counter = 0

export function announce(message: string) {
  const el = document.getElementById('haat-live-region')
  if (!el) return
  el.textContent = ''
  counter += 1
  window.setTimeout(() => {
    el.textContent = message
  }, 60)
}

export function returnsFocusTo(el: HTMLElement | null) {
  if (!el) return
  window.setTimeout(() => el.focus(), 0)
}
