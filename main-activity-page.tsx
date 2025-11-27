"use client"
import NenTypeCard from "./nen-type-card"

interface MainActivityPageProps {
  onSelectNenType: (nenType: string) => void
}

export default function MainActivityPage({ onSelectNenType }: MainActivityPageProps) {
  const nenTypes = [
    { id: "enhancement", name: "Enhancement", color: "from-red-600 to-red-700" },
    { id: "transmutation", name: "Transmutation", color: "from-purple-600 to-purple-700" },
    { id: "emission", name: "Emission", color: "from-blue-600 to-blue-700" },
    { id: "conjuration", name: "Conjuration", color: "from-green-600 to-green-700" },
    { id: "manipulation", name: "Manipulation", color: "from-yellow-600 to-yellow-700" },
    { id: "specialization", name: "Specilaization", color: "from-orange-600 to-orange-700" },
  ]

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-white mb-4">Hunter x Hunter</h1>
      <p className="text-gray-300 mb-8">Nen Types Guide</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nenTypes.map((nenType) => (
          <NenTypeCard
            key={nenType.id}
            name={nenType.name}
            color={nenType.color}
            onClick={() => onSelectNenType(nenType.id)}
          />
        ))}
      </div>
    </div>
  )
}
