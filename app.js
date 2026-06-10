const lessons = window.NOVA_LESSONS || [];
const lessonList = document.querySelector("#lesson-list");
const lessonContent = document.querySelector("#lesson-content");
const lessonCount = document.querySelector("#lesson-count");

let activeLessonId = lessons[0]?.id || null;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderLessonList() {
  lessonCount.textContent = `${lessons.length} lessons`;
  lessonList.innerHTML = lessons.map((lesson) => `
    <button class="lesson-button ${lesson.id === activeLessonId ? "active" : ""}" data-lesson-id="${lesson.id}">
      <span class="lesson-kicker">Lesson ${lesson.id}</span>
      <span class="lesson-title">${escapeHtml(lesson.title)}</span>
      <span class="lesson-mini">${escapeHtml(lesson.subtitle)}</span>
    </button>
  `).join("");

  lessonList.querySelectorAll(".lesson-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeLessonId = Number(button.dataset.lessonId);
      renderLessonList();
      renderLesson();
    });
  });
}

function section(title, content) {
  return `
    <article class="study-section">
      <div class="section-title"><span></span><h3>${escapeHtml(title)}</h3></div>
      ${content}
    </article>
  `;
}

function renderWords(words) {
  if (!words?.length) return `<p class="empty-note">No words yet.</p>`;
  return `
    <div class="word-grid">
      ${words.map(([word, ipa, meaning]) => `
        <div class="word-card">
          <div class="word-main">
            <span>${escapeHtml(word)}</span>
            <span class="ipa">${escapeHtml(ipa)}</span>
          </div>
          <div class="meaning">${escapeHtml(meaning)}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderList(items, className) {
  if (!items?.length) return `<p class="empty-note">Nothing added yet.</p>`;
  return `
    <ul class="${className}">
      ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function renderPractices(practices) {
  if (!practices?.length) return `<p class="empty-note">No practice yet.</p>`;
  return `
    <div class="practice-list">
      ${practices.map((practice, index) => `
        <div class="practice-card">
          <h4>${escapeHtml(practice.title)}</h4>
          <div class="keywords">${escapeHtml(practice.keywords)}</div>
          <button class="answer-button" data-answer="${index}">Show answer</button>
          <div class="answer" id="answer-${index}">${escapeHtml(practice.answer)}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function bindAnswerButtons() {
  lessonContent.querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => {
      const answer = lessonContent.querySelector(`#answer-${button.dataset.answer}`);
      const isVisible = answer.classList.toggle("visible");
      button.textContent = isVisible ? "Hide answer" : "Show answer";
    });
  });
}

function renderLesson() {
  const lesson = lessons.find((item) => item.id === activeLessonId);
  if (!lesson) {
    lessonContent.innerHTML = `<p class="empty-note">No lesson selected.</p>`;
    return;
  }

  lessonContent.innerHTML = `
    <div class="lesson-hero">
      <div>
        <h2>Lesson ${lesson.id}: ${escapeHtml(lesson.title)}</h2>
        <p>${escapeHtml(lesson.focus)}</p>
      </div>
      <span class="lesson-tag">${escapeHtml(lesson.subtitle)}</span>
    </div>

    <div class="section-grid">
      ${section("Words", renderWords(lesson.words))}
      ${section("Useful Phrases", renderList(lesson.phrases, "phrase-list"))}
      ${section("Keyword Practice", renderPractices(lesson.practices))}
      ${section("Class Notes", renderList(lesson.notes, "notes-list"))}
      ${section("Homework", renderList(lesson.homework, "homework-list"))}
    </div>
  `;

  bindAnswerButtons();
}

renderLessonList();
renderLesson();
