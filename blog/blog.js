// 모든 글은 정적 HTML에 존재합니다. JavaScript는 목록 필터링만 담당합니다.
(() => {
  const filters = document.getElementById("articleFilters");
  const summary = document.getElementById("articleCount");
  if (!filters || !summary) return;
  const buttons = [...filters.querySelectorAll("button[data-filter]")];
  const cards = [...document.querySelectorAll(".tech-card[data-category]")];
  function applyFilter(category) {
    let visible = 0;
    for (const card of cards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) visible++;
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    summary.textContent = "기술자료 " + visible + "건";
  }
  filters.hidden = false;
  summary.hidden = false;
  for (const button of buttons) button.addEventListener("click", () => applyFilter(button.dataset.filter));
  applyFilter("all");
})();
