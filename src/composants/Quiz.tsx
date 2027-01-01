import { useEffect, useRef, useState } from 'react'
import { LIBELLES, estJuste, texteSources } from '../lib/serie'
import type { Question, Source } from '../lib/types'

interface Props {
  question: Question
  /** PDF et pages à relire, affichés dans la correction. */
  sources: Source[]
  ordre: string[]
  /** Absente tant que la question n'est pas validée. */
  reponse?: string[]
  position: number
  total: number
  justes: number
  signalee: boolean
  onValider: (reponse: string[]) => void
  onSuivante: () => void
  onSignaler: () => void
  onQuitter: () => void
}

/** Les voyelles arabes se lisent mal à la taille du texte français. */
const ARABE = /[\u0600-\u06ff]/

export default function Quiz(props: Props) {
  const { question, reponse, position, total, justes } = props
  const [selection, setSelection] = useState<string[]>([])
  const titre = useRef<HTMLHeadingElement>(null)
  const correction = useRef<HTMLDivElement>(null)

  const corrigee = reponse !== undefined
  const choisis = reponse ?? selection
  const multiple = question.type === 'multiple'
  const juste = corrigee && estJuste(question, reponse)

  const choisir = (id: string) => {
    if (corrigee) return
    if (!multiple) setSelection([id])
    else setSelection((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }
  const avancer = () => {
    if (corrigee) props.onSuivante()
    else if (selection.length) props.onValider(selection)
  }

  useEffect(() => titre.current?.focus({ preventScroll: true }), [])
  useEffect(() => {
    if (corrigee) correction.current?.scrollIntoView({ block: 'nearest' })
  }, [corrigee])

  // Clavier : 1 à 5 pour choisir, Entrée pour valider ou continuer.
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
      const id = /^[1-9]$/.test(e.key) ? props.ordre[Number(e.key) - 1] : undefined
      if (id) choisir(id)
      else if (e.key === 'Enter') {
        // Sur un choix, Entrée valide au lieu de cocher. Les autres boutons gardent leur action.
        const bouton = (e.target as HTMLElement).closest('button')
        if (bouton && !bouton.closest('.choix')) return
        e.preventDefault()
        avancer()
      }
    }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  })

  return (
    <>
      <div className="entete">
        <span>
          Question {position + 1} sur {total}, {justes} juste{justes > 1 ? 's' : ''}
        </span>
        <button onClick={props.onQuitter}>Quitter</button>
      </div>
      <div className="avancement">
        <i style={{ width: `${((position + (corrigee ? 1 : 0)) / total) * 100}%` }} />
      </div>
      <div className="panneau">
        <p className="repere">
          <span className="type">{LIBELLES[question.type]}</span>
          Cours {question.cours}, {question.theme}
        </p>
        <h2 id="question" ref={titre} tabIndex={-1}>
          {question.question}
        </h2>
        {question.passage && (
          <p id="passage" className="passage" lang="ar" dir="rtl">
            {question.passage}
          </p>
        )}
        <div
          className={`choix ${multiple ? 'multiple' : ''}`}
          role={multiple ? 'group' : 'radiogroup'}
          aria-labelledby={question.passage ? 'question passage' : 'question'}
        >
          {props.ordre.map((id, i) => {
            const texte = question.choix.find((c) => c.id === id)!.texte
            const choisi = choisis.includes(id)
            const bon = question.bonnes_reponses.includes(id)
            const etat = !corrigee ? '' : bon ? 'bon' : choisi ? 'mauvais' : ''
            return (
              <button
                key={id}
                role={multiple ? 'checkbox' : 'radio'}
                aria-checked={choisi}
                className={etat}
                disabled={corrigee}
                onClick={() => choisir(id)}
              >
                <b>{i + 1}</b>
                <span>
                  <bdi className={ARABE.test(texte) ? 'arabe' : undefined}>{texte}</bdi>
                </span>
                {etat && (
                  <em>{!bon ? 'Ta réponse' : multiple && !choisi ? 'Oubliée' : 'Bonne réponse'}</em>
                )}
              </button>
            )
          })}
        </div>
        <div aria-live="polite" ref={correction}>
          {corrigee && (
            <div className={`correction ${juste ? 'juste' : ''}`}>
              <strong>{juste ? 'Bonne réponse' : 'Mauvaise réponse'}</strong>
              <p className={ARABE.test(question.explication) ? 'arabe' : undefined}>
                {question.explication}
              </p>
              <p className="note">
                À relire : {texteSources(props.sources)}
              </p>
            </div>
          )}
        </div>
        <div className="actions ecartees">
          <button className="principal" disabled={!choisis.length} onClick={avancer}>
            {!corrigee ? 'Valider' : position + 1 < total ? 'Question suivante' : 'Voir mon score'}
          </button>
          <button aria-pressed={props.signalee} onClick={props.onSignaler}>
            {props.signalee ? 'Signalée, annuler' : 'Signaler la question'}
          </button>
        </div>
      </div>
    </>
  )
}
