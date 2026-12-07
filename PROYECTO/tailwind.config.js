/** Tailwind CSS 3.4 para GAME LIVE CENTER
 *  - prefix "tw-": todas las clases de Tailwind empiezan con tw- para no chocar
 *    con Bootstrap / Materialize ni con el CSS propio (.card, .modal, .container...).
 *  - preflight desactivado: no se reinicia el CSS global que ya trae style.css.
 *  - los colores salen de la misma paleta que less/variables-core.less */
module.exports = {
  prefix: 'tw-',
  content: ['./index.html', './paginas/**/*.html', './js/**/*.js'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        glc: {
          neon: '#00ff88',
          neon2: '#00cc6a',
          bg: '#0b0f0c',
          bg2: '#132018',
          panel: '#111111',
          panel2: '#151515',
          panel3: '#181818',
          border: '#222222',
          text: '#cccccc',
          gray: '#aaaaaa',
        },
      },
    },
  },
  plugins: [],
};
