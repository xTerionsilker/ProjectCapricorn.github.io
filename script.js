(() => {
  const quotes = [
    "«О, новый пользователь! Он думает, что управляет этим ПК. Как мило. Ну давай, посмотрим, кто кого быстрее выведет.»",
    "«Я не просто висю на экране — я слежу, чтобы ты не скучал. А если заскучаю я… ну, кнопки мыши иногда меняются местами.»",
    "«Никаких облаков и чужих серверов. Всё, что ты мне говоришь, остаётся между нами. Ну, или пока они не решат пошутить.»",
    "«Позовёшь голосом — сделаю вид, что слушаю. Кинешь через весь экран — отскочу и запомню.»",
    "«Ладно, скачивай уже. Обещаю не переворачивать тебе монитор. Почти.»"
  ];

  const spriteBtn = document.getElementById("sprite-btn");
  const spriteImg = document.getElementById("capri-sprite");
  const quoteText = document.getElementById("quote-text");
  const quoteBox = document.getElementById("quote-box");
  const stageState = document.getElementById("stage-state");
  const quoteCounter = document.getElementById("quote-counter");

  if (!spriteBtn || !spriteImg || !quoteText || !stageState) {
    return;
  }

  let quoteIndex = 0;
  let useAltSprite = false;

  const formatCounter = (index, total) =>
    `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  spriteBtn.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    useAltSprite = !useAltSprite;

    quoteText.textContent = quotes[quoteIndex];
    spriteImg.src = useAltSprite ? "assets/capri-alt.png" : "assets/capri.png";
    stageState.textContent = useAltSprite ? "ACTIVE" : "ONLINE";
    stageState.classList.toggle("is-active", useAltSprite);

    if (quoteCounter) {
      quoteCounter.textContent = formatCounter(quoteIndex, quotes.length);
    }

    if (quoteBox) {
      quoteBox.classList.add("quote-flash");
      window.setTimeout(() => quoteBox.classList.remove("quote-flash"), 260);
    }

    spriteImg.classList.add("sprite-hit");
    window.setTimeout(() => spriteImg.classList.remove("sprite-hit"), 160);
  });
})();
