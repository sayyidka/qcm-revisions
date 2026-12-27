import type { Matiere, Question, Reglages, Serie, TypeQuestion } from './types'

export const LIBELLES: Record<TypeQuestion, string> = {
  unique: 'Une seule réponse',
  multiple: 'Plusieurs réponses',
  vrai_faux: 'Vrai ou faux',
}

export const TYPES = Object.keys(LIBELLES) as TypeQuestion[]

export function melanger<T>(liste: readonly T[]): T[] {
  const copie = [...liste]
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copie[i], copie[j]] = [copie[j], copie[i]]
  }
  return copie
}

/** Une réponse est juste si elle contient toutes les bonnes réponses et aucune autre. */
export function estJuste(question: Question, reponse: readonly string[]): boolean {
  return (
    reponse.length === question.bonnes_reponses.length &&
    reponse.every((id) => question.bonnes_reponses.includes(id))
  )
}

export function filtrer(matiere: Matiere, reglages: Reglages): Question[] {
  return matiere.questions.filter(
    (q) => reglages.cours.includes(q.cours) && reglages.types.includes(q.type),
  )
}

export function creerSerie(questions: readonly Question[], nombre = 0): Serie {
  const choisies = melanger(questions)
  return {
    elements: (nombre ? choisies.slice(0, nombre) : choisies).map((q) => {
      const ids = q.choix.map((c) => c.id)
      return { id: q.id, ordre: q.type === 'vrai_faux' ? ids : melanger(ids) }
    }),
    position: 0,
    reponses: {},
  }
}

export function textePages(pages: readonly number[]): string {
  if (pages.length === 1) return `page ${pages[0]}`
  if (pages.length === 2) return `pages ${pages[0]} et ${pages[1]}`
  return `pages ${pages[0]} à ${pages[pages.length - 1]}`
}
