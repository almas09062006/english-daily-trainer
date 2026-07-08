const state = Storage.load();
const todayKey = new Date().toISOString().slice(0, 10);
const lesson = LESSONS[new Date().getDay() % LESSONS.length];

const titles = {
  home: "Главная",
  profile: "Профиль",
  lesson: "Ежедневный урок",
  practice: "Практика",
  results: "Результаты",
  weekly: "Недельный тест",
  history: "История",
  export: "Экспорт"
};

document.addEventListener("DOMContentLoaded", () => {
  bindNavigation();
  bindProfile();
  bindActions();
  renderAll();
});

function bindNavigation() {
  document.querySelectorAll("[data-view], [data-open]").forEach((button) => {
    button.addEventListener("click", () => openView(button.dataset.view || button.dataset.open));
  });
}

function openView(id) {
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === id));
  document.querySelectorAll(".nav-btn").forEach((button) => button.classList.toggle("active", button.dataset.view === id));
  document.getElementById("viewTitle").textContent = titles[id];
}

function bindProfile() {
  const form = document.getElementById("profileForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    Storage.update((data) => {
      data.profile.name = document.getElementById("studentName").value.trim();
      data.profile.goal = document.getElementById("studentGoal").value.trim();
    });
    document.getElementById("profileStatus").textContent = "Профиль сохранен.";
    renderAll();
  });
}

function bindActions() {
  document.getElementById("markLessonDone").addEventListener("click", () => {
    saveDailyProgress({ lessonDone: true });
    renderAll();
  });

  document.getElementById("checkPractice").addEventListener("click", () => {
    const result = scoreForm(document.getElementById("practiceForm"));
    saveDailyProgress({ practiceScore: result.score, practiceTotal: result.total });
    renderAll();
    openView("results");
  });

  document.getElementById("checkWeekly").addEventListener("click", () => {
    const result = scoreForm(document.getElementById("weeklyForm"));
    Storage.update((data) => {
      data.weeklyTest = { date: todayKey, score: result.score, total: result.total };
    });
    document.getElementById("weeklyResult").textContent = getLevelText(result.score, result.total);
    renderAll();
  });

  document.getElementById("downloadReport").addEventListener("click", downloadReport);
  document.getElementById("clearProgress").addEventListener("click", () => {
    if (confirm("Очистить профиль, историю и прогресс?")) {
      Storage.clear();
      location.reload();
    }
  });
}

function renderAll() {
  const data = Storage.load();
  const day = data.progress[todayKey] || {};
  document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  document.getElementById("studentName").value = data.profile.name || "";
  document.getElementById("studentGoal").value = data.profile.goal || "";
  document.getElementById("dailyScore").textContent = `${day.practiceScore || 0} / ${day.practiceTotal || 0}`;
  document.getElementById("streakValue").textContent = `${getStreak(data.history)} дней`;
  document.getElementById("totalProgress").textContent = `${getAverage(data.history)}%`;
  document.getElementById("recommendation").textContent = getRecommendation(data);
  renderWords("homeWords", lesson.words.slice(0, 3));
  renderWords("lessonWords", lesson.words);
  renderGrammar();
  renderPractice();
  renderWeekly();
  renderResults(data);
  renderHistory(data.history);
}

function renderWords(id, words) {
  document.getElementById(id).innerHTML = words.map((word) => `
    <div class="word-card">
      <strong>${word.en}</strong>
      <span>${word.ru}</span>
      <em>${word.example}</em>
    </div>
  `).join("");
}

function renderGrammar() {
  document.getElementById("grammarBox").innerHTML = `
    <p><strong>${lesson.grammar.title}</strong></p>
    <p>${lesson.grammar.text}</p>
    <p><em>${lesson.grammar.example}</em></p>
  `;
}

function renderPractice() {
  const words = lesson.words;
  const tasks = [
    { type: "choice", question: `Выберите перевод: ${words[0].en}`, options: shuffle([words[0].ru, words[1].ru, words[2].ru]), answer: words[0].ru },
    { type: "text", question: `Вставьте слово: ${words[1].example.replace(words[1].en, "_____")}`, answer: words[1].en },
    { type: "choice", question: "Правильная форма: She ___ a letter.", options: ["write", "writes", "writing"], answer: "writes" },
    { type: "choice", question: `Сопоставьте слово ${words[3].en}`, options: shuffle([words[3].ru, words[4].ru, words[0].ru]), answer: words[3].ru },
    { type: "text", question: "Составьте короткое предложение со словом today.", answer: "today", includes: true }
  ];
  document.getElementById("practiceForm").innerHTML = tasks.map(renderTask).join("");
}

function renderWeekly() {
  document.getElementById("weeklyForm").innerHTML = WEEKLY_TEST.map(renderTask).join("");
}

function renderTask(task, index) {
  const name = `task-${index}-${task.question.replace(/\W/g, "")}`;
  const answer = escapeAttr(task.answer);
  if (task.type === "choice") {
    return `
      <div class="task" data-answer="${answer}">
        <p>${task.question}</p>
        <div class="options">
          ${task.options.map((option) => `
            <label class="option"><input type="radio" name="${name}" value="${escapeAttr(option)}"> ${option}</label>
          `).join("")}
        </div>
      </div>
    `;
  }
  return `
    <div class="task" data-answer="${answer}" data-includes="${task.includes ? "true" : "false"}">
      <p>${task.question}</p>
      <input type="text" placeholder="Ваш ответ">
    </div>
  `;
}

function scoreForm(form) {
  let score = 0;
  const tasks = [...form.querySelectorAll(".task")];
  tasks.forEach((task) => {
    const answer = normalize(task.dataset.answer);
    const checked = task.querySelector("input[type='radio']:checked");
    const text = task.querySelector("input[type='text']");
    const value = normalize(checked ? checked.value : text ? text.value : "");
    const correct = task.dataset.includes === "true" ? value.includes(answer) : value === answer;
    task.classList.toggle("correct", correct);
    task.classList.toggle("wrong", !correct);
    if (correct) score += 1;
  });
  return { score, total: tasks.length };
}

function saveDailyProgress(update) {
  Storage.update((data) => {
    data.progress[todayKey] = { ...(data.progress[todayKey] || {}), date: todayKey, ...update };
    const current = data.progress[todayKey];
    const existing = data.history.findIndex((item) => item.date === todayKey);
    const item = {
      date: todayKey,
      lessonDone: Boolean(current.lessonDone),
      score: current.practiceScore || 0,
      total: current.practiceTotal || 0
    };
    if (existing >= 0) data.history[existing] = item;
    else data.history.unshift(item);
  });
}

function renderResults(data) {
  const last = data.history[0];
  document.getElementById("lastResult").textContent = last && last.total ? `${Math.round((last.score / last.total) * 100)}%` : "0%";
  document.getElementById("daysDone").textContent = data.history.length;
  document.getElementById("averageScore").textContent = `${getAverage(data.history)}%`;
}

function renderHistory(history) {
  document.getElementById("historyList").innerHTML = history.length ? history.map((item) => `
    <div class="history-item">
      <span>${item.date}</span>
      <strong>${item.score} / ${item.total}</strong>
    </div>
  `).join("") : "<p>Пока нет сохраненных занятий.</p>";
}

function downloadReport() {
  const data = Storage.load();
  const lines = [
    "English Daily Trainer report",
    `Student: ${data.profile.name || "Not set"}`,
    `Goal: ${data.profile.goal || "Not set"}`,
    `Average score: ${getAverage(data.history)}%`,
    "",
    "History:",
    ...data.history.map((item) => `${item.date}: ${item.score}/${item.total}`)
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "english-daily-trainer-report.txt";
  link.click();
  URL.revokeObjectURL(url);
}

function getAverage(history) {
  const scored = history.filter((item) => item.total);
  if (!scored.length) return 0;
  return Math.round(scored.reduce((sum, item) => sum + item.score / item.total, 0) / scored.length * 100);
}

function getStreak(history) {
  return history.filter((item) => item.lessonDone || item.total).length;
}

function getRecommendation(data) {
  const average = getAverage(data.history);
  if (!data.history.length) return "Начните с ежедневного урока, затем проверьте себя в разделе практики.";
  if (average >= 80) return "Отличный темп. Добавьте недельный тест, чтобы закрепить результат.";
  if (average >= 50) return "Повторите слова дня и сделайте практику еще раз.";
  return "Сосредоточьтесь на переводе новых слов и грамматике дня.";
}

function getLevelText(score, total) {
  const percent = Math.round((score / total) * 100);
  if (percent >= 85) return `Результат ${percent}%. Уровень: уверенный Beginner.`;
  if (percent >= 60) return `Результат ${percent}%. Уровень: Beginner, продолжайте практику.`;
  return `Результат ${percent}%. Рекомендация: повторить уроки недели.`;
}

function normalize(value) {
  return String(value).trim().toLowerCase();
}

function escapeAttr(value) {
  return String(value).replace(/"/g, "&quot;");
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}
