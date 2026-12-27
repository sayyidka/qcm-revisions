import { describe, expect, it } from 'vitest'
import { chargerMatieres } from './matieres'
import { TYPES } from './serie'

// Contrôle chaque fichier de src/matieres : lance `npm test` après en avoir ajouté ou modifié un.
const matieres = await chargerMatieres()

describe.each(matieres)('$cle.json', ({ cours, questions, nombre_questions }) => {
  it('a des nombres de questions exacts', () => {
    expect(questions).toHaveLength(nombre_questions)
    for (const c of cours)
      expect(questions.filter((q) => q.cours === c.id)).toHaveLength(c.nombre_questions)
  })

  it('indique le PDF source de chaque cours', () => {
    for (const c of cours) expect(c.fichier, `cours ${c.id}`).toMatch(/\S\.pdf$/)
  })

  it('a des identifiants uniques', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length)
  })

  it('a des questions bien formées', () => {
    for (const q of questions) {
      const ids = q.choix.map((c) => c.id)
      expect(TYPES, q.id).toContain(q.type)
      expect(cours.map((c) => c.id), q.id).toContain(q.cours)
      expect(new Set(ids).size, q.id).toBe(ids.length)
      expect(q.bonnes_reponses.every((id) => ids.includes(id)), q.id).toBe(true)
      expect(q.pages.length, q.id).toBeGreaterThan(0)
      if (q.type === 'multiple') expect(q.bonnes_reponses.length, q.id).toBeGreaterThan(1)
      else expect(q.bonnes_reponses, q.id).toHaveLength(1)
      if (q.type === 'vrai_faux') expect(ids, q.id).toHaveLength(2)
    }
  })
})
