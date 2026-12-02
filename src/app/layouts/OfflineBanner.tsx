import { useSyncExternalStore } from 'react'
import { WifiOff } from 'lucide-react'

function subscribe(cb: () => void) {
  window.addEventListener('online', cb)
  window.addEventListener('offline', cb)
  return () => {
    window.removeEventListener('online', cb)
    window.removeEventListener('offline', cb)
  }
}

const getSnapshot = () => !navigator.onLine
const getServerSnapshot = () => false

export function OfflineBanner() {
  const offline = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  if (!offline) return null
  return (
    <div className="bg-ink px-4 py-2 text-center text-[12px] font-medium text-paper" role="status">
      <span className="inline-flex items-center gap-1.5">
        <WifiOff size={13} strokeWidth={1.8} aria-hidden="true" />
        You’re offline. Browsing what’s already loaded; checkout will resume when you reconnect.
      </span>
    </div>
  )
}
