import { useEffect, useState } from 'react'
import Espace from './composants/Espace'
import { chargerMatieres } from './lib/matieres'
import type { Matiere } from './lib/types'

export default function App() {
  const [matieres, setMatieres] = useState<Matiere[] | null>(null)
  const [erreur, setErreur] = useState(false)
  const [cle, setCle] = useState<string | null>(null)

  useEffect(() => {
    chargerMatieres().then(setMatieres, () => setErreur(true))
  }, [])

  if (!matieres?.length) {
    return (
      <main>
        <h1>QCM de révision</h1>
        <p className="sous-titre">
          {erreur
            ? 'Les questions n’ont pas pu être chargées. Recharge la page pour réessayer.'
            : matieres
              ? 'Aucune matière : ajoute un fichier JSON dans src/matieres.'
              : 'Chargement des questions…'}
        </p>
      </main>
    )
  }

  const matiere = matieres.find((m) => m.cle === cle) ?? matieres[0]
  return (
    <main>
      <Espace key={matiere.cle} matiere={matiere} matieres={matieres} onMatiere={setCle} />
    </main>
  )
}
