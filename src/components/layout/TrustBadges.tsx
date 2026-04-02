export function TrustBadges({
  compact,
  inverse,
}: {
  compact?: boolean
  inverse?: boolean
}) {
  const items = [
    { t: '256-bit secure checkout', d: 'Encryption at rest & in transit' },
    { t: 'Carbon-neutral shipping', d: 'Offset on every outbound parcel' },
    { t: '30-day easy returns', d: 'Prepaid label when eligible' },
  ]
  const titleCls = inverse ? 'text-primary' : 'text-secondary'
  const subCls = inverse ? 'text-primary/75' : 'text-secondary-muted'
  const wrapCls = inverse
    ? 'grid gap-6 sm:grid-cols-3'
    : compact
      ? 'grid gap-3 sm:grid-cols-3'
      : 'grid gap-6 rounded-xl border border-secondary/10 bg-white/70 p-6 sm:grid-cols-3'

  return (
    <div className={wrapCls}>
      {items.map((x) => (
        <div key={x.t} className="text-left">
          <p className={`text-sm font-medium ${titleCls}`}>{x.t}</p>
          <p className={`mt-1 text-xs ${subCls}`}>{x.d}</p>
        </div>
      ))}
    </div>
  )
}
