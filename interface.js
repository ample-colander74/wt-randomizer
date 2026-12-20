/* ==========================================
   WT RANDOMIZER
   Interface & Stability Update
   Version 3.1.1 BETA
   ========================================== */

(function () {
  "use strict";

  if (window.WTInterface311Loaded) return;
  window.WTInterface311Loaded = true;

  const VERSION = "3.1.1 BETA";
  const STORAGE = "wt_interface_311";

  const defaults = {
    theme: "dark",
    effects: true
  };

  let settings = { ...defaults };

  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE) || "{}"
    );

    if (saved && typeof saved === "object") {
      settings = { ...defaults, ...saved };
    }
  } catch (error) {
    console.warn("Interface settings unavailable", error);
  }

  if (!["dark", "light", "system"].includes(settings.theme)) {
    settings.theme = "dark";
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        STORAGE,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.warn("Cannot save interface settings", error);
    }
  }

  /* ==========================================
     AUDIO RECOVERY
     ========================================== */

  const audioContexts = new Set();
  const wrappedConstructors = new Map();
  const pendingResume = new WeakMap();

  function registerAudioContext(context) {
    if (!context) return;

    audioContexts.add(context);

    context.addEventListener("statechange", function () {
      if (context.state === "closed") {
        audioContexts.delete(context);
      }
    });
  }

  function wrapAudioConstructor(name) {
    try {
      const Native = window[name];

      if (typeof Native !== "function") return;
      if (typeof Proxy !== "function") return;

      let Wrapped = wrappedConstructors.get(Native);

      if (!Wrapped) {
        Wrapped = new Proxy(Native, {
          construct(target, args, newTarget) {
            const context = Reflect.construct(
              target,
              args,
              newTarget
            );

            registerAudioContext(context);
            return context;
          }
        });

        wrappedConstructors.set(Native, Wrapped);
      }

      window[name] = Wrapped;
    } catch (error) {
      console.warn("Audio context hook unavailable", error);
    }
  }

  wrapAudioConstructor("AudioContext");
  wrapAudioConstructor("webkitAudioContext");

  function recoverSound(fromGesture = false) {
    if (document.hidden) return;

    for (const context of audioContexts) {
      try {
        if (context.state === "closed") {
          audioContexts.delete(context);
          continue;
        }

        if (context.state === "running") continue;

        const previous = pendingResume.get(context);

        if (previous && !fromGesture) continue;

        const resume = Promise.resolve(context.resume());

        pendingResume.set(context, resume);

        resume.catch(function () {
          // Safari may require another user gesture.
        }).finally(function () {
          if (pendingResume.get(context) === resume) {
            pendingResume.delete(context);
          }
        });
      } catch (error) {
        console.warn("Audio recovery failed", error);
      }
    }
  }

  document.addEventListener(
    "visibilitychange",
    function () {
      if (!document.hidden) {
        recoverSound();
      }
    }
  );

  window.addEventListener("pageshow", function () {
    recoverSound();
  });

  window.addEventListener("focus", function () {
    recoverSound();
  });

  document.addEventListener(
    "pointerdown",
    function () {
      recoverSound(true);
    },
    true
  );

  document.addEventListener(
    "touchend",
    function () {
      recoverSound(true);
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    "click",
    function () {
      recoverSound(true);
    },
    true
  );

  document.addEventListener(
    "keydown",
    function () {
      recoverSound(true);
    },
    true
  );

  window.WTRecoverSound = recoverSound;

  /* ==========================================
     THEMES
     ========================================== */

  const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
  );

  function applyTheme() {
    const actualTheme =
      settings.theme === "system"
        ? (systemTheme.matches ? "dark" : "light")
        : settings.theme;

    document.documentElement.dataset.wtTheme = actualTheme;

    document.documentElement.classList.toggle(
      "wt-no-effects",
      !settings.effects
    );

    let meta = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }

    meta.content =
      actualTheme === "dark" ? "#101416" : "#e7e9e5";

    document.documentElement.style.colorScheme =
      actualTheme;

    document.querySelectorAll(
      "[data-wt-theme-choice]"
    ).forEach(function (button) {
      const active =
        button.dataset.wtThemeChoice === settings.theme;

      button.classList.toggle("wt-selected", active);

      button.setAttribute(
        "aria-pressed",
        String(active)
      );
    });
  }

  if (systemTheme.addEventListener) {
    systemTheme.addEventListener("change", applyTheme);
  } else if (systemTheme.addListener) {
    systemTheme.addListener(applyTheme);
  }

  applyTheme();

  /* ==========================================
     INTERFACE STYLES
     ========================================== */

  const style = document.createElement("style");

  style.textContent = `

  html {
    -webkit-text-size-adjust: 100%;
  }

  body {
    -webkit-tap-highlight-color: transparent;
  }

  button, select, summary, input[type="checkbox"] {
    touch-action: manipulation;
  }

  html[data-wt-theme="light"] {
    --bg: #e7e9e5;
    --panel: #f8f9f6;
    --card: #ffffff;
    --line: #c3cbc2;
    --text: #202b27;
    --muted: #53645c;
    --orange: #d87515;
    --gold: #a85509;
    --green: #3c702c;
    --red: #b52e2e;
  }

  html[data-wt-theme="light"] body {
    background: var(--bg) !important;
    color: var(--text) !important;
  }

  html[data-wt-theme="light"] .header,
  html[data-wt-theme="light"] header,
  html[data-wt-theme="light"] nav {
    background: #f7f9f5 !important;
    color: var(--text) !important;
    border-color: var(--line) !important;
  }

  html[data-wt-theme="light"] .panel,
  html[data-wt-theme="light"] .hero,
  html[data-wt-theme="light"] .wt-roulette {
    background: var(--panel) !important;
    color: var(--text) !important;
    border-color: var(--line) !important;
    box-shadow: 0 3px 12px #243b2410;
  }

  html[data-wt-theme="light"] .card,
  html[data-wt-theme="light"] .stat,
  html[data-wt-theme="light"] .stats > div,
  html[data-wt-theme="light"] .wt-slot,
  html[data-wt-theme="light"] .wt-details {
    background: var(--card) !important;
    color: var(--text) !important;
    border-color: var(--line) !important;
  }

  html[data-wt-theme="light"] select,
  html[data-wt-theme="light"] input:not([type="checkbox"]):not([type="range"]),
  html[data-wt-theme="light"] textarea {
    color: var(--text) !important;
    background: #fff !important;
    border-color: var(--line) !important;
  }

  html[data-wt-theme="light"] button:not(.primary):not(.active):not(.wt-selected) {
    background: #edf0eb;
    color: var(--text);
    border-color: var(--line);
  }

  html[data-wt-theme="light"] nav button {
    background: transparent !important;
    color: var(--muted);
  }

  html[data-wt-theme="light"] nav button.active {
    color: #a64e00 !important;
  }

  html[data-wt-theme="light"] .primary {
    background: linear-gradient(180deg,#ffa94d,#ed8a24) !important;
    color: #211609 !important;
  }

  html[data-wt-theme="light"] .wt-window {
    background: #dce3db !important;
    border-color: var(--line) !important;
  }

  html[data-wt-theme="light"] .wt-window::before,
  html[data-wt-theme="light"] .wt-window::after {
    opacity: .15;
  }

  html[data-wt-theme="light"] #wtTrack > * {
    background: #ffffff;
    color: #233127;
    border-color: #b8c4b8;
  }

  html[data-wt-theme="light"] .hero::before,
  html[data-wt-theme="light"] .hero::after {
    opacity: .12;
  }

  html[data-wt-theme="light"] .muted,
  html[data-wt-theme="light"] .sub,
  html[data-wt-theme="light"] .wt-tiny-note {
    color: var(--muted) !important;
  }

  html[data-wt-theme="light"] .vehicle,
  html[data-wt-theme="light"] .logo {
    color: var(--text);
  }

  html[data-wt-theme="light"] .wt-detail-row {
    border-color: var(--line) !important;
  }

  html[data-wt-theme="light"] input[type="checkbox"],
  html[data-wt-theme="light"] input[type="range"] {
    accent-color: #ce7015;
  }

  .wt-header-tools {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
  }

  .wt-header-tools select {
    width: auto !important;
    min-width: 58px;
    max-width: 90px;
    margin: 0 !important;
  }

  .wt-gear {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    min-width: 42px;
    padding: 0 !important;
    margin: 0 !important;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--card);
    color: var(--text);
    cursor: pointer;
  }

  .wt-gear svg {
    width: 23px;
    height: 23px;
    transition: transform .25s ease;
  }

  .wt-gear:active svg {
    transform: rotate(45deg);
  }

  .wt-action-zone {
    display: grid;
    gap: 9px;
    margin: 12px 0;
    width: 100%;
  }

  .wt-action-zone > button {
    width: 100%;
    margin: 0 !important;
    min-height: 48px;
  }

  .wt-action-zone > .primary {
    min-height: 55px;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: .4px;
  }

  #wtSettings311 {
    width: min(460px, calc(100% - 24px));
    max-width: 460px;
    max-height: 88vh;
    max-height: 88dvh;
    box-sizing: border-box;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 18px;
    margin: auto;
    background: var(--panel);
    color: var(--text);
    overflow: auto;
    overscroll-behavior: contain;
    box-shadow: 0 24px 80px #0009;
    -webkit-overflow-scrolling: touch;
  }

  #wtSettings311::backdrop {
    background: rgba(0,0,0,.72);
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
  }

  #wtSettings311[open] {
    animation: wtSettingsOpen .20s ease-out;
  }

  @keyframes wtSettingsOpen {
    from {
      opacity: 0;
      transform: translateY(12px) scale(.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .wt-settings-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 16px;
    border-bottom: 1px solid var(--line);
    background: var(--panel);
    position: sticky;
    top: 0;
    z-index: 4;
  }

  .wt-settings-title {
    font-size: 15px;
    font-weight: 900;
    letter-spacing: .6px;
  }

  .wt-close {
    width: 38px;
    height: 38px;
    min-width: 38px;
    display: grid;
    place-items: center;
    font-size: 23px;
    border-radius: 9px;
    padding: 0;
    color: var(--text);
    background: var(--card);
    border: 1px solid var(--line);
  }

  .wt-settings-content {
    padding: 16px;
    padding-bottom: max(20px,env(safe-area-inset-bottom));
  }

  .wt-settings-section {
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
  }

  .wt-settings-section:first-child {
    padding-top: 0;
  }

  .wt-settings-section:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  .wt-section-title {
    font-size: 12px;
    font-weight: 850;
    letter-spacing: 1.1px;
    color: var(--orange);
    margin-bottom: 12px;
  }

  .wt-theme-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
  }

  .wt-theme-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 80px;
    padding: 12px 6px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--card);
    color: var(--text);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }

  .wt-theme-button:last-child {
    grid-column: 1 / -1;
    flex-direction: row;
    min-height: 48px;
  }

  .wt-theme-button svg {
    width: 25px;
    height: 25px;
  }

  .wt-theme-button.wt-selected {
    border-color: var(--orange) !important;
    background: rgba(243,154,55,.13) !important;
    color: var(--gold) !important;
  }

  .wt-setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-top: 15px;
    min-height: 38px;
    font-size: 14px;
  }

  .wt-setting-row input {
    width: 22px;
    height: 22px;
    accent-color: var(--orange);
    flex-shrink: 0;
  }

  .wt-settings-note {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.55;
    margin-top: 8px;
  }

  #wtSoundContainer311 > .panel {
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  .wt-about-name {
    font-weight: 900;
    font-size: 17px;
    letter-spacing: .6px;
  }

  .wt-about-version {
    color: var(--orange);
    font-size: 12px;
    font-weight: 700;
    margin: 4px 0 12px;
  }

  .wt-save-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    color: var(--green);
    font-size: 12px;
    margin-top: 18px;
  }

  .wt-no-effects .wt-gear svg,
  .wt-no-effects .wt-theme-button,
  .wt-no-effects #wtSettings311,
  .wt-no-effects .hero {
    transition: none !important;
    animation: none !important;
  }

  @media(max-width: 380px) {
    .wt-header-tools {
      gap: 5px;
    }

    .wt-header-tools select {
      min-width: 52px;
      max-width: 70px;
      font-size: 13px;
    }

    .wt-gear {
      width: 37px;
      min-width: 37px;
      height: 37px;
    }

    .wt-settings-title {
      font-size: 13px;
    }

    .wt-action-zone > .primary {
      font-size: 14px;
    }

    .header .logo {
      font-size: 16px;
    }
  }

  @media(prefers-reduced-motion: reduce) {
    #wtSettings311[open] {
      animation: none;
    }

    .wt-gear svg {
      transition: none;
    }
  }

  `;

  document.head.appendChild(style);

  /* ==========================================
     TRANSLATION
     ========================================== */

  function text(value) {
    const language =
      document.getElementById("language")?.value || "ru";

    const index =
      language === "es" ? 2 :
      language === "en" ? 1 : 0;

    const parts = value.split("|");

    return parts[index] || parts[0];
  }

  function translateInterface() {
    document.querySelectorAll(
      "[data-wt311-text]"
    ).forEach(function (node) {
      node.textContent = text(node.dataset.wt311Text);
    });

    const gear = document.getElementById("wtGear311");

    if (gear) {
      const label = text(
        "Настройки|Settings|Ajustes"
      );

      gear.title = label;
      gear.setAttribute("aria-label", label);
    }

    const close = document.getElementById(
      "wtSettingsClose311"
    );

    if (close) {
      close.setAttribute(
        "aria-label",
        text("Закрыть|Close|Cerrar")
      );
    }
  }

  /* ==========================================
     ORIGINAL SVG INTERFACE ICONS
     ========================================== */

  function icon(paths) {
    return `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.8"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">
        ${paths}
      </svg>
    `;
  }

  const gearIcon = icon(`
    <path d="
      M10 3h4l.6 2.4 2 .9 2.2-1.1
      2 3.4-1.8 1.6v3.6l1.8 1.6
      -2 3.4-2.2-1.1-2 .9L14 21h-4
      l-.6-2.4-2-.9-2.2 1.1-2-3.4
      L5 13.8v-3.6L3.2 8.6l2-3.4
      2.2 1.1 2-.9L10 3Z
    "/>
    <circle cx="12" cy="12" r="3.5"/>
  `);

  const moonIcon = icon(`
    <path d="
      M20.5 14.2A9 9 0 0 1 9.8 3.5
      9 9 0 1 0 20.5 14.2Z
    "/>
  `);

  const sunIcon = icon(`
    <circle cx="12" cy="12" r="4"/>
    <path d="
      M12 2v2M12 20v2M2 12h2M20 12h2
      M5 5l1.5 1.5M17.5 17.5L19 19
      M5 19l1.5-1.5M17.5 6.5L19 5
    "/>
  `);

  const deviceIcon = icon(`
    <rect x="5" y="2" width="14"
          height="20" rx="3"/>
    <path d="M10 18h4"/>
  `);

  /* ==========================================
     ROULETTE BUTTON POSITION
     ========================================== */

  function moveActions() {
    const roll = document.getElementById("roll");
    const hero = document.querySelector("#home .hero");

    if (!roll || !hero) return;

    const lineup = document.querySelector(
      '#home button[onclick*="setup("]'
    );

    const actions = document.createElement("div");

    actions.className = "wt-action-zone";
    actions.id = "wtActions311";

    hero.parentNode.insertBefore(actions, hero);

    actions.appendChild(roll);

    if (lineup) {
      actions.appendChild(lineup);
    }
  }

  /* ==========================================
     SETTINGS WINDOW
     ========================================== */

  function createSettings() {
    const language = document.getElementById("language");

    if (!language) return;

    const tools = document.createElement("div");
    tools.className = "wt-header-tools";

    language.parentNode.insertBefore(tools, language);
    tools.appendChild(language);

    const gear = document.createElement("button");

    gear.id = "wtGear311";
    gear.className = "wt-gear";
    gear.type = "button";
    gear.innerHTML = gearIcon;

    tools.appendChild(gear);

    const dialog = document.createElement("dialog");

    dialog.id = "wtSettings311";

    dialog.setAttribute(
      "aria-labelledby",
      "wtSettingsTitle311"
    );

    dialog.innerHTML = `

      <div class="wt-settings-header">

        <div id="wtSettingsTitle311"
             class="wt-settings-title"
             data-wt311-text="СИСТЕМНЫЕ НАСТРОЙКИ|SYSTEM SETTINGS|AJUSTES DEL SISTEMA">
        </div>

        <button type="button"
                class="wt-close"
                id="wtSettingsClose311">
          ×
        </button>

      </div>

      <div class="wt-settings-content">

        <section class="wt-settings-section">

          <div class="wt-section-title"
               data-wt311-text="ОФОРМЛЕНИЕ|APPEARANCE|APARIENCIA">
          </div>

          <div class="wt-theme-grid">

            <button type="button"
                    class="wt-theme-button"
                    data-wt-theme-choice="dark">

              ${moonIcon}

              <span data-wt311-text="Тёмная|Dark|Oscuro">
              </span>

            </button>

            <button type="button"
                    class="wt-theme-button"
                    data-wt-theme-choice="light">

              ${sunIcon}

              <span data-wt311-text="Светлая|Light|Claro">
              </span>

            </button>

            <button type="button"
                    class="wt-theme-button"
                    data-wt-theme-choice="system">

              ${deviceIcon}

              <span data-wt311-text="Как на устройстве|System default|Seguir el sistema">
              </span>

            </button>

          </div>

          <label class="wt-setting-row">

            <span data-wt311-text="Эффекты интерфейса|Interface effects|Efectos de interfaz">
            </span>

            <input type="checkbox"
                   id="wtEffects311">

          </label>

          <div class="wt-settings-note"
               data-wt311-text="Настройки анимации рулетки находятся на главной странице.|Roulette animation settings are on the home page.|Los ajustes de animación de la ruleta están en la página principal.">
          </div>

        </section>

        <section class="wt-settings-section"
                 id="wtAudioSection311">

          <div class="wt-section-title"
               data-wt311-text="ЗВУК|AUDIO|SONIDO">
          </div>

          <div id="wtSoundContainer311"></div>

          <div class="wt-settings-note"
               id="wtSoundNote311"
               data-wt311-text="Если звук приостановлен системой, нажмите на рулетку для восстановления.|If the system pauses audio, tap the roulette to resume.|Si el sistema pausa el sonido, pulsa la ruleta para reanudarlo.">
          </div>

        </section>

        <section class="wt-settings-section">

          <div class="wt-section-title"
               data-wt311-text="О ПРИЛОЖЕНИИ|ABOUT|ACERCA DE">
          </div>

          <div class="wt-about-name">
            WT RANDOMIZER
          </div>

          <div class="wt-about-version">
            GROUND FORCES • ${VERSION}
          </div>

          <div class="wt-settings-note"
               data-wt311-text="Независимый фанатский проект для игроков War Thunder. Не является официальным продуктом Gaijin Entertainment.|An independent fan project for War Thunder players. Not an official Gaijin Entertainment product.|Proyecto independiente para jugadores de War Thunder. No es un producto oficial de Gaijin Entertainment.">
          </div>

          <div class="wt-settings-note"
               data-wt311-text="Данные ангара и настройки сохраняются на этом устройстве.|Hangar data and preferences are stored on this device.|Los datos del hangar y los ajustes se guardan en este dispositivo.">
          </div>

        </section>

        <div class="wt-save-indicator">

          <span>✓</span>

          <span data-wt311-text="Автоматическое сохранение настроек|Automatic settings saving|Guardado automático de ajustes">
          </span>

        </div>

      </div>

    `;

    document.body.appendChild(dialog);

    const close = document.getElementById(
      "wtSettingsClose311"
    );

    const effects = document.getElementById(
      "wtEffects311"
    );

    effects.checked = settings.effects;

    effects.addEventListener("change", function () {
      settings.effects = effects.checked;
      saveSettings();
      applyTheme();
    });

    dialog.querySelectorAll(
      "[data-wt-theme-choice]"
    ).forEach(function (button) {
      button.addEventListener("click", function () {
        settings.theme = button.dataset.wtThemeChoice;

        saveSettings();
        applyTheme();
      });
    });

    let oldOverflow = "";

    gear.addEventListener("click", function () {
      if (dialog.open) return;

      translateInterface();
      applyTheme();

      oldOverflow = document.body.style.overflow;

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
        document.body.style.overflow = "hidden";
        dialog.scrollTop = 0;
      } else {
        dialog.setAttribute("open", "");
        dialog.style.position = "fixed";
        dialog.style.inset = "0";
        dialog.style.zIndex = "9999";
      }
    });

    function closeSettings() {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        document.body.style.overflow = oldOverflow;
      }
    }

    close.addEventListener("click", closeSettings);

    dialog.addEventListener("close", function () {
      document.body.style.overflow = oldOverflow;
      gear.focus({ preventScroll: true });
    });

    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        closeSettings();
      }
    });

    dialog.addEventListener("keydown", function (event) {
      event.stopPropagation();
    });

    language.addEventListener(
      "change",
      translateInterface
    );

    translateInterface();
    applyTheme();
  }

  /* ==========================================
     MOVE EXISTING SOUND CONTROLS
     ========================================== */

  function moveSoundControls() {
    const sound = document.querySelector(".wt-volume");

    const target = document.getElementById(
      "wtSoundContainer311"
    );

    const section = document.getElementById(
      "wtAudioSection311"
    );

    if (!target || !section) return;

    if (!sound) {
      section.hidden = true;
      return;
    }

    const panel = sound.closest(".panel");

    if (!panel) {
      section.hidden = true;
      return;
    }

    // Do not move original roulette or filter panels.
    const unrelatedControls = panel.querySelector(
      '#animation, #repeat, #size, #spread, #premium, ' +
      '#min, #max, #summary, #wtDuration, ' +
      '[data-duration], [data-seconds]'
    );

    const durationControls = Array.from(
      panel.querySelectorAll("select, button, input")
    ).some(function (element) {
      const attributes = [
        element.id,
        element.className,
        element.name
      ].join(" ");

      return /duration|speed|seconds|slots|spread/i.test(
        attributes
      );
    });

    const durationText = Array.from(
      panel.querySelectorAll("button, label, select")
    ).some(function (element) {
      return /продолжительность|длительность|duration|duración|^\s*(2|5|8)\s*(с|s|сек|sec)\.?\s*$/i.test(
        element.textContent.trim()
      );
    });

    if (
      unrelatedControls ||
      durationControls ||
      durationText
    ) {
      // Keep mixed panels in their original location.
      const note = document.getElementById(
        "wtSoundNote311"
      );

      if (note) {
        note.dataset.wt311Text =
          "Настройки звука пока доступны на главной странице.|Audio settings are currently on the home page.|Los ajustes de sonido están en la página principal.";
      }

      translateInterface();
      return;
    }

    target.appendChild(panel);
  }

  /* ==========================================
     VERSION
     ========================================== */

  function updateVersion() {
    const subtitle = document.querySelector(".sub");

    if (subtitle) {
      subtitle.textContent =
        "GROUND FORCES • " + VERSION;
    }

    const footer = document.querySelector("footer");

    if (footer) {
      const node = Array.from(footer.childNodes).find(
        function (item) {
          return (
            item.nodeType === Node.TEXT_NODE &&
            /WT RANDOMIZER/i.test(item.nodeValue)
          );
        }
      );

      if (node) {
        node.nodeValue =
          "WT RANDOMIZER • " + VERSION + " ";
      }
    }
  }

  /* ==========================================
     INITIALIZATION
     ========================================== */

  function initialize() {
    try {
      moveActions();
    } catch (error) {
      console.warn("Action layout error", error);
    }

    try {
      createSettings();
      moveSoundControls();
    } catch (error) {
      console.warn("Settings interface error", error);
    }

    try {
      updateVersion();
      applyTheme();
      translateInterface();
    } catch (error) {
      console.warn("Interface initialization error", error);
    }

    console.info(
      "WT Randomizer " + VERSION +
      " interface initialized"
    );
  }

  if (document.readyState === "loading" ||
      document.readyState === "interactive") {
    document.addEventListener(
      "DOMContentLoaded",
      initialize,
      { once: true }
    );
  } else {
    initialize();
  }

})();
