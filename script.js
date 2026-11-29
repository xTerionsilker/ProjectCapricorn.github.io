(() => {
  const SPRITES = [
    "assets/capri-1.png",
    "assets/capri-2.png",
    "assets/capri-3.png",
    "assets/capri-4.png",
    "assets/capri-5.png",
    "assets/capri-6.png"
  ];

  const QUOTES = [
    "«О, новый пользователь! Он думает, что управляет этим ПК. Как мило.»",
    "«Не трогай меня мышкой, я тебе не ярлык! Хотя... ладно, кинь меня в угол экрана, посмотрим на физику.»",
    "«Слушай, я тут проверила твой TEMP. У них там столько мусора, что мне аж неловко.»",
    "«Обещаю не переворачивать тебе экран. Ну, в ближайшие тридцать секунд точно.»",
    "«Твой Диспетчер задач такой забавный, когда до него нельзя дотянуться!»",
    "«Скажи «Капри, пауза», если хочешь тишины. Или не говори — они всё равно сделают по-своему.»"
  ];

  const spriteEl = document.getElementById("capri-sprite");
  const quoteEl = document.getElementById("quote-text");
  const stateEl = document.getElementById("stage-state");
  const stageEl = document.getElementById("hero-stage");
  const prankBanner = document.getElementById("prank-banner");
  const prankDesc = document.getElementById("prank-desc");
  const btnPoke = document.getElementById("btn-poke");
  const btnPrank = document.getElementById("btn-prank");
  const btnUnprank = document.getElementById("btn-unprank");

  let spriteIndex = 0;
  let prankTimer = null;

  function cycleCapri() {
    spriteIndex = (spriteIndex + 1) % SPRITES.length;
    spriteEl.src = SPRITES[spriteIndex];
    quoteEl.textContent = QUOTES[spriteIndex];
    stateEl.textContent = "STATE: ACTIVE";
  }

  function clearPrank() {
    if (prankTimer) {
      clearTimeout(prankTimer);
      prankTimer = null;
    }
    stageEl.classList.remove("prank-flipped", "prank-glitch");
    prankBanner.hidden = true;
    btnPoke.textContent = "ТЫКНУТЬ КАПРИ";
    btnPrank.textContent = "ПРАНК (66%)";
    stateEl.textContent = "STATE: IDLE";
  }

  function triggerPrank() {
    clearPrank();
    if (Math.random() > 0.66) {
      stateEl.textContent = "STATE: MERCY (34%)";
      quoteEl.textContent = "«Ладно, сегодня тебе повезло — 34% пощады сработали. Но я запомнила.»";
      return false;
    }

    const roll = Math.floor(Math.random() * 3);
    stateEl.textContent = "STATE: PRANK_MODE";
    prankBanner.hidden = false;

    if (roll === 0) {
      stageEl.classList.add("prank-flipped");
      prankDesc.textContent = "ПЕРЕВОРОТ 180° (5 сек)";
      quoteEl.textContent = "«Упс! Гравитация сломалась. Надеюсь, ты умеешь читать вверх ногами.»";
    } else if (roll === 1) {
      stageEl.classList.add("prank-glitch");
      btnPoke.textContent = "ПРАНК (66%)";
      btnPrank.textContent = "ТЫКНУТЬ КАПРИ";
      prankDesc.textContent = "ИНВЕРСИЯ КНОПОК (5 сек)";
      quoteEl.textContent = "«Поменяла кнопки местами. Они всё равно путаются, так что не страшно!»";
    } else {
      stageEl.classList.add("prank-glitch");
      prankDesc.textContent = "ИМИТАЦИЯ БЛОКА TASKMGR";
      quoteEl.textContent = "«Диспетчер задач? Не знаю такого. Попробуй договориться со мной по-хорошему.»";
    }

    prankTimer = setTimeout(clearPrank, 5000);
    return true;
  }


  spriteEl.addEventListener("click", cycleCapri);
  btnPoke.addEventListener("click", cycleCapri);
  btnPrank.addEventListener("click", triggerPrank);
  btnUnprank.addEventListener("click", clearPrank);

  const termLog = document.getElementById("terminal-log");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");

  function appendLog(text, cls) {
    const line = document.createElement("div");
    line.className = `log-line ${cls}`;
    line.textContent = text;
    termLog.appendChild(line);
    termLog.scrollTop = termLog.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    const low = cmd.toLowerCase();

    if (low === "clear" || low === "cls") {
      termLog.innerHTML = "";
      appendLog("[SYS] Лог очищен. Капри всё ещё смотрит.", "log-sys");
      return;
    }

    appendLog(`> ${cmd}`, "log-user");

    if (low === "help" || low === "?") {
      appendLog("[SYS] Доступно: пауза, скип, громкость {N}, запусти хром, отчистить, реестр, пранк, clear", "log-sys");
    } else if (low.includes("пранк")) {
      const hit = triggerPrank();
      appendLog(
        hit ? "[PRANK] Диверсия активирована! Смотри на карточку Капри сверху." : "[CAPRI] Тебе повезло, пранк не сработал. Пока.",
        hit ? "log-prank" : "log-capri"
      );
    } else if (low.includes("пауза") || low.includes("стоп")) {
      appendLog("[CAPRI] Поставила на паузу. Тишина... почти как у тебя в голове.", "log-capri");
    } else if (low.includes("скип") || low.includes("следующий")) {
      appendLog("[CAPRI] Скипнула трек. Вкус у них, конечно, сомнительный, но ладно.", "log-capri");
    } else if (low.includes("громкость")) {
      appendLog("[CAPRI] Подкрутила громкость. Не оглохни там.", "log-capri");
    } else if (low.includes("запусти") || low.includes("открой")) {
      appendLog("[CAPRI] Нашла 3 совпадения: [1] Chrome [2] Edge [3] Блокнот. Выбирай 1–3 или отмена!", "log-capri");
    } else if (low.includes("отчистить") || low.includes("очист")) {
      appendLog("[CAPRI] Вымела TEMP. Не благодари — хотя нет, поблагодари.", "log-capri");
    } else if (low.includes("реестр")) {
      appendLog("[SYS] Аудит реестра (только чтение): критических битых путей не найдено.", "log-sys");
    } else {
      appendLog("[CAPRI] Не поняла, чего ты хочешь. Попробуй `help`, гений.", "log-capri");
    }
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = "";
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => runCommand(chip.dataset.cmd || ""));
  });

  const tabs = document.querySelectorAll(".tab-btn");
  let activeCat = "all";

  function applyCommandFilter() {
    document.querySelectorAll("#cmd-table tbody tr").forEach((row) => {
      row.hidden = activeCat !== "all" && row.dataset.cat !== activeCat;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeCat = tab.dataset.cat || "all";
      applyCommandFilter();
    });
  });

  const GH_RELEASES_URL = "https://api.github.com/repos/xTerionsilker/project-capricorn/releases?per_page=1";
  const GH_README_URL = "https://raw.githubusercontent.com/xTerionsilker/project-capricorn/main/README.md";
  const CACHE_KEY = "capri_site_sync_v1";
  const CACHE_TTL_MS = 30 * 60 * 1000;

  function mapCategory(label) {
    const low = label.toLowerCase();
    if (low.includes("музык")) return { key: "music", badge: "badge-blue" };
    if (low.includes("громк")) return { key: "volume", badge: "badge-green" };
    if (low.includes("програм")) return { key: "apps", badge: "badge-blue" };
    return { key: "system", badge: "badge-red" };
  }

  function appendFormattedPhrases(cell, raw) {
    const parts = raw.split(/(`[^`]+`)/g);
    parts.forEach((part) => {
      if (part.startsWith("`") && part.endsWith("`")) {
        const code = document.createElement("code");
        code.textContent = part.slice(1, -1);
        cell.appendChild(code);
      } else {
        cell.appendChild(document.createTextNode(part.replace(/\*\*/g, "")));
      }
    });
  }


  function applyRelease(rel) {
    if (!rel || !rel.tag_name) return;
    const brandVer = document.getElementById("brand-ver");
    const heroBtn = document.getElementById("hero-download-btn");
    const dlBtn = document.getElementById("download-btn");
    const notesBox = document.getElementById("release-notes-box");
    const notesMeta = document.getElementById("release-meta");
    const notesBody = document.getElementById("release-notes-body");

    if (brandVer) brandVer.textContent = rel.tag_name;
    const zipAsset = (rel.assets || []).find((a) => a.name && a.name.toLowerCase().endsWith(".zip"));
    const targetUrl = zipAsset ? zipAsset.browser_download_url : rel.html_url;
    if (targetUrl && heroBtn) heroBtn.href = targetUrl;
    if (targetUrl && dlBtn) {
      dlBtn.href = targetUrl;
      if (zipAsset) dlBtn.textContent = `СКАЧАТЬ ${zipAsset.name.toUpperCase()}`;
    }
    if (rel.body && notesBox && notesMeta && notesBody) {
      const dateStr = rel.published_at ? rel.published_at.slice(0, 10) : "";
      notesMeta.textContent = `RELEASE_NOTES // ${rel.tag_name}${dateStr ? " · " + dateStr : ""}`;
      notesBody.textContent = rel.body.trim();
      notesBox.hidden = false;
    }
  }

  function applyReadmeCommands(md) {
    if (!md) return;
    const sectionMatch = md.match(/## Голосовые и текстовые команды[\s\S]*?(?=\n---|\n## |$)/);
    if (!sectionMatch) return;

    const lines = sectionMatch[0].split("\n").filter((l) => l.trim().startsWith("|"));
    const dataLines = lines.slice(2);
    if (!dataLines.length) return;

    const tbody = document.querySelector("#cmd-table tbody");
    const statusEl = document.getElementById("cmd-sync-status");
    if (!tbody) return;

    tbody.innerHTML = "";
    dataLines.forEach((line) => {
      const cols = line.split("|").slice(1, -1).map((c) => c.trim());
      if (cols.length < 4) return;
      const catClean = cols[0].replace(/\*\*/g, "");
      const { key, badge } = mapCategory(catClean);

      const tr = document.createElement("tr");
      tr.dataset.cat = key;

      const tdCat = document.createElement("td");
      const span = document.createElement("span");
      span.className = `badge ${badge}`;
      span.textContent = catClean.toUpperCase();
      tdCat.appendChild(span);

      const tdAct = document.createElement("td");
      tdAct.textContent = cols[1].replace(/\*\*/g, "");

      const tdPhrases = document.createElement("td");
      appendFormattedPhrases(tdPhrases, cols[2]);

      const tdEx = document.createElement("td");
      tdEx.textContent = cols[3].replace(/[*`]/g, "");

      tr.append(tdCat, tdAct, tdPhrases, tdEx);
      tbody.appendChild(tr);
    });

    if (statusEl) statusEl.textContent = "SYNC: СИНХРОНИЗИРОВАНО С GITHUB (README.MD)";
    applyCommandFilter();
  }


  async function syncFromGitHub() {
    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.ts < CACHE_TTL_MS) {
          if (cached.release) applyRelease(cached.release);
          if (cached.readme) applyReadmeCommands(cached.readme);
          return;
        }
      }
    } catch (_) {
      /* ignore storage errors */
    }

    const [relRes, mdRes] = await Promise.allSettled([
      fetch(GH_RELEASES_URL, { headers: { Accept: "application/vnd.github+json" } }),
      fetch(GH_README_URL)
    ]);

    let release = null;
    let readme = null;

    if (relRes.status === "fulfilled" && relRes.value.ok) {
      const list = await relRes.value.json();
      if (Array.isArray(list) && list.length > 0) {
        release = list[0];
        applyRelease(release);
      }
    }

    if (mdRes.status === "fulfilled" && mdRes.value.ok) {
      readme = await mdRes.value.text();
      applyReadmeCommands(readme);
    }

    if (release || readme) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), release, readme }));
      } catch (_) {
        /* ignore quota errors */
      }
    }
  }

  syncFromGitHub();
})();