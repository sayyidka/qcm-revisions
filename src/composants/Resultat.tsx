import { Fragment } from 'react'
import { LIBELLES, TYPES, estJuste, sourcesDe, texteSources } from '../lib/serie'
import type { Matiere, Question, Serie } from '../lib/types'

interface Props {
  matiere: Matiere
  serie: Serie
  questions: Map<string, Question>
  onContinuer: () => void
  onRefaire: (questions: Question[]) => void
  onAccueil: () => void
}

export default function Resultat({ matiere, serie, questions, ...actions }: Props) {
  const repondues = Object.keys(serie.reponses).map((id) => questions.get(id)!)
  const reussie = (q: Question) => estJuste(q, serie.reponses[q.id])
  const ratees = repondues.filter((q) => !reussie(q))
  const inachevee = serie.position < serie.elements.length
  // Chaque réponse est isolée : deux réponses en arabe restent dans le bon ordre.
  const textes = (q: Question, ids: string[]) =>
    ids.map((id, i) => (
      <Fragment key={id}>
        {i > 0 && ' ; '}
        <bdi>{q.choix.find((c) => c.id === id)!.texte}</bdi>
      </Fragment>
    ))

  const lignes = [
    ...matiere.cours.map((c) => ({
      nom: `Cours ${c.id} : ${c.titre}`,
      liste: repondues.filter((q) => q.cours === c.id),
    })),
    ...TYPES.map((t) => ({ nom: LIBELLES[t], liste: repondues.filter((q) => q.type === t) })),
  ].filter((l) => l.liste.length)

  return (
    <div className="panneau">
      <h2>{inachevee ? 'Ton score jusqu’ici' : 'Ton score'}</h2>
      <p className="score">
        {repondues.length - ratees.length} / {repondues.length}
      </p>
      <div className="bilan">
        {lignes.map(({ nom, liste }) => {
          const n = liste.filter(reussie).length
          return (
            <div key={nom}>
              <div className="ligne">
                <span>{nom}</span>
                <strong>
                  {n} sur {liste.length}
                </strong>
              </div>
              <div className="jauge">
                <i style={{ width: `${(n / liste.length) * 100}%` }} />
              </div>
            </div>
          )
        })}
      </div>
      <div className="actions">
        {inachevee && (
          <button className="principal" onClick={actions.onContinuer}>
            Continuer la série
          </button>
        )}
        {ratees.length > 0 && (
          <button className={inachevee ? '' : 'principal'} onClick={() => actions.onRefaire(ratees)}>
            Refaire mes erreurs ({ratees.length})
          </button>
        )}
        <button onClick={actions.onAccueil}>Nouvelle série</button>
      </div>
      <div className="ratees">
        {ratees.map((q) => (
          <details key={q.id}>
            <summary>{q.question}</summary>
            {q.passage && (
              <p className="passage" lang="ar" dir="rtl">
                {q.passage}
              </p>
            )}
            <p>Ta réponse : {textes(q, serie.reponses[q.id])}</p>
            <p>
              <strong>Bonne réponse : {textes(q, q.bonnes_reponses)}</strong>
            </p>
            <p>{q.explication}</p>
            <p className="note">
              À relire : {texteSources(sourcesDe(matiere, q))}
            </p>
          </details>
        ))}
      </div>
    </div>
  )
}
