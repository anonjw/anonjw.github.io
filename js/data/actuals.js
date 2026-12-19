/**
 * Chiffres publiés après 2025, au fil de l'eau. L'historique officiel complet reste dans data/series.js ;
 * ce fichier ne sert qu'à confronter le modèle (calé sur les données jusqu'en 2025) à la réalité.
 *
 * Année de service 2026 = 1er sept. 2025 – 31 août 2026.
 *   avg  proclamateurs, moyenne mensuelle (milliers)   bap  baptisés dans l'année (milliers)
 *   stu  études bibliques, moyenne mensuelle (milliers)  mem  assistance au Mémorial (milliers)
 *   prov true tant que le rapport détaillé (« Grand Totals ») n'est pas publié
 *
 * 2026 : chiffres de la « Mise à jour du Collège central n° 7 » (13 nov. 2026), relevés dans une analyse tierce
 * qui la cite ; pourcentages recalculés cohérents avec les totaux officiels 2025. Pic de proclamateurs, congrégations,
 * pionniers, participants au Mémorial et détail par pays : pas encore publiés (à ajouter ici à la parution).
 * Dépendances : aucune.
 */

const ACT = {
  2026: { avg: 9153.016, bap: 265.772, stu: 7271.589, mem: 20541.333, prov: true }
};

// Années postérieures à 2025 pour lesquelles on dispose de chiffres réels.
const ACT_YEARS = Object.keys(ACT).map(Number).sort((a, b) => a - b);
