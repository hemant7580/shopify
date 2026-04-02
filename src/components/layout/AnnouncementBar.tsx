import { useStore } from '../../context/StoreContext'

export function AnnouncementBar() {
  const { announcementDismissed, dismissAnnouncement } = useStore()
  if (announcementDismissed) return null

  return (
    <div className="relative z-[60] bg-secondary py-2.5 pl-4 pr-10 text-center text-xs text-primary sm:text-sm">
      <span className="font-medium">Launch offer:</span> Use code{' '}
      <code className="rounded bg-primary/10 px-1.5 py-0.5 text-accent">WELCOME15</code> for 15% off
      your first order · Free shipping over $150
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={dismissAnnouncement}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/70 hover:text-primary"
      >
        ×
      </button>
    </div>
  )
}
