/**
 * Modèle contre réalité : compare, pour chaque année publiée après 2025, ce que le modèle (calé sur les données
 * jusqu'en 2025) annonçait au chiffre réel. Le modèle n'est jamais recalé sur ces années : c'est une vérification.
 *
 * Les proclamateurs réels publiés sont des moyennes mensuelles, alors que la série du graphique est le pic annuel :
 * on compare donc des moyennes (moyenne du modèle = 0,983 × pic simulé, la convention interne du modèle).
 * Fourchette du modèle = ± 1 point de croissance annuelle (comme dans le graphique principal). Quand elle est nulle
 * (baptêmes, études : le premier pas de simulation n'en dépend pas), on retient une tolérance de ± CK_TOL.
 * Dépendances : data/series.js, data/actuals.js, model/simulation.js.
 */

const NP = .983;
const CK_TOL = .03;

// Données comparées : série officielle (≤ 2025), clé dans ACT, valeur du modèle (milliers) pour (année, écart de croissance).
const CK = [
  { id: 'avg', ser: AVG, model: (t, d) => NP * M('world', t, d, 'pub') },
  { id: 'bap', ser: BAP, model: (t, d) => M('world', t, d, 'bap') },
  { id: 'stu', ser: STU, model: (t, d) => M('world', t, d, 'stu') },
  { id: 'mem', ser: MEM, model: (t, d) => M('world', t, d, 'mem') }
];

// Valeur réelle (milliers) ou undefined si l'année n'est pas (encore) publiée.
const ckReal = (c, t) => t <= 2025 ? c.ser(t) : (ACT[t] || {})[c.id];

// Comparaison pour une donnée et une année : réel, modèle, fourchette, écart, verdict (in | above | below).
function ckCompare(c, t) {
  const real = ckReal(c, t);
  if (real === undefined)
    return null;
  const mid = c.model(t, 0);
  const a = c.model(t, -.01);
  const b = c.model(t, .01);
  let lo = Math.min(a, b, mid);
  let hi = Math.max(a, b, mid);
  const flat = hi - lo < mid * 1e-4;
  if (flat) {
    lo = mid * (1 - CK_TOL);
    hi = mid * (1 + CK_TOL);
  }
  const gap = real - mid;
  return { c, t, real, mid, lo, hi, flat, gap, pct: gap / mid * 100, v: real < lo ? 'below' : real > hi ? 'above' : 'in', prov: !!(ACT[t] && ACT[t].prov) };
}

// Toutes les comparaisons disponibles pour une année.
const ckYear = t => CK.map(c => ckCompare(c, t)).filter(Boolean);
