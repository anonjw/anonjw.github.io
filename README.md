![Visitors](https://visitor-badge.laobi.icu/badge?page_id=anonjw.anonjw.github.io&visitor-badge&logo=github)

# Témoins de Jéhovah : proclamateurs, baptêmes et flux, 1914-2050 / Jehovah's Witnesses: publishers, baptisms and flows, 1914-2050

---

## 📑 Sommaire / Table of Contents / Índice
* [🇫🇷 Section Français](#fr)
* [🇬🇧 English Section](#en)
* [🇪🇸 Sección Español](#es)

---

<a id="simplex"></a>
## 🔒 High-Anonymity Support Group (SimpleX Chat)

If you value data privacy and security as much as this project does, you are welcome to join our private support group. 

This group was specifically created for **PIMOs (Physically In, Mentally Out)** and anyone who needs a safe space to connect without leaving a digital footprint. We host this group on **SimpleX Chat** because it is currently the most secure platform available:
* **Zero Identifiers:** No phone number, no email, and no user ID required to register.
* **Maximum Privacy:** It prevents metadata tracking and ensures total anonymity.

To connect with us safely, scan the QR code below or click the invitation link:

[<img src="assets/simplex-qrcode.png" alt="SimpleX QR Code" width="200"/>](https://smp10.simplex.im/g#3Hh8sMnwpASA5TP4J5EeGwwPMIkf2CLghcLsbnc5SVY)

👉 **[Link: Click here to join the group](https://smp10.simplex.im/g#3Hh8sMnwpASA5TP4J5EeGwwPMIkf2CLghcLsbnc5SVY)**

---

# ⚠️ AI GENERATED CONTENT

---

<a id="fr"></a>
## 🇫🇷 Section Français

👉 *[Aller aux informations et liens du groupe de soutien sécurisé (SimpleX Chat)](#simplex)*

**Instructions :** ouvrez `index.html` dans un navigateur (double-clic). Connexion internet non requise à l'ouverture (`js/vendor/chart.umd.js` 4.4.1 est hébergé localement). Boutons drapeaux en haut : français / anglais / espagnol.

### Historique des versions

**Nouveautés de la version 11 :**
- **Données 2026 (provisoires) :** proclamateurs (moyenne mensuelle 9 153 016, +1,2 %), baptêmes (265 772, −12,8 %), études bibliques (7 271 589, −4,4 %) et assistance au Mémorial (20 541 333, −0,5 %), d'après la Mise à jour du Collège central n° 7 (13 nov. 2026). Le rapport détaillé (pic, congrégations, pionniers, pays) n'est pas encore publié : à compléter dans `js/data/actuals.js`. Nouveaux fichiers : `js/data/actuals.js`.
- **Nouvel onglet « Modèle vs réel » :** ce que le modèle annonçait pour 2026 (calé sur 2025, jamais recalé) face au chiffre réel : courbe avec fourchette et point réel, graphique des écarts, tableau (réel, modèle, fourchette, écart, verdict). Nouveaux fichiers : `js/model/check.js`, `js/ui/section-check.js`, `js/i18n/docs.check.<langue>.js`.
- **Graphique principal :** losanges pour les valeurs réelles 2026 (baptêmes, études, Mémorial, monde) ; 5 chiffres clés (2025, 2026 provisoire, projection 2050) ; événement 2026 ajouté.
- **Export :** nouveau jeu `model_vs_reality` et statut `provisional`.
- **Divers :** rapport r/exjw / proclamateurs calculé avec la moyenne 2026 ; navigation clavier entre onglets (flèches, début, fin) ; description de la page, icône et message sans JavaScript.

**Nouveautés de la version 10 :**
- **Menu « Exporter » :** un ruban déroulant regroupe l'image du graphique (PNG), la **vue en cours** (CSV ou JSON : régions, données et projections affichées, lissage inclus si activé) et **toutes les données** (CSV ou JSON).
- **Nouvel onglet « Export » :** à côté de Sources, il télécharge la totalité des données présentées (évolution, congrégations, r/exjw, dons ≈ 15 500 lignes), avec le contenu du fichier, les colonnes et les statuts (`official`, `derived`, `estimate`, `observed`, `interpolated`, `projection`).
- **Correction :** le chiffre clé « Proclamateurs en 2025 » est maintenant le pic annuel (9,21 M, +1,8 %), comme la courbe du graphique, et non la moyenne mensuelle. Nouveau fichier : `js/ui/export.js`.

**Nouveautés de la version 9 :**
- **Premier regard allégé :** la page s'ouvre sur Monde + Proclamateurs, avec trois chiffres clés (effectifs 2025, baptêmes 2025, projection 2050), des **vues rapides** (croissance mondiale, baptêmes et départs, heures de prédication, Mémorial, comparaison des continents) et le choix du scénario du modèle en trois boutons (sans pression, centrale, très forte).
- **Onglets :** Évolution, Congrégations, r/exjw, Dons, Sources. Les 26 boutons de sélection sont rangés par thème dans « Personnaliser le graphique » ; le curseur et le détail du modèle sont dans « Hypothèses du modèle » (panneaux repliés).
- **Lisibilité :** légende trait plein / pointillé, avis proposant l'échelle logarithmique quand les ordres de grandeur diffèrent trop, 6 repères d'événements sur le graphique (les 10 autres sont repliés), étiquettes de fin de courbe qui ne se chevauchent plus, 14 couleurs distinctes pour les régions.
- **Partage :** l'adresse de la page mémorise la vue (onglet, régions, données, échelle, scénario, année des dons) ; boutons « Copier le lien de cette vue » et « Télécharger le graphique (PNG) ». Les anciens liens `#methode` ouvrent l'onglet Sources.
- **Mobile :** en-tête et onglets adaptés, cibles tactiles plus grandes, graphique plus haut. Nouveau fichier : `js/ui/tabs.js`.

**Nouveautés de la version 8 :**
- **Restructuration du code :** `index.html` ne contient plus que le balisage (≈ 5 Ko au lieu de 139 Ko). Le CSS, les données, le modèle, les textes (français, anglais, espagnol), la méthodologie et l'interface sont répartis dans des fichiers séparés (voir l'arborescence ci-dessous). Aucun changement de comportement : l'affichage a été vérifié identique à la version 7 (3 langues, modes clair et sombre, mobile, tous les contrôles).
- **Technique :** scripts classiques chargés dans l'ordre (pas de modules ES, pour que le double-clic hors ligne continue de fonctionner). Pour ajouter une langue : créer `js/i18n/<langue>.js` et `docs.<langue>.js`, les déclarer dans `index.html`, et ajouter un drapeau. Pour ajouter une donnée annuelle : `js/data/series.js`.
- **Déplacements :** `chart.umd.js` → `js/vendor/`, `simplex-qrcode.png` → `assets/`.
- **Contenu retiré :** l'événement 2015 (commission royale australienne) et la mention des plaintes dans la note sous le graphique.

**Structure du projet :**

```
index.html              page (balisage uniquement) / markup only / solo el marcado
css/                    base.css (thème, typographie) · components.css (composants)
assets/                 simplex-qrcode.png
js/
  vendor/chart.umd.js   Chart.js 4.4.1 (local)
  lib/                  utils.js (interpolation, accès aux séries, $)
  data/                 series.js (séries officielles) · actuals.js (chiffres réels après 2025) · regions.js · events.js · reddit.js · catalog.js
  model/                params.js · hours.js · history.js · simulation.js · donations.js · check.js (modèle vs réel)
  i18n/                 core.js · fr.js · en.js · es.js · docs.fr.js · docs.en.js · docs.es.js · docs.check.*.js
  ui/                   theme.js · format.js · widgets.js · main-chart.js · section-*.js · export.js · tabs.js (onglets, URL)
  app.js                point d'entrée / entry point / punto de entrada
```

**Nouveautés de la version 7 :**
- **Graphique principal :** deux nouvelles données sélectionnables, « Heures de prédication » (total annuel : officiel 1962-2023, estimé ensuite car les proclamateurs ne déclarent plus leurs heures) et « Heures par baptême ». Projection 2026-2050 par modèle, jamais lissées.
- **Nouvel événement 2023 :** fin de la déclaration des heures par les proclamateurs.
- **Technique :** le fichier `chart.umd.js` est désormais hébergé localement.

**Nouveautés de la version 6 :**
- **Traduction complète en espagnol** (interface, graphiques, tableaux, événements, sources et méthodologie) ; nouveau drapeau en haut à droite.
- **Correction :** le lien « Sources and methodology » de la version anglaise pointe désormais vers la section anglaise.

**Nouveautés de la version 5 :**
- **Graphique principal :** nouvelle donnée sélectionnable « Assistance au Mémorial » (personnes présentes, monde officiel 1962-2025 ; répartition régionale avant 2025 et projection 2026-2050 par modèle ; jamais lissée).
- **Congrégations :** série officielle complète 1962-2025 (plus aucune estimation).

**Nouveautés de la version 4 (trois sections sous le graphique principal) :**
- **Nombre total de congrégations dans le monde, 1962-2025** : avec variation annuelle en % et proclamateurs par congrégation (valeurs officielles).
- **Croissance du subreddit r/exjw** : jalons publics datés, valeurs de fin d'année interpolées, variation annuelle en %.
- **Camembert de la part de chaque région dans les dons en dollars** : estimation calée sur les comptes publics du Canada, recoupée avec le Royaume-Uni et l'Australie, pour 2025, 2035 ou 2050 selon le curseur d'intensité.
- *Sources, méthode et limites : section « Sources et méthodologie » en bas de page.*

**Nouveautés de la version 3 :**
- **Décès, exclusions, abandons volontaires et perte nette :** séries annuelles officielles 1962-2025, parties estimées signalées.
- **Affichage des sorties :** correction (plus de plancher à zéro, lissage optionnel sur 3 ans).
- **Interface :** page bilingue.

---

<a id="en"></a>
## 🇬🇧 English Section

👉 *[Go to the secure support group links and info (SimpleX Chat)](#simplex)*

**Instructions:** open `index.html` in a browser (double-click). Internet connection not required on opening (`js/vendor/chart.umd.js` 4.4.1 is hosted locally). Flag buttons at the top: French / English / Spanish.

### Version History

**New in version 11:**
- **2026 data (provisional):** average monthly publishers 9,153,016 (+1.2%), baptisms 265,772 (−12.8%), Bible studies 7,271,589 (−4.4%) and Memorial attendance 20,541,333 (−0.5%), from Governing Body Update no. 7 (13 Nov 2026). The detailed report (peak, congregations, pioneers, countries) is not out yet: complete it in `js/data/actuals.js`. New file: `js/data/actuals.js`.
- **New “Model vs reality” tab:** what the model forecast for 2026 (calibrated on 2025, never recalibrated) against the real figure: curve with range and real point, gap chart, table (actual, model, range, gap, verdict). New files: `js/model/check.js`, `js/ui/section-check.js`, `js/i18n/docs.check.<language>.js`.
- **Main chart:** diamonds for the real 2026 values (baptisms, studies, Memorial, world); 5 key figures (2025, provisional 2026, 2050 projection); 2026 event added.
- **Export:** new `model_vs_reality` dataset and `provisional` status.
- **Other:** r/exjw-to-publishers ratio now uses the 2026 average; keyboard navigation between tabs (arrows, Home, End); page description, icon and no-JavaScript message.

**New in version 10:**
- **“Export” menu:** a dropdown ribbon groups the chart image (PNG), the **current view** (CSV or JSON: regions, data and projections shown, smoothing included if enabled) and **all data** (CSV or JSON).
- **New “Export” tab:** next to Sources, it downloads all the data shown (trends, congregations, r/exjw, donations, ≈ 15,500 rows), with the file contents, columns and statuses (`official`, `derived`, `estimate`, `observed`, `interpolated`, `projection`).
- **Fix:** the “Publishers in 2025” key figure is now the yearly peak (9.21M, +1.8%), like the chart curve, not the monthly average. New file: `js/ui/export.js`.

**New in version 9:**
- **Lighter first look:** the page opens on World + Publishers, with three key figures (2025 headcount, 2025 baptisms, 2050 projection), **quick views** (worldwide growth, baptisms and exits, preaching hours, Memorial, continent comparison) and the model scenario as three buttons (no pressure, central, very strong).
- **Tabs:** Trends, Congregations, r/exjw, Donations, Sources. The 26 selection buttons are grouped by theme under “Customise the chart”; the slider and model details sit in “Model assumptions” (collapsed panels).
- **Readability:** solid/dashed legend, a notice offering the logarithmic scale when magnitudes differ too much, 6 event markers on the chart (the other 10 are collapsed), end-of-line labels that no longer overlap, 14 distinct region colours.
- **Sharing:** the page address remembers the view (tab, regions, data, scale, scenario, donation year); “Copy link to this view” and “Download the chart (PNG)” buttons. Old `#methode` links open the Sources tab.
- **Mobile:** adapted header and tabs, larger touch targets, taller chart. New file: `js/ui/tabs.js`.

**New in version 8:**
- **Code restructuring:** `index.html` now contains only the markup (≈ 5 KB instead of 139 KB). CSS, data, model, texts (French, English, Spanish), methodology and interface code live in separate files (see the tree below). No change in behaviour: the display was checked to be identical to version 7 (3 languages, light and dark modes, mobile, all controls).
- **Technical:** classic scripts loaded in order (no ES modules, so that offline double-click opening keeps working). To add a language: create `js/i18n/<language>.js` and `docs.<language>.js`, list them in `index.html`, and add a flag. To add an annual data series: `js/data/series.js`.
- **Moves:** `chart.umd.js` → `js/vendor/`, `simplex-qrcode.png` → `assets/`.
- **Content removed:** the 2015 event (Australian Royal Commission) and the mention of complaints in the note under the chart.

**Project structure:**

```
index.html              page (balisage uniquement) / markup only / solo el marcado
css/                    base.css (thème, typographie) · components.css (composants)
assets/                 simplex-qrcode.png
js/
  vendor/chart.umd.js   Chart.js 4.4.1 (local)
  lib/                  utils.js (interpolation, accès aux séries, $)
  data/                 series.js (séries officielles) · actuals.js (chiffres réels après 2025) · regions.js · events.js · reddit.js · catalog.js
  model/                params.js · hours.js · history.js · simulation.js · donations.js · check.js (modèle vs réel)
  i18n/                 core.js · fr.js · en.js · es.js · docs.fr.js · docs.en.js · docs.es.js · docs.check.*.js
  ui/                   theme.js · format.js · widgets.js · main-chart.js · section-*.js · export.js · tabs.js (onglets, URL)
  app.js                point d'entrée / entry point / punto de entrada
```

**New in version 7:**
- **Main chart:** two new selectable data types, "Preaching hours" (annual total: official 1962-2023, estimated afterwards because publishers no longer report hours) and "Hours per baptism". 2026-2050 projection by model, never smoothed.
- **New 2023 event:** publishers stop reporting hours.
- **Technical:** the `chart.umd.js` file is now hosted locally.

**New in version 6:**
- **Full Spanish translation** (interface, charts, tables, events, sources and methodology); new flag button at the top right.
- **Fix:** the "Sources and methodology" link in the English version now points to the English section.

**New in version 5:**
- **Main chart:** new selectable data type "Memorial attendance" (people present, official world series 1962-2025; regional split before 2025 and 2026-2050 projection by model; never smoothed).
- **Congregations:** complete official series 1962-2025 (no more estimates).

**New in version 4 (three sections under the main chart):**
- **Total number of congregations worldwide, 1962-2025** : with annual % change and publishers per congregation (official values).
- **Growth of the r/exjw subreddit** : dated public milestones, interpolated year-end values, annual % change.
- **Pie chart of each region's share of donations in dollars** : estimate set on Canada's public accounts, cross-checked with the UK and Australia, for 2025, 2035 or 2050 following the intensity slider.
- *Sources, method and limits: "Sources and methodology" section at the bottom of the page.*

**New in version 3:**
- **Deaths, disfellowshippings, voluntary dissociations and net loss:** official annual series 1962-2025, estimated parts indicated.
- **Display of exits:** correction (no more floor at zero, optional 3-year smoothing).
- **Interface:** bilingual page.

---

<a id="es"></a>
## 🇪🇸 Sección Español

👉 *[Ir a la información y enlaces del grupo de apoyo seguro (SimpleX Chat)](#simplex)*

**Instrucciones:** abra `index.html` en un navegador (doble clic). No se requiere conexión a internet para abrirlo (`js/vendor/chart.umd.js` 4.4.1 está alojado localmente). Botones de banderas en la parte superior: francés / inglés / español.

### Historial de versiones

**Novedades de la versión 11:**
- **Datos de 2026 (provisionales):** promedio mensual de publicadores 9 153 016 (+1,2 %), bautismos 265 772 (−12,8 %), estudios bíblicos 7 271 589 (−4,4 %) y asistencia a la Conmemoración 20 541 333 (−0,5 %), según la Actualización n.º 7 del Cuerpo Gobernante (13 nov. 2026). El informe detallado (pico, congregaciones, precursores, países) aún no ha salido: completarlo en `js/data/actuals.js`. Archivo nuevo: `js/data/actuals.js`.
- **Nueva pestaña «Modelo vs realidad»:** lo que el modelo preveía para 2026 (calibrado con 2025, nunca recalibrado) frente a la cifra real: curva con rango y punto real, gráfico de diferencias, tabla (real, modelo, rango, diferencia, veredicto). Archivos nuevos: `js/model/check.js`, `js/ui/section-check.js`, `js/i18n/docs.check.<idioma>.js`.
- **Gráfico principal:** rombos para los valores reales de 2026 (bautismos, estudios, Conmemoración, mundo); 5 cifras clave (2025, 2026 provisional, proyección 2050); evento de 2026 añadido.
- **Exportación:** nuevo conjunto `model_vs_reality` y estado `provisional`.
- **Otros:** la relación r/exjw / publicadores usa el promedio de 2026; navegación con teclado entre pestañas (flechas, Inicio, Fin); descripción de la página, icono y aviso sin JavaScript.

**Novedades de la versión 10:**
- **Menú «Exportar»:** una cinta desplegable agrupa la imagen del gráfico (PNG), la **vista actual** (CSV o JSON: regiones, datos y proyecciones mostrados, con suavizado si está activado) y **todos los datos** (CSV o JSON).
- **Nueva pestaña «Exportar»:** junto a Fuentes, descarga todos los datos presentados (evolución, congregaciones, r/exjw, donativos, ≈ 15 500 filas), con el contenido del archivo, las columnas y los estados (`official`, `derived`, `estimate`, `observed`, `interpolated`, `projection`).
- **Corrección:** la cifra clave «Publicadores en 2025» es ahora el pico anual (9,21 M, +1,8 %), como la curva del gráfico, y no la media mensual. Archivo nuevo: `js/ui/export.js`.

**Novedades de la versión 9:**
- **Primera impresión más ligera:** la página se abre con Mundo + Publicadores, con tres cifras clave (efectivos 2025, bautismos 2025, proyección 2050), **vistas rápidas** (crecimiento mundial, bautismos y salidas, horas de predicación, Conmemoración, comparación de continentes) y el escenario del modelo en tres botones (sin presión, central, muy fuerte).
- **Pestañas:** Evolución, Congregaciones, r/exjw, Donativos, Fuentes. Los 26 botones de selección se agrupan por tema en «Personalizar el gráfico»; el control deslizante y el detalle del modelo están en «Hipótesis del modelo» (paneles plegados).
- **Legibilidad:** leyenda línea continua / discontinua, aviso que propone la escala logarítmica cuando las magnitudes difieren demasiado, 6 marcas de acontecimientos en el gráfico (los otros 10 están plegados), etiquetas de fin de curva que ya no se solapan, 14 colores distintos para las regiones.
- **Compartir:** la dirección de la página recuerda la vista (pestaña, regiones, datos, escala, escenario, año de los donativos); botones «Copiar el enlace de esta vista» y «Descargar el gráfico (PNG)». Los antiguos enlaces `#methode` abren la pestaña Fuentes.
- **Móvil:** cabecera y pestañas adaptadas, zonas táctiles más grandes, gráfico más alto. Archivo nuevo: `js/ui/tabs.js`.

**Novedades de la versión 8:**
- **Reestructuración del código:** `index.html` ahora solo contiene el marcado (≈ 5 KB en lugar de 139 KB). El CSS, los datos, el modelo, los textos (francés, inglés, español), la metodología y la interfaz están repartidos en archivos separados (véase el árbol más abajo). Ningún cambio de comportamiento: se comprobó que la visualización es idéntica a la de la versión 7 (3 idiomas, modos claro y oscuro, móvil, todos los controles).
- **Técnico:** scripts clásicos cargados en orden (sin módulos ES, para que siga funcionando la apertura sin conexión con doble clic). Para añadir un idioma: crear `js/i18n/<idioma>.js` y `docs.<idioma>.js`, declararlos en `index.html` y añadir una bandera. Para añadir una serie anual: `js/data/series.js`.
- **Cambios de ubicación:** `chart.umd.js` → `js/vendor/`, `simplex-qrcode.png` → `assets/`.
- **Contenido retirado:** el evento de 2015 (comisión real australiana) y la mención de las denuncias en la nota bajo el gráfico.

**Estructura del proyecto:**

```
index.html              page (balisage uniquement) / markup only / solo el marcado
css/                    base.css (thème, typographie) · components.css (composants)
assets/                 simplex-qrcode.png
js/
  vendor/chart.umd.js   Chart.js 4.4.1 (local)
  lib/                  utils.js (interpolation, accès aux séries, $)
  data/                 series.js (séries officielles) · actuals.js (chiffres réels après 2025) · regions.js · events.js · reddit.js · catalog.js
  model/                params.js · hours.js · history.js · simulation.js · donations.js · check.js (modèle vs réel)
  i18n/                 core.js · fr.js · en.js · es.js · docs.fr.js · docs.en.js · docs.es.js · docs.check.*.js
  ui/                   theme.js · format.js · widgets.js · main-chart.js · section-*.js · export.js · tabs.js (onglets, URL)
  app.js                point d'entrée / entry point / punto de entrada
```

**Novedades de la versión 7:**
- **Gráfico principal:** dos nuevos datos seleccionables, «Horas de predicación» (total anual: oficial 1962-2023, estimado después porque los publicadores ya no informan sus horas) y «Horas por bautismo». Proyección 2026-2050 por modelo, nunca suavizada.
- **Nuevo evento 2023:** fin del informe de horas por los publicadores.
- **Técnico:** el archivo `chart.umd.js` ahora está alojado localmente.

**Novedades de la versión 6:**
- **Traducción completa al español** (interfaz, gráficos, tablas, eventos, fuentes y metodología); nuevo botón de bandera arriba a la derecha.
- **Corrección:** el enlace «Sources and methodology» de la versión en inglés ahora apunta a la sección en inglés.

**Novedades de la versión 5:**
- **Gráfico principal:** nuevo dato seleccionable «Asistencia a la Conmemoración» (personas presentes, serie mundial oficial 1962-2025; desglose regional antes de 2025 y proyección 2026-2050 por modelo; nunca suavizada).
- **Congregaciones:** serie oficial completa 1962-2025 (sin más estimaciones).

**Novedades de la versión 4 (tres secciones bajo el gráfico principal):**
- **Número total de congregaciones en el mundo, 1962-2025**: con variación anual en % y publicadores por congregación (valores oficiales).
- **Crecimiento del subreddit r/exjw**: hitos públicos fechados, valores de fin de año interpolados, variación anual en %.
- **Gráfico circular de la cuota de donaciones en dólares de cada región**: estimación basada en las cuentas públicas de Canadá, contrastada con el Reino Unido y Australia, para 2025, 2035 o 2050 según el control deslizante de intensidad.
- *Fuentes, método y límites: sección «Fuentes y metodología» al pie de la página.*

**Novedades de la versión 3:**
- **Defunciones, expulsiones, desasociaciones voluntarias y pérdida neta:** series anuales oficiales 1962-2025, partes estimadas indicadas.
- **Visualización de salidas:** corrección (sin límite inferior en cero, suavizado opcional de 3 años).
- **Interfaz:** página bilingüe.

---

## Disclaimer & Legal Notice

1. **Independence:** This project is a purely academic and independent statistical study. It is not affiliated with, authorized, maintained, sponsored, or endorsed by the Watch Tower Bible and Tract Society or any legal entity associated with Jehovah's Witnesses.
2. **Data Accuracy:** Historical data is gathered from publicly available official reports. Future projections (up to 2050) and financial estimates are theoretical mathematical models provided for informational purposes only. They must not be interpreted as definitive facts or official statements.
3. **Data Distinction:** The project explicitly identifies and distinguishes official organization data from the author's estimates, interpolations, or financial deductions through clear labels and visual annotations. 
4. **Limitation of Liability:** The author disclaims any responsibility or liability for the interpretation, use, or consequences of using the data, charts, and models presented on this website.
