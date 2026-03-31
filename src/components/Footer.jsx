import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-serif text-2xl font-light tracking-[0.15em] text-cream">
                Fil de Vie
              </p>
              <p className="text-[9px] tracking-[0.4em] uppercase font-sans font-light text-gold mt-1">
                Broderie artisanale
              </p>
            </div>
            <div className="w-8 h-px bg-gold" />
            <p className="font-serif italic text-lg font-light leading-relaxed text-cream/60">
              "Chaque point brodé est une promesse<br />
              que le temps ne peut effacer."
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <p className="section-label text-gold">Navigation</p>
            <div className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/creations', label: 'Nos Créations' },
                { to: '/comment-ca-marche', label: 'Comment ça marche' },
                { to: '/commande', label: 'Commande sur mesure' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-sans font-light text-cream/50 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="section-label text-gold">Contact</p>
            <div className="flex flex-col gap-3 text-sm font-sans font-light">
              <a
                href="mailto:contact@fil-de-vie.fr"
                className="text-cream/50 hover:text-gold transition-colors duration-300"
              >
                contact@fil-de-vie.fr
              </a>
              <div className="flex items-center gap-2 text-cream/50">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                <span>Livraison France entière</span>
              </div>
              <div className="flex items-center gap-2 text-cream/50">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
                <span>Délai : 10 à 15 jours ouvrés</span>
              </div>
            </div>
            <div className="mt-2">
              <Link to="/commande" className="btn-gold text-[10px]">
                Commander
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans font-light text-cream/30 tracking-wider">
            © {new Date().getFullYear()} Fil de Vie — Tous droits réservés
          </p>
          <p className="text-xs font-sans font-light text-cream/30 tracking-wider">
            Artisanat brodé d'exception · Made in France
          </p>
        </div>
      </div>
    </footer>
  )
}
