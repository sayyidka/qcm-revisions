import { useCallback, useState } from 'react'
import { TYPES } from './serie'
import type { Matiere, Progression } from './types'

const cleStockage = (matiere: Matiere) => `qcm-revision:${matiere.cle}`

const CLE_DERNIERE_MATIERE = 'qcm-derniere-matiere'

/** Dernière matière choisie, pour la rouvrir à la visite suivante. */
export function lireDerniereMatiere(): string | null {
  try {
    return localStorage.getItem(CLE_DERNIERE_MATIERE)
  } catch {
    return null
  }
}

export function enregistrerDerniereMatiere(cle: string) {
  try {
    localStorage.setItem(CLE_DERNIERE_MATIERE, cle)
  } catch {
    // Stockage indisponible (navigation privée) : le choix vaut pour cette visite.
  }
}

function initiale(matiere: Matiere): Progression {
  return {
    reglages: { cours: matiere.cours.map((c) => c.id), types: TYPES, nombre: 20 },
    serie: null,
    derniers: {},
    signalees: [],
    ecrits: {},
  }
}

/** Relit la progression et retire ce qui vise des questions supprimées du fichier depuis. */
function lire(matiere: Matiere): Progression {
  const base = initiale(matiere)
  try {
    const brut = localStorage.getItem(cleStockage(matiere))
    if (!brut) return base
    const p: Progression = { ...base, ...JSON.parse(brut) }
    const questions = new Map(matiere.questions.map((q) => [q.id, q]))
    const serieValide = p.serie?.elements.every((e) => {
      const ids = questions.get(e.id)?.choix.map((c) => c.id)
      return ids?.length === e.ordre.length && e.ordre.every((id) => ids.includes(id))
    })
    return {
      ...p,
      serie: serieValide ? p.serie : null,
      derniers: Object.fromEntries(Object.entries(p.derniers).filter(([id]) => questions.has(id))),
      signalees: p.signalees.filter((id) => questions.has(id)),
    }
  } catch {
    return base
  }
}

/** Progression d'une matière, enregistrée dans le navigateur à chaque changement. */
export function useProgression(matiere: Matiere) {
  const [progression, setProgression] = useState(() => lire(matiere))

  const modifier = useCallback(
    (changement: Partial<Progression>) => {
      setProgression((avant) => {
        const apres = { ...avant, ...changement }
        try {
          localStorage.setItem(cleStockage(matiere), JSON.stringify(apres))
        } catch {
          // Stockage indisponible (navigation privée) : la progression vaut pour cette visite.
        }
        return apres
      })
    },
    [matiere],
  )

  return [progression, modifier] as const
}
