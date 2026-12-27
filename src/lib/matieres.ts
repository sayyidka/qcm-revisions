import type { FichierMatiere, Matiere } from './types'

// Tout fichier JSON déposé dans src/matieres devient une matière, sans autre changement.
const fichiers = import.meta.glob<FichierMatiere>('../matieres/*.json', { import: 'default' })

export async function chargerMatieres(): Promise<Matiere[]> {
  const matieres = await Promise.all(
    Object.entries(fichiers).map(async ([chemin, charger]) => ({
      ...(await charger()),
      cle: chemin.split('/').pop()!.replace('.json', ''),
    })),
  )
  return matieres.sort((a, b) => a.matiere.localeCompare(b.matiere, 'fr'))
}
