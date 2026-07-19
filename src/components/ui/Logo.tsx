interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showWaves?: boolean
  variant?: 'dark' | 'light'
  mark?: boolean
}

const sizeMap = {
  sm: { fontSize: '1.5rem', nucleus: 14 },
  md: { fontSize: '2.5rem', nucleus: 22 },
  lg: { fontSize: '4.5rem', nucleus: 38 },
}

const waveDelays = [0, 0.8, 1.6]

export function Logo({ size = 'lg', showWaves = true, variant = 'dark', mark = false }: LogoProps) {
  const { fontSize, nucleus } = sizeMap[size]
  const textColor = variant === 'dark' ? '#111827' : '#FFFFFF'

  return (
    <div
      className="flex items-center select-none"
      style={{ fontSize }}
      aria-label="Biteo"
    >
      <span
        className="font-outfit font-black"
        style={{ color: textColor, position: 'relative', zIndex: 10 }}
      >
        {mark ? 'B' : 'Bite'}
      </span>

      {/* Nucleus container — zero-size so waves expand without pushing layout */}
      <div className="relative" style={{ width: nucleus, height: nucleus, marginLeft: 2 }}>
        {/* Nucleus */}
        <div
          className="absolute rounded-full z-10"
          style={{
            width: nucleus,
            height: nucleus,
            top: 0,
            left: 0,
            background: '#00FFCC',
            boxShadow: `0 0 ${nucleus * 0.5}px rgba(0,255,204,0.7)`,
          }}
        />

        {/* Expanding waves — anchored to nucleus center */}
        {showWaves &&
          waveDelays.map((delay, i) => (
            <div
              key={i}
              className="absolute rounded-full pointer-events-none motion-safe:animate-logo-wave"
              style={{
                width: nucleus,
                height: nucleus,
                top: 0,
                left: 0,
                border: '2px solid #00FFCC',
                animationDelay: `${delay}s`,
              }}
            />
          ))}
      </div>
    </div>
  )
}
