import { useState, useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const occasions = ['Mariage', 'Baptême', 'Anniversaire', 'Communion', 'Naissance', 'Retraite', 'Autre']

const produits = [
  'Faire-part brodés',
  'Mouchoirs brodés personnalisés',
  'Serviettes de table brodées',
  'Protège-couverts brodés',
  'Coussins brodés',
  'Sacs et pochettes brodées',
  'Nappes brodées',
  'Rubans et tissus déco brodés',
]

const initialForm = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  occasion: '',
  produit: '',
  quantite: '',
  dateEvenement: '',
  message: '',
  fichier: null,
}

export default function Commande() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [fileName, setFileName] = useState('')
  const fileRef = useRef()
  const headerRef = useScrollReveal()
  const formRef = useScrollReveal()

  const validate = () => {
    const e = {}
    if (!form.nom.trim()) e.nom = 'Requis'
    if (!form.prenom.trim()) e.prenom = 'Requis'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Email invalide'
    if (!form.occasion) e.occasion = 'Requis'
    if (!form.produit) e.produit = 'Requis'
    if (!form.quantite || isNaN(form.quantite) || Number(form.quantite) < 1) e.quantite = 'Minimum 1'
    if (!form.dateEvenement) e.dateEvenement = 'Requis'
    if (!form.message.trim()) e.message = 'Requis'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (file) {
      setForm((f) => ({ ...f, fichier: file }))
      setFileName(file.name)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length > 0) {
      setErrors(e2)
      // Scroll to first error
      const firstErrorField = document.querySelector('[data-error]')
      if (firstErrorField) firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const FieldError = ({ field }) =>
    errors[field] ? (
      <span className="text-[10px] font-sans text-red-400 mt-1" data-error>{errors[field]}</span>
    ) : null

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-6 bg-cream">
        <div className="text-center max-w-lg">
          {/* Checkmark animé */}
          <div className="w-20 h-20 border border-gold flex items-center justify-center mx-auto mb-8">
            <svg viewBox="0 0 40 40" fill="none" stroke="#C9A84C" strokeWidth="1" className="w-8 h-8">
              <path d="M8 20 L16 28 L32 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="section-label mb-4">Demande reçue</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-4xl font-light text-ink mt-6 mb-4">
            Merci, {form.prenom} !
          </h2>
          <p className="font-sans font-light text-sm text-ink-muted leading-relaxed mb-6">
            Votre demande a bien été reçue. Nous vous enverrons une maquette<br className="hidden md:block" />
            à l'adresse <strong className="font-normal text-ink">{form.email}</strong><br />
            dans les <strong className="font-normal text-ink">48 heures</strong>.
          </p>
          <div className="p-6 border border-gold/30 mb-8 text-left">
            <p className="section-label mb-3">Récapitulatif</p>
            <div className="flex flex-col gap-2">
              {[
                ['Produit', form.produit],
                ['Occasion', form.occasion],
                ['Quantité', form.quantite],
                ['Date de l\'événement', form.dateEvenement],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="font-sans font-light text-ink-muted">{label}</span>
                  <span className="font-sans font-light text-ink">{val}</span>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm); setFileName('') }}
            className="btn-gold text-[10px]"
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6 bg-cream text-center">
        <div ref={headerRef} className="fade-up max-w-2xl mx-auto">
          <p className="section-label mb-4">Commande sur mesure</p>
          <div className="divider-gold" />
          <h1 className="font-serif text-4xl md:text-6xl font-light text-ink mt-6 mb-4">
            Créons ensemble
          </h1>
          <p className="font-sans font-light text-sm text-ink-muted leading-relaxed">
            Remplissez ce formulaire avec tous les détails de votre projet.<br className="hidden md:block" />
            Nous vous répondrons avec une maquette sous 48 heures.
          </p>
        </div>
      </section>

      {/* Délai alerte */}
      <div className="px-6 pb-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-4 p-5 border border-gold/30 bg-gold/5">
            <svg viewBox="0 0 20 20" fill="none" stroke="#C9A84C" strokeWidth="1.5" className="w-4 h-4 mt-0.5 flex-shrink-0">
              <circle cx="10" cy="10" r="9"/>
              <path d="M10 6 L10 11" strokeLinecap="round"/>
              <circle cx="10" cy="14" r="0.8" fill="#C9A84C"/>
            </svg>
            <p className="text-xs font-sans font-light text-ink-muted leading-relaxed">
              <strong className="font-normal text-ink">Pensez à commander au moins 3 semaines avant votre événement</strong> —
              la broderie et la livraison prennent entre 10 et 15 jours ouvrés.
            </p>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <section className="pb-24 px-6 bg-cream">
        <div ref={formRef} className="fade-up max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} noValidate>

            {/* Section 1 – Identité */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <span className="font-serif text-3xl font-light text-gold/30">01</span>
                <div>
                  <p className="font-serif text-lg font-light text-ink">Vos coordonnées</p>
                  <div className="w-8 h-px bg-gold mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Nom <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={form.nom}
                    onChange={handleChange}
                    placeholder="Dupont"
                    className={`input-luxury ${errors.nom ? 'border-red-300' : ''}`}
                    data-error={errors.nom ? true : undefined}
                  />
                  <FieldError field="nom" />
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Prénom <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    value={form.prenom}
                    onChange={handleChange}
                    placeholder="Marie"
                    className={`input-luxury ${errors.prenom ? 'border-red-300' : ''}`}
                  />
                  <FieldError field="prenom" />
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Email <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="marie@exemple.fr"
                    className={`input-luxury ${errors.email ? 'border-red-300' : ''}`}
                  />
                  <FieldError field="email" />
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={form.telephone}
                    onChange={handleChange}
                    placeholder="06 00 00 00 00"
                    className="input-luxury"
                  />
                </div>
              </div>
            </div>

            {/* Séparateur */}
            <div className="border-t border-ink/5 mb-12" />

            {/* Section 2 – Commande */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <span className="font-serif text-3xl font-light text-gold/30">02</span>
                <div>
                  <p className="font-serif text-lg font-light text-ink">Votre commande</p>
                  <div className="w-8 h-px bg-gold mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Occasion */}
                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Occasion <span className="text-gold">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="occasion"
                      value={form.occasion}
                      onChange={handleChange}
                      className={`select-luxury w-full ${errors.occasion ? 'border-red-300' : ''}`}
                    >
                      <option value="">Choisissez une occasion</option>
                      {occasions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                    <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60 pointer-events-none" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6 L8 10 L12 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <FieldError field="occasion" />
                </div>

                {/* Produit */}
                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Produit souhaité <span className="text-gold">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="produit"
                      value={form.produit}
                      onChange={handleChange}
                      className={`select-luxury w-full ${errors.produit ? 'border-red-300' : ''}`}
                    >
                      <option value="">Choisissez un produit</option>
                      {produits.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60 pointer-events-none" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6 L8 10 L12 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <FieldError field="produit" />
                </div>

                {/* Quantité */}
                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Quantité <span className="text-gold">*</span>
                  </label>
                  <input
                    type="number"
                    name="quantite"
                    value={form.quantite}
                    onChange={handleChange}
                    placeholder="Ex : 50"
                    min="1"
                    className={`input-luxury ${errors.quantite ? 'border-red-300' : ''}`}
                  />
                  <FieldError field="quantite" />
                </div>

                {/* Date */}
                <div className="flex flex-col">
                  <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                    Date de l'événement <span className="text-gold">*</span>
                  </label>
                  <input
                    type="date"
                    name="dateEvenement"
                    value={form.dateEvenement}
                    onChange={handleChange}
                    className={`input-luxury ${errors.dateEvenement ? 'border-red-300' : ''}`}
                  />
                  <FieldError field="dateEvenement" />
                </div>
              </div>
            </div>

            {/* Séparateur */}
            <div className="border-t border-ink/5 mb-12" />

            {/* Section 3 – Personnalisation */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <span className="font-serif text-3xl font-light text-gold/30">03</span>
                <div>
                  <p className="font-serif text-lg font-light text-ink">Personnalisation</p>
                  <div className="w-8 h-px bg-gold mt-1" />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col mb-8">
                <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-1">
                  Texte / prénom / message à broder <span className="text-gold">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Indiquez ici le texte exact à broder, les prénoms, la date, le style souhaité..."
                  rows={5}
                  className={`input-luxury resize-none ${errors.message ? 'border-red-300' : ''}`}
                />
                <FieldError field="message" />
                <p className="text-[10px] font-sans font-light text-ink-muted/50 mt-2">
                  Plus vous êtes précis, plus notre maquette sera fidèle à votre vision.
                </p>
              </div>

              {/* Upload */}
              <div className="flex flex-col">
                <label className="text-[10px] tracking-widest uppercase font-sans font-light text-ink-muted mb-3">
                  Photo d'inspiration ou logo
                  <span className="text-ink-muted/40 ml-2 normal-case not-italic">(optionnel)</span>
                </label>
                <div
                  onClick={() => fileRef.current?.click()}
                  className="border border-dashed border-ink/15 hover:border-gold/40 transition-colors duration-300 p-8 flex flex-col items-center justify-center gap-3 cursor-pointer group"
                >
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8 text-gold/40 group-hover:text-gold transition-colors duration-300">
                    <path d="M16 6 L16 22 M10 12 L16 6 L22 12" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 24 L6 28 L26 28 L26 24" strokeLinecap="round"/>
                  </svg>
                  {fileName ? (
                    <div className="text-center">
                      <p className="text-xs font-sans font-light text-gold">{fileName}</p>
                      <p className="text-[10px] font-sans font-light text-ink-muted/50 mt-1">Cliquez pour changer</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-xs font-sans font-light text-ink-muted">
                        Glissez votre fichier ici ou <span className="text-gold underline">parcourez</span>
                      </p>
                      <p className="text-[10px] font-sans font-light text-ink-muted/40 mt-1">
                        JPG, PNG, PDF — max 10 Mo
                      </p>
                    </div>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFile}
                  className="hidden"
                />
              </div>
            </div>

            {/* Séparateur */}
            <div className="border-t border-ink/5 mb-12" />

            {/* Submit */}
            <div className="flex flex-col items-center gap-4 text-center">
              <button type="submit" className="btn-gold-filled px-12 py-4 text-xs">
                Envoyer ma demande
              </button>
              <p className="text-[10px] font-sans font-light text-ink-muted/50 max-w-xs leading-relaxed">
                En soumettant ce formulaire, vous acceptez d'être contacté par Fil de Vie
                concernant votre demande de commande.
              </p>
            </div>

          </form>
        </div>
      </section>
    </div>
  )
}
