import { useRef, useState } from 'react'
import { LIBELLES, TYPES, filtrer } from '../lib/serie'
import type { Matiere, Progression, Question } from '../lib/types'
import Scene from './Scene'

interface Props {
  matiere: Matiere
  matieres: Matiere[]
  onMatiere: (cle: string) => void
  progression: Progression
  modifier: (changement: Partial<Progression>) => void
  onCommencer: (questions: Question[], nombre?: number) => void
  onReprendre: () => void
  onEcrits: () => void
}

const NOMBRES = [10, 20, 50, 0]
const basculer = <T,>(liste: T[], valeur: T) =>
  liste.includes(valeur) ? liste.filter((v) => v !== valeur) : [...liste, valeur]

export default function Accueil(props: Props) {
  const { matiere, matieres, progression, modifier } = props
  const { reglages, serie, derniers, signalees } = progression
  const possibles = filtrer(matiere, reglages)
  const types = TYPES.filter((t) => matiere.questions.some((q) => q.type === t))
  const nombre = reglages.nombre ? Math.min(reglages.nombre, possibles.length) : possibles.length
  const ratees = matiere.questions.filter((q) => derniers[q.id] === false)
  const enCours =
    serie && serie.position < serie.elements.length && Object.keys(serie.reponses).length > 0

  return (
    <>
      <h1>QCM de révision</h1>
      <p className="sous-titre">
        {matiere.matiere} : {matiere.questions.length} questions, {matiere.cours.filter((c) => !c.transversal).length}{' '}
        cours
      </p>
      <Scene />
      <div className="panneau sous-scene">
        {matieres.length > 1 && (
          <fieldset>
            <legend>Matière</legend>
            <div className="options matieres">
              {matieres.map((m) => (
                <label className="option" key={m.cle}>
                  <input
                    type="radio"
                    name="matiere"
                    checked={m.cle === matiere.cle}
                    onChange={() => props.onMatiere(m.cle)}
                  />
                  <span>{m.matiere}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <fieldset>
          <legend>Cours</legend>
          <div className="options colonne">
            {matiere.cours.map((c) => (
              <label className="option" key={c.id}>
                <input
                  type="checkbox"
                  checked={reglages.cours.includes(c.id)}
                  onChange={() =>
                    modifier({ reglages: { ...reglages, cours: basculer(reglages.cours, c.id) } })
                  }
                />
                <span>
                  {c.id}. {c.titre}
                </span>
                <small>{c.nombre_questions}</small>
              </label>
            ))}
          </div>
        </fieldset>
        {types.length > 1 && (
          <fieldset>
            <legend>Types de questions</legend>
            <div className="options">
              {types.map((t) => (
                <label className="option" key={t}>
                  <input
                    type="checkbox"
                    checked={reglages.types.includes(t)}
                    onChange={() =>
                      modifier({ reglages: { ...reglages, types: basculer(reglages.types, t) } })
                    }
                  />
                  <span>{LIBELLES[t]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <fieldset>
          <legend>Nombre de questions</legend>
          <div className="options">
            {NOMBRES.map((n) => (
              <label className="option" key={n}>
                <input
                  type="radio"
                  name="nombre"
                  checked={reglages.nombre === n}
                  onChange={() => modifier({ reglages: { ...reglages, nombre: n } })}
                />
                <span>{n || 'Toutes'}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="actions">
          <button
            className="principal"
            disabled={!nombre}
            onClick={() => props.onCommencer(possibles, reglages.nombre)}
          >
            {nombre
              ? `Commencer (${nombre} question${nombre > 1 ? 's' : ''})`
              : 'Choisis au moins un cours et un type'}
          </button>
          {enCours && (
            <button onClick={props.onReprendre}>Reprendre à la question {serie.position + 1}</button>
          )}
          {ratees.length > 0 && (
            <button onClick={() => props.onCommencer(ratees)}>
              Revoir mes erreurs ({ratees.length})
            </button>
          )}
        </div>
        {!!matiere.sujets?.length && (
          <section className="ecrit-accueil">
            <h2>S’entraîner à l’écrit</h2>
            <p>
              {matiere.sujets.length} sujets type examen à rédiger, avec{' '}
              {matiere.sujets.some((s) => s.exemple) ? 'un exemple de réponse' : 'un plan'} et les
              points attendus.
            </p>
            <button onClick={props.onEcrits}>Voir les sujets</button>
          </section>
        )}
        {signalees.length > 0 && (
          <Signalees
            questions={matiere.questions.filter((q) => signalees.includes(q.id))}
            onVider={() => modifier({ signalees: [] })}
          />
        )}
      </div>
    </>
  )
}

function Signalees({ questions, onVider }: { questions: Question[]; onVider: () => void }) {
  const zone = useRef<HTMLTextAreaElement>(null)
  const [libelle, setLibelle] = useState('Copier la liste')
  const texte = questions.map((q) => `${q.id} : ${q.question}`).join('\n')

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(texte)
      setLibelle('Liste copiée')
    } catch {
      zone.current?.select()
      setLibelle('Sélectionnée : copie-la au clavier')
    }
  }

  return (
    <details className="signalees">
      <summary>Questions signalées ({questions.length})</summary>
      <textarea ref={zone} readOnly rows={5} value={texte} aria-label="Questions signalées" />
      <div className="actions">
        <button onClick={copier}>{libelle}</button>
        <button onClick={onVider}>Vider la liste</button>
      </div>
    </details>
  )
}
