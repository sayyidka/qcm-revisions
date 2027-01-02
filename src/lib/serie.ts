import type { Matiere, Question, Reglages, Serie, Source, TypeQuestion } from './types'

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

/** « page 3 », « pages 3 et 4 », « pages 3 à 5 », « pages 3, 7 à 9 et 12 ». */
export function textePages(pages: readonly number[]): string {
  const blocs: number[][] = []
  for (const page of pages) {
    const bloc = blocs.at(-1)
    if (bloc && page === bloc.at(-1)! + 1) bloc.push(page)
    else blocs.push([page])
  }
  const textes = blocs.flatMap((b) => (b.length > 2 ? `${b[0]} à ${b.at(-1)}` : b.map(String)))
  const fin = textes.pop()
  return `page${pages.length > 1 ? 's' : ''} ${textes.length ? `${textes.join(', ')} et ${fin}` : fin}`
}

export function sourcesDe(matiere: Matiere, question: Question): Source[] {
  if (question.sources) return question.sources
  const cours = matiere.cours.find((c) => c.id === question.cours)
  return [{ fichier: cours!.fichier!, pages: question.pages! }]
}

export function texteSources(sources: readonly Source[]): string {
  return sources.map((s) => (s.pages ? `${s.fichier}, ${textePages(s.pages)}` : s.fichier)).join(' ; ')
}
