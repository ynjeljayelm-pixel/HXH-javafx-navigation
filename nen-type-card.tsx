"use client"

interface NenTypeCardProps {
  name: string
  color: string
  onClick: () => void
}

export default function NenTypeCard({ name, color, onClick }: NenTypeCardProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-gradient-to-br ${color} p-6 rounded-lg cursor-pointer hover:shadow-lg hover:shadow-red-500/50 transform hover:scale-105 transition-all duration-200`}
    >
      <h2 className="text-white text-2xl font-bold">{name}</h2>
      <p className="text-gray-100 mt-2">Learn more →</p>
    </button>
  )
}
