export default function BraidCard({ image, title, category, onClick }) {
  return (
    <div
      className="relative overflow-hidden cursor-pointer group bg-[#1A1A1A] shadow-[6px_6px_0_0_#F9D0E0]"
      onClick={onClick}
    >
      {image ? (
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105 group-hover:opacity-80"
        />
      ) : (
        <div className="w-full h-64 bg-gradient-to-br from-[#F9D0E0]/30 to-[#1A1A1A] flex items-center justify-center">
          <span className="font-bebas text-white/20 text-4xl">FOTO</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div>
          <p className="font-bebas text-white text-lg leading-none">{title}</p>
          <span className="font-dm text-[#F9D0E0] text-xs uppercase tracking-widest">{category}</span>
        </div>
      </div>
      {/* Always-visible label on mobile */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 md:hidden">
        <p className="font-dm text-white text-sm font-medium">{title}</p>
      </div>
    </div>
  )
}
