(() => {
  // Фразы взяты из CapriPhrases.cs приложения — это не выдуманные «реплики для сайта».
  const phrases = [
    "Капри на связи! Мой экран, мой оператор — день обещает быть нескучным~",
    "Загрузилась и уже довольна: ты снова тут, а я — как всегда, главная~",
    "Привет! Я на месте, рабочий стол под контролем, отвлекаться не советую~",
    "Слушаю! Пять секунд твоего драгоценного внимания — выкладывай~",
    "А вот и я! Стоило тебе отвести глаза — и хозяйка уже на месте~"
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bubble = document.getElementById("bubble");
  const status = document.getElementById("stage-status");
  const sprite = document.getElementById("sprite-btn");
  const spriteImg = document.getElementById("capri-sprite");

  let index = 0;
  let alternate = false;
  let typeTimer = null;

  function type(text) {
    if (!bubble) return;
    if (typeTimer) window.clearInterval(typeTimer);
    if (reduced) {
      bubble.textContent = text;
      return;
    }
    bubble.textContent = "";
    let i = 0;
    typeTimer = window.setInterval(() => {
      bubble.textContent += text[i];
      i += 1;
      if (i >= text.length) {
        window.clearInterval(typeTimer);
        typeTimer = null;
      }
    }, 14);
  }

  function next() {
    index = (index + 1) % phrases.length;
    type(phrases[index]);
    if (!spriteImg) return;
    alternate = !alternate;
    spriteImg.src = alternate ? "assets/capri-alt.png" : "assets/capri.png";
    spriteImg.classList.remove("is-hit");
    void spriteImg.offsetWidth;
    spriteImg.classList.add("is-hit");
  }

  if (sprite) sprite.addEventListener("click", next);

  window.addEventListener("DOMContentLoaded", () => {
    if (status) status.textContent = "ONLINE";
    type(phrases[0]);
  });
})();
