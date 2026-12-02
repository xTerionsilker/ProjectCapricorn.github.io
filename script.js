(() => {
  const quotes = [
    "«О, новый пользователь! Он думает, что управляет этим ПК. Как мило. Ну давай, посмотрим, кто кого быстрее выведет.»",
    "«Я не просто висю на экране — я слежу, чтобы ты не скучал. А если заскучаю я… ну, кнопки мыши иногда меняются местами.»",
    "«Никаких облаков и чужих серверов. Всё, что ты мне говоришь, остаётся между нами. Ну, или пока они не решат пошутить.»",
    "«Позовёшь голосом — сделаю вид, что слушаю. Кинешь через весь экран — отскочу и запомню.»",
    "«Хватит тыкать! Хотя нет, продолжай — мне нравится, как у тебя растёт шкала хаоса.»",
    "«Если что-то пойдёт не по плану, я сделаю вид, что так и было задумано. Это называется инициатива.»",
    "«Ладно, скачивай уже. Обещаю не переворачивать тебе монитор. Почти.»"
  ];

  const shardColors = ["#fe092b", "#0fff55", "#4280f1", "#f0f1f5"];

  const spriteBtn = document.getElementById("sprite-btn");
  const spriteImg = document.getElementById("capri-sprite");
  const heroStage = document.getElementById("hero-stage");
  const crosshair = document.getElementById("stage-crosshair");
  const quoteText = document.getElementById("quote-text");
  const quoteBox = document.getElementById("quote-box");
  const quoteSignal = document.getElementById("quote-signal");
  const stageState = document.getElementById("stage-state");
  const quoteCounter = document.getElementById("quote-counter");
  const chaosFill = document.getElementById("chaos-fill");
  const chaosValue = document.getElementById("chaos-value");
  const chaosPill = document.getElementById("chaos-pill");
  const particleLayer = document.getElementById("particle-layer");
  const btnShake = document.getElementById("btn-shake");
  const btnOverdrive = document.getElementById("btn-overdrive");
  const btnSpam = document.getElementById("btn-spam");

  let quoteIndex = 0;
  let useAltSprite = false;
  let chaosLevel = 0;
  let typeTimer = null;

  const typeQuote = (text) => {
    if (!quoteText) return;
    if (typeTimer) window.clearInterval(typeTimer);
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

  const spawnShards = (x, y, count = 12) => {
    if (!particleLayer) return;
    for (let i = 0; i < count; i += 1) {
      const shard = document.createElement("span");
      shard.className = "hud-shard";
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 45 + Math.random() * 95;
      shard.style.left = `${x}px`;
      shard.style.top = `${y}px`;
      shard.style.backgroundColor = shardColors[i % shardColors.length];
      shard.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      shard.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      shard.style.setProperty("--rot", `${Math.round(Math.random() * 360)}deg`);
      particleLayer.appendChild(shard);
      window.setTimeout(() => shard.remove(), 680);
    }
  };


  const triggerShake = () => {
    document.body.classList.remove("screen-shake");
    void document.body.offsetWidth;
    document.body.classList.add("screen-shake");
    window.setTimeout(() => document.body.classList.remove("screen-shake"), 380);
  };

  const setChaos = (next) => {
    chaosLevel = Math.max(0, Math.min(100, next));
    if (chaosFill) {
      chaosFill.style.width = `${chaosLevel}%`;
      chaosFill.style.backgroundColor = chaosLevel >= 75 ? "#fe092b" : chaosLevel >= 40 ? "#4280f1" : "#0fff55";
    }
    if (chaosValue) chaosValue.textContent = `${chaosLevel}%`;
    if (chaosPill) chaosPill.textContent = `ХАОС: ${chaosLevel}%`;

    if (chaosLevel >= 100) {
      document.body.classList.add("hud-overdrive");
      if (quoteSignal) quoteSignal.textContent = "OVERDRIVE // ROLLBACK IN 3S";
      triggerShake();
      window.setTimeout(() => {
        document.body.classList.remove("hud-overdrive");
        if (quoteSignal) quoteSignal.textContent = "VOICE_FEED // LIVE";
        setChaos(20);
      }, 3000);
    }
  };

  const advanceQuote = (clientX, clientY) => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    useAltSprite = !useAltSprite;
    typeQuote(quotes[quoteIndex]);

    if (spriteImg) {
      spriteImg.src = useAltSprite ? "assets/capri-alt.png" : "assets/capri.png";
      spriteImg.classList.remove("sprite-hit");
      void spriteImg.offsetWidth;
      spriteImg.classList.add("sprite-hit");
    }
    if (stageState) {
      stageState.textContent = useAltSprite ? "ACTIVE" : "ONLINE";
      stageState.classList.toggle("is-active", useAltSprite);
    }
    if (quoteCounter) {
      quoteCounter.textContent = `${String(quoteIndex + 1).padStart(2, "0")} / ${String(quotes.length).padStart(2, "0")}`;
    }
    if (quoteBox) {
      quoteBox.classList.add("quote-flash");
      window.setTimeout(() => quoteBox.classList.remove("quote-flash"), 220);
    }
    if (typeof clientX === "number" && typeof clientY === "number") {
      spawnShards(clientX, clientY, 14);
    }
    setChaos(chaosLevel + 20);
  };

  if (spriteBtn) {
    spriteBtn.addEventListener("click", (e) => advanceQuote(e.clientX, e.clientY));
  }

  if (heroStage && crosshair && spriteImg) {
    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      crosshair.style.left = `${x}px`;
      crosshair.style.top = `${y}px`;
      const dx = ((x / rect.width) - 0.5) * 14;
      const dy = ((y / rect.height) - 0.5) * 10;
      spriteImg.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    heroStage.addEventListener("mouseleave", () => {
      spriteImg.style.transform = "";
    });
  }

  if (btnShake) btnShake.addEventListener("click", () => { triggerShake(); setChaos(chaosLevel + 15); });
  if (btnOverdrive) btnOverdrive.addEventListener("click", () => {
    document.body.classList.toggle("hud-overdrive");
    setChaos(chaosLevel + 15);
  });
  if (btnSpam) btnSpam.addEventListener("click", () => advanceQuote(window.innerWidth * 0.65, 280));

  const reveals = document.querySelectorAll(".reveal-scroll");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();