"use client"

import Image from "next/image"

interface NenTypePageProps {
  nenType: string | null
  onBack: () => void
}

const nenTypeDetails: Record<
  string,
  { name: string; hunters: { name: string; image: string }[]; description: string }
> = {
  enhancement: {
    name: "Enhancement",
    hunters: [
      { name: "Gon Freecss", image: "/images/hunters/gon.jpg" },
      { name: "Netero", image: "/images/hunters/netero.jpg" },
      { name: "Uvogin", image: "/images/hunters/uvogin.jpg" },
    ],
    description: "Enhancement users strengthen their body and aura to increase physical capabilities.",
  },
  transmutation: {
    name: "Transmutation",
    hunters: [
      { name: "Killua Zoldyck", image: "/images/hunters/killua.jpg" },
      { name: "Illumi Zoldyck", image: "/images/hunters/illumi.jpg" },
      { name: "Nobunaga Hazama", image: "/images/hunters/nobunaga.jpg" },
    ],
    description: "Transmutation users transform their aura into different substances with unique properties.",
  },
  emission: {
    name: "Emission",
    hunters: [
      { name: "Leorio Paradinight", image: "/images/hunters/leorio.jpg" },
      { name: "Kalluto Zoldyck", image: "/images/hunters/kalluto.jpg" },
    ],
    description: "Emission users project their aura away from their body to attack from a distance.",
  },
  conjuration: {
    name: "Conjuration",
    hunters: [
      { name: "Kurapika Kurta", image: "/images/hunters/kurapika.jpg" },
      { name: "Pouf", image: "/images/hunters/pouf.jpg" },
    ],
    description: "Conjuration users create and manipulate physical objects using their aura.",
  },
  manipulation: {
    name: "Manipulation",
    hunters: [
      { name: "Shaiapouf", image: "/images/hunters/shaiapouf.jpg" },
      { name: "Illumi Zoldyck", image: "/images/hunters/illumi.jpg" },
    ],
    description: "Manipulation users control living or dead beings with their aura.",
  },
  specialization: {
    name: "Specilaization",
    hunters: [
      { name: "Hisoka Morow", image: "/images/hunters/hisoka.jpg" },
      { name: "Chrollo Lucilfer", image: "/images/hunters/chrollo.jpg" },
    ],
    description: "Specialization users have unique aura properties that do not fit other categories.",
  },
}

export default function NenTypePage({ nenType, onBack }: NenTypePageProps) {
  if (!nenType || !nenTypeDetails[nenType]) {
    return <div className="text-white p-8">Not found</div>
  }

  const details = nenTypeDetails[nenType]

  return (
    <div className="p-8">
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
      >
        ← Back to Menu
      </button>

      <div className="bg-slate-800 rounded-lg p-8 text-white max-w-4xl">
        <h1 className="text-4xl font-bold mb-4">{details.name}</h1>

        <div className="mb-6 relative w-full h-64 rounded-lg overflow-hidden">
          <Image src={`/images/${nenType}.jpg`} alt={details.name} fill className="object-cover" />
        </div>

        <p className="text-gray-300 mb-6">{details.description}</p>

        <h2 className="text-2xl font-bold mb-6">Famous Hunters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {details.hunters.map((hunter) => (
            <div
              key={hunter.name}
              className="bg-slate-700 rounded-lg overflow-hidden hover:bg-slate-600 transition-colors"
            >
              <div className="relative w-full h-40">
                <Image src={hunter.image || "/placeholder.svg"} alt={hunter.name} fill className="object-cover" />
              </div>
              <div className="p-3">
                <p className="text-white font-semibold text-center">{hunter.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
