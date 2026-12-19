/**
 * Methodology addendum: real figures published after 2025 and comparison with the model (“Model vs reality” tab).
 * S'ajoute à DOCS.en (chargé après docs.en.js). À compléter quand le rapport détaillé de l'année de service est publié.
 * Dépendances : i18n/docs.en.js.
 */

DOCS.en += `<h3>2026 figures and model-versus-reality check</h3>
<ul>
<li><b>What is published (provisional).</b> Average monthly publishers 9,153,016 (+1.2%), baptized 265,772 (−12.8%), Bible studies 7,271,589 monthly average (−4.4%), Memorial attendance 20,541,333 (−0.5%). Source: <a href="https://www.jw.org/en/news/region/global/2026-Governing-Body-Update-7/">Governing Body Update no. 7</a> (13 November 2026, video). The video could not be read: the figures were taken from a <a href="https://music.youtube.com/podcast/mzTRfrLcZS8">third-party analysis</a> that cites it. The announced changes match the official 2025 totals exactly (9,047,083; 304,643; 7,603,182; 20,635,015). The detailed report (peak, congregations, pioneers, Memorial partakers, countries) is not published yet, so the 2026 peak, congregations and hours are not shown. To be checked and completed in <code>js/data/actuals.js</code> when it appears (last year the headline figures came out in November and the detail in early 2026).</li>
<li><b>Comparison (Model vs reality tab).</b> The model is calibrated on data up to 2025 and never recalibrated, so its 2026 value is a genuine forecast. Published publishers are a monthly average, so they are compared with 0.983 × the simulated peak (the model’s convention). Range = ± 1 point of annual growth; with no range (baptisms, studies) a ± 3% tolerance applies. The scenario intensity has no effect on 2026 (feedback starts in the second simulated year).</li>
<li><b>2026 result.</b> Publishers within the range (gap about −0.7%); baptisms (≈ −14%), studies (≈ −7%) and Memorial attendance (≈ −2.5%) below the model. The model keeps the 2025 baptism rates, a year with the most baptisms since 1999: the baptism gap probably follows from that, but this is only an explanation to test.</li>
<li><b>Main chart.</b> Diamonds mark the real 2026 world values (baptisms, studies, Memorial). Publishers are not shown there: the curve is the annual peak and the 2026 peak is not published. A key figure gives the 2026 average.</li>
</ul>
`;
