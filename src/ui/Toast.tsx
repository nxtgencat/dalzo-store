import { Toaster } from 'sonner'

export function ToastHost() {
  return (
    <Toaster
      position="bottom-center"
      offset={{ bottom: 88 }}
      mobileOffset={{ bottom: 84 }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            'flex w-full items-center gap-3 rounded-full bg-leaf-900 px-4 py-3 text-sm font-medium text-paper shadow-pop',
          title: 'text-sm',
          description: 'text-xs text-leaf-200',
          actionButton: 'ml-auto shrink-0 rounded-full bg-turmeric-500 px-3 py-1.5 text-xs font-bold text-ink press',
          cancelButton: 'ml-1 shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold text-leaf-200',
          closeButton: 'text-leaf-200',
        },
        duration: 4000,
      }}
    />
  )
}
