/* ==========================================
   WT RANDOMIZER
   3.2.0 FAVORITES & BLACKLIST UPDATE
   ========================================== */

(function () {
    "use strict";

    if (window.WTFavorites320Loaded) return;

    function initialize() {

        if (
            typeof eligible !== "function" ||
            typeof pool !== "function" ||
            typeof db !== "function" ||
            typeof owned === "undefined" ||
            typeof tr !== "function" ||
            typeof refresh !== "function"
        ) {
            console.warn("WT Favorites: core unavailable");
            return;
        }

        if (window.WTFavorites320Loaded) return;

        window.WTFavorites320Loaded = true;

        const KEY = "wt_personal_lists_320";

        const get = id =>
            document.getElementById(id);

        const T = value => tr(value);

        let data = {};

        try {
            data = JSON.parse(
                localStorage.getItem(KEY) || "{}"
            ) || {};
        } catch (e) {
            data = {};
        }

        function validIds(value) {
            return Array.isArray(value)
                ? value.filter(id => typeof id === "string")
                : [];
        }

        const favorites = new Set(
            validIds(data.favorites)
        );

        const excluded = new Set(
            validIds(data.excluded)
        );

        excluded.forEach(id => favorites.delete(id));

        let favoritesOnly =
            data.favoritesOnly === true;

        let blacklistEnabled =
            data.blacklistEnabled !== false;

        let tab = "hangar";
        let search = "";
        let currentVehicle = null;

        function save() {
            try {
                localStorage.setItem(
                    KEY,
                    JSON.stringify({
                        favorites: [...favorites],
                        excluded: [...excluded],
                        favoritesOnly,
                        blacklistEnabled
                    })
                );

                return true;

            } catch (error) {

                console.warn(
                    "Cannot save personal lists",
                    error
                );

                return false;
            }
        }

        function notify(message) {
            if (typeof toast === "function") {
                toast(T(message));
            }
        }

        function isBusy() {
            return typeof busy !== "undefined" && busy;
        }

        /* ====================================
           ORIGINAL ICONS
           ==================================== */

        const icons = {

            star: `
                <path d="
                    M12 2
                    L15.1 8.3
                    L22 9.3
                    L17 14.2
                    L18.2 21
                    L12 17.7
                    L5.8 21
                    L7 14.2
                    L2 9.3
                    L8.9 8.3
                    Z
                "/>
            `,

            ban: `
                <circle cx="12" cy="12" r="9"/>
                <path d="M5.6 5.6L18.4 18.4"/>
            `,

            list: `
                <path d="
                    M9 5H21
                    M9 12H21
                    M9 19H21
                    M3 5H5
                    M3 12H5
                    M3 19H5
                "/>
            `,

            close: `
                <path d="M5 5L19 19M19 5L5 19"/>
            `
        };

        function icon(name, filled = false) {

            const svg = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "svg"
            );

            svg.setAttribute("viewBox", "0 0 24 24");

            svg.setAttribute(
                "fill",
                filled ? "currentColor" : "none"
            );

            svg.setAttribute("stroke", "currentColor");
            svg.setAttribute("stroke-width", "1.9");
            svg.setAttribute("stroke-linejoin", "round");
            svg.setAttribute("stroke-linecap", "round");
            svg.setAttribute("aria-hidden", "true");

            svg.classList.add("wt320-icon");

            svg.innerHTML = icons[name] || "";

            return svg;
        }

        /* ====================================
           STYLES
           ==================================== */

        const style = document.createElement("style");

        style.id = "wt-favorites-320";

        style.textContent = `

        .wt320-icon {
            display: block;
            width: 20px;
            height: 20px;
            min-width: 20px;
            flex-shrink: 0;
            pointer-events: none;
        }

        .wt320-actions {
            display: grid;
            grid-template-columns:
                minmax(0,1fr) minmax(0,1fr);
            gap: 8px;
            width: 100%;
            margin: 13px 0 2px;
        }

        .wt320-actions[hidden] {
            display: none !important;
        }

        body .wt320-button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            min-width: 0;
            min-height: 45px;
            margin: 0;
            padding: 10px 6px;
            border-radius: 9px;
            border: 1px solid var(--line);
            background: var(--card);
            color: var(--text);
            font-size: 13px;
            font-weight: 700;
            line-height: 1.25;
            cursor: pointer;
            box-sizing: border-box;
            touch-action: manipulation;
            transition:
                background-color .18s ease,
                color .18s ease,
                transform .12s ease;
        }

        body .wt320-button:active:not(:disabled) {
            transform: scale(.96);
        }

        body .wt320-button:disabled {
            cursor: default;
            opacity: .55;
        }

        body .wt320-button .wt320-icon {
            color: inherit !important;
        }

        html[data-wt-theme="dark"]
        body button.wt320-button.wt320-favorite {
            background: #49391c !important;
            border-color: #e7aa45 !important;
            color: #ffd374 !important;
        }

        html[data-wt-theme="light"]
        body button.wt320-button.wt320-favorite {
            background: #ffe5a5 !important;
            border-color: #cd8c15 !important;
            color: #704200 !important;
        }

        html[data-wt-theme="dark"]
        body button.wt320-button.wt320-excluded {
            background: #472526 !important;
            border-color: #c75f5f !important;
            color: #ffaaaa !important;
        }

        html[data-wt-theme="light"]
        body button.wt320-button.wt320-excluded {
            background: #ffe0dc !important;
            border-color: #c96960 !important;
            color: #8b211c !important;
        }

        .wt320-filter-panel {
            margin-bottom: 14px;
        }

        .wt320-heading {
            margin: 0 0 14px;
            font-size: 18px;
            font-weight: 800;
            color: var(--text);
        }

        .wt320-counts {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 9px;
            margin: 12px 0 16px;
        }

        .wt320-count-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-width: 0;
            min-height: 85px;
            gap: 5px;
            padding: 10px 6px;
            background: var(--card);
            border: 1px solid var(--line);
            border-radius: 10px;
            cursor: pointer;
        }

        .wt320-count-card > div {
            display: flex;
            align-items: center;
            gap: 7px;
        }

        .wt320-count-card strong {
            font-size: 24px;
            line-height: 1.2;
        }

        .wt320-count-card small {
            color: var(--muted);
            font-size: 12px;
            font-weight: 650;
        }

        #wt320FavCount {
            color: #f3b74b;
        }

        #wt320BanCount {
            color: #ef8686;
        }

        html[data-wt-theme="light"]
        #wt320FavCount {
            color: #935800;
        }

        html[data-wt-theme="light"]
        #wt320BanCount {
            color: #a52a25;
        }

        .wt320-toggle {
            display: flex;
            align-items: center;
            gap: 12px;
            min-height: 45px;
            font-size: 14px;
            color: var(--text);
            cursor: pointer;
        }

        .wt320-toggle input {
            width: 21px;
            height: 21px;
            min-width: 21px;
            margin: 0;
            accent-color: var(--orange);
        }

        .wt320-manage {
            width: 100%;
            margin-top: 12px !important;
        }

        .wt320-note {
            font-size: 12px;
            color: var(--muted);
            line-height: 1.5;
            margin-top: 12px;
        }

        .wt320-warning {
            font-size: 13px;
            line-height: 1.45;
            color: var(--red);
            margin-top: 12px;
        }

        /* PERSONAL LISTS DIALOG */

        #wt320Dialog {
            width: min(560px,calc(100% - 20px));
            max-width: 560px;
            max-height: 90vh;
            max-height: 90dvh;
            margin: auto;
            padding: 0;
            color: var(--text);
            background: var(--panel);
            border: 1px solid var(--line);
            border-radius: 17px;
            overflow: hidden;
            box-sizing: border-box;
            box-shadow: 0 25px 85px #0008;
        }

        #wt320Dialog[open] {
            display: flex;
            flex-direction: column;
        }

        #wt320Dialog::backdrop {
            background: rgba(0,0,0,.72);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        }

        .wt320-dialog-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 15px;
            border-bottom: 1px solid var(--line);
            flex-shrink: 0;
        }

        .wt320-dialog-title {
            font-size: 16px;
            font-weight: 850;
            letter-spacing: .5px;
        }

        #wt320Close {
            min-width: 40px;
            width: 40px;
            min-height: 40px;
            height: 40px;
            padding: 0;
        }

        .wt320-dialog-controls {
            padding: 13px;
            border-bottom: 1px solid var(--line);
            flex-shrink: 0;
        }

        .wt320-tabs {
            display: grid;
            grid-template-columns:
                1fr 1fr 1fr;
            gap: 6px;
            margin-bottom: 11px;
        }

        #wt320Dialog .wt320-tab {
            padding: 9px 3px;
            min-height: 42px;
            font-size: 12px;
            font-weight: 700;
            overflow-wrap: anywhere;
        }

        html[data-wt-theme="dark"]
        #wt320Dialog .wt320-tab.wt320-current {
            background: #54381c !important;
            border-color: #e99a42 !important;
            color: #ffca81 !important;
        }

        html[data-wt-theme="light"]
        #wt320Dialog .wt320-tab.wt320-current {
            background: #ffb55d !important;
            border-color: #c8751a !important;
            color: #382008 !important;
        }

        #wt320Search {
            width: 100%;
            box-sizing: border-box;
            min-height: 45px;
            font-size: 16px;
            border-radius: 9px;
            padding: 10px 12px;
            border: 1px solid var(--line);
            background: var(--card);
            color: var(--text);
            margin: 0;
        }

        #wt320ResultCount {
            margin-top: 10px;
            color: var(--muted);
            font-size: 12px;
        }

        #wt320List {
            padding: 12px;
            padding-bottom:
                max(18px,env(safe-area-inset-bottom));
            overflow-y: auto;
            overscroll-behavior: contain;
            min-height: 0;
            flex: 1 1 auto;
            -webkit-overflow-scrolling: touch;
        }

        .wt320-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding: 12px 10px;
            margin-bottom: 8px;
            border-radius: 10px;
            border: 1px solid var(--line);
            background: var(--card);
            box-sizing: border-box;
        }

        .wt320-vehicle-info {
            flex: 1;
            min-width: 0;
        }

        .wt320-vehicle-name {
            color: var(--text);
            font-size: 15px;
            font-weight: 800;
            overflow-wrap: anywhere;
            line-height: 1.3;
        }

        .wt320-vehicle-meta {
            color: var(--muted);
            font-size: 12px;
            line-height: 1.5;
            margin-top: 5px;
        }

        .wt320-row-tools {
            display: flex;
            flex-shrink: 0;
            gap: 6px;
        }

        #wt320Dialog .wt320-small {
            width: 41px;
            height: 43px;
            min-height: 43px;
            padding: 0;
        }

        #wt320Dialog .wt320-small .wt320-icon {
            width: 21px;
            height: 21px;
        }

        .wt320-empty {
            padding: 35px 10px;
            text-align: center;
            color: var(--muted);
            font-size: 14px;
            line-height: 1.6;
        }

        #wt320HomeManage {
            width: 100%;
            margin-top: 12px !important;
        }

        .wt320-active-note {
            color: var(--gold);
            font-size: 12px;
            font-weight: 700;
            margin-top: 12px;
        }

        @media (max-width: 370px) {
            body .wt320-button {
                font-size: 12px;
                gap: 5px;
            }

            .wt320-icon {
                width: 18px;
                height: 18px;
                min-width: 18px;
            }

            #wt320Dialog .wt320-small {
                width: 36px;
            }

            .wt320-row {
                padding: 10px 8px;
            }

            .wt320-vehicle-name {
                font-size: 14px;
            }
        }

        html.wt-no-effects .wt320-button {
            transition: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
            .wt320-button {
                transition: none !important;
            }
        }

        `;

        document.head.appendChild(style);

        /* ====================================
           DOM HELPERS
           ==================================== */

        function makeNode(tag, className, content) {

            const node = document.createElement(tag);

            if (className) {
                node.className = className;
            }

            if (content !== undefined) {
                node.textContent = content;
            }

            return node;
        }

        function label(tag, className, value) {

            const node = makeNode(
                tag,
                className,
                T(value)
            );

            node.dataset.wt320Text = value;

            return node;
        }

        function button(className = "") {

            const node = makeNode(
                "button",
                "wt320-button " + className
            );

            node.type = "button";

            return node;
        }

        function translatedButton(iconName, value) {

            const node = button();

            node.append(
                icon(iconName),
                label("span", "", value)
            );

            return node;
        }

        function updateTranslations() {

            document.querySelectorAll(
                "[data-wt320-text]"
            ).forEach(node => {

                node.textContent = T(
                    node.dataset.wt320Text
                );

            });
        }

        /* ====================================
           FILTER ENGINE
           ==================================== */

        const originalEligible = window.eligible;
        const originalPool = window.pool;

        function personalFilter(vehicle) {

            if (!vehicle) return false;

            if (
                blacklistEnabled &&
                excluded.has(vehicle.id)
            ) {
                return false;
            }

            if (
                favoritesOnly &&
                !favorites.has(vehicle.id)
            ) {
                return false;
            }

            return true;
        }

        window.eligible = function (...args) {

            return originalEligible
                .apply(this, args)
                .filter(personalFilter);

        };

        window.pool = function (...args) {

            return originalPool
                .apply(this, args)
                .filter(personalFilter);

        };

        /* ====================================
           RESULT CARD BUTTONS
           ==================================== */

        const hero = document.querySelector(
            "#home .hero"
        );

        const actions = makeNode(
            "div",
            "wt320-actions"
        );

        actions.id = "wt320Actions";
        actions.hidden = true;

        const favoriteButton = button();
        const excludeButton = button();

        actions.append(
            favoriteButton,
            excludeButton
        );

        const details = hero?.querySelector(
            ".wt-details"
        );

        if (hero) {
            hero.insertBefore(
                actions,
                details || null
            );
        }

        function configureButton(
            node,
            vehicle,
            type,
            compact = false
        ) {

            const isFavorite =
                favorites.has(vehicle.id);

            const isExcluded =
                excluded.has(vehicle.id);

            const active = type === "favorite"
                ? isFavorite
                : isExcluded;

            const title = type === "favorite"
                ? (
                    active
                    ? T("В избранном|Favorited|En favoritos")
                    : T("В избранное|Favorite|Favorito")
                )
                : (
                    active
                    ? T("Вернуть|Restore|Restaurar")
                    : T("Исключить|Exclude|Excluir")
                );

            node.replaceChildren();

            node.classList.toggle(
                "wt320-favorite",
                type === "favorite" && active
            );

            node.classList.toggle(
                "wt320-excluded",
                type === "excluded" && active
            );

            node.classList.toggle(
                "wt320-small",
                compact
            );

            node.appendChild(
                icon(
                    type === "favorite"
                        ? "star"
                        : "ban",
                    type === "favorite" && active
                )
            );

            if (!compact) {

                node.appendChild(
                    makeNode("span", "", title)
                );

            }

            node.title = title;

            node.setAttribute(
                "aria-label",
                title + ": " + vehicle.name
            );

            node.setAttribute(
                "aria-pressed",
                String(active)
            );

            node.onclick = () => {

                if (isBusy()) return;

                toggleVehicle(vehicle, type);

            };
        }

        function updateResult() {

            const vehicle =
                typeof last !== "undefined"
                    ? last
                    : null;

            currentVehicle = vehicle;

            if (
                !vehicle ||
                isBusy() ||
                hero?.classList.contains("wt-spinning")
            ) {

                actions.hidden = true;

                return;
            }

            configureButton(
                favoriteButton,
                vehicle,
                "favorite"
            );

            configureButton(
                excludeButton,
                vehicle,
                "excluded"
            );

            actions.hidden = false;
        }

        /* ====================================
           PERSONAL FILTER PANEL
           ==================================== */

        const filters = get("filters");

        const filterPanel = makeNode(
            "div",
            "panel wt320-filter-panel"
        );

        filterPanel.id = "wt320FilterPanel";

        filterPanel.appendChild(
            label(
                "h2",
                "wt320-heading",
                "Персональные фильтры|Personal filters|Filtros personales"
            )
        );

        const counts = makeNode(
            "div",
            "wt320-counts"
        );

        function countCard(
            id,
            iconName,
            title,
            targetTab
        ) {

            const card = button("wt320-count-card");

            const main = makeNode("div");

            main.id = id;

            const number = makeNode(
                "strong",
                "",
                "0"
            );

            main.append(
                icon(iconName, iconName === "star"),
                number
            );

            card.append(
                main,
                label("small", "", title)
            );

            card.onclick = () => openManager(targetTab);

            return {card, number};
        }

        const favCounter = countCard(
            "wt320FavCount",
            "star",
            "Избранное|Favorites|Favoritos",
            "favorites"
        );

        const banCounter = countCard(
            "wt320BanCount",
            "ban",
            "Исключено|Excluded|Excluidos",
            "excluded"
        );

        counts.append(
            favCounter.card,
            banCounter.card
        );

        filterPanel.appendChild(counts);

        function createToggle(title, checked) {

            const row = makeNode(
                "label",
                "wt320-toggle"
            );

            const input =
                document.createElement("input");

            input.type = "checkbox";

            input.checked = checked;

            row.append(
                input,
                label("span", "", title)
            );

            filterPanel.appendChild(row);

            return input;
        }

        const onlyInput = createToggle(
            "Только избранная техника|Favorites only|Solo favoritos",
            favoritesOnly
        );

        const blacklistInput = createToggle(
            "Учитывать чёрный список|Apply blacklist|Aplicar lista de exclusión",
            blacklistEnabled
        );

        onlyInput.onchange = () => {

            favoritesOnly = onlyInput.checked;

            applyChanges();
        };

        blacklistInput.onchange = () => {

            blacklistEnabled = blacklistInput.checked;

            applyChanges();
        };

        const manageButton = translatedButton(
            "list",
            "Управление списками|Manage lists|Gestionar listas"
        );

        manageButton.classList.add("wt320-manage");

        manageButton.onclick = () =>
            openManager("hangar");

        filterPanel.appendChild(manageButton);

        filterPanel.appendChild(
            label(
                "div",
                "wt320-note",
                "Исключённая техника остаётся в ангаре и истории.|Excluded vehicles remain in your hangar and history.|Los vehículos excluidos permanecen en el hangar y el historial."
            )
        );

        const warning = makeNode(
            "div",
            "wt320-warning"
        );

        warning.hidden = true;

        filterPanel.appendChild(warning);

        if (filters) {
            filters.prepend(filterPanel);
        }

        /* ====================================
           HOME PAGE SHORTCUT
           ==================================== */

        const summary = get("summary");

        const summaryPanel =
            summary?.closest(".panel");

        const homeButton = translatedButton(
            "list",
            "Персональные списки|Personal lists|Listas personales"
        );

        homeButton.id = "wt320HomeManage";

        homeButton.onclick = () =>
            openManager("hangar");

        const activeNote = makeNode(
            "div",
            "wt320-active-note"
        );

        activeNote.hidden = true;

        if (summaryPanel) {

            summaryPanel.append(
                activeNote,
                homeButton
            );

        }

        /* ====================================
           LIST MANAGER
           ==================================== */

        const dialog = document.createElement("dialog");

        dialog.id = "wt320Dialog";

        dialog.setAttribute(
            "aria-labelledby",
            "wt320DialogTitle"
        );

        const dialogHeader = makeNode(
            "div",
            "wt320-dialog-header"
        );

        const dialogTitle = label(
            "div",
            "wt320-dialog-title",
            "ПЕРСОНАЛЬНЫЕ СПИСКИ|PERSONAL LISTS|LISTAS PERSONALES"
        );

        dialogTitle.id = "wt320DialogTitle";

        const closeButton = button();

        closeButton.id = "wt320Close";

        closeButton.appendChild(icon("close"));

        dialogHeader.append(
            dialogTitle,
            closeButton
        );

        const dialogControls = makeNode(
            "div",
            "wt320-dialog-controls"
        );

        const tabs = makeNode(
            "div",
            "wt320-tabs"
        );

        const tabButtons = {};

        const tabValues = [
            [
                "hangar",
                "Ангар|Hangar|Hangar"
            ],
            [
                "favorites",
                "Избранное|Favorites|Favoritos"
            ],
            [
                "excluded",
                "Исключено|Excluded|Excluidos"
            ]
        ];

        tabValues.forEach(([id, title]) => {

            const node = button("wt320-tab");

            node.appendChild(
                label("span", "", title)
            );

            node.onclick = () => {

                tab = id;

                search = "";
                searchInput.value = "";

                drawManager(true);

            };

            tabButtons[id] = node;

            tabs.appendChild(node);
        });

        const searchInput =
            document.createElement("input");

        searchInput.type = "search";

        searchInput.id = "wt320Search";

        searchInput.autocomplete = "off";

        searchInput.oninput = () => {

            search = searchInput.value
                .trim()
                .toLocaleLowerCase();

            drawManager(true);
        };

        const resultCount = makeNode("div");

        resultCount.id = "wt320ResultCount";

        dialogControls.append(
            tabs,
            searchInput,
            resultCount
        );

        const list = makeNode("div");

        list.id = "wt320List";

        dialog.append(
            dialogHeader,
            dialogControls,
            list
        );

        document.body.appendChild(dialog);

        let previousOverflow = "";

        function openManager(newTab = "hangar") {

            if (isBusy()) return;

            tab = newTab;

            search = "";

            searchInput.value = "";

            drawManager(true);

            if (dialog.open) return;

            previousOverflow =
                document.body.style.overflow;

            if (typeof dialog.showModal === "function") {

                dialog.showModal();

            } else {

                dialog.setAttribute("open", "");

                Object.assign(dialog.style, {
                    position: "fixed",
                    inset: "0",
                    zIndex: "9999"
                });
            }

            document.body.style.overflow = "hidden";

            closeButton.focus({
                preventScroll: true
            });
        }

        function closeManager() {

            if (typeof dialog.close === "function") {

                dialog.close();

            } else {

                dialog.removeAttribute("open");

                document.body.style.overflow =
                    previousOverflow;
            }
        }

        closeButton.onclick = closeManager;

        dialog.addEventListener("close", () => {

            document.body.style.overflow =
                previousOverflow;

        });

        dialog.addEventListener("keydown", event => {

            event.stopPropagation();

        });

        dialog.addEventListener("click", event => {

            if (event.target !== dialog) return;

            const rect =
                dialog.getBoundingClientRect();

            if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            ) {
                closeManager();
            }
        });

        function drawManager(resetScroll = false) {

            const oldScroll = list.scrollTop;

            Object.entries(tabButtons).forEach(
                ([id, node]) => {

                    node.classList.toggle(
                        "wt320-current",
                        tab === id
                    );

                    node.setAttribute(
                        "aria-pressed",
                        String(tab === id)
                    );
                }
            );

            const vehicles = db().filter(vehicle => {

                if (
                    tab === "hangar" &&
                    !owned.has(vehicle.id)
                ) {
                    return false;
                }

                if (
                    tab === "favorites" &&
                    !favorites.has(vehicle.id)
                ) {
                    return false;
                }

                if (
                    tab === "excluded" &&
                    !excluded.has(vehicle.id)
                ) {
                    return false;
                }

                if (!search) return true;

                const country =
                    typeof countries !== "undefined" &&
                    countries[vehicle.n]
                        ? T(countries[vehicle.n])
                        : "";

                const content = [
                    vehicle.name,
                    country,
                    Number(vehicle.br).toFixed(1)
                ].join(" ").toLocaleLowerCase();

                return content.includes(search);
            });

            resultCount.textContent =
                T("Найдено|Found|Encontrados") +
                ": " + vehicles.length;

            const fragment =
                document.createDocumentFragment();

            if (!vehicles.length) {

                const message = search
                    ? T("Ничего не найдено|No results|Sin resultados")
                    : T("Список пока пуст|This list is empty|La lista está vacía");

                fragment.appendChild(
                    makeNode(
                        "div",
                        "wt320-empty",
                        message
                    )
                );
            }

            vehicles.forEach(vehicle => {

                const row = makeNode(
                    "div",
                    "wt320-row"
                );

                const info = makeNode(
                    "div",
                    "wt320-vehicle-info"
                );

                const name = makeNode(
                    "div",
                    "wt320-vehicle-name",
                    vehicle.name
                );

                const country =
                    typeof countries !== "undefined" &&
                    countries[vehicle.n]
                        ? T(countries[vehicle.n])
                        : "";

                const rank =
                    typeof ranks !== "undefined"
                        ? ranks[vehicle.r - 1] || vehicle.r
                        : vehicle.r;

                const meta = makeNode(
                    "div",
                    "wt320-vehicle-meta",
                    country +
                    " • " + rank +
                    " • BR " +
                    Number(vehicle.br).toFixed(1)
                );

                info.append(name, meta);

                const tools = makeNode(
                    "div",
                    "wt320-row-tools"
                );

                const star = button();
                const ban = button();

                configureButton(
                    star,
                    vehicle,
                    "favorite",
                    true
                );

                configureButton(
                    ban,
                    vehicle,
                    "excluded",
                    true
                );

                tools.append(star, ban);

                row.append(info, tools);

                fragment.appendChild(row);
            });

            list.replaceChildren(fragment);

            list.scrollTop =
                resetScroll ? 0 : oldScroll;
        }

        /* ====================================
           COUNTERS
           ==================================== */

        function updateCounters() {

            const vehicles = db();

            const favTotal = vehicles.filter(
                v => favorites.has(v.id)
            ).length;

            const banTotal = vehicles.filter(
                v => excluded.has(v.id)
            ).length;

            favCounter.number.textContent =
                String(favTotal);

            banCounter.number.textContent =
                String(banTotal);

            onlyInput.checked = favoritesOnly;

            blacklistInput.checked =
                blacklistEnabled;

            const active = [];

            if (favoritesOnly) {

                active.push(
                    T("Только избранное|Favorites only|Solo favoritos")
                );

            }

            if (blacklistEnabled && banTotal) {

                active.push(
                    T("Исключено|Excluded|Excluidos") +
                    ": " + banTotal
                );

            }

            activeNote.hidden = !active.length;

            activeNote.textContent = active.join(" • ");

            warning.hidden = true;

            if (
                favoritesOnly &&
                !vehicles.some(v =>
                    owned.has(v.id) &&
                    favorites.has(v.id)
                )
            ) {

                warning.textContent = T(
                    "В ангаре нет избранных машин. Добавь технику в избранное или отключи этот фильтр.|No owned favorites. Add vehicles or disable this filter.|No hay favoritos en el hangar. Añade vehículos o desactiva este filtro."
                );

                warning.hidden = false;

            } else if (
                originalEligible.call(window).length > 0 &&
                window.eligible().length === 0
            ) {

                warning.textContent = T(
                    "Персональные фильтры исключили всю подходящую технику.|Personal filters excluded all matching vehicles.|Los filtros personales excluyen todos los vehículos disponibles."
                );

                warning.hidden = false;
            }
        }

        /* ====================================
           APPLY CHANGES
           ==================================== */

        function applyChanges(message = null) {

            const saved = save();

            refresh();

            updateCounters();

            updateResult();

            if (dialog.open) {
                drawManager(false);
            }

            if (!saved) {

                notify(
                    "Не удалось сохранить списки на устройстве.|Could not save lists on this device.|No se pudieron guardar las listas."
                );

            } else if (message && !dialog.open) {

                notify(message);

            }

            document.dispatchEvent(
                new CustomEvent("wt:personal-lists-changed")
            );
        }

        function toggleVehicle(vehicle, type) {

            if (!vehicle || isBusy()) return;

            const id = vehicle.id;

            let message;

            if (type === "favorite") {

                if (favorites.has(id)) {

                    favorites.delete(id);

                    message =
                        "Удалено из избранного|Removed from favorites|Eliminado de favoritos";

                } else {

                    excluded.delete(id);

                    favorites.add(id);

                    message =
                        "Добавлено в избранное|Added to favorites|Añadido a favoritos";
                }

            } else {

                if (excluded.has(id)) {

                    excluded.delete(id);

                    message =
                        "Машина возвращена в рулетку|Vehicle restored|Vehículo restaurado";

                } else {

                    favorites.delete(id);

                    excluded.add(id);

                    message =
                        "Добавлено в чёрный список|Added to blacklist|Añadido a la lista de exclusión";
                }
            }

            applyChanges(message);
        }

        /* ====================================
           RESULT OBSERVATION
           ==================================== */

        let resultScheduled = false;

        function scheduleResult() {

            if (resultScheduled) return;

            resultScheduled = true;

            requestAnimationFrame(() => {

                resultScheduled = false;

                updateResult();

                updateCounters();

            });
        }

        const vehicleTitle = get("vehicle");

        if (vehicleTitle) {

            const vehicleObserver =
                new MutationObserver(scheduleResult);

            vehicleObserver.observe(vehicleTitle, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }

        if (hero) {

            const heroObserver =
                new MutationObserver(scheduleResult);

            heroObserver.observe(hero, {
                attributes: true,
                attributeFilter: ["class"]
            });
        }

        if (filters) {

            const pageObserver =
                new MutationObserver(() => {

                    if (filters.classList.contains("active")) {
                        updateCounters();
                    }
                });

            pageObserver.observe(filters, {
                attributes: true,
                attributeFilter: ["class"]
            });
        }

        const total = get("total");

        if (total) {

            const hangarObserver =
                new MutationObserver(updateCounters);

            hangarObserver.observe(total, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }

        /* ====================================
           LANGUAGE
           ==================================== */

        function translateAll() {

            updateTranslations();

            closeButton.setAttribute(
                "aria-label",
                T("Закрыть|Close|Cerrar")
            );

            const placeholder = T(
                "Поиск техники...|Search vehicles...|Buscar vehículos..."
            );

            searchInput.placeholder = placeholder;

            searchInput.setAttribute(
                "aria-label",
                placeholder
            );

            updateResult();

            updateCounters();

            if (dialog.open) {
                drawManager(false);
            }

            updateVersion();
        }

        /* ====================================
           VERSION
           ==================================== */

        function updateVersion() {

            const version = "3.2.0 BETA";

            const subtitle =
                document.querySelector(".sub");

            if (subtitle) {

                subtitle.textContent =
                    "GROUND FORCES • " + version;
            }

            const about =
                document.querySelector(
                    ".wt-about-version"
                );

            if (about) {

                about.textContent =
                    "GROUND FORCES • " + version;
            }

            const footer =
                document.querySelector("footer");

            if (footer) {

                const versionNode =
                    Array.from(footer.childNodes).find(
                        node =>
                            node.nodeType === Node.TEXT_NODE &&
                            /WT RANDOMIZER/i.test(
                                node.nodeValue
                            )
                    );

                if (versionNode) {

                    versionNode.nodeValue =
                        "WT RANDOMIZER • " +
                        version + " ";
                }
            }
        }

        const language = get("language");

        if (language) {

            language.addEventListener(
                "change",
                () => {

                    requestAnimationFrame(
                        translateAll
                    );

                }
            );
        }

        /* ====================================
           PUBLIC API FOR FUTURE MODULES
           ==================================== */

        window.WTPersonalLists = Object.freeze({

            isFavorite(id) {
                return favorites.has(id);
            },

            isExcluded(id) {
                return excluded.has(id);
            },

            getFavorites() {
                return [...favorites];
            },

            getExcluded() {
                return [...excluded];
            },

            getSettings() {
                return {
                    favoritesOnly,
                    blacklistEnabled
                };
            },

            openManager,

            update: scheduleResult
        });

        refresh();

        translateAll();

        console.info(
            "WT Randomizer 3.2.0 Favorites loaded"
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
