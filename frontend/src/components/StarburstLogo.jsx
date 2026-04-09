export default function StarburstLogo({ size = 200, className = '' }) {
  const spikes = 16
  const cx = size / 2
  const cy = size / 2
  const outerR = size / 2 - 4
  const innerR = outerR * 0.72

  const points = Array.from({ length: spikes * 2 }, (_, i) => {
    const angle = (Math.PI / spikes) * i - Math.PI / 2
    const r = i % 2 === 0 ? outerR : innerR
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
  }).join(' ')

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
        <polygon points={points} fill="#F9D0E0" />
        <circle cx={cx} cy={cy} r={innerR * 0.82} fill="#1A1A1A" />
      </svg>
      <div className="relative z-10 text-center px-2" style={{ maxWidth: size * 0.58 }}>
        <p className="font-bebas text-white leading-none" style={{ fontSize: size * 0.13 }}>CÉRKA</p>
        <p className="font-bebas text-[#F9D0E0] leading-none" style={{ fontSize: size * 0.09 }}>BRAIDS</p>
        <p className="font-dm text-white/60 leading-tight" style={{ fontSize: size * 0.055 }}>UH ✦ since 2024</p>
      </div>
    </div>
  )
}
