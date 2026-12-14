const PETALS = Array.from({ length: 18 }, (_, index) => ({
  left: (index * 53 + 7) % 100,
  size: 10 + (index % 4) * 4,
  duration: 18 + (index % 5) * 4,
  delay: -(index * 1.9),
  drift: -90 + (index % 6) * 36,
  spin: 240 + (index % 3) * 60,
  opacity: 0.13 + (index % 4) * 0.05,
  color: ['#ef6f87', '#8c284c', '#d6a45d'][index % 3],
}))

export function Petals({ enabled }: { enabled: boolean }) {
  if (!enabled) return null
  return (
    <div className="petal-layer" aria-hidden="true">
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className="petal"
          style={
            {
              '--left': `${petal.left}%`,
              '--size': `${petal.size}px`,
              '--duration': `${petal.duration}s`,
              '--delay': `${petal.delay}s`,
              '--drift': `${petal.drift}px`,
              '--spin': `${petal.spin}deg`,
              '--opacity': petal.opacity,
              '--color': petal.color,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 32" fill="currentColor" aria-hidden="true">
            <path d="M12 0C19.5 6.5 23 15.5 12 32C1 15.5 4.5 6.5 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  )
}
