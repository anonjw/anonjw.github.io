/**
 * Complemento de metodología: cifras reales publicadas después de 2025 y comparación con el modelo (pestaña «Modelo vs realidad»).
 * S'ajoute à DOCS.es (chargé après docs.es.js). À compléter quand le rapport détaillé de l'année de service est publié.
 * Dépendances : i18n/docs.es.js.
 */

DOCS.es += `<h3>Cifras de 2026 y comparación modelo / realidad</h3>
<ul>
<li><b>Lo publicado (provisional).</b> Promedio mensual de publicadores 9 153 016 (+1,2 %), bautizados 265 772 (−12,8 %), estudios bíblicos 7 271 589 de promedio mensual (−4,4 %), asistencia a la Conmemoración 20 541 333 (−0,5 %). Fuente: <a href="https://www.jw.org/en/news/region/global/2026-Governing-Body-Update-7/">Actualización n.º 7 del Cuerpo Gobernante</a> (13 de noviembre de 2026, vídeo). No se pudo leer el vídeo: las cifras se tomaron de un <a href="https://music.youtube.com/podcast/mzTRfrLcZS8">análisis de terceros</a> que lo cita. Las variaciones anunciadas concuerdan exactamente con los totales oficiales de 2025 (9 047 083; 304 643; 7 603 182; 20 635 015). El informe detallado (pico, congregaciones, precursores, participantes de la Conmemoración, países) aún no se ha publicado, por lo que no se muestran el pico, las congregaciones ni las horas de 2026. Hay que comprobarlo y completarlo en <code>js/data/actuals.js</code> cuando aparezca (el año pasado las cifras globales salieron en noviembre y el detalle a principios de 2026).</li>
<li><b>Comparación (pestaña Modelo vs realidad).</b> El modelo se calibra con datos hasta 2025 y nunca se recalibra, así que su valor de 2026 es una previsión real. Como los publicadores publicados son un promedio mensual, se comparan con 0,983 × el pico simulado (convención del modelo). Rango = ± 1 punto de crecimiento anual; sin rango (bautismos, estudios), tolerancia de ± 3 %. La intensidad del escenario no influye en 2026 (la retroalimentación empieza en el segundo año simulado).</li>
<li><b>Resultado de 2026.</b> Publicadores dentro del rango (diferencia de aprox. −0,7 %); bautismos (≈ −14 %), estudios (≈ −7 %) y asistencia a la Conmemoración (≈ −2,5 %) por debajo del modelo. El modelo mantiene las tasas de bautismo de 2025, el año con más bautismos desde 1999: la diferencia en bautismos probablemente se deba a eso, pero es solo una explicación por comprobar.</li>
<li><b>Gráfico principal.</b> Los rombos marcan los valores reales de 2026 del mundo (bautismos, estudios, Conmemoración). Los publicadores no aparecen: la curva es el pico anual y el pico de 2026 no se ha publicado. Una cifra clave da el promedio de 2026.</li>
</ul>
`;
