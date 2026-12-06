(() => {
  const quotes = [
    "«О, новый пользователь. Он думает, что управляет этим ПК. Как мило. Давай посмотрим, кто быстрее выведет.»",
    "«Я не просто вишу на экране — я слежу, чтобы ты не скучал. А если заскучаю я… кнопки мыши иногда меняются местами.»",
    "«Никаких облаков и чужих серверов. Всё, что ты мне говоришь, остаётся между нами. Пока я не решила пошутить.»",
    "«Позовёшь голосом — сделаю вид, что слушаю. Кинешь через экран — отскочу и запомню.»",
    "«Хватит тыкать. Нет, продолжай — мне нравится, как растёт шкала хаоса.»",
    "«Если что-то пойдёт не по плану, я сделаю вид, что так и было задумано. Это называется инициатива.»",
    "«Ладно, скачивай уже. Обещаю не переворачивать монитор. Почти.»"
  ];

  const shardColors = ["#fe092b", "#0fff55", "#4280f1", "#f0f1f5"];
  const slowMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const spriteBtn = document.getElementById("sprite-btn");
  const spriteImg = document.getElementById("capri-sprite");
  const spriteWrap = document.getElementById("sprite-wrap");
  const entity = document.getElementById("entity");
  const crosshair = document.getElementById("entity-cross");
  const quoteText = document.getElementById("quote-text");
  const quoteSignal = document.getElementById("quote-signal");
  const entityState = document.getElementById("entity-state");
  const quoteCounter = document.getElementById("quote-counter");
  const chaosFill = document.getElementById("chaos-fill");
  const chaosValue = document.getElementById("chaos-value");
  const chaosChip = document.getElementById("chaos-chip");
  const shardLayer = document.getElementById("shard-layer");
  const btnShake = document.getElementById("btn-shake");
  const btnOverdrive = document.getElementById("btn-overdrive");
  const btnSpam = document.getElementById("btn-spam");

  let quoteIndex = 0;
  let alternateSprite = false;
  let chaosLevel = 0;
  let typeTimer = null;
  let overdriveTimer = null;
  const typeQuote = (text) => {
    if (!quoteText) return;
    if (typeTimer) window.clearInterval(typeTimer);
    if (slowMotion) {
      quoteText.textContent = text;
      return;
    }
    quoteText.textContent = "";
    let i = 0;
    typeTimer = window.setInterval(() => {
      quoteText.textContent += text[i];
      i += 1;
      if (i >= text.length) {
        window.clearInterval(typeTimer);
        typeTimer = null;
      }
    }, 14);
  };

  const spawnShards = (x, y, count = 14) => {
    if (!shardLayer || slowMotion) return;
    for (let i = 0; i < count; i += 1) {
      const shard = document.createElement("span");
      shard.className = "shard";
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const distance = 42 + Math.random() * 92;
      shard.style.left = `${x}px`;
      shard.style.top = `${y}px`;
      shard.style.backgroundColor = shardColors[i % shardColors.length];
      shard.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      shard.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      shard.style.setProperty("--rot", `${Math.round(Math.random() * 360)}deg`);
      shardLayer.appendChild(shard);
      window.setTimeout(() => shard.remove(), 700);
    }
  };

  const triggerShake = () => {
    if (slowMotion) return;
    document.body.classList.remove("screen-shake");
    void document.body.offsetWidth;
    document.body.classList.add("screen-shake");
    window.setTimeout(() => document.body.classList.remove("screen-shake"), 380);
  };
  const setChaos = (next) => {
    chaosLevel = Math.max(0, Math.min(100, next));
    const shown = String(chaosLevel).padStart(2, "0");
    if (chaosFill) {
      chaosFill.style.width = `${chaosLevel}%`;
      chaosFill.style.backgroundColor = chaosLevel >= 75 ? "#fe092b" : chaosLevel >= 40 ? "#4280f1" : "#0fff55";
    }
    if (chaosValue) chaosValue.textContent = `${shown}%`;
    if (chaosChip) chaosChip.textContent = `ХАОС ${shown}%`;

    if (chaosLevel >= 100) {
      document.body.classList.add("hud-overdrive");
      if (quoteSignal) quoteSignal.textContent = "OVERDRIVE // ROLLBACK 3S";
      triggerShake();
      if (overdriveTimer) window.clearTimeout(overdriveTimer);
      overdriveTimer = window.setTimeout(() => {
        document.body.classList.remove("hud-overdrive");
        if (quoteSignal) quoteSignal.textContent = "LIVE_FEED";
        setChaos(15);
      }, 3000);
    }
  };

  const advanceQuote = (clientX, clientY) => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    alternateSprite = !alternateSprite;
    typeQuote(quotes[quoteIndex]);

    if (spriteImg) {
      spriteImg.src = alternateSprite ? "assets/capri-alt.png" : "assets/capri.png";
      spriteImg.classList.remove("sprite-hit");
      void spriteImg.offsetWidth;
      spriteImg.classList.add("sprite-hit");
    }
    if (entityState) {
      entityState.textContent = alternateSprite ? "ACTIVE" : "ONLINE";
      entityState.classList.toggle("is-active", alternateSprite);
    }
    if (quoteCounter) {
      quoteCounter.textContent = `${String(quoteIndex + 1).padStart(2, "0")} / ${String(quotes.length).padStart(2, "0")}`;
    }
    if (quoteSignal) {
      quoteSignal.textContent = "REPLY_FEED";
      quoteSignal.classList.add("flash");
      window.setTimeout(() => {
        quoteSignal.classList.remove("flash");
        if (chaosLevel < 100) quoteSignal.textContent = "LIVE_FEED";
      }, 260);
    }
    if (typeof clientX === "number" && typeof clientY === "number") {
      spawnShards(clientX, clientY, 14);
    }
    setChaos(chaosLevel + 20);
  };
  if (spriteBtn) {
    spriteBtn.addEventListener("click", (event) => advanceQuote(event.clientX, event.clientY));
  }

  if (entity && crosshair && spriteWrap) {
    entity.addEventListener("mousemove", (event) => {
      const rect = entity.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      crosshair.style.left = `${x}px`;
      crosshair.style.top = `${y}px`;
      spriteWrap.style.setProperty("--par-x", `${((x / rect.width) - 0.5) * 12}px`);
      spriteWrap.style.setProperty("--par-y", `${((y / rect.height) - 0.5) * 8}px`);
    });
    entity.addEventListener("mouseleave", () => {
      spriteWrap.style.setProperty("--par-x", "0px");
      spriteWrap.style.setProperty("--par-y", "0px");
    });
  }

  if (btnShake) btnShake.addEventListener("click", () => { triggerShake(); setChaos(chaosLevel + 15); });
  if (btnOverdrive) btnOverdrive.addEventListener("click", () => {
    document.body.classList.toggle("hud-overdrive");
    setChaos(chaosLevel + 15);
  });
  if (btnSpam) btnSpam.addEventListener("click", () => advanceQuote(window.innerWidth * 0.62, 240));

  typeQuote(quotes[0]);
})();