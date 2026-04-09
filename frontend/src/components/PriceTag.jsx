export default function PriceTag({ name, price, duration, note }) {
  const spikes = 12
  const size = 180
  const cx = size / 2
  const cy = size / 2
  const outerR = size / 2 - 2
  const innerR = outerR * 0.85

  const points = Array.from({ length: spikes * 2 }, (_, i) => {
    const angle = (Math.PI / spikes) * i - Math.PI / 2
    const r = i % 2 === 0 ? outerR : innerR
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
  }).join(' ')

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
        <polygon points={points} fill="#F9D0E0" />
        <circle cx={cx} cy={cy} r={innerR * 0.88} fill="#EEEAE6" />
      </svg>
      <div className="relative z-10 text-center px-3" style={{ maxWidth: size * 0.65 }}>
        <p className="font-bebas text-[#1A1A1A] leading-tight text-base">{name}</p>
        <p className="font-bebas text-[#F9D0E0] text-2xl leading-none">{price}</p>
        <p className="font-dm text-[#1A1A1A]/60 text-xs leading-tight">{duration}</p>
        {note && <p className="font-dm text-[#1A1A1A]/40 text-[10px] mt-0.5 leading-tight">{note}</p>}
      </div>
    </div>
  )
}
