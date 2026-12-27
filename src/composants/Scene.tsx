/** Décor de l'accueil : deux marionnettes de théâtre d'ombres. */
export default function Scene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 860 250"
      role="img"
      aria-label="Deux marionnettes de théâtre d'ombres sur un écran éclairé"
    >
      <defs>
        <radialGradient id="lampe" cx=".5" cy=".85" r=".75">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".55" stopColor="#ffd873" />
          <stop offset="1" stopColor="#ee9a3a" />
        </radialGradient>
      </defs>
      <rect width="860" height="250" fill="url(#lampe)" />
      <g fill="#c9742c" opacity=".45">
        <path d="M330 250v-70h22v-18q28-40 56 0v18h44v-18q28-40 56 0v18h22v70z" />
        <path d="M296 250V110l9-26 9 26v140zM546 250V110l9-26 9 26v140z" />
      </g>
      <g stroke="#4a1020" strokeWidth="4" strokeLinecap="round">
        <path d="M225 158 150 262M640 165l70 97" />
      </g>
      <g fill="#230a12">
        <path d="M196 74q4-34 38-32 32 2 32 32l14 12-13 5q2 22-15 27l6 12q28 8 30 46l-8 40H186l-6-46q2-32 26-42l2-12q-16-14-12-42z" />
        <path d="M270 138q34 6 62-22l8 9q-26 38-66 34z" />
        <path d="M190 212h36l-6 38h-34zM240 212h36l8 38h-34z" />
      </g>
      <path fill="#1b4f9c" d="M194 76q0-40 40-38 34 2 34 36z" />
      <path fill="#b3161f" d="M206 138q30 14 58 0l14 60h-86z" />
      <path fill="#ffd873" d="M190 190h90v10h-90z" />
      <circle cx="251" cy="85" r="7" fill="#fff" />
      <circle cx="253" cy="85" r="4" fill="#230a12" />
      <g fill="#230a12">
        <path d="M664 68q-4-24-32-24-28 0-30 28l-12 14 12 4-4 34 20-12 4 14q-24 10-26 44l4 42h82l2-46q-2-32-24-40l-2-14q10-18 6-44z" />
        <path d="M600 142q-34-4-52-34l-10 7q18 46 60 46z" />
        <path d="M604 210h32l-4 40h-34zM648 210h32l6 40h-34z" />
      </g>
      <path fill="#0b6b4f" d="M600 72 622 14q12-8 24 2l20 54z" />
      <path fill="#1b4f9c" d="M612 140q26 12 48 0l16 62h-74z" />
      <path fill="#ffd873" d="M600 192h80v9h-80z" />
      <circle cx="614" cy="84" r="6" fill="#fff" />
      <circle cx="612" cy="84" r="3.4" fill="#230a12" />
      <path
        fill="#560a20"
        d="M0 0h860v18q-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0-43 26-86 0zM0 0h70q-4 150-46 250H0z"
      />
      <path fill="#560a20" d="M860 0h-70q4 150 46 250h24z" />
    </svg>
  )
}
