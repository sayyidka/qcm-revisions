import { useMemo, useState } from 'react'
import { useProgression } from '../lib/progression'
import { creerSerie, estJuste, sourcesDe } from '../lib/serie'
import type { Matiere, Question } from '../lib/types'
import Accueil from './Accueil'
import Ecrits from './Ecrits'
import Quiz from './Quiz'
import Resultat from './Resultat'

interface Props {
  matiere: Matiere
  matieres: Matiere[]
  onMatiere: (cle: string) => void
}

type Vue = 'accueil' | 'quiz' | 'resultat' | 'ecrits'

/** Une matière : réglages, série en cours et résultat. */
export default function Espace({ matiere, matieres, onMatiere }: Props) {
  const [progression, modifier] = useProgression(matiere)
  const [vue, setVue] = useState<Vue>('accueil')
  const questions = useMemo(() => new Map(matiere.questions.map((q) => [q.id, q])), [matiere])
  const { serie, derniers, signalees } = progression

  const aller = (v: Vue) => {
    setVue(v)
    window.scrollTo(0, 0)
  }
  const commencer = (liste: Question[], nombre = 0) => {
    modifier({ serie: creerSerie(liste, nombre) })
    aller('quiz')
  }

  if (vue === 'quiz' && serie && serie.position < serie.elements.length) {
    const element = serie.elements[serie.position]
    const question = questions.get(element.id)!
    return (
      <Quiz
        key={element.id}
        question={question}
        sources={sourcesDe(matiere, question)}
        ordre={element.ordre}
        reponse={serie.reponses[element.id]}
        position={serie.position}
        total={serie.elements.length}
        justes={Object.entries(serie.reponses).filter(([id, r]) => estJuste(questions.get(id)!, r)).length}
        signalee={signalees.includes(element.id)}
        onValider={(reponse) =>
          modifier({
            serie: { ...serie, reponses: { ...serie.reponses, [element.id]: reponse } },
            derniers: { ...derniers, [element.id]: estJuste(question, reponse) },
          })
        }
        onSuivante={() => {
          const position = serie.position + 1
          modifier({ serie: { ...serie, position } })
          aller(position < serie.elements.length ? 'quiz' : 'resultat')
        }}
        onSignaler={() =>
          modifier({
            signalees: signalees.includes(element.id)
              ? signalees.filter((id) => id !== element.id)
              : [...signalees, element.id],
          })
        }
        onQuitter={() => aller(Object.keys(serie.reponses).length ? 'resultat' : 'accueil')}
      />
    )
  }

  if (vue === 'resultat' && serie) {
    return (
      <Resultat
        matiere={matiere}
        serie={serie}
        questions={questions}
        onContinuer={() => aller('quiz')}
        onRefaire={commencer}
        onAccueil={() => aller('accueil')}
      />
    )
  }

  if (vue === 'ecrits' && matiere.sujets) {
    return (
      <Ecrits
        sujets={matiere.sujets}
        ecrits={progression.ecrits}
        onModifier={(id, ecrit) => modifier({ ecrits: { ...progression.ecrits, [id]: ecrit } })}
        onAccueil={() => aller('accueil')}
      />
    )
  }

  return (
    <Accueil
      matiere={matiere}
      matieres={matieres}
      onMatiere={onMatiere}
      progression={progression}
      modifier={modifier}
      onCommencer={commencer}
      onReprendre={() => aller('quiz')}
      onEcrits={() => aller('ecrits')}
    />
  )
}
