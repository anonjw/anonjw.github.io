/**
 * Complément de méthodologie : chiffres réels publiés après 2025 et comparaison avec le modèle (onglet « Modèle vs réel »).
 * S'ajoute à DOCS.fr (chargé après docs.fr.js). À compléter quand le rapport détaillé de l'année de service est publié.
 * Dépendances : i18n/docs.fr.js.
 */

DOCS.fr += `<h3>Chiffres 2026 et comparaison modèle / réalité</h3>
<ul>
<li><b>Ce qui est publié (provisoire).</b> Moyenne mensuelle de proclamateurs 9 153 016 (+1,2 %), baptisés 265 772 (−12,8 %), études bibliques 7 271 589 en moyenne mensuelle (−4,4 %), assistance au Mémorial 20 541 333 (−0,5 %). Source : <a href="https://www.jw.org/en/news/region/global/2026-Governing-Body-Update-7/">Mise à jour du Collège central n° 7</a> (13 novembre 2026, vidéo). Je n’ai pas pu lire la vidéo : les chiffres ont été relevés dans une <a href="https://music.youtube.com/podcast/mzTRfrLcZS8">analyse tierce</a> qui la cite. Les variations annoncées recoupent exactement les totaux officiels de 2025 (9 047 083 ; 304 643 ; 7 603 182 ; 20 635 015). Le rapport détaillé (pic, congrégations, pionniers, participants au Mémorial, pays) n’est pas encore publié : le pic, les congrégations et les heures de 2026 ne sont donc pas affichés. À vérifier et à compléter dans <code>js/data/actuals.js</code> à sa parution (l’an dernier, les chiffres d’ensemble sont sortis en novembre et le détail début 2026).</li>
<li><b>Comparaison (onglet Modèle vs réel).</b> Le modèle est calé sur les données jusqu’en 2025 et n’est jamais recalé : sa valeur 2026 est une vraie prévision. Les proclamateurs publiés étant une moyenne mensuelle, on les compare à 0,983 × le pic simulé (convention du modèle). Fourchette = ± 1 point de croissance annuelle ; sans fourchette (baptêmes, études), tolérance de ± 3 %. L’intensité du scénario n’a aucun effet sur 2026 (la rétroaction commence à la deuxième année simulée).</li>
<li><b>Résultat 2026.</b> Proclamateurs dans la fourchette (écart d’environ −0,7 %) ; baptêmes (≈ −14 %), études (≈ −7 %) et assistance au Mémorial (≈ −2,5 %) sous le modèle. Le modèle conserve les taux de baptême de 2025, année de baptêmes la plus haute depuis 1999 : l’écart sur les baptêmes en découle probablement, mais ce n’est qu’une explication à tester.</li>
<li><b>Graphique principal.</b> Les losanges marquent les valeurs réelles 2026 du monde (baptêmes, études, Mémorial). Les proclamateurs n’y figurent pas : la courbe est le pic annuel, et le pic 2026 n’est pas publié. Un chiffre clé donne la moyenne 2026.</li>
</ul>
`;
