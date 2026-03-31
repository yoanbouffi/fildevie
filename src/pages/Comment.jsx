import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Vous choisissez votre pièce',
    desc: 'Parcourez nos créations et sélectionnez la pièce qui correspond à votre occasion : faire-part, mouchoir, serviette, coussin, et bien plus encore.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <rect x="5" y="8" width="30" height="24" rx="1" />
        <path d="M12 17 L18 17 M12 22 L22 22 M12 27 L19 27" strokeLinecap="round" />
        <circle cx="27" cy="22" r="5" />
        <path d="M30 25 L34 29" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Vous nous envoyez vos informations',
    desc: 'Transmettez-nous le texte, prénom, date, ou logo à broder. Plus vous êtes précis, plus notre maquette sera fidèle à votre vision.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <path d="M5 12 L20 22 L35 12" />
        <rect x="5" y="10" width="30" height="22" rx="1" />
        <path d="M14 28 L10 34 M26 28 L30 34" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Maquette sous 48h',
    desc: 'Notre artisan crée une maquette numérique de votre broderie. Vous la recevez par email sous 48 heures pour votre validation.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <rect x="6" y="5" width="28" height="30" rx="1" />
        <path d="M12 14 L28 14 M12 20 L24 20 M12 26 L20 26" strokeLinecap="round" />
        <circle cx="29" cy="30" r="6" fill="#FAF7F2" stroke="currentColor" />
        <path d="M26 30 L28 32 L33 27" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Vous validez',
    desc: 'Un simple accord de votre part suffit. Si des ajustements sont nécessaires, nous les effectuons jusqu\'à ce que vous soyez pleinement satisfait.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <circle cx="20" cy="20" r="15" />
        <path d="M13 20 L18 25 L27 15" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Broderie & livraison',
    desc: 'L\'artisan réalise votre broderie à la main avec soin. Votre création vous est livrée dans toute la France en 10 à 15 jours ouvrés.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <path d="M5 22 L10 16 L30 16 L35 22 L35 30 L5 30 Z" />
        <path d="M5 22 L35 22" />
        <circle cx="13" cy="30" r="4" fill="#FAF7F2" stroke="currentColor" />
        <circle cx="27" cy="30" r="4" fill="#FAF7F2" stroke="currentColor" />
        <path d="M20 10 L20 4 M17 7 L23 7" strokeLinecap="round" />
      </svg>
    ),
  },
]

function StepItem({ step, index }) {
  const ref = useScrollReveal()
  const isLast = index === steps.length - 1

  return (
    <div ref={ref} className="fade-up relative" style={{ transitionDelay: `${index * 100}ms` }}>
      <div className="flex gap-8 lg:gap-12">
        {/* Timeline */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div className="w-12 h-12 border border-gold flex items-center justify-center bg-cream relative z-10">
            <div className="text-gold">{step.icon}</div>
          </div>
          {!isLast && (
            <div className="w-px flex-1 bg-gradient-to-b from-gold/40 to-transparent mt-2" style={{ minHeight: '80px' }} />
          )}
        </div>

        {/* Content */}
        <div className="pb-12 flex-1">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-serif text-5xl font-light text-gold/20">{step.number}</span>
            <h3 className="font-serif text-xl md:text-2xl font-light text-ink">{step.title}</h3>
          </div>
          <p className="font-sans font-light text-sm text-ink-muted leading-relaxed max-w-lg">
            {step.desc}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Comment() {
  const headerRef = useScrollReveal()
  const alertRef = useScrollReveal()
  const ctaRef = useScrollReveal()

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6 bg-cream text-center">
        <div ref={headerRef} className="fade-up max-w-2xl mx-auto">
          <p className="section-label mb-4">Processus de création</p>
          <div className="divider-gold" />
          <h1 className="font-serif text-4xl md:text-6xl font-light text-ink mt-6 mb-4">
            Comment ça marche
          </h1>
          <p className="font-sans font-light text-sm text-ink-muted leading-relaxed">
            De votre idée à la livraison de votre pièce brodée,<br />
            un processus simple et transparent en cinq étapes.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24 px-6 bg-cream-dark">
        <div className="max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <StepItem key={i} step={step} index={i} />
          ))}
        </div>
      </section>

      {/* Alerte importante */}
      <section className="py-16 px-6 bg-cream">
        <div ref={alertRef} className="fade-up max-w-2xl mx-auto">
          <div className="border border-gold p-10 text-center relative">
            {/* Corner ornaments */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gold" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-gold" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-gold" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gold" />

            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8 text-gold mx-auto mb-5">
              <circle cx="16" cy="16" r="14" />
              <path d="M16 9 L16 18" strokeLinecap="round" />
              <circle cx="16" cy="22" r="1.5" fill="currentColor" />
            </svg>
            <p className="section-label mb-3">À noter</p>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-ink mb-4">
              Anticipez votre commande
            </h3>
            <p className="font-sans font-light text-sm text-ink-muted leading-relaxed mb-5">
              Pour recevoir votre création à temps, nous vous recommandons de commander
              <br className="hidden md:block" />
              au minimum <strong className="font-normal text-ink">3 semaines avant votre événement</strong>.
            </p>
            <div className="w-12 h-px bg-gold mx-auto mb-5" />
            <p className="font-serif italic text-base text-ink-muted">
              En cas d'urgence, contactez-nous directement —<br />
              nous ferons tout notre possible pour vous accompagner.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section className="py-16 lg:py-24 px-6 bg-cream-dark">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-4">Questions fréquentes</p>
            <div className="divider-gold" />
          </div>
          <div className="flex flex-col gap-px bg-ink/5">
            {[
              {
                q: 'Quel est le délai de livraison ?',
                a: 'La broderie et la livraison prennent entre 10 et 15 jours ouvrés après validation de la maquette. Comptez 2-3 jours supplémentaires pour la livraison en France.',
              },
              {
                q: 'Puis-je demander des modifications sur la maquette ?',
                a: 'Absolument. Nous révisons la maquette autant que nécessaire jusqu\'à ce que vous soyez entièrement satisfait, sans frais supplémentaires.',
              },
              {
                q: 'Quelles sont les quantités minimales ?',
                a: 'Il n\'y a pas de minimum requis. Nous brodons à partir d\'une seule pièce, avec le même soin et la même attention au détail.',
              },
              {
                q: 'Livrez-vous dans toute la France ?',
                a: 'Oui, nous livrons dans toute la France métropolitaine et les DOM-TOM. La livraison est soignée et sécurisée.',
              },
            ].map((item, i) => (
              <details key={i} className="group bg-cream p-6 cursor-pointer">
                <summary className="flex justify-between items-center list-none">
                  <span className="font-serif text-base font-light text-ink group-open:text-gold transition-colors duration-300">
                    {item.q}
                  </span>
                  <span className="text-gold text-xl font-light ml-4 group-open:rotate-45 transition-transform duration-300">+</span>
                </summary>
                <p className="mt-4 font-sans font-light text-sm text-ink-muted leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-ink text-center">
        <div ref={ctaRef} className="fade-up max-w-xl mx-auto">
          <p className="section-label text-gold mb-4">Prêt à commencer ?</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-4xl font-light text-cream mt-6 mb-8">
            Créons votre pièce ensemble
          </h2>
          <Link to="/commande" className="btn-gold-filled">
            Faire ma demande
          </Link>
        </div>
      </section>
    </div>
  )
}
