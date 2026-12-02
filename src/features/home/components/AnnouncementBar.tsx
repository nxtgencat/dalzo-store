import { X } from 'lucide-react'
import { brand } from '@/data/brand'
import { useUi } from '@/state/ui'
import { motion, AnimatePresence } from 'motion/react'

export function AnnouncementBar() {
  const hidden = useUi((s) => s.announcementHidden)
  const hide = useUi((s) => s.hideAnnouncement)

  return (
    <AnimatePresence initial={false}>
      {!hidden && (
        <motion.div
          initial={false}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
          className="overflow-hidden bg-leaf-900 text-paper"
        >
          <div className="container-haat flex h-9 items-center justify-between gap-3">
            <p className="truncate text-[12px] font-medium">{brand.announcement}</p>
            <button
              type="button"
              onClick={hide}
              className="grid size-7 shrink-0 place-items-center rounded-full text-leaf-200 hover:bg-white/10 press"
              aria-label="Dismiss announcement"
            >
              <X size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
