import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'

const occasions = ['Tous', 'Mariage', 'Baptême', 'Anniversaire', 'Communion', 'Naissance', 'Retraite']

const creations = [
  { id: 1, product: 'Faire-part brodés', occasion: 'Mariage', tag: 'Mariage', motif: 'Initiales enlacées · Date gravée' },
  { id: 2, product: 'Mouchoirs brodés', occasion: 'Mariage', tag: 'Mariage', motif: 'Monogramme délicat · Couronne florale' },
  { id: 3, product: 'Serviettes de table', occasion: 'Mariage', tag: 'Mariage', motif: 'Noms des mariés · Millésime' },
  { id: 4, product: 'Faire-part brodés', occasion: 'Baptême', tag: 'Baptême', motif: 'Prénom & date · Colombe brodée' },
  { id: 5, product: 'Protège-couverts', occasion: 'Baptême', tag: 'Baptême', motif: 'Initiale du prénom · Étoiles' },
  { id: 6, product: 'Coussins brodés', occasion: 'Naissance', tag: 'Naissance', motif: 'Prénom & date de naissance' },
  { id: 7, product: 'Faire-part brodés', occasion: 'Naissance', tag: 'Naissance', motif: 'Poids, taille & prénom' },
  { id: 8, product: 'Mouchoirs brodés', occasion: 'Anniversaire', tag: 'Anniversaire', motif: 'Initiales · Message personnel' },
  { id: 9, product: 'Nappes brodées', occasion: 'Anniversaire', tag: 'Anniversaire', motif: 'Arbre généalogique · Noms' },
  { id: 10, product: 'Sacs & pochettes', occasion: 'Communion', tag: 'Communion', motif: 'Croix finement brodée · Prénom' },
  { id: 11, product: 'Faire-part brodés', occasion: 'Communion', tag: 'Communion', motif: 'Symboles religieux · Date' },
  { id: 12, product: 'Rubans & tissus déco', occasion: 'Mariage', tag: 'Mariage', motif: 'Initiales · Décoration de tables' },
  { id: 13, product: 'Serviettes de table', occasion: 'Baptême', tag: 'Baptême', motif: 'Prénom · Motifs floraux' },
  { id: 14, product: 'Coussins brodés', occasion: 'Anniversaire', tag: 'Anniversaire', motif: 'Message · Portraits stylisés' },
  { id: 15, product: 'Mouchoirs brodés', occasion: 'Retraite', tag: 'Retraite', motif: 'Nom & années de carrière' },
  { id: 16, product: 'Sacs & pochettes', occasion: 'Retraite', tag: 'Retraite', motif: 'Initiales & message dédicace' },
]

// Motif SVG unique par type de produit
const productPatterns = {
  'Faire-part brodés': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#F0EBE1"/>
      <rect x="10" y="8" width="100" height="74" rx="1" stroke="#C9A84C" strokeWidth="0.5"/>
      <path d="M10 8 L60 46 L110 8" stroke="#C9A84C" strokeWidth="0.5"/>
      <text x="60" y="62" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="11" fill="#C9A84C" fontStyle="italic">A & L</text>
      <text x="60" y="72" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5" fill="#6B6B6B" letterSpacing="2">12 · 06 · 2025</text>
      <path d="M40 56 L80 56" stroke="#C9A84C" strokeWidth="0.3"/>
    </svg>
  ),
  'Mouchoirs brodés': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#FAF7F2"/>
      <rect x="8" y="6" width="104" height="78" fill="white" stroke="#C9A84C" strokeWidth="0.5"/>
      <rect x="14" y="12" width="92" height="66" stroke="#C9A84C" strokeWidth="0.3" strokeDasharray="2 2"/>
      <text x="60" y="46" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="22" fill="#C9A84C" fontStyle="italic">M</text>
      <path d="M45 54 Q60 48 75 54" stroke="#C9A84C" strokeWidth="0.5" fill="none"/>
      <circle cx="45" cy="56" r="1" fill="#C9A84C" opacity="0.4"/>
      <circle cx="75" cy="56" r="1" fill="#C9A84C" opacity="0.4"/>
    </svg>
  ),
  'Serviettes de table': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#F0EBE1"/>
      <rect x="6" y="6" width="108" height="78" fill="#FAF7F2" stroke="#C9A84C" strokeWidth="0.5"/>
      <path d="M20 22 Q60 16 100 22" stroke="#C9A84C" strokeWidth="0.5" fill="none"/>
      <path d="M20 68 Q60 74 100 68" stroke="#C9A84C" strokeWidth="0.5" fill="none"/>
      <text x="60" y="48" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="10" fill="#C9A84C" fontStyle="italic">Sophie & Paul</text>
      <path d="M35 52 L85 52" stroke="#C9A84C" strokeWidth="0.3"/>
      <text x="60" y="60" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5" fill="#6B6B6B" letterSpacing="1">MARIAGE · 2025</text>
    </svg>
  ),
  'Protège-couverts': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#F0EBE1"/>
      <path d="M30 10 L90 10 L90 75 Q60 86 30 75 Z" fill="#FAF7F2" stroke="#C9A84C" strokeWidth="0.5"/>
      <text x="60" y="46" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="18" fill="#C9A84C" fontStyle="italic">L</text>
      <path d="M44 54 Q60 50 76 54" stroke="#C9A84C" strokeWidth="0.5" fill="none"/>
      <circle cx="52" cy="34" r="1.5" fill="#C9A84C" opacity="0.3"/>
      <circle cx="68" cy="34" r="1.5" fill="#C9A84C" opacity="0.3"/>
    </svg>
  ),
  'Coussins brodés': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#FAF7F2"/>
      <rect x="8" y="12" width="104" height="66" rx="20" fill="#F0EBE1" stroke="#C9A84C" strokeWidth="0.5"/>
      <text x="60" y="48" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="11" fill="#C9A84C" fontStyle="italic">Lucas</text>
      <text x="60" y="58" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5" fill="#6B6B6B" letterSpacing="1">né le 3 mars 2025</text>
      <path d="M40 43 L80 43" stroke="#C9A84C" strokeWidth="0.3"/>
      <circle cx="60" cy="35" r="3" stroke="#C9A84C" strokeWidth="0.4" fill="none"/>
    </svg>
  ),
  'Sacs & pochettes': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#F0EBE1"/>
      <path d="M30 32 L20 75 L100 75 L90 32 Z" fill="#FAF7F2" stroke="#C9A84C" strokeWidth="0.5"/>
      <path d="M44 32 Q44 20 60 20 Q76 20 76 32" stroke="#C9A84C" strokeWidth="0.5" fill="none"/>
      <text x="60" y="56" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="12" fill="#C9A84C" fontStyle="italic">C.M.</text>
      <path d="M44 62 L76 62" stroke="#C9A84C" strokeWidth="0.3"/>
    </svg>
  ),
  'Nappes brodées': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#FAF7F2"/>
      <ellipse cx="60" cy="55" rx="52" ry="28" fill="#F0EBE1" stroke="#C9A84C" strokeWidth="0.5"/>
      <path d="M25 55 Q60 42 95 55" stroke="#C9A84C" strokeWidth="0.4" fill="none"/>
      <text x="60" y="60" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="9" fill="#C9A84C" fontStyle="italic">Famille Dupont</text>
      <path d="M38 64 L82 64" stroke="#C9A84C" strokeWidth="0.3"/>
      <circle cx="60" cy="49" r="2" fill="#C9A84C" opacity="0.3"/>
    </svg>
  ),
  'Rubans & tissus déco': (
    <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
      <rect width="120" height="90" fill="#FAF7F2"/>
      <path d="M10 38 Q30 30 60 38 Q90 46 110 38" stroke="#C9A84C" strokeWidth="1" fill="none" strokeLinecap="round"/>
      <path d="M10 50 Q30 42 60 50 Q90 58 110 50" stroke="#C9A84C" strokeWidth="1" fill="none" strokeLinecap="round"/>
      <text x="60" y="72" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="8" fill="#C9A84C" fontStyle="italic">A & L · 2025</text>
      <circle cx="60" cy="44" r="4" fill="#C9A84C" opacity="0.15" stroke="#C9A84C" strokeWidth="0.5"/>
    </svg>
  ),
}

function CreationCard({ item, delay = 0 }) {
  const ref = useScrollReveal()
  return (
    <div
      ref={ref}
      className="fade-up group flex flex-col border border-ink/5 hover:border-gold/30 transition-all duration-500 bg-cream overflow-hidden"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-cream-dark overflow-hidden relative">
        <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
          {productPatterns[item.product]}
        </div>
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors duration-500" />
        <div className="absolute top-3 left-3">
          <span className="text-[9px] tracking-widest uppercase font-sans font-light text-gold bg-cream/90 px-2 py-1 border border-gold/30">
            {item.tag}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="font-serif text-base font-light text-ink">{item.product}</h3>
        <p className="text-[11px] font-sans font-light text-ink-muted tracking-wide">{item.motif}</p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="w-6 h-px bg-gold/30 group-hover:w-10 group-hover:bg-gold transition-all duration-500" />
          <Link
            to="/commande"
            className="text-[10px] tracking-widest uppercase font-sans font-light text-gold opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            Commander →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Creations() {
  const [activeFilter, setActiveFilter] = useState('Tous')
  const headerRef = useScrollReveal()

  const filtered = activeFilter === 'Tous'
    ? creations
    : creations.filter((c) => c.tag === activeFilter)

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6 bg-cream text-center">
        <div ref={headerRef} className="fade-up max-w-2xl mx-auto">
          <p className="section-label mb-4">Portfolio</p>
          <div className="divider-gold" />
          <h1 className="font-serif text-4xl md:text-6xl font-light text-ink mt-6 mb-4">
            Nos créations
          </h1>
          <p className="font-sans font-light text-sm text-ink-muted leading-relaxed">
            Chaque pièce est une invitation à l'émotion. Découvrez nos broderies<br className="hidden md:block" />
            réalisées pour les plus belles occasions de la vie.
          </p>
        </div>
      </section>

      {/* Filtres */}
      <section className="sticky top-20 z-30 bg-cream/95 backdrop-blur-sm border-b border-ink/5 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide">
            {occasions.map((occ) => (
              <button
                key={occ}
                onClick={() => setActiveFilter(occ)}
                className={`flex-shrink-0 px-5 py-2 text-[10px] tracking-widest uppercase font-sans font-light transition-all duration-300 ${
                  activeFilter === occ
                    ? 'bg-gold text-cream'
                    : 'text-ink-muted hover:text-gold border border-transparent hover:border-gold/30'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-16 lg:py-24 px-6 bg-cream-dark">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-xs font-sans font-light text-ink-muted">
              <span className="text-ink">{filtered.length}</span> création{filtered.length > 1 ? 's' : ''}
              {activeFilter !== 'Tous' && <span className="text-gold"> · {activeFilter}</span>}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-ink/5">
            {filtered.map((item, i) => (
              <CreationCard key={item.id} item={item} delay={i * 50} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-serif italic text-xl text-ink-muted">
                Aucune création pour cette occasion.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-cream border-t border-ink/5 text-center">
        <div className="max-w-xl mx-auto">
          <p className="font-serif italic text-xl text-ink-light mb-6">
            Vous avez une idée en tête ?<br />Nous la brodons pour vous.
          </p>
          <Link to="/commande" className="btn-gold">
            Créer ma pièce sur mesure
          </Link>
        </div>
      </section>
    </div>
  )
}
