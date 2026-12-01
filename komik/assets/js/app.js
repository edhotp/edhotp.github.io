'use strict';

const episodes = ATLAS_EPISODES;
const storageKey = 'komiksains-atlas-v1';
const home = document.querySelector('#home');
const reader = document.querySelector('#reader');
const cards = document.querySelector('#cards');
const motion = document.querySelector('#motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let storageNotice;
let currentRoute;

function showStorageNotice(error) {
  if (storageNotice) return;
  console.warn('Penyimpanan lokal Komik Sains tidak tersedia.', error);
  storageNotice = document.createElement('p');
  storageNotice.className = 'shell storage-warning';
  storageNotice.setAttribute('role', 'status');
  storageNotice.textContent = 'Progres tidak bisa disimpan di browser ini. Kamu masih bisa membaca dan mengerjakan kuis.';
  document.querySelector('#konten').prepend(storageNotice);
}

function validSpot(spot) {
  return Number.isInteger(spot?.chapter) && episodes[spot.chapter] &&
    Number.isInteger(spot.frame) && spot.frame >= 0 && spot.frame <= episodes[spot.chapter].scenes.length;
}

function loadProgress() {
  const empty = { done: [], last: null, gentle: false };
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return empty;
    const saved = JSON.parse(raw);
    return {
      done: [...new Set((Array.isArray(saved?.done) ? saved.done : [])
        .filter((chapter) => Number.isInteger(chapter) && Boolean(episodes[chapter])))],
      last: validSpot(saved?.last) ? saved.last : null,
      gentle: saved?.gentle === true,
    };
  } catch (error) {
    showStorageNotice(error);
    return empty;
  }
}

const progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch (error) {
    showStorageNotice(error);
  }
}

function applyMotion() {
  const gentle = progress.gentle || reducedMotion.matches;
  document.documentElement.toggleAttribute('data-gentle', gentle);
  motion.setAttribute('aria-pressed', String(gentle));
  motion.disabled = reducedMotion.matches;
  motion.title = reducedMotion.matches ? 'Aktif mengikuti pengaturan perangkat' : 'Kurangi animasi komik';
}

motion.addEventListener('click', () => {
  progress.gentle = !progress.gentle;
  applyMotion();
  saveProgress();
});
reducedMotion.addEventListener('change', applyMotion);

function imageError(img) {
  const artwork = img.closest('[data-art]');
  if (!artwork || artwork.hasAttribute('data-failed')) return;
  artwork.setAttribute('data-failed', '');
  const fallback = document.createElement('span');
  fallback.className = 'art-fallback';
  fallback.textContent = img.alt || 'Ilustrasi tidak tersedia.';
  artwork.prepend(fallback);
}

document.addEventListener('error', (event) => {
  if (event.target instanceof HTMLImageElement) imageError(event.target);
}, true);
document.querySelectorAll('[data-art] img').forEach((img) => {
  if (img.complete && !img.naturalWidth) imageError(img);
});

const number = (index) => String(index + 1).padStart(2, '0');
const panelHref = (chapter, frame = 0) => `#baca/${chapter + 1}${frame ? `/${frame + 1}` : ''}`;
const plate = (chapter) => `assets/images/episode-${chapter + 1}.svg`;

function renderHome() {
  reader.hidden = true;
  home.hidden = false;
  const start = document.querySelector('#start');
  const complete = progress.done.length === episodes.length;
  const last = !complete && progress.last;
  start.href = last ? panelHref(last.chapter, last.frame) : panelHref(0);
  start.firstChild.textContent = complete ? 'Baca ulang episode 1 ' : last ? 'Lanjutkan petualangan ' : 'Mulai petualangan ';
  document.querySelector('#progress-tag').textContent = `${progress.done.length} / ${episodes.length} selesai`;
  cards.innerHTML = episodes.map((entry, chapter) => {
    const status = progress.done.includes(chapter) ? '✓ Selesai' :
      progress.last?.chapter === chapter ? 'Terakhir dibaca' : 'Baca →';
    return `<a class="chapter-card" href="${panelHref(chapter)}">
      <div class="artwork ${entry.color}" data-art>
        <img src="${plate(chapter)}" width="640" height="410" alt="" ${chapter > 2 ? 'loading="lazy"' : ''}>
        <span class="chapter-number">EP ${number(chapter)}</span>
      </div>
      <div class="card-body">
        <p class="card-topic">${entry.topic}</p>
        <h3>${entry.title}</h3>
        <div class="card-foot"><span>± ${entry.minutes} menit</span><span class="card-status">${status}</span></div>
      </div>
    </a>`;
  }).join('');
}

function diagramMarkup() {
  return `<div class="diagram">
    <svg viewBox="0 0 355 169" role="img" aria-labelledby="tree-title tree-desc">
      <title id="tree-title">Kladogram katak, kadal, dan burung</title>
      <desc id="tree-desc">Dari akar, satu garis menuju katak dan satu menuju simpul baru. Simpul baru ini bercabang menjadi kadal dan burung.</desc>
      <path d="M37 87H80M80 34V104M80 34H256M80 104H169M169 82V126M169 82H256M169 126H256"
        fill="none" stroke="#345441" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="80" cy="87" r="6" fill="#ec604b" stroke="#24231c" stroke-width="2"/>
      <circle cx="169" cy="104" r="6" fill="#ec604b" stroke="#24231c" stroke-width="2"/>
      <text x="15" y="115">Akar</text><text x="269" y="40">Katak</text>
      <text id="tree-middle" x="269" y="88">Kadal</text><text id="tree-bottom" x="269" y="132">Burung</text>
    </svg>
    <button class="quiet" type="button" id="rotate-tree" aria-pressed="false">Putar cabang</button>
    <span class="sr-only" id="rotation-status" role="status"></span>
  </div>`;
}

function choiceMarkup(step, index) {
  return `<div class="activity-step${index ? ' branch-step' : ''}" ${index ? 'hidden' : ''}>
    <p id="prompt-${index}">${step.prompt}</p>
    <div class="choice-row" role="group" aria-labelledby="prompt-${index}">
      ${step.options.map((option, choice) =>
        `<button type="button" data-choice="${choice}" data-branch="${index}">${option}</button>`).join('')}
    </div>
    <p class="feedback" tabindex="-1" hidden></p>
  </div>`;
}

function renderPanel(entry, chapter, frame) {
  const [title, narration, speaker, dialogue] = entry.scenes[frame];
  const activity = entry.activity.frame === frame ? entry.activity : null;
  const next = frame + 1 < entry.scenes.length ? 'Panel berikutnya' : 'Buka rangkuman & kuis';
  return `<div class="episode-grid">
    <figure class="artwork episode-art ${entry.color}" data-art data-frame="${frame + 1}">
      <img src="${plate(chapter)}" width="640" height="410" alt="${entry.alt}">
      <figcaption>${entry.place}</figcaption>
      <span class="art-index" aria-hidden="true">${number(frame)}</span>
    </figure>
    <section class="caption-panel" aria-labelledby="panel-title">
      <div class="clip-text">
        <p class="eyebrow"><span class="dot"></span> PANEL ${number(frame)} / ${number(entry.scenes.length - 1)}</p>
        <h2 id="panel-title" tabindex="-1">${title}</h2>
        <p>${narration}</p>
        <blockquote class="bubble"><span>${speaker}</span>“${dialogue}”</blockquote>
      </div>
    </section>
  </div>
  ${activity ? `<section class="activity" aria-labelledby="activity-title">
    <h3 id="activity-title">Coba di panel ini</h3>
    ${activity.diagram ? diagramMarkup() : ''}
    ${choiceMarkup(activity, 0)}
    ${activity.branch ? choiceMarkup(activity.branch, 1) : ''}
  </section>` : ''}
  <nav class="reader-controls" aria-label="Navigasi panel">
    <a class="action action-plain" href="${frame > 0 ? panelHref(chapter, frame - 1) : '#episode'}">← ${frame > 0 ? 'Panel sebelumnya' : 'Daftar episode'}</a>
    <a class="action action-red" href="${panelHref(chapter, frame + 1)}">${next} <span aria-hidden="true">→</span></a>
  </nav>`;
}

function renderQuiz(entry, chapter) {
  const next = chapter + 1 < episodes.length;
  return `<div class="quiz-layout">
    <section class="recap" aria-labelledby="recap-title">
      <p class="eyebrow"><span class="dot"></span> CATATAN NARA</p>
      <h2 id="recap-title">Ingat ini</h2>
      <ul>${entry.recap.map((item) => `<li>${item}</li>`).join('')}</ul>
    </section>
    <section class="quiz" aria-labelledby="quiz-title">
      <p class="eyebrow"><span class="dot"></span> UJI MISI</p>
      <h2 id="quiz-title" tabindex="-1">Kuis penutup</h2>
      <p>Jawab semua soal, lalu periksa. Misi selesai jika semua jawaban tepat.</p>
      <form id="quiz-form">
        ${entry.quiz.map(([prompt, options], index) => `<fieldset>
          <legend>${index + 1}. ${prompt}</legend>
          ${options.map((option, value) =>
            `<label><input type="radio" name="q${index}" value="${value}" required><span>${option}</span></label>`).join('')}
          <p class="feedback" hidden></p>
        </fieldset>`).join('')}
        <button class="action" type="submit">Periksa jawaban</button>
        <p class="quiz-result" tabindex="-1" hidden></p>
      </form>
    </section>
  </div>
  <nav class="reader-controls" aria-label="Navigasi setelah kuis">
    <a class="action action-plain" href="${panelHref(chapter, entry.scenes.length - 1)}">← Panel terakhir</a>
    <a id="next-chapter" class="action action-red" href="${next ? panelHref(chapter + 1) : '#episode'}" ${progress.done.includes(chapter) ? '' : 'hidden'}>
      ${next ? 'Episode berikutnya' : 'Kembali ke daftar episode'} <span aria-hidden="true">→</span>
    </a>
  </nav>`;
}

function renderReader(chapter, frame) {
  const entry = episodes[chapter];
  const quiz = frame === entry.scenes.length;
  home.hidden = true;
  reader.hidden = false;
  reader.innerHTML = `<div class="reader-top">
    <a class="quiet" href="#episode">← Semua episode</a>
    <span class="progress-tag">EPISODE ${number(chapter)} / ${number(episodes.length - 1)}</span>
  </div>
  <p class="eyebrow"><span class="dot"></span> ${entry.topic.toLocaleUpperCase('id')}</p>
  <h1 id="reader-title" tabindex="-1">${entry.title}</h1>
  <p class="objective">${entry.objective}</p>
  <nav aria-label="Halaman episode">
    <ol class="steps">${Array.from({ length: entry.scenes.length + 1 }, (_, step) => {
      const label = step === entry.scenes.length ? 'Kuis' : `Panel ${step + 1}`;
      return `<li><a class="step" href="${panelHref(chapter, step)}" ${step === frame ? 'aria-current="step"' : ''}>${label}</a></li>`;
    }).join('')}</ol>
  </nav>
  ${quiz ? renderQuiz(entry, chapter) : renderPanel(entry, chapter, frame)}
  <div class="reader-meta">
    <a href="${ATLAS_PDF}#page=${entry.page}" target="_blank" rel="noopener noreferrer">Materi PDF · hlm. ${entry.pages} <span aria-hidden="true">↗</span><span class="sr-only"> (tab baru)</span></a>
    <span>Ilustrasi dan petualangan fiksi</span>
  </div>`;
}

function route(initial = false) {
  const hash = window.location.hash;
  const match = /^#baca\/([1-9]\d*)(?:\/([1-9]\d*))?$/.exec(hash);
  const spot = { chapter: Number(match?.[1]) - 1, frame: Number(match?.[2] ?? 1) - 1 };
  if (!validSpot(spot)) {
    renderHome();
    const focus = hash === '#episode' ? document.querySelector('#episode') : document.querySelector('#course-title');
    if (!initial || hash === '#episode') {
      focus.focus({ preventScroll: true });
      if (hash === '#episode') focus.scrollIntoView();
      else window.scrollTo(0, 0);
    }
    currentRoute = null;
    return;
  }
  const sameChapter = currentRoute?.chapter === spot.chapter;
  currentRoute = spot;
  if (!progress.done.includes(spot.chapter)) {
    progress.last = spot;
    saveProgress();
  }
  renderReader(spot.chapter, spot.frame);
  const heading = sameChapter ? reader.querySelector('#panel-title, #quiz-title') : reader.querySelector('#reader-title');
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function showFeedback(element, message, correct) {
  element.textContent = message;
  element.hidden = false;
  element.toggleAttribute('data-retry', !correct);
}

reader.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || !currentRoute) return;
  if (button.id === 'rotate-tree') {
    const turned = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!turned));
    reader.querySelector('#tree-middle').textContent = turned ? 'Kadal' : 'Burung';
    reader.querySelector('#tree-bottom').textContent = turned ? 'Burung' : 'Kadal';
    reader.querySelector('#rotation-status').textContent = turned
      ? 'Kadal kembali di atas burung. Simpulnya tetap sama.'
      : 'Burung bertukar tempat dengan kadal. Simpulnya tetap sama.';
    return;
  }
  if (!button.hasAttribute('data-choice')) return;
  const step = button.closest('.activity-step');
  const activity = episodes[currentRoute.chapter].activity;
  const choice = button.dataset.branch === '1' ? activity.branch : activity;
  const correct = Number(button.dataset.choice) === choice.answer;
  const feedback = step.querySelector('.feedback');
  showFeedback(feedback, correct ? `Tepat! ${choice.explanation}` : 'Belum tepat. Baca lagi petunjuknya, lalu coba pilihan lain.', correct);
  if (correct) {
    button.setAttribute('data-correct', '');
    step.querySelectorAll('button').forEach((option) => { option.disabled = true; });
    if (choice === activity && activity.branch) reader.querySelector('.branch-step').hidden = false;
  }
  feedback.focus({ preventScroll: true });
});

reader.addEventListener('submit', (event) => {
  if (event.target.id !== 'quiz-form' || !currentRoute) return;
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const { chapter } = currentRoute;
  let score = 0;
  const check = episodes[chapter].quiz;
  check.forEach(([, , answer, explanation], index) => {
    const value = data.get(`q${index}`);
    const correct = value !== null && Number(value) === answer;
    if (correct) score += 1;
    showFeedback(form.elements.namedItem(`q${index}`)[0].closest('fieldset').querySelector('.feedback'),
      `${correct ? 'Tepat!' : 'Belum tepat.'} ${explanation}`, correct);
  });
  const passed = score === check.length;
  if (passed) {
    if (!progress.done.includes(chapter)) progress.done.push(chapter);
    if (!progress.last || progress.last.chapter === chapter) {
      const next = episodes.findIndex((_, index) => index > chapter && !progress.done.includes(index));
      const firstUnfinished = episodes.findIndex((_, index) => !progress.done.includes(index));
      const resume = next >= 0 ? next : firstUnfinished;
      progress.last = resume < 0 ? null : { chapter: resume, frame: 0 };
    }
    saveProgress();
    reader.querySelector('#next-chapter').hidden = false;
  }
  const result = form.querySelector('.quiz-result');
  showFeedback(result, `${score} / ${check.length} benar. ${passed
    ? 'Misi selesai! Cap baru masuk ke atlas.'
    : 'Baca pembahasannya, ubah pilihanmu, lalu periksa lagi.'}`, passed);
  result.focus();
});

document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  const main = document.querySelector('#konten');
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});
window.addEventListener('hashchange', () => route());
applyMotion();
route(true);
