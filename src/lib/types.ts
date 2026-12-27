export type TypeQuestion = 'unique' | 'multiple' | 'vrai_faux'

export interface Choix {
  id: string
  texte: string
}

export interface Question {
  id: string
  cours: number
  theme: string
  type: TypeQuestion
  question: string
  choix: Choix[]
  bonnes_reponses: string[]
  explication: string
  pages: number[]
}

export interface Cours {
  id: number
  titre: string
  fichier: string
  themes: string[]
  nombre_questions: number
}

/** Contenu d'un fichier de src/matieres. */
export interface FichierMatiere {
  version: number
  matiere: string
  langue: string
  nombre_questions: number
  cours: Cours[]
  questions: Question[]
}

/** Matière chargée. `cle` est le nom du fichier sans extension : la progression est enregistrée sous ce nom. */
export interface Matiere extends FichierMatiere {
  cle: string
}

/** Une question dans une série, avec l'ordre d'affichage de ses choix. */
export interface Element {
  id: string
  ordre: string[]
}

export interface Serie {
  elements: Element[]
  position: number
  reponses: Record<string, string[]>
}

export interface Reglages {
  cours: number[]
  types: TypeQuestion[]
  /** 0 signifie « toutes les questions ». */
  nombre: number
}

export interface Progression {
  reglages: Reglages
  serie: Serie | null
  /** Dernier résultat connu pour chaque question. */
  derniers: Record<string, boolean>
  signalees: string[]
}
