/** Décor de l'accueil : une frise d'étoiles à huit branches, commun à toutes les matières. */
const PAS = 86
const COULEURS = ['#f2b632', '#ffffff', '#e8623f']

/** Sommets d'une étoile à huit branches centrée sur l'origine. */
function etoile(rayon: number): string {
  const creux = (rayon * Math.cos(Math.PI / 4)) / Math.cos(Math.PI / 8)
  return Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? rayon : creux
    const angle = (Math.PI * i) / 8
    return `${(r * Math.cos(angle)).toFixed(1)},${(r * Math.sin(angle)).toFixed(1)}`
  }).join(' ')
}

const GRANDE = etoile(PAS / 2)
const MOYENNE = etoile((PAS / 2) * 0.62)
const PETITE = etoile((PAS / 2) * 0.3)

// Une seule rangée d'étoiles, plus une colonne et une ligne pour compléter les losanges des bords.
const ETOILES = Array.from({ length: 2 * 11 }, (_, n) => {
  const ligne = Math.floor(n / 11)
  const colonne = n % 11
  return {
    x: colonne * PAS + PAS / 2,
    y: ligne * PAS + PAS / 2,
    couleur: COULEURS[(colonne + 2 * ligne) % 3],
  }
})

export default function Scene() {
  return (
    <svg className="scene" viewBox={`0 0 860 ${PAS}`} aria-hidden="true">
      <rect width="860" height={PAS} fill="#0c3629" />
      {ETOILES.map(({ x, y, couleur }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <polygon points={GRANDE} fill={couleur} />
          <polygon points={MOYENNE} fill="#14513f" />
          <polygon points={PETITE} fill={couleur} />
          {/* Losange entre quatre étoiles, en haut à gauche de celle-ci. */}
          <path d={`M${-PAS / 2} ${-PAS / 2 - 14}l14 14-14 14-14-14z`} fill="#8fd0b4" />
        </g>
      ))}
    </svg>
  )
}
