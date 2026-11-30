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
  const stageState = document.getElementById("stage-state");

  if (!spriteBtn || !spriteImg || !quoteText || !stageState) {
    return;
  }

  let quoteIndex = 0;
  let useAltSprite = false;

  spriteBtn.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    useAltSprite = !useAltSprite;

    quoteText.textContent = quotes[quoteIndex];
    spriteImg.src = useAltSprite ? "assets/capri-alt.png" : "assets/capri.png";
    stageState.textContent = useAltSprite ? "ACTIVE" : "ONLINE";
  });
})();
