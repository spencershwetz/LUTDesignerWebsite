import { trackAppStoreClick } from './analytics'

export function StoreBadge({ href, location, compact = false }: { href: string, location: string, compact?: boolean }) {
  return (
    <a href={href} className="storeBadge" onClick={() => trackAppStoreClick(location)}>
      <img src="/app-store-badge.svg" alt="Download LUT Designer on the App Store"
        width={compact ? 120 : 156} height={compact ? 40 : 52} />
    </a>
  )
}
