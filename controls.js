/* ==========================================
   WT RANDOMIZER 3.1.2.2
   MAIN CONTROLS FIX
   ========================================== */

(function () {
  "use strict";

  if (window.WTControls3122) return;
  window.WTControls3122 = true;

  const STORAGE = "wt_roulette_310";

  const style = document.createElement("style");

  style.textContent = `

  /* LIGHT THEME - NORMAL BUTTONS */

  html[data-wt-theme="light"]
  body #home button.wt-choice3122 {

    background: #edf1eb !important;
    color: #26372b !important;

    border: 1px solid #bdc9bc !important;

    border-radius: 9px !important;

    box-shadow: none !important;

    font-weight: 650 !important;

    transition:
      background-color .15s ease,
      color .15s ease,
      border-color .15s ease,
      box-shadow .15s ease;

    -webkit-tap-highlight-color: transparent;
  }

  /* LIGHT THEME - SELECTED BUTTONS */

  html[data-wt-theme="light"]
  body #home button.wt-choice3122.wt-chosen3122 {

    background: linear-gradient(
      180deg,
      #ffbd70,
      #f3a345
    ) !important;

    color: #382008 !important;

    border-color: #c66b12 !important;

    box-shadow:
      inset 0 0 0 1px #d77b1a,
      0 2px 4px rgba(153,80,12,.14)
      !important;

    font-weight: 800 !important;

    opacity: 1 !important;
  }

  html[data-wt-theme="light"]
  body #home button.wt-choice3122.wt-chosen3122 * {

    color: #382008 !important;
    opacity: 1 !important;
  }

  /* BUTTON PRESS */

  body #home button.wt-choice3122:active:not(:disabled) {

    transform: scale(.96);
    filter: brightness(.94);
  }

  body #home button.wt-choice3122:disabled {

    cursor: default;
  }

  /* VOLUME VALUE */

  html[data-wt-theme="light"]
  body .wt-volume {

    color: #914600 !important;
  }

  html[data-wt-theme="light"]
  body .wt-volume :is(
    span,
    strong,
    b,
    output
  ),

  html[data-wt-theme="light"]
  body .wt-volume-value,

  html[data-wt-theme="light"]
  body #wtVolumeValue,

  html[data-wt-theme="light"]
  body #wtVolumeLabel,

  html[data-wt-theme="light"]
  body .wt-percent3122 {

    color: #914600 !important;
    font-weight: 800 !important;
    opacity: 1 !important;
  }

  /* ACCESSIBILITY */

  html.wt-no-effects
  body #home button.wt-choice3122 {

    transition: none !important;
  }

  @media (prefers-reduced-motion: reduce) {

    body #home button.wt-choice3122 {

      transition: none !important;
    }
  }

  `;

  document.head.appendChild(style);

  function readSettings() {

    try {

      const data = JSON.parse(
        localStorage.getItem(STORAGE) || "{}"
      );

      return data && typeof data === "object"
        ? data
        : {};

    } catch {

      return {};
    }
  }

  const groups = [

    {
      key: "duration",
      values: [2, 5, 8]
    },

    {
      key: "slots",
      values: [2, 3, 4, 5, 6]
    },

    {
      key: "spread",
      values: [0.3, 0.4, 0.7, 1]
    }

  ];

  function getNumber(button) {

    const text = button.textContent
      .trim()
      .replace(",", ".");

    const match = text.match(
      /^(\d+(?:\.\d+)?)\s*(?:сек\.?|с\.?|s\.?|sec\.?|seg\.?|seconds?|segundos?)?$/i
    );

    return match ? Number(match[1]) : NaN;
  }

  function findGroup(buttons) {

    const numbers = buttons.map(getNumber);

    return groups.find(function (group) {

      return (
        group.values.length === numbers.length &&
        group.values.every(function (value, index) {
          return value === numbers[index];
        })
      );

    });
  }

  function updateControls() {

    const home = document.getElementById("home");

    if (!home) return;

    const settings = readSettings();

    const parents = new Set();

    home.querySelectorAll("button").forEach(
      function (button) {

        if (!Number.isFinite(getNumber(button))) {
          return;
        }

        let parent = button.parentElement;

        for (
          let level = 0;
          parent && parent !== home && level < 3;
          level++
        ) {

          parents.add(parent);

          parent = parent.parentElement;
        }
      }
    );

    for (const parent of parents) {

      const buttons = Array.from(
        parent.querySelectorAll("button")
      ).filter(function (button) {

        return Number.isFinite(getNumber(button));

      });

      const group = findGroup(buttons);

      if (!group) continue;

      const storedValue = settings[group.key];

      if (storedValue == null) continue;

      const selected = Number(storedValue);

      if (!group.values.includes(selected)) {
        continue;
      }

      buttons.forEach(function (button) {

        const selectedButton =
          getNumber(button) === selected;

        button.classList.add("wt-choice3122");

        button.classList.toggle(
          "wt-chosen3122",
          selectedButton
        );

        button.setAttribute(
          "aria-pressed",
          String(selectedButton)
        );

      });
    }

    /* Volume percentage */

    const volume = document.querySelector(
      ".wt-volume"
    );

    if (volume) {

      const panel = volume.closest(".panel")
        || volume.parentElement;

      if (panel) {

        panel.querySelectorAll(
          "span, b, strong, output, div"
        ).forEach(function (element) {

          if (
            element.childElementCount === 0 &&
            /^\d{1,3}\s*%$/.test(
              element.textContent.trim()
            )
          ) {

            element.classList.add(
              "wt-percent3122"
            );
          }
        });
      }
    }
  }

  let scheduled = false;

  function scheduleUpdate() {

    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(function () {

      scheduled = false;

      updateControls();

    });
  }

  function initialize() {

    const home = document.getElementById("home");

    if (!home) return;

    updateControls();

    document.addEventListener(
      "click",
      function (event) {

        const button = event.target.closest(
          "#home button"
        );

        if (!button) return;

        scheduleUpdate();

        setTimeout(updateControls, 100);

      },
      true
    );

    document.addEventListener(
      "change",
      scheduleUpdate
    );

    window.addEventListener(
      "pageshow",
      scheduleUpdate
    );

    window.addEventListener(
      "storage",
      function (event) {

        if (event.key === STORAGE) {
          scheduleUpdate();
        }
      }
    );

    const observer = new MutationObserver(
      function (records) {

        const relevant = records.some(
          function (record) {

            return !record.target.closest?.(
              "#wtTrack, .wt-roulette, .hero"
            );
          }
        );

        if (relevant) scheduleUpdate();
      }
    );

    observer.observe(home, {
      childList: true,
      subtree: true
    });

    console.info(
      "WT Randomizer 3.1.2.2 controls initialized"
    );
  }

  if (document.readyState === "complete") {

    initialize();

  } else {

    window.addEventListener(
      "load",
      initialize,
      { once: true }
    );
  }

})();
