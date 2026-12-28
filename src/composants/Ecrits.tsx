import { useEffect, useRef, useState } from 'react'
import { texteSources } from '../lib/serie'
import type { Ecrit, GenreSujet, Sujet } from '../lib/types'

const GENRES: Record<GenreSujet, string> = {
  connaissance: 'Question de connaissance',
  reflexion: 'Question de réflexion',
  redaction: 'Exercice de rédaction',
}
const TITRES: Record<GenreSujet, string> = {
  connaissance: 'Questions de connaissance',
  reflexion: 'Questions de réflexion',
  redaction: 'Exercices de rédaction',
}
const VIDE: Ecrit = { texte: '', corrige: false, coches: [] }

interface Props {
  sujets: Sujet[]
  ecrits: Record<string, Ecrit>
  onModifier: (id: string, ecrit: Ecrit) => void
  onAccueil: () => void
}

/** Entraînement à l'écrit : liste des sujets, puis rédaction et auto-évaluation. */
export default function Ecrits({ sujets, ecrits, onModifier, onAccueil }: Props) {
  const [choisi, setChoisi] = useState<string | null>(null)
  const sujet = sujets.find((s) => s.id === choisi)

  const ouvrir = (id: string | null) => {
    setChoisi(id)
    window.scrollTo(0, 0)
  }

  if (sujet) {
    return (
      <Redaction
        sujet={sujet}
        ecrit={ecrits[sujet.id] ?? VIDE}
        onModifier={(ecrit) => onModifier(sujet.id, ecrit)}
        onRetour={() => ouvrir(null)}
      />
    )
  }

  const etat = (s: Sujet) => {
    const e = ecrits[s.id]
    if (e?.corrige) return `${e.coches.length} sur ${s.attendus.length} points`
    return e?.texte.trim() ? 'Commencé' : `${s.duree} min`
  }

  return (
    <>
      <div className="entete">
        <span>{sujets.length} sujets type examen</span>
        <button onClick={onAccueil}>Retour aux QCM</button>
      </div>
      <div className="panneau">
        <h1 className="titre-panneau">S’entraîner à l’écrit</h1>
        <p>
          Rédige ta réponse, puis compare-la {sujets.some((s) => s.exemple) ? 'à l’exemple' : 'au plan'}{' '}
          et aux points attendus. Les sujets et les durées sont des propositions pour t’exercer, pas
          des sujets officiels.
        </p>
        {(Object.keys(GENRES) as GenreSujet[])
          .filter((genre) => sujets.some((s) => s.genre === genre))
          .map((genre) => (
            <section className="groupe-sujets" key={genre}>
              <h2>{TITRES[genre]}</h2>
              <div className="liste-sujets">
                {sujets
                  .filter((s) => s.genre === genre)
                  .map((s) => (
                    <button key={s.id} onClick={() => ouvrir(s.id)}>
                      <span>{s.titre}</span>
                      <small>{etat(s)}</small>
                    </button>
                  ))}
              </div>
            </section>
          ))}
      </div>
    </>
  )
}

interface RedactionProps {
  sujet: Sujet
  ecrit: Ecrit
  onModifier: (ecrit: Ecrit) => void
  onRetour: () => void
}

function Redaction({ sujet, ecrit, onModifier, onRetour }: RedactionProps) {
  const titre = useRef<HTMLHeadingElement>(null)
  const { texte, corrige, coches } = ecrit
  const mots = texte.trim() ? texte.trim().split(/\s+/).length : 0

  useEffect(() => titre.current?.focus({ preventScroll: true }), [])

  const cocher = (i: number) =>
    onModifier({
      ...ecrit,
      coches: coches.includes(i) ? coches.filter((c) => c !== i) : [...coches, i],
    })

  return (
    <>
      <div className="entete">
        <span>{sujet.titre}</span>
        <button onClick={onRetour}>Tous les sujets</button>
      </div>
      <div className="panneau">
        <p className="repere">
          <span className="type">{GENRES[sujet.genre]}</span>
          Durée conseillée : {sujet.duree} minutes
        </p>
        <h2 ref={titre} tabIndex={-1}>
          {sujet.sujet}
        </h2>
        {sujet.documents?.map((d) => (
          <figure key={d.reference}>
            <blockquote>{d.texte}</blockquote>
            <figcaption>{d.reference}</figcaption>
          </figure>
        ))}
        <label className="reponse">
          <span>Ta réponse</span>
          <textarea
            dir="auto"
            rows={12}
            value={texte}
            placeholder="Rédige ici, ou sur papier comme à l’examen."
            onChange={(e) => onModifier({ ...ecrit, texte: e.target.value })}
          />
        </label>
        <p className="note">
          {mots} mot{mots > 1 ? 's' : ''}. Ton texte reste enregistré dans ce navigateur.
        </p>
        <div className="actions">
          <button
            className={corrige ? '' : 'principal'}
            aria-expanded={corrige}
            onClick={() => onModifier({ ...ecrit, corrige: !corrige })}
          >
            {corrige ? 'Masquer' : 'Voir'} {sujet.exemple ? 'l’exemple' : 'le plan'} et les points
            attendus
          </button>
        </div>
        {corrige && (
          <div className="corrige">
            <h3>Ce qui est demandé</h3>
            <p>{sujet.demande}</p>
            {sujet.exemple ? (
              <>
                <h3>Exemple de réponse</h3>
                <p className="note">Volontairement court. D’autres réponses sont possibles.</p>
                <div className="exemple" lang="ar" dir="rtl">
                  {sujet.exemple}
                </div>
              </>
            ) : (
              <>
                <h3>Plan possible</h3>
                <ol>
                  {sujet.plan?.map((partie) => (
                    <li key={partie.titre}>
                      <strong>{partie.titre}</strong>
                      <ul>
                        {partie.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </>
            )}
            <fieldset>
              <legend>
                Points attendus : {coches.length} sur {sujet.attendus.length}
              </legend>
              <p className="note">Coche ce que ta réponse contient vraiment.</p>
              <div className="options colonne">
                {sujet.attendus.map((attendu, i) => (
                  <label className="option" key={attendu}>
                    <input
                      type="checkbox"
                      checked={coches.includes(i)}
                      onChange={() => cocher(i)}
                    />
                    <span>{attendu}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <h3>Piège à éviter</h3>
            <p>{sujet.piege}</p>
            <p className="note">À relire : {texteSources(sujet.sources)}</p>
          </div>
        )}
      </div>
    </>
  )
}
