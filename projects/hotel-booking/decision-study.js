// Section 17.1 of the published MLflow notebook, reserved test windows.
const bookingTest = {
  bookings: 17088,
  at50: { truePositives: 2350, falsePositives: 1327 },
  at45: { truePositives: 3079, falsePositives: 1977 },
};

const forecastErrors = [
  { days: 1, selected: 0.2809, historical: 0.4652 },
  { days: 7, selected: 1.7456, historical: 3.2066 },
  { days: 14, selected: 2.1857, historical: 4.5971 },
  { days: 30, selected: 3.9414, historical: 6.0855 },
];

// Each horizon has 178 hotel-nights. Section 18.5 reports the equal-weight means.
const meanSelected = forecastErrors.reduce((sum, row) => sum + row.selected, 0) / forecastErrors.length;
const meanHistorical = forecastErrors.reduce((sum, row) => sum + row.historical, 0) / forecastErrors.length;
const chartMaximum = Math.ceil(Math.max(...forecastErrors.map(row => Math.max(row.selected, row.historical))));
const notebook = 'https://github.com/LoganJiangCa/Insy684-Mlops-Project/blob/main/notebooks/hotel_cancellation_prediction_MLflow.ipynb';

const copy = {
  en: {
    cutoff: 'What changes at a 45% threshold?',
    thresholdTest: n => `Across ${n} held-out bookings, lowering the follow-up threshold from 50% to 45% had two effects.`,
    extraFound: 'more cancellations or no-shows flagged',
    extraFalse: 'more bookings flagged that guests kept',
    action: precision => `At 45%, ${precision} of flagged bookings ended in cancellation or a no-show. Use an alert to contact the guest and release the room only after confirming the cancellation.`,
    forecast: 'How many room-nights will cancellations free up?',
    target: 'For each hotel and night, we forecast how many rooms on the books would be released by an explicit pre-arrival cancellation. One room booked for one night counts as one room-night.',
    improvement: 'lower average error than historical cancellation rates',
    average: (selected, historical) => `Average error fell from ${historical} to ${selected} room-nights across four forecast horizons.`,
    metric: 'Mean absolute error in room-nights per hotel-night. Lower is better.',
    horizon: 'Days ahead', selected: 'Selected forecast', historical: 'Historical rate',
    day: n => n === 1 ? '1 day' : `${n} days`,
    methods: 'One day ahead, a zero forecast had the lowest validation error. At 7, 14 and 30 days, a separate logistic regression scored bookings still open on the forecast date. We summed their cancellation probabilities.',
    scope: 'The test covered two Portuguese hotels from June to August 2017, with 178 hotel-nights per horizon. The counts exclude no-shows and replacement bookings, so they cannot establish available inventory or revenue.',
    source: 'Forecast results in the notebook, sections 17–18',
  },
  fr: {
    cutoff: 'Que change un seuil de 45 % ?',
    thresholdTest: n => `Sur ${n} réservations de test, abaisser le seuil de suivi de 50 % à 45 % a eu deux effets.`,
    extraFound: 'annulations ou non-présentations supplémentaires détectées',
    extraFalse: 'réservations honorées supplémentaires signalées à tort',
    action: precision => `Au seuil de 45 %, ${precision} des réservations signalées se sont soldées par une annulation ou une non-présentation. L’alerte permet de contacter le client et d’attendre la confirmation de l’annulation avant de remettre la chambre en vente.`,
    forecast: 'Combien de nuitées les annulations vont-elles libérer ?',
    target: 'Pour chaque hôtel et chaque nuit, nous estimons le nombre de chambres déjà réservées qui se libéreront à la suite d’une annulation explicite avant l’arrivée. Une chambre réservée pour une nuit compte pour une nuitée.',
    improvement: 'd’erreur moyenne en moins par rapport aux taux historiques d’annulation',
    average: (selected, historical) => `Sur les quatre horizons de prévision, l’erreur moyenne passe de ${historical} à ${selected} nuitées.`,
    metric: 'Erreur absolue moyenne en nuitées par hôtel et par nuit. Une valeur plus basse indique une meilleure prévision.',
    horizon: 'Horizon', selected: 'Prévision retenue', historical: 'Taux historique',
    day: n => n === 1 ? '1 jour' : `${n} jours`,
    methods: 'À un jour, la prévision zéro avait la plus faible erreur de validation. À 7, 14 et 30 jours, une régression logistique distincte a estimé les probabilités d’annulation des réservations encore ouvertes. Nous les avons additionnées.',
    scope: 'Test de juin à août 2017 dans deux hôtels portugais, avec 178 observations hôtel-nuit par horizon. Les absences et les réservations de remplacement sont exclues. Ces chiffres ne permettent donc pas d’estimer les disponibilités ou le revenu.',
    source: 'Résultats des prévisions dans le notebook, sections 17 et 18',
  },
  zh: {
    cutoff: '把跟进阈值降到 45%，有什么变化？',
    thresholdTest: n => `在 ${n} 笔留作最终测试的订单中，将跟进阈值从 50% 降到 45%，产生了两个变化。`,
    extraFound: '多识别出的取消或未到店订单',
    extraFalse: '多误报的正常入住订单',
    action: precision => `在 45% 阈值下，被标记的订单中有 ${precision} 最终取消或未到店。前台可优先联系这批客人，确认取消后再释放房间。`,
    forecast: '取消预订<wbr>会释放多少房晚？',
    target: '针对每家酒店的每个住宿日，预测当时已有预订中，有多少房晚会因客人在抵达前明确取消而释放。一间房预订一晚，计为一个房晚。',
    improvement: '相较历史取消率，平均预测误差下降',
    average: (selected, historical) => `四个预测提前期的平均误差从 ${historical} 个房晚降至 ${selected} 个房晚。`,
    metric: '每家酒店每个住宿日的平均绝对误差，单位为房晚，越低越好。',
    horizon: '提前期', selected: '选定方法', historical: '历史取消率',
    day: n => `${n} 天`,
    methods: '提前 1 天时，固定预测释放 0 个房晚的验证误差最低。提前 7、14 和 30 天时，使用单独训练的逻辑回归模型，估算预测当日仍有效的预订各自的取消概率，再求和得到房晚数。',
    scope: '测试覆盖 2017 年 6 至 8 月的两家葡萄牙酒店，每个提前期有 178 条「酒店 × 住宿日」记录。预测未计入未到店和补订，无法据此推算实际可售库存或收入。',
    source: '查看 notebook 第 17–18 节的预测结果',
  },
};

function renderThreshold(node, words, number, percent) {
  const { at45, at50 } = bookingTest;
  const precision = at45.truePositives / (at45.truePositives + at45.falsePositives);
  node.innerHTML = `
      <div class="threshold-layout">
        <header class="threshold-copy">
          <h2 id="threshold-study-title">${words.cutoff}</h2>
          <p>${words.thresholdTest(number.format(bookingTest.bookings))}</p>
        </header>
        <div class="threshold-effects">
          <p><strong>+${number.format(at45.truePositives - at50.truePositives)}</strong>${words.extraFound}</p>
          <p><strong>+${number.format(at45.falsePositives - at50.falsePositives)}</strong>${words.extraFalse}</p>
        </div>
        <p class="threshold-action">${words.action(percent.format(precision))}</p>
      </div>`;
}

function renderForecast(node, words, decimals, average, percent) {
  function errorCell(value) {
    return `<td><span>${decimals.format(value)}</span><span class="forecast-scale" aria-hidden="true"><i style="width:${100 * value / chartMaximum}%"></i></span></td>`;
  }
  const rows = forecastErrors.map(row => `
    <tr><th scope="row">${words.day(row.days)}</th>${errorCell(row.selected)}${errorCell(row.historical)}</tr>`).join('');
  node.innerHTML = `
      <div class="forecast-grid">
        <header class="forecast-intro">
          <h2 id="room-night-study-title">${words.forecast}</h2>
          <p>${words.target}</p>
          <div class="forecast-summary">
            <strong>${percent.format(1 - meanSelected / meanHistorical)}</strong>
            <span>${words.improvement}</span>
            <p>${words.average(average.format(meanSelected), average.format(meanHistorical))}</p>
          </div>
        </header>
        <div class="forecast-method">
          <table class="forecast-table">
            <caption>${words.metric}</caption>
            <thead><tr><th scope="col">${words.horizon}</th><th scope="col">${words.selected}</th><th scope="col">${words.historical}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <p>${words.methods}</p>
        </div>
      </div>
      <p class="forecast-scope">${words.scope}</p>
      <a class="study-source" href="${notebook}">${words.source}</a>`;
}

function renderDecisionStudy(language) {
  const words = copy[language] || copy.en;
  const locale = language === 'zh' ? 'zh-CN' : language;
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const decimals = new Intl.NumberFormat(locale, { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  const average = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const threshold = document.getElementById('threshold-study');
  const forecast = document.getElementById('room-night-study');
  if (threshold) renderThreshold(threshold, words, number, percent);
  if (forecast) renderForecast(forecast, words, decimals, average, percent);
}

renderDecisionStudy(document.documentElement.lang.split('-')[0] || 'en');
document.addEventListener('panel-language-change', event => renderDecisionStudy(event.detail.lang));
