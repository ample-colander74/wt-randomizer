/* ==========================================
   WT RANDOMIZER
   MILITARY DESIGN UPDATE
   VERSION 3.1.2 BETA
   ========================================== */

(function () {
  "use strict";

  if (window.WTDesign312Loaded) return;
  window.WTDesign312Loaded = true;

  const VERSION = "3.1.2 BETA";

  /* ==========================================
     ORIGINAL VECTOR ICONS
     ========================================== */

  const paths = {

    roulette: `
      <circle cx="16" cy="16" r="10.5"/>
      <circle cx="16" cy="16" r="5.2"/>
      <path d="
        M16 1.5V9
        M16 23V30.5
        M1.5 16H9
        M23 16H30.5
      "/>
      <circle cx="16" cy="16" r="1.5"
              fill="currentColor"
              stroke="none"/>
    `,

    filters: `
      <path d="
        M4 7H10
        M16 7H28
        M4 16H19
        M25 16H28
        M4 25H7
        M13 25H28
      "/>

      <circle cx="13" cy="7" r="3"/>
      <circle cx="22" cy="16" r="3"/>
      <circle cx="10" cy="25" r="3"/>
    `,

    tree: `
      <rect x="11" y="3"
            width="10" height="6" rx="1.5"/>

      <path d="
        M16 9V15
        M6 15H26
        M6 15V21
        M16 15V21
        M26 15V21
      "/>

      <rect x="2" y="21"
            width="8" height="7" rx="1.5"/>

      <rect x="12" y="21"
            width="8" height="7" rx="1.5"/>

      <rect x="22" y="21"
            width="8" height="7" rx="1.5"/>
    `,

    hangar: `
      <path d="
        M3 19
        L7 14
        H23
        L28 19
        Z
      "/>

      <path d="
        M9 14
        L12 9
        H19
        L22 14
      "/>

      <path d="
        M19 10H30
        M28 8.5V11.5
      "/>

      <path d="
        M3 19H28
        L26 25
        H6
        Z
      "/>

      <circle cx="9" cy="22" r="1.5"/>
      <circle cx="15.5" cy="22" r="1.5"/>
      <circle cx="22" cy="22" r="1.5"/>
    `,

    history: `
      <path d="
        M5 10
        A12 12 0 1 1 4.5 21
      "/>

      <path d="
        M5 3V10H12
      "/>

      <path d="
        M16 9V16L21 20
      "/>

      <circle cx="16" cy="16" r="1"
              fill="currentColor"/>
    `,

    shuffle: `
      <path d="
        M3 8H8
        C14 8 17 24 24 24
        H29
      "/>

      <path d="
        M24 19L29 24L24 29
      "/>

      <path d="
        M3 24H8
        C14 24 17 8 24 8
        H29
      "/>

      <path d="
        M24 3L29 8L24 13
      "/>
    `,

    lineup: `
      <path d="
        M3 8H9
        L11 11
        H1
        Z
        M5 6H8L9 8
        M8 6H13
        M2 11L3 14H10L11 11
      "/>

      <path d="
        M21 8H27
        L30 11
        H19
        Z
        M22 8L23 6H26
        M26 6H31
        M20 11L21 14H28L29 11
      "/>

      <path d="
        M7 23
        L11 19
        H21
        L25 23
        Z
      "/>

      <path d="
        M12 19L14 16H19L21 19
        M19 16H27
        M7 23L9 28H23L25 23
      "/>

      <circle cx="12" cy="25.5" r="1"/>
      <circle cx="16" cy="25.5" r="1"/>
      <circle cx="20" cy="25.5" r="1"/>
    `
  };

  function createIcon(name) {
    const svg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );

    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    svg.classList.add("wt-icon312");

    svg.innerHTML = paths[name] || "";

    return svg;
  }

  /* ==========================================
     DESIGN STYLES
     ========================================== */

  const style = document.createElement("style");

  style.id = "wt-design-312";

  style.textContent = `

  .wt-icon312 {
    display: inline-block;
    width: 25px;
    height: 25px;
    min-width: 25px;
    flex-shrink: 0;
    vertical-align: middle;
    pointer-events: none;
    overflow: visible;
  }

  /* BOTTOM NAVIGATION */

  body nav button[id^="nav-"].wt-nav312 {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    align-items: center !important;
    gap: 5px !important;
    min-width: 0;
    min-height: 59px;
    padding: 8px 2px !important;
    position: relative;
    box-sizing: border-box;
    font-weight: 650;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      color .2s ease,
      background-color .2s ease,
      transform .12s ease !important;
  }

  body nav button.wt-nav312 .wt-icon312 {
    display: block !important;
    width: 27px !important;
    height: 27px !important;
    min-width: 27px;
    margin: 0 !important;
    color: inherit !important;
    opacity: 1 !important;
    transition:
      transform .2s ease,
      color .2s ease;
  }

  body nav button.wt-nav312 .wt-nav-label312 {
    display: block;
    font-size: 11px !important;
    font-weight: 700 !important;
    line-height: 1.2;
    text-align: center;
    white-space: nowrap;
    color: inherit !important;
    letter-spacing: .1px;
    margin: 0 !important;
    padding: 0 !important;
  }

  body nav button.wt-nav312:active {
    transform: scale(.94);
  }

  body nav button.wt-nav312[aria-current="page"]
  .wt-icon312 {
    transform: translateY(-1px);
    stroke-width: 2.25;
  }

  html[data-wt-theme="dark"]
  body nav button.wt-nav312:not([aria-current="page"]) {
    color: #a7b5b0 !important;
  }

  html[data-wt-theme="dark"]
  body nav button.wt-nav312[aria-current="page"] {
    color: #ffb257 !important;
    background: rgba(243,154,55,.13) !important;
  }

  html[data-wt-theme="light"]
  body nav button.wt-nav312:not([aria-current="page"]) {
    color: #4c6051 !important;
  }

  html[data-wt-theme="light"]
  body nav button.wt-nav312[aria-current="page"] {
    color: #904300 !important;
    background: #ffe8cc !important;
  }

  /* MAIN ACTIONS */

  #home .wt-action-zone button.wt-action312 {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 12px !important;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition:
      transform .12s ease,
      box-shadow .2s ease,
      filter .2s ease;
  }

  #home .wt-action-zone button.wt-action312
  .wt-icon312 {
    width: 26px;
    height: 26px;
    min-width: 26px;
    margin: 0 !important;
    color: inherit !important;
  }

  #home .wt-action-zone button.wt-action312
  .wt-action-label312 {
    color: inherit !important;
    font-size: inherit;
    font-weight: inherit;
    line-height: 1.3;
    text-align: center;
  }

  #home .wt-action-zone button.wt-action312:active:not(:disabled) {
    transform: scale(.978);
    filter: brightness(.94);
  }

  #home .wt-action-zone button:disabled {
    cursor: default;
  }

  #home #roll.wt-action312 {
    border-radius: 11px !important;
    font-weight: 850 !important;
    letter-spacing: .45px;
  }

  html[data-wt-theme="dark"]
  #home #roll.wt-action312 {
    background: linear-gradient(
      180deg,
      #ffb456,
      #ec8b2e
    ) !important;

    color: #251708 !important;
    border: 1px solid #ffba66 !important;

    box-shadow:
      0 3px 0 #9d571c,
      0 5px 15px rgba(243,154,55,.13);
  }

  html[data-wt-theme="light"]
  #home #roll.wt-action312 {
    background: linear-gradient(
      180deg,
      #ffb65d,
      #ed902e
    ) !important;

    color: #281909 !important;
    border: 1px solid #d77c23 !important;

    box-shadow:
      0 3px 0 #bc6c20,
      0 5px 12px rgba(165,92,20,.12);
  }

  #home #roll.wt-action312:active:not(:disabled) {
    box-shadow: none !important;
  }

  #home .wt-action-zone
  button.wt-action312:not(.primary) {
    border-radius: 11px !important;
    font-weight: 720;
  }

  /* ROULETTE WINNER */

  #home #wtTrack > .wt-result312 {
    position: relative;
    z-index: 2;
    opacity: 1 !important;
  }

  html[data-wt-theme="dark"]
  #home #wtTrack > .wt-result312 {
    background: #49331d !important;
    border-color: #f5a344 !important;

    box-shadow:
      inset 0 0 0 2px #f3a044,
      inset 0 0 22px rgba(243,154,55,.15);

    color: #ffbd6c !important;
  }

  html[data-wt-theme="dark"]
  #home #wtTrack > .wt-result312 *,
  html[data-wt-theme="dark"]
  #home #wtTrack > .wt-result312 small {
    color: #ffca82 !important;
    opacity: 1 !important;
  }

  html[data-wt-theme="light"]
  #home #wtTrack > .wt-result312 {
    background: #ffebcd !important;
    border-color: #de7b1b !important;

    box-shadow:
      inset 0 0 0 2px #e18725,
      inset 0 0 15px rgba(228,134,32,.08);

    color: #803a00 !important;
  }

  html[data-wt-theme="light"]
  #home #wtTrack > .wt-result312 *,
  html[data-wt-theme="light"]
  #home #wtTrack > .wt-result312 small {
    color: #803a00 !important;
    opacity: 1 !important;
  }

  #home #wtTrack > .wt-result312 {
    animation: wtWinner312 .42s ease-out;
  }

  @keyframes wtWinner312 {
    0% {
      filter: brightness(1.32);
    }

    100% {
      filter: brightness(1);
    }
  }

  /* RESULT CARD */

  #home .hero #vehicle {
    letter-spacing: -.35px;
  }

  #home .hero #info {
    row-gap: 7px;
    column-gap: 7px;
  }

  #home .hero .wt-details {
    border-radius: 11px !important;
  }

  #home .hero .wt-details summary {
    min-height: 44px;
    box-sizing: border-box;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  #home .hero .wt-details[open]
  .wt-details-body {
    animation: wtDetails312 .23s ease-out;
  }

  @keyframes wtDetails312 {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* SMALL SCREENS */

  @media (max-width: 380px) {
    body nav button.wt-nav312 .wt-icon312 {
      width: 24px !important;
      height: 24px !important;
      min-width: 24px !important;
    }

    body nav button.wt-nav312 .wt-nav-label312 {
      font-size: 10px !important;
    }

    #home .wt-action-zone button.wt-action312 {
      gap: 8px !important;
    }

    #home .wt-action-zone button.wt-action312
    .wt-icon312 {
      width: 23px;
      height: 23px;
      min-width: 23px;
    }
  }

  @media (max-width: 340px) {
    body nav button.wt-nav312 .wt-nav-label312 {
      font-size: 9px !important;
    }

    body nav button.wt-nav312 .wt-icon312 {
      width: 22px !important;
      height: 22px !important;
      min-width: 22px !important;
    }
  }

  /* DESKTOP */

  @media (hover: hover) {
    body nav button.wt-nav312:hover .wt-icon312 {
      transform: translateY(-2px);
    }

    #home .wt-action-zone
    button.wt-action312:hover:not(:disabled) {
      filter: brightness(1.05);
    }
  }

  /* DISABLE INTERFACE EFFECTS */

  html.wt-no-effects .wt-icon312,
  html.wt-no-effects .wt-nav312,
  html.wt-no-effects .wt-action312,
  html.wt-no-effects #home #wtTrack > .wt-result312,
  html.wt-no-effects #home .wt-details-body {
    transition: none !important;
    animation: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    .wt-icon312,
    .wt-nav312,
    .wt-action312,
    #home #wtTrack > .wt-result312,
    #home .wt-details-body {
      transition: none !important;
      animation: none !important;
    }
  }

  `;

  document.head.appendChild(style);

  /* ==========================================
     TRANSLATION SUPPORT
     ========================================== */

  function translate312(value) {
    const language =
      document.getElementById("language")?.value || "ru";

    const index =
      language === "en" ? 1 :
      language === "es" ? 2 : 0;

    const parts = value.split("|");

    return parts[index] || parts[0];
  }

  /* ==========================================
     NAVIGATION
     ========================================== */

  const navigation = [
    {
      id: "home",
      icon: "roulette",
      label: "Рулетка|Roulette|Ruleta"
    },
    {
      id: "filters",
      icon: "filters",
      label: "Фильтры|Filters|Filtros"
    },
    {
      id: "tree",
      icon: "tree",
      label: "Каталог|Catalog|Catálogo"
    },
    {
      id: "hangar",
      icon: "hangar",
      label: "Ангар|Hangar|Hangar"
    },
    {
      id: "history",
      icon: "history",
      label: "История|History|Historial"
    }
  ];

  function buildNavigation() {
    for (const item of navigation) {

      const button = document.getElementById(
        "nav-" + item.id
      );

      if (!button) continue;

      button.classList.add("wt-nav312");

      button.removeAttribute("data-t");

      button.replaceChildren();

      const svg = createIcon(item.icon);

      const label = document.createElement("span");

      label.className = "wt-nav-label312";

      label.dataset.wtLabel312 = item.label;

      label.textContent = translate312(item.label);

      button.append(svg, label);

      button.setAttribute(
        "aria-label",
        label.textContent
      );
    }

    updateNavigation();
  }

  function updateNavigation() {
    for (const item of navigation) {

      const page = document.getElementById(item.id);

      const button = document.getElementById(
        "nav-" + item.id
      );

      if (!button || !page) continue;

      const active = page.classList.contains("active");

      if (active) {

        button.setAttribute("aria-current", "page");

      } else {

        button.removeAttribute("aria-current");

      }
    }
  }

  /* ==========================================
     ACTION BUTTONS
     ========================================== */

  function decorateAction(button, iconName, labelText) {
    if (!button) return;

    button.classList.add("wt-action312");

    button.removeAttribute("data-t");

    button.replaceChildren();

    const svg = createIcon(iconName);

    const label = document.createElement("span");

    label.className = "wt-action-label312";

    label.dataset.wtLabel312 = labelText;

    label.textContent = translate312(labelText);

    button.append(svg, label);

    button.setAttribute(
      "aria-label",
      label.textContent
    );
  }

  function buildActions() {

    const roll = document.getElementById("roll");

    const lineup = document.querySelector(
      '#home button[onclick*="setup("]'
    );

    decorateAction(
      roll,
      "shuffle",
      "ЗАПУСТИТЬ РУЛЕТКУ|ROLL VEHICLE|GIRAR RULETA"
    );

    decorateAction(
      lineup,
      "lineup",
      "Собрать сетап|Create lineup|Crear alineación"
    );
  }

  /* ==========================================
     INTERFACE TRANSLATION
     ========================================== */

  function translateDesign() {

    document.querySelectorAll(
      "[data-wt-label312]"
    ).forEach(function (element) {

      const value = element.dataset.wtLabel312;

      element.textContent = translate312(value);

      const button = element.closest("button");

      if (button) {
        button.setAttribute(
          "aria-label",
          element.textContent
        );
      }
    });

    updateNavigation();

    updateVersion();
  }

  /* ==========================================
     ROULETTE CENTER DETECTION
     ========================================== */

  let winnerTimer = null;

  let currentWinner = null;

  function clearWinner() {
    if (currentWinner) {

      currentWinner.classList.remove("wt-result312");

      currentWinner = null;
    }
  }

  function markWinner() {

    const track = document.getElementById("wtTrack");

    const windowElement = document.querySelector(
      "#home .wt-window"
    );

    const hero = document.querySelector("#home .hero");

    const home = document.getElementById("home");

    if (!track || !windowElement || !hero) return;

    if (!home?.classList.contains("active")) return;

    if (hero.classList.contains("wt-spinning")) return;

    if (typeof busy !== "undefined" && busy) return;

    if (typeof last !== "undefined" && !last) {
      clearWinner();
      return;
    }

    const windowRect =
      windowElement.getBoundingClientRect();

    if (windowRect.width < 10) return;

    const center =
      windowRect.left + windowRect.width / 2;

    let closest = null;

    let lowestDistance = Infinity;

    for (const cell of track.children) {

      const rect = cell.getBoundingClientRect();

      if (!rect.width) continue;

      const cellCenter = rect.left + rect.width / 2;

      const distance = Math.abs(
        center - cellCenter
      );

      if (distance < lowestDistance) {

        lowestDistance = distance;

        closest = cell;
      }
    }

    if (!closest) return;

    if (currentWinner === closest) return;

    clearWinner();

    closest.classList.add("wt-result312");

    currentWinner = closest;
  }

  function scheduleWinner(delay = 100) {

    clearTimeout(winnerTimer);

    winnerTimer = setTimeout(function () {

      requestAnimationFrame(markWinner);

    }, delay);
  }

  function observeRoulette() {

    const track = document.getElementById("wtTrack");

    const hero = document.querySelector("#home .hero");

    const vehicle = document.getElementById("vehicle");

    if (!track || !hero) return;

    const trackObserver = new MutationObserver(
      function () {

        clearWinner();

        scheduleWinner(160);

      }
    );

    trackObserver.observe(track, {
      childList: true
    });

    const heroObserver = new MutationObserver(
      function () {

        if (hero.classList.contains("wt-spinning")) {

          clearWinner();

          clearTimeout(winnerTimer);

        } else {

          scheduleWinner(120);

        }
      }
    );

    heroObserver.observe(hero, {
      attributes: true,
      attributeFilter: ["class"]
    });

    if (vehicle) {

      const resultObserver = new MutationObserver(
        function () {
          scheduleWinner(140);
        }
      );

      resultObserver.observe(vehicle, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    window.addEventListener("resize", function () {
      scheduleWinner(200);
    });

    window.addEventListener(
      "orientationchange",
      function () {
        scheduleWinner(350);
      }
    );

    scheduleWinner(250);
  }

  /* ==========================================
     PAGE OBSERVATION
     ========================================== */

  function observePages() {

    const observer = new MutationObserver(
      function () {

        updateNavigation();

        scheduleWinner(100);
      }
    );

    document.querySelectorAll(".page").forEach(
      function (page) {

        observer.observe(page, {
          attributes: true,
          attributeFilter: ["class"]
        });

      }
    );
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

      const versionNode =
        Array.from(footer.childNodes).find(
          function (node) {
            return (
              node.nodeType === Node.TEXT_NODE &&
              /WT RANDOMIZER/i.test(node.nodeValue)
            );
          }
        );

      if (versionNode) {

        versionNode.nodeValue =
          "WT RANDOMIZER • " + VERSION + " ";
      }
    }

    const aboutVersion = document.querySelector(
      ".wt-about-version"
    );

    if (aboutVersion) {

      aboutVersion.textContent =
        "GROUND FORCES • " + VERSION;
    }
  }

  /* ==========================================
     INITIALIZATION
     ========================================== */

  function initialize() {

    try {

      buildNavigation();

      observePages();

    } catch (error) {

      console.warn("Navigation design error", error);
    }

    try {

      buildActions();

    } catch (error) {

      console.warn("Action design error", error);
    }

    try {

      observeRoulette();

    } catch (error) {

      console.warn("Roulette design error", error);
    }

    const language = document.getElementById(
      "language"
    );

    if (language) {

      language.addEventListener(
        "change",
        function () {

          requestAnimationFrame(function () {

            buildNavigation();

            buildActions();

            translateDesign();

            scheduleWinner(150);
          });
        }
      );
    }

    translateDesign();

    updateVersion();

    console.info(
      "WT Randomizer Military Design 3.1.2 loaded"
    );
  }

  if (document.readyState === "complete") {

    initialize();

  } else {

    window.addEventListener("load", initialize, {
      once: true
    });
  }

})();
