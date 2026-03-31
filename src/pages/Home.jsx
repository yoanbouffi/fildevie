import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'

const products = [
  {
    id: 1,
    name: 'Faire-part brodés',
    desc: 'Annoncez vos plus belles nouvelles avec une élégance intemporelle',
    star: true,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <rect x="6" y="10" width="36" height="28" rx="1" />
        <path d="M6 10 L24 26 L42 10" strokeLinecap="round" />
        <path d="M20 21 L6 38M28 21 L42 38" strokeLinecap="round" />
        <path d="M24 18 L24 14M21 16 L27 16" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Mouchoirs brodés',
    desc: 'Des mouchoirs personnalisés, témoins discrets des grands instants',
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <rect x="8" y="8" width="32" height="32" rx="2" />
        <rect x="13" y="13" width="22" height="22" rx="1" strokeDasharray="2 2" />
        <path d="M20 24 Q24 20 28 24" strokeLinecap="round" />
        <circle cx="24" cy="27" r="3" />
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Serviettes de table',
    desc: "Habiller votre table d'une touche personnelle et raffinée",
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <path d="M10 14 Q10 8 16 8 L32 8 Q38 8 38 14 L38 36 Q38 42 32 42 L16 42 Q10 42 10 36 Z" />
        <path d="M17 22 L31 22M17 28 L27 28" strokeLinecap="round" />
        <circle cx="33" cy="30" r="3" />
      </svg>
    ),
  },
  {
    id: 4,
    name: 'Protège-couverts',
    desc: 'Une présentation de table digne des plus grandes occasions',
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <path d="M14 8 L34 8 L34 38 Q24 44 14 38 Z" />
        <path d="M19 22 Q24 18 29 22M22 28 L26 28" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 5,
    name: 'Coussins brodés',
    desc: 'Des coussins personnalisés, souvenirs doux pour toujours',
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <rect x="6" y="12" width="36" height="24" rx="12" />
        <path d="M18 24 Q24 19 30 24" strokeLinecap="round" />
        <circle cx="24" cy="27" r="2" />
        <path d="M6 24 L42 24" strokeDasharray="2 3" />
      </svg>
    ),
  },
  {
    id: 6,
    name: 'Sacs & pochettes',
    desc: 'Des accessoires précieux qui prolongent le souvenir',
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <path d="M14 18 L8 38 L40 38 L34 18 Z" />
        <path d="M18 18 Q18 10 24 10 Q30 10 30 18" />
        <path d="M17 28 L31 28M20 33 L28 33" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 7,
    name: 'Nappes brodées',
    desc: 'Magnifiez votre table avec un art brodé unique',
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <ellipse cx="24" cy="28" rx="18" ry="10" />
        <path d="M6 28 Q6 20 24 20 Q42 20 42 28" />
        <path d="M18 28 Q24 24 30 28" strokeLinecap="round" />
        <circle cx="24" cy="30" r="2" />
      </svg>
    ),
  },
  {
    id: 8,
    name: 'Rubans & tissus déco',
    desc: 'Les petits détails qui font la différence dans vos décorations',
    star: false,
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 mx-auto">
        <path d="M6 24 Q15 18 24 24 Q33 30 42 24" strokeLinecap="round" />
        <path d="M6 30 Q15 24 24 30 Q33 36 42 30" strokeLinecap="round" />
        <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
]

const testimonials = [
  {
    text: "Un faire-part d'une beauté saisissante. Nos invités ont tous été touchés par ce détail d'exception. Un souvenir que nous garderons toujours.",
    author: "Camille & Antoine",
    occasion: "Mariage",
  },
  {
    text: "Le mouchoir brodé offert à ma mère pour son anniversaire l'a fait pleurer de joie. Une attention tellement personnelle et raffinée.",
    author: "Élise R.",
    occasion: "Anniversaire",
  },
  {
    text: "Les serviettes brodées pour le baptême de notre fille étaient absolument sublimes. La qualité artisanale est incomparable.",
    author: "Marie & Julien",
    occasion: "Baptême",
  },
]

function ProductCard({ product, delay = 0 }) {
  const ref = useScrollReveal()
  return (
    <div
      ref={ref}
      className="fade-up group relative flex flex-col items-center text-center p-8 border border-ink/5 hover:border-gold/30 transition-all duration-500 cursor-pointer bg-cream hover:bg-cream-dark"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {product.star && (
        <div className="absolute top-4 right-4">
          <span className="text-[9px] tracking-widest uppercase font-sans font-light text-gold border border-gold/50 px-2 py-0.5">
            Bestseller
          </span>
        </div>
      )}
      <div className="text-gold/60 group-hover:text-gold transition-colors duration-500 mb-5">
        {product.icon}
      </div>
      <h3 className="font-serif text-lg font-light text-ink mb-2">{product.name}</h3>
      <p className="text-xs font-sans font-light text-ink-muted leading-relaxed">{product.desc}</p>
      <div className="mt-5 w-6 h-px bg-gold/30 group-hover:w-12 group-hover:bg-gold transition-all duration-500" />
    </div>
  )
}

function TestimonialCard({ t, delay = 0 }) {
  const ref = useScrollReveal()
  return (
    <div ref={ref} className="fade-up flex flex-col gap-5 p-8 border border-ink/5" style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-gold font-serif text-4xl font-light leading-none">"</div>
      <p className="font-serif italic text-base font-light text-ink-light leading-relaxed">
        {t.text}
      </p>
      <div className="flex items-center gap-3 mt-2">
        <div className="w-6 h-px bg-gold" />
        <div>
          <p className="text-xs font-sans font-light text-ink tracking-wider">{t.author}</p>
          <p className="text-[10px] font-sans font-light text-gold tracking-widest uppercase mt-0.5">{t.occasion}</p>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const heroRef = useScrollReveal()
  const storyRef = useScrollReveal()

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-cream overflow-hidden px-6">
        {/* Décor fil */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute top-0 left-0 w-full h-full opacity-[0.04]" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <path d="M0 400 Q300 200 600 400 Q900 600 1200 400" stroke="#C9A84C" strokeWidth="1" fill="none" />
            <path d="M0 300 Q300 100 600 300 Q900 500 1200 300" stroke="#C9A84C" strokeWidth="1" fill="none" />
            <path d="M0 500 Q300 300 600 500 Q900 700 1200 500" stroke="#C9A84C" strokeWidth="1" fill="none" />
            <circle cx="600" cy="400" r="200" stroke="#C9A84C" strokeWidth="0.5" fill="none" />
            <circle cx="600" cy="400" r="300" stroke="#C9A84C" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        <div ref={heroRef} className="fade-up relative z-10 text-center max-w-4xl mx-auto">
          <p className="section-label mb-6">Broderie artisanale d'exception</p>
          <div className="divider-gold" />
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-ink leading-tight mt-6 mb-6 text-balance">
            Brodez vos plus beaux<br />
            <em className="text-gold not-italic">moments</em> dans la mémoire
          </h1>
          <p className="font-sans font-light text-sm md:text-base text-ink-muted max-w-xl mx-auto leading-relaxed mb-10">
            Des pièces brodées sur mesure pour vos événements les plus précieux —
            mariage, baptême, anniversaire. Chaque création, unique et intemporelle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/creations" className="btn-gold">
              Découvrir nos créations
            </Link>
            <Link to="/commande" className="text-xs tracking-widest uppercase font-sans font-light text-ink-muted hover:text-gold transition-colors duration-300 flex items-center gap-2">
              Commander sur mesure
              <span className="w-6 h-px bg-current inline-block" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[9px] tracking-widest uppercase font-sans font-light text-gold/50">Défiler</span>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" className="text-gold/30">
            <path d="M5 0 L5 14 M1 10 L5 14 L9 10" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </div>
      </section>

      {/* ── PRODUITS ── */}
      <section className="py-24 lg:py-32 px-6 bg-cream-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Nos créations</p>
            <div className="divider-gold" />
            <h2 className="section-title text-3xl md:text-5xl mt-6">
              Huit pièces d'exception
            </h2>
            <p className="mt-4 font-sans font-light text-sm text-ink-muted max-w-lg mx-auto">
              Chaque pièce est brodée à la main avec les fils les plus précieux,<br className="hidden md:block" />
              selon votre désir et pour votre événement unique.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/5">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 60} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/commande" className="btn-gold-filled">
              Créer ma pièce sur mesure
            </Link>
          </div>
        </div>
      </section>

      {/* ── NOTRE HISTOIRE ── */}
      <section className="py-24 lg:py-32 px-6 bg-cream">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Illustration */}
            <div ref={storyRef} className="fade-in relative">
              <div className="aspect-square bg-cream-dark flex items-center justify-center">
                <svg viewBox="0 0 400 400" fill="none" className="w-3/4 h-3/4 text-gold/20">
                  <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="0.5" />
                  <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.5" />
                  <circle cx="200" cy="200" r="60" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M200 20 L200 380 M20 200 L380 200" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M200 80 Q240 140 200 200 Q160 260 200 320" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M140 200 Q170 170 200 200 Q230 230 260 200" stroke="#C9A84C" strokeWidth="1" fill="none" strokeLinecap="round" />
                  <circle cx="200" cy="200" r="6" fill="#C9A84C" opacity="0.4" />
                  <circle cx="200" cy="80" r="3" fill="#C9A84C" opacity="0.4" />
                  <circle cx="200" cy="320" r="3" fill="#C9A84C" opacity="0.4" />
                </svg>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/30" />
              <div className="absolute -top-4 -left-4 w-16 h-16 border border-gold/20" />
            </div>

            {/* Texte */}
            <div className="flex flex-col gap-6">
              <p className="section-label">Notre histoire</p>
              <div className="w-8 h-px bg-gold" />
              <h2 className="font-serif text-3xl md:text-4xl font-light text-ink leading-snug">
                Un fil reliant<br />les instants précieux
              </h2>
              <div className="flex flex-col gap-4 font-sans font-light text-sm text-ink-muted leading-relaxed">
                <p>
                  Fil de Vie est née d'une conviction simple : les moments les plus précieux méritent
                  d'être gravés dans la matière, pas seulement dans la mémoire.
                </p>
                <p>
                  Chaque création est brodée à la main, avec une attention absolue au détail,
                  pour que votre souvenir devienne une œuvre que l'on transmet.
                </p>
                <p className="font-serif italic text-base text-ink-light">
                  "Nous brodons ce que vous aimez, pour que l'amour dure toujours."
                </p>
              </div>
              <div className="flex items-center gap-6 mt-2 pt-6 border-t border-ink/5">
                {[['500+', 'créations réalisées'], ['10j', 'délai de livraison'], ['100%', 'fait main']].map(([val, label]) => (
                  <div key={label} className="flex flex-col gap-1">
                    <span className="font-serif text-2xl font-light text-gold">{val}</span>
                    <span className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TÉMOIGNAGES ── */}
      <section className="py-24 lg:py-32 px-6 bg-cream-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Ils nous font confiance</p>
            <div className="divider-gold" />
            <h2 className="section-title text-3xl md:text-5xl mt-6">
              Des mots qui nous touchent
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-24 px-6 bg-ink text-cream text-center">
        <div className="max-w-2xl mx-auto">
          <p className="section-label text-gold mb-4">Commencez votre projet</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-5xl font-light text-cream mt-6 mb-4">
            Votre événement mérite<br />une pièce unique
          </h2>
          <p className="font-sans font-light text-sm text-cream/50 mb-10 leading-relaxed">
            Commandez au moins 3 semaines avant votre événement<br />
            pour recevoir votre création à temps.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/commande" className="btn-gold-filled">
              Commander sur mesure
            </Link>
            <Link to="/comment-ca-marche" className="text-xs tracking-widest uppercase font-sans font-light text-cream/40 hover:text-gold transition-colors duration-300">
              Comment ça marche →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
