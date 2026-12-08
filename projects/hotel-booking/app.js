import { BookingValidationError, formatPrediction, groups, parseBooking } from './booking.js';
import { canonicalValue, locales, optionLabel, optionValues, riskPercent, summarizeBooking, translate } from './i18n.js';
import { scoreBooking } from './prediction-client.js';

const form = document.querySelector('#booking');
const primary = document.querySelector('#primary-fields');
const additional = document.querySelector('#additional-fields');
const advanced = document.querySelector('#advanced');
const reset = document.querySelector('#reset');
const submit = document.querySelector('#submit');
const trySample = document.querySelector('#try-sample');
const comparison = document.querySelector('#score-comparison');
const error = document.querySelector('#error');
const result = document.querySelector('#result');
const score = document.querySelector('#probability');
const description = document.querySelector('#result-description');
const decision = document.querySelector('#decision');
const receipt = document.querySelector('#receipt');
const bar = document.querySelector('#bar');
const announcement = document.querySelector('#announcement');
const languageButtons = document.querySelectorAll('[data-lang]');
const primaryKeys = ['hotel', 'lead_time', 'adr', 'adults', 'stays_in_week_nights', 'stays_in_weekend_nights'];
const descriptors = new Map(groups.flatMap(([, fields]) => fields.map(field => [field[0], field])));
const textChoices = new Map();
let lang = 'en';
let sample;
let scoringMode = '';
let lastScore;
let previousScore;
let status = 'initialDescription';
let problem;

function makeField([key, , type, options, max, optional]) {
  const wrapper = document.createElement('label');
  const label = document.createElement('span');
  label.dataset.i18n = key;
  const control = document.createElement(type === 'select' ? 'select' : 'input');
  control.name = key;
  control.required = !optional;
  wrapper.append(label, control);
  if (type === 'select') {
    for (const value of options) control.add(new Option(optionLabel(lang, key, value), value));
  } else if (type === 'text') {
    control.type = 'text';
    control.maxLength = 100;
    const values = optionValues(key);
    if (values.length) {
      const list = document.createElement('datalist');
      list.id = 'choices-' + key;
      control.setAttribute('list', list.id);
      for (const value of values) list.append(new Option('', optionLabel(lang, key, value)));
      wrapper.append(list);
      textChoices.set(key, { control, list, values });
    }
  } else {
    control.type = 'number';
    control.min = typeof options === 'number' ? options : 0;
    control.step = type === 'decimal' ? 'any' : '1';
    if (max !== undefined) control.max = max;
  }
  return wrapper;
}

for (const key of primaryKeys) primary.append(makeField(descriptors.get(key)));
for (const [title, fields] of groups) {
  const section = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.dataset.i18n = title;
  const grid = document.createElement('div');
  grid.className = 'fields';
  for (const field of fields) {
    if (!primaryKeys.includes(field[0])) grid.append(makeField(field));
  }
  section.append(legend, grid);
  additional.append(section);
}

function renderError() {
  error.hidden = !problem;
  error.textContent = problem ? translate(lang, problem.code, {
    field: translate(lang, problem.field), limit: problem.limit,
  }) : '';
}

function setProblem(next) {
  if (problem?.field) {
    const previous = form.elements.namedItem(problem.field);
    previous.removeAttribute('aria-invalid');
    previous.removeAttribute('aria-describedby');
  }
  problem = next;
  renderError();
  if (next?.field) {
    const field = form.elements.namedItem(next.field);
    if (advanced.contains(field)) advanced.open = true;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', error.id);
    field.focus();
  }
}

function comparisonValue(key, value) {
  if (value == null) return translate(lang, 'unfilled');
  const label = optionLabel(lang, key, value);
  if (typeof label === 'number') {
    return new Intl.NumberFormat(locales[lang], { useGrouping: false, maximumFractionDigits: 12 }).format(label);
  }
  return label;
}

function renderComparison() {
  comparison.hidden = !previousScore || !lastScore;
  if (comparison.hidden) return '';
  const before = previousScore.data.cancellation_probability;
  const after = lastScore.data.cancellation_probability;
  document.querySelector('#before-score').textContent = riskPercent(lang, before);
  document.querySelector('#after-score').textContent = riskPercent(lang, after);
  const delta = new Intl.NumberFormat(locales[lang], {
    minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero',
  }).format((after - before) * 100);
  const deltaText = translate(lang, 'scoreDelta', { value: delta });
  document.querySelector('#score-delta').textContent = deltaText;
  const priorFlag = previousScore.prediction.flag;
  const newFlag = lastScore.prediction.flag;
  const outcome = priorFlag ? (newFlag ? 'stableHigh' : 'crossedBelow') : (newFlag ? 'crossedAbove' : 'stableLow');
  const thresholdText = translate(lang, outcome);
  document.querySelector('#threshold-change').textContent = thresholdText;

  const container = document.querySelector('#changed-fields');
  const wasOpen = container.querySelector('details')?.open ?? false;
  const changes = [];
  for (const key of descriptors.keys()) {
    const from = previousScore.booking[key];
    const to = lastScore.booking[key];
    if (from !== to) {
      changes.push(translate(lang, key) + ' · ' + comparisonValue(key, from) + ' → ' + comparisonValue(key, to));
    }
  }
  if (changes.length <= 1) {
    container.textContent = changes[0] ?? translate(lang, 'unchangedInputs');
  } else {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const list = document.createElement('ul');
    summary.textContent = translate(lang, 'changedInputs', { count: changes.length });
    for (const change of changes) {
      const item = document.createElement('li');
      item.textContent = change;
      list.append(item);
    }
    details.open = wasOpen;
    details.append(summary, list);
    container.replaceChildren(details);
  }
  return deltaText + ' · ' + thresholdText;
}

function renderResult() {
  const comparisonAnnouncement = renderComparison();
  if (!lastScore) {
    result.dataset.state = 'idle';
    score.textContent = '—';
    description.textContent = translate(lang, scoringMode ? 'busyDescription' : status);
    decision.textContent = translate(lang, scoringMode ? 'calculating' : 'awaiting');
    bar.style.width = '0%';
    receipt.hidden = true;
    announcement.textContent = scoringMode ? translate(lang, 'busyDescription') : '';
    return;
  }
  const { data, booking, prediction } = lastScore;
  result.dataset.state = prediction.flag ? 'flagged' : 'scored';
  score.textContent = riskPercent(lang, data.cancellation_probability);
  bar.style.width = prediction.width + '%';
  const roundedAtCutoff = prediction.percentage === '45.0%' && prediction.width !== 45;
  let descriptionKey = roundedAtCutoff ? 'cutoffDescription' : 'scoreDescription';
  if (scoringMode) descriptionKey = 'staleBusy';
  else if (status === 'updatedDescription') descriptionKey = 'staleScore';
  else if (status === 'failedDescription') descriptionKey = 'staleError';
  description.textContent = translate(lang, descriptionKey);
  decision.textContent = translate(lang, prediction.flag ? 'followUp' : 'noFollowUp');
  document.querySelector('#booking-summary').textContent = summarizeBooking(lang, booking);
  document.querySelector('#model-version').textContent = data.model_version ?? translate(lang, 'unavailable');
  for (const [name, id] of [['extra_trees', 'trees-probability'], ['mlp', 'mlp-probability']]) {
    const node = document.getElementById(id);
    const value = data.member_probabilities?.[name];
    if (node) node.textContent = Number.isFinite(value) ? riskPercent(lang, value) : translate(lang, 'unavailable');
  }
  receipt.hidden = false;
  const punctuation = lang === 'zh' ? '。' : '. ';
  announcement.textContent = scoringMode || status !== 'scoreDescription' ? description.textContent :
    [translate(lang, 'probabilityTitle') + ' ' + score.textContent, decision.textContent, comparisonAnnouncement].filter(Boolean).join(punctuation);
}

function renderAvailability() {
  const busy = Boolean(scoringMode);
  const canRetry = problem?.code === 'sampleError';
  trySample.disabled = busy || (!sample && !canRetry);
  const sampleLabel = canRetry ? 'retrySample' : (scoringMode === 'sample' ? 'comparingSample' : 'trySample');
  trySample.textContent = translate(lang, sampleLabel);
  result.setAttribute('aria-busy', String(busy));
  submit.disabled = busy || !sample;
  reset.disabled = busy || !sample;
  for (const field of form.querySelectorAll('input,select')) field.disabled = busy || !sample;
  form.setAttribute('aria-busy', String(busy));
  submit.textContent = translate(lang, busy ? 'predicting' : 'predict');
}

function applyLanguage(next) {
  if (!Object.hasOwn(locales, next)) return;
  const previous = lang;
  lang = next;
  document.documentElement.lang = locales[lang];
  document.title = translate(lang, 'pageTitle');
  for (const node of document.querySelectorAll('[data-i18n]')) {
    const translated = translate(lang, node.dataset.i18n);
    if (translated !== undefined) node.textContent = translated;
  }
  for (const node of document.querySelectorAll('[data-i18n-aria]')) {
    const translated = translate(lang, node.dataset.i18nAria);
    if (translated !== undefined) node.setAttribute('aria-label', translated);
  }
  for (const button of languageButtons) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  for (const select of form.querySelectorAll('select')) {
    for (const option of select.options) option.text = optionLabel(lang, select.name, option.value);
  }
  for (const [key, { control, list, values }] of textChoices) {
    const canonical = canonicalValue(previous, key, control.value);
    if (values.includes(canonical)) control.value = optionLabel(lang, key, canonical);
    values.forEach((value, i) => { list.options[i].value = optionLabel(lang, key, value); });
  }
  renderError();
  renderAvailability();
  renderResult();
  document.dispatchEvent(new CustomEvent('panel-language-change', { detail: { lang } }));
}

function fillBooking(booking) {
  for (const [key, value] of Object.entries(booking)) {
    form.elements.namedItem(key).value = textChoices.has(key) ? optionLabel(lang, key, value) : value ?? '';
  }
}

function resetBooking() {
  fillBooking(sample);
  previousScore = undefined;
  lastScore = undefined;
  status = 'initialDescription';
  setProblem();
  renderResult();
}

for (const button of languageButtons) button.addEventListener('click', () => applyLanguage(button.dataset.lang));
form.noValidate = true;
reset.addEventListener('click', resetBooking);
form.addEventListener('input', () => {
  status = 'updatedDescription';
  setProblem();
  renderResult();
});

async function evaluateBooking(booking) {
  const data = await scoreBooking(booking);
  return { booking, data, prediction: formatPrediction(data ?? {}) };
}

function showResult() {
  result.focus({ preventScroll: true });
  result.scrollIntoView({ block: 'start' });
}

async function runPrediction(booking, baselineBooking) {
  scoringMode = baselineBooking ? 'sample' : 'form';
  setProblem();
  renderAvailability();
  renderResult();
  if (baselineBooking) showResult();
  try {
    const prior = baselineBooking ? await evaluateBooking(baselineBooking) : lastScore;
    const next = await evaluateBooking(booking);
    previousScore = prior;
    lastScore = next;
    if (baselineBooking) fillBooking(booking);
    status = 'scoreDescription';
  } catch (err) {
    status = 'failedDescription';
    setProblem({ code: err instanceof BookingValidationError ? err.code : 'modelError' });
  } finally {
    scoringMode = '';
    renderAvailability();
    renderResult();
  }
  if (problem) error.focus();
  else if (!baselineBooking && window.matchMedia('(max-width: 740px)').matches) showResult();
}

trySample.addEventListener('click', async () => {
  if (trySample.disabled) return;
  if (!sample) {
    setProblem();
    renderAvailability();
    if (!await loadSample()) {
      error.focus();
      return;
    }
  }
  const baseline = parseBooking({ ...sample, lead_time: 1 });
  runPrediction({ ...baseline, lead_time: 90 }, baseline);
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (submit.disabled) return;
  const values = Object.fromEntries(new FormData(form));
  for (const key of textChoices.keys()) values[key] = canonicalValue(lang, key, values[key]);
  let booking;
  try {
    const invalidNumber = [...form.querySelectorAll('input[type=number]')].find(node => node.validity.badInput);
    if (invalidNumber) throw new BookingValidationError(invalidNumber.step === 'any' ? 'number' : 'integer', invalidNumber.name);
    booking = parseBooking(values);
  } catch (err) {
    setProblem(err);
    return;
  }
  runPrediction(booking);
});

async function loadSample() {
  try {
    const response = await fetch('booking.json');
    if (!response.ok) throw new Error();
    sample = parseBooking(await response.json());
    resetBooking();
    return true;
  } catch {
    setProblem({ code: 'sampleError' });
    return false;
  } finally {
    renderAvailability();
  }
}

const requestedLanguage = new URLSearchParams(location.search).get('lang');
applyLanguage(Object.hasOwn(locales, requestedLanguage) ? requestedLanguage : lang);
await loadSample();
