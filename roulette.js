/* ==========================================
   WT RANDOMIZER
   Version 3.1.0
   Roulette & Sound Update
   ========================================== */
/* ==========================================
   WT RANDOMIZER
   3.1.2.3 CONTROLS & SETTINGS FIX
   ========================================== */

(function () {
    "use strict";

    if (window.WTControls3123Loaded) return;
    window.WTControls3123Loaded = true;

    const style = document.createElement("style");

    style.id = "wt-controls-3123";

    style.textContent = `

    /* ======================================
       LIGHT THEME - CHOICE BUTTONS
       ====================================== */

    html[data-wt-theme="light"]
    body #home .panel .wt-choice > button {

        background: #edf1eb !important;

        color: #26372b !important;

        border: 1px solid #bdc9bc !important;

        border-radius: 9px !important;

        box-shadow: none !important;

        font-weight: 650 !important;

        min-height: 45px;

        -webkit-tap-highlight-color: transparent;

        transition:
            background-color .15s ease,
            border-color .15s ease,
            color .15s ease,
            box-shadow .15s ease;

    }

    /* SELECTED BUTTONS */

    html[data-wt-theme="light"]
    body #home .panel .wt-choice > button.chosen {

        background: linear-gradient(
            180deg,
            #ffbd70,
            #f3a345
        ) !important;

        color: #382008 !important;

        border: 1px solid #c66b12 !important;

        box-shadow:
            inset 0 0 0 1px #d77b1a,
            0 2px 4px rgba(153,80,12,.14)
            !important;

        font-weight: 800 !important;

        opacity: 1 !important;

        text-shadow: none !important;

    }

    /* DARK THEME - SELECTED BUTTONS */

    html[data-wt-theme="dark"]
    body #home .panel .wt-choice > button.chosen {

        background: linear-gradient(
            180deg,
            #67431f,
            #493019
        ) !important;

        color: #ffca80 !important;

        border: 1px solid #f3a044 !important;

        box-shadow:
            inset 0 0 0 1px #dd882b55,
            0 0 9px #f39a3715 !important;

        font-weight: 800 !important;

    }

    /* BUTTON FEEDBACK */

    body #home .wt-choice > button:active:not(:disabled) {

        transform: scale(.96);

        filter: brightness(.94);

    }

    /* ======================================
       SOUND SETTINGS
       ====================================== */

    html[data-wt-theme="light"]
    body .wt-volume .wt-volume-value {

        color: #914600 !important;

        font-weight: 800 !important;

        opacity: 1 !important;

        text-shadow: none !important;

    }

    html[data-wt-theme="dark"]
    body .wt-volume .wt-volume-value {

        color: #ffc16c !important;

        font-weight: 750 !important;

    }

    #wtSoundContainer311 .wt-volume {

        width: 100%;

        margin-top: 8px;

        margin-bottom: 12px;

    }

    #wtSoundContainer311 .wt-volume input {

        min-width: 0;

    }

    #wtSoundContainer311 .check {

        margin-top: 5px;

        margin-bottom: 15px;

    }

    #wtSoundContainer311 button.full {

        width: 100%;

        min-height: 46px;

        margin-bottom: 4px;

    }

    #wtSoundContainer311 h3 {

        margin-top: 14px;

    }

    html[data-wt-theme="light"]
    #wtSoundContainer311 h3 {

        color: #46594c !important;

    }

    html[data-wt-theme="light"]
    #wtSoundContainer311 button.full {

        background: #e9efe6 !important;

        color: #263b2a !important;

        border-color: #b7c6b4 !important;

    }

    /* ======================================
       ROULETTE DURATION PANEL
       ====================================== */

    #wtDurationPanel3123 .wt-choice {

        margin-bottom: 0;

    }

    #wtDurationPanel3123 h2 {

        margin-top: 0;

    }

    html[data-wt-theme="light"]
    #wtDurationPanel3123 h2 {

        color: #24372b !important;

    }

    /* ======================================
       LINEUP CARDS - LIGHT
       ====================================== */

    html[data-wt-theme="light"]
    body #home #setupResult .wt-slot {

        background: #f9faf7 !important;

        border: 1px solid #bdc9bc !important;

        color: #24372b !important;

        border-radius: 11px !important;

    }

    html[data-wt-theme="light"]
    body #home #setupResult .wt-slot-title {

        color: #52664f !important;

        font-weight: 750 !important;

        opacity: 1 !important;

    }

    html[data-wt-theme="light"]
    body #home #setupResult .wt-slot-name {

        color: #8b4200 !important;

        font-weight: 850 !important;

        opacity: 1 !important;

    }

    html[data-wt-theme="light"]
    body #home #setupResult .wt-slot .muted {

        color: #405743 !important;

        opacity: 1 !important;

    }

    /* LOCKED VEHICLES */

    html[data-wt-theme="light"]
    body #home #setupResult .wt-slot.locked {

        background: #fff0db !important;

        border: 1px solid #dc8427 !important;

        box-shadow:
            inset 4px 0 0 #e68d2c !important;

    }

    html[data-wt-theme="light"]
    body #home #setupResult
    .wt-slot.locked .wt-slot-title {

        color: #8e4808 !important;

    }

    html[data-wt-theme="light"]
    body #home #setupResult
    .wt-slot.locked .wt-slot-tools button:first-child {

        background: #ffb75e !important;

        color: #382008 !important;

        border-color: #c66b12 !important;

        font-weight: 800 !important;

    }

    /* ======================================
       CURRENT ROULETTE CELL
       ====================================== */

    html[data-wt-theme="light"]
    body #home #wtTrack > .wt-cell-selected {

        background: #ffebcd !important;

        border-color: #df8121 !important;

        color: #803a00 !important;

        box-shadow:
            inset 0 0 0 2px #e18725 !important;

    }

    html[data-wt-theme="light"]
    body #home #wtTrack
    > .wt-cell-selected .wt-cell-name,

    html[data-wt-theme="light"]
    body #home #wtTrack
    > .wt-cell-selected .wt-cell-sub {

        color: #803a00 !important;

        opacity: 1 !important;

    }

    /* ACCESSIBILITY */

    html.wt-no-effects
    body #home .wt-choice > button {

        transition: none !important;

    }

    @media (prefers-reduced-motion: reduce) {

        body #home .wt-choice > button {

            transition: none !important;

        }
    }

    `;

    document.head.appendChild(style);

    /* ======================================
       SEPARATE SOUND AND DURATION
       ====================================== */

    function separateSettings() {

        const volume = document.querySelector(
            ".wt-volume"
        );

        if (!volume) return;

        const soundPanel = volume.closest(".panel");

        if (!soundPanel) return;

        const speedBox = soundPanel.querySelector(
            ".wt-choice"
        );

        if (!speedBox) return;

        if (
            document.getElementById(
                "wtDurationPanel3123"
            )
        ) return;

        const durationHeading =
            speedBox.previousElementSibling;

        const durationPanel =
            document.createElement("div");

        durationPanel.className = "panel";

        durationPanel.id = "wtDurationPanel3123";

        const title = document.createElement("h2");

        const labels =
            "Продолжительность рулетки|" +
            "Roulette duration|" +
            "Duración de la ruleta";

        title.dataset.t = labels;

        title.textContent =
            typeof tr === "function"
                ? tr(labels)
                : labels.split("|")[0];

        durationPanel.appendChild(title);

        if (
            durationHeading &&
            durationHeading.tagName === "H3"
        ) {

            durationHeading.remove();

        }

        durationPanel.appendChild(speedBox);

        const animation =
            document.getElementById("animation");

        const mainSettings =
            animation?.closest(".panel");

        if (mainSettings) {

            mainSettings.after(durationPanel);

        } else {

            soundPanel.before(durationPanel);

        }

        const target =
            document.getElementById(
                "wtSoundContainer311"
            );

        const section =
            document.getElementById(
                "wtAudioSection311"
            );

        const note =
            document.getElementById(
                "wtSoundNote311"
            );

        if (target && section) {

            const oldHeading =
                soundPanel.querySelector("h2");

            if (oldHeading) {

                oldHeading.remove();

            }

            target.appendChild(soundPanel);

            section.hidden = false;

            if (note) {

                const noteText =
                    "Громкость и звуковые эффекты сохраняются автоматически.|" +
                    "Volume and sound effects are saved automatically.|" +
                    "El volumen y los efectos de sonido se guardan automáticamente.";

                note.dataset.wt311Text = noteText;

                note.textContent =
                    typeof tr === "function"
                        ? tr(noteText)
                        : noteText.split("|")[0];

            }

        }

    }

    /* ======================================
       ACCESSIBLE SELECTED STATES
       ====================================== */

    function updateAccessibility() {

        document.querySelectorAll(
            "#home .wt-choice > button"
        ).forEach(function (button) {

            button.setAttribute(
                "aria-pressed",
                String(
                    button.classList.contains("chosen")
                )
            );

        });

    }

    function initialize() {

        separateSettings();

        updateAccessibility();

        document.querySelectorAll(
            "#home .wt-choice"
        ).forEach(function (group) {

            const observer = new MutationObserver(
                updateAccessibility
            );

            observer.observe(group, {
                childList: true
            });

        });

        console.info(
            "WT Randomizer 3.1.2.3 controls loaded"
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

(function () {

"use strict";

if (window.WTRouletteLoaded) return;

if (
    typeof pool !== "function" ||
    typeof tr !== "function" ||
    typeof refresh !== "function" ||
    !document.getElementById("roll")
) {
    console.warn("WT Randomizer: main application not ready.");
    return;
}

window.WTRouletteLoaded = true;

const get = id => document.getElementById(id);

const settingsKey = "wt_roulette_310";

let settings = {
    sound: true,
    volume: 55,
    duration: 5,
    spread: "0.4",
    slots: "3",
    allowAA: true,
    requireAA: false
};

try {
    const data = JSON.parse(
        localStorage.getItem(settingsKey) || "{}"
    );

    settings = {...settings, ...data};
} catch (e) {}

if (!["0.3","0.4","0.7","1.0"].includes(
    String(settings.spread)
)) {
    settings.spread = "0.4";
}

if (![2,3,4,5,6].includes(Number(settings.slots))) {
    settings.slots = "3";
}

if (![2,5,8].includes(Number(settings.duration))) {
    settings.duration = 5;
}

settings.volume = Math.max(
    0,
    Math.min(100, Number(settings.volume) || 0)
);

function saveSettings() {
    try {
        localStorage.setItem(
            settingsKey,
            JSON.stringify(settings)
        );
    } catch (e) {}
}

/* ---------- DESIGN ---------- */

const css = document.createElement("style");

css.textContent = `

.wt-roulette{
    position:relative;
    background:linear-gradient(
        180deg,#13191b,#222c2d,#121719
    );
    border:1px solid #56615d;
    border-radius:8px;
    overflow:hidden;
    padding:0;
    margin-bottom:13px;
    box-shadow:inset 0 0 25px #0007;
    min-width:0;
}

.wt-roulette-title{
    text-align:center;
    color:#a9b5ad;
    font-size:10px;
    font-weight:700;
    letter-spacing:3px;
    padding:13px 4px 7px;
}

.wt-window{
    position:relative;
    overflow:hidden;
    height:105px;
    width:100%;
    isolation:isolate;
}

.wt-window:before{
    content:"";
    position:absolute;
    inset:0;
    z-index:4;
    background:linear-gradient(
        90deg,
        #111718 0%,
        transparent 24%,
        transparent 76%,
        #111718 100%
    );
    pointer-events:none;
}

.wt-track{
    position:absolute;
    left:50%;
    top:19px;
    display:flex;
    width:max-content;
    will-change:transform;
}

.wt-cell{
    width:156px;
    height:67px;
    flex:0 0 156px;
    display:flex;
    flex-direction:column;
    justify-content:center;
    text-align:center;
    background:linear-gradient(#343f3c,#242e2d);
    border-right:2px solid #101617;
    border-top:2px solid #56635a;
    border-bottom:2px solid #56635a;
    padding:5px;
    overflow:hidden;
}

.wt-cell-name{
    color:#cdd7cf;
    font-size:14px;
    font-weight:800;
    white-space:nowrap;
    text-overflow:ellipsis;
    overflow:hidden;
}

.wt-cell-sub{
    margin-top:6px;
    font-size:11px;
    color:#9baaa1;
}

.wt-cell-premium{
    background:linear-gradient(#584726,#352d1d);
    border-top-color:#b3974c;
    border-bottom-color:#b3974c;
}

.wt-cell-selected{
    background:linear-gradient(#8d5726,#4e321b);
    border-top-color:#ffae44;
    border-bottom-color:#ffae44;
}

.wt-cell-selected .wt-cell-name{
    color:#ffce83;
}

.wt-cell-selected .wt-cell-sub{
    color:#ffe1ad;
}

.wt-marker{
    position:absolute;
    z-index:6;
    left:50%;
    transform:translateX(-50%);
    color:#ffab40;
    font-size:20px;
    line-height:20px;
    filter:drop-shadow(0 0 5px #ff9c4277);
    pointer-events:none;
}

.wt-marker.top{
    top:0;
}

.wt-marker.bottom{
    bottom:0;
}

.wt-center{
    position:absolute;
    left:50%;
    transform:translateX(-50%);
    top:18px;
    width:156px;
    height:69px;
    pointer-events:none;
    border:1px solid #ffad4955;
    z-index:5;
    background:#ffad4908;
}

.wt-progress{
    height:3px;
    margin-top:2px;
    background:#0f1415;
    overflow:hidden;
}

.wt-progress div{
    height:100%;
    background:linear-gradient(
        90deg,#9a5524,#ffb34b
    );
    width:0%;
}

.wt-winning{
    animation:wtWinning .65s ease-out;
}

@keyframes wtWinning{
    0%{
        box-shadow:0 0 0 #ffb64e00;
    }
    40%{
        box-shadow:0 0 28px #ffb64e88;
    }
    100%{
        box-shadow:0 0 0 #ffb64e00;
    }
}

.wt-details{
    width:100%;
    margin-top:12px;
    text-align:left;
    background:#141b1d;
    border:1px solid #43504d;
    border-radius:7px;
    overflow:hidden;
}

.wt-details summary{
    padding:14px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    cursor:pointer;
    font-weight:700;
    color:#d9e1d8;
    font-size:13px;
    list-style:none;
    letter-spacing:.5px;
}

.wt-details summary::-webkit-details-marker{
    display:none;
}

.wt-details summary:after{
    content:"▼";
    color:#eea54d;
    font-size:12px;
    transition:transform .25s ease;
}

.wt-details[open] summary:after{
    transform:rotate(180deg);
}

.wt-details-body{
    padding:0 14px 10px;
}

.wt-detail-row{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:12px;
    padding:11px 0;
    border-top:1px solid #34403c;
    font-size:13px;
}

.wt-detail-row span:first-child{
    color:#9eada5;
}

.wt-detail-row span:last-child{
    text-align:right;
    color:#eef1ea;
    font-weight:600;
}

.wt-choice{
    display:grid;
    grid-template-columns:repeat(4,minmax(0,1fr));
    gap:6px;
    margin:10px 0 17px;
}

.wt-choice button{
    min-width:0;
    padding:11px 4px;
    font-size:14px;
}

.wt-choice .chosen{
    background:#52381e;
    border:1px solid #efa24c;
    color:#ffbd69;
}

.wt-slot-choice{
    grid-template-columns:repeat(5,minmax(0,1fr));
}

.wt-volume{
    display:flex;
    align-items:center;
    gap:12px;
    margin-bottom:15px;
}

.wt-volume input[type=range]{
    appearance:auto;
    accent-color:#f39a37;
    border:0;
    padding:0;
    height:30px;
    flex:1;
    width:100%;
    min-width:0;
}

.wt-volume-value{
    color:#ffc16c;
    font-size:14px;
    min-width:42px;
    text-align:right;
}

.wt-slot{
    border:1px solid #46534b;
    background:#252e2e;
    border-radius:8px;
    padding:13px;
    margin-bottom:9px;
}

.wt-slot.locked{
    border-color:#df9a40;
    background:#382e20;
}

.wt-slot-title{
    font-size:10px;
    color:#9faea2;
    letter-spacing:2px;
    margin-bottom:7px;
}

.wt-slot-name{
    font-size:17px;
    font-weight:800;
    color:#ffbd65;
    overflow-wrap:anywhere;
}

.wt-slot-tools{
    display:flex;
    gap:7px;
    margin-top:12px;
    flex-wrap:wrap;
}

.wt-slot-tools button{
    font-size:12px;
    padding:9px 11px;
    min-height:38px;
}

.wt-version{
    font-size:10px;
    letter-spacing:2px;
    color:#a3b398;
}

.wt-result-enter{
    animation:wtResultEnter .5s ease-out;
}

@keyframes wtResultEnter{
    from{
        opacity:.3;
        transform:translateY(14px);
    }
    to{
        opacity:1;
        transform:translateY(0);
    }
}

.wt-spinning .tank{
    opacity:.2;
    filter:grayscale(1);
}

.wt-spinning .vehicle{
    color:#bac5ba;
}

.wt-tiny-note{
    font-size:11px;
    color:#8e9b96;
    margin-top:8px;
    line-height:1.4;
}

@media(max-width:370px){
    .wt-cell-name{
        font-size:13px;
    }
}

@media(prefers-reduced-motion:reduce){
    .wt-winning,
    .wt-result-enter{
        animation:none!important;
    }
}

`;

document.head.appendChild(css);

/* ---------- TRANSLATIONS ---------- */

function text(value) {
    return tr(value);
}

function element(tag, content, className = "") {
    const node = document.createElement(tag);
    node.textContent = content;
    node.className = className;
    return node;
}

function translated(tag, value, className = "") {
    const node = element(tag,text(value),className);
    node.dataset.t = value;
    return node;
}

/* ---------- AUDIO ENGINE ---------- */

let audio = null;

function startAudio() {
    if (!settings.sound) return;

    try {
        const Engine =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!Engine) return;

        if (!audio) audio = new Engine();

        if (audio.state !== "running") {
            audio.resume().catch(()=>{});
        }
    } catch (e) {}
}

function tone(
    frequency,
    endFrequency,
    length,
    level,
    type = "sine",
    delay = 0
) {
    if (!settings.sound || !audio) return;

    try {
        const now = audio.currentTime + delay;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        const volume =
            Math.max(.0001,level * settings.volume / 100);

        oscillator.type = type;

        oscillator.frequency.setValueAtTime(
            frequency,now
        );

        oscillator.frequency.exponentialRampToValueAtTime(
            Math.max(1,endFrequency),
            now + length
        );

        gain.gain.setValueAtTime(.0001,now);

        gain.gain.exponentialRampToValueAtTime(
            volume,now + .004
        );

        gain.gain.exponentialRampToValueAtTime(
            .0001,now + length
        );

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(now);
        oscillator.stop(now + length + .02);

    } catch (e) {}
}

function noise(length,level,delay=0) {
    if (!settings.sound || !audio) return;

    try {
        const count = Math.max(
            1,
            Math.floor(audio.sampleRate * length)
        );

        const buffer = audio.createBuffer(
            1,count,audio.sampleRate
        );

        const values = buffer.getChannelData(0);

        for (let i=0;i<count;i++) {
            values[i] = Math.random()*2-1;
        }

        const source = audio.createBufferSource();
        const gain = audio.createGain();
        const filter = audio.createBiquadFilter();

        filter.type = "bandpass";
        filter.frequency.value = 1800;
        filter.Q.value = 1.2;

        source.buffer = buffer;

        const now = audio.currentTime + delay;

        gain.gain.setValueAtTime(
            Math.max(.0001,level*settings.volume/100),
            now
        );

        gain.gain.exponentialRampToValueAtTime(
            .0001,now+length
        );

        source.connect(filter);
        filter.connect(gain);
        gain.connect(audio.destination);

        source.start(now);

    } catch (e) {}
}

function soundTick() {
    tone(850,290,.038,.085,"triangle");
    tone(1450,900,.025,.025);
}

function soundStart() {
    noise(.12,.19);
    tone(170,55,.16,.24,"triangle");
    tone(550,160,.09,.11,"triangle",.11);
    noise(.13,.14,.12);
}

function soundFinish(premium=false) {
    noise(.19,.22);
    tone(125,38,.42,.30,"sine");
    tone(320,90,.16,.17,"triangle");

    tone(660,660,.14,.075,"sine",.17);
    tone(880,880,.18,.06,"sine",.28);

    if (premium) {
        tone(1100,1100,.25,.055,"sine",.42);
        tone(1320,1320,.30,.05,"sine",.54);
    }
}

function soundError() {
    tone(220,155,.14,.12,"triangle");
    tone(190,120,.17,.11,"triangle",.16);
}

function errorMessage(value) {
    soundError();
    toast(text(value));
}

/* ---------- ROULETTE INTERFACE ---------- */

const hero = document.querySelector(".hero");

const roulette = element("div","","wt-roulette");

roulette.innerHTML = `
<div class="wt-roulette-title" id="wtTitle"></div>

<div class="wt-window">

    <div class="wt-marker top">▼</div>

    <div class="wt-track" id="wtTrack"></div>

    <div class="wt-center"></div>

    <div class="wt-marker bottom">▲</div>

</div>

<div class="wt-progress">
    <div id="wtProgress"></div>
</div>
`;

hero.parentNode.insertBefore(roulette,hero);

const track = get("wtTrack");

const cellWidth = 156;

function setRouletteTitle(value) {
    get("wtTitle").textContent = text(value);
}

function makeCell(vehicle) {
    const cell = element("div","","wt-cell");

    if (vehicle && vehicle.p) {
        cell.classList.add("wt-cell-premium");
    }

    const name = element(
        "div",
        vehicle ? vehicle.name : "???",
        "wt-cell-name"
    );

    const sub = element(
        "div",
        vehicle
            ? ranks[vehicle.r-1] +
              " • BR " + vehicle.br.toFixed(1)
            : "—",
        "wt-cell-sub"
    );

    cell.append(name,sub);

    return cell;
}

function idleRoulette() {
    track.replaceChildren();

    for (let i=0;i<7;i++) {
        track.appendChild(makeCell(null));
    }

    track.style.transform =
        `translate3d(${-3.5*cellWidth}px,0,0)`;

    setRouletteTitle(
        "ОЖИДАНИЕ ПРИКАЗА|AWAITING ORDERS|ESPERANDO ÓRDENES"
    );
}

idleRoulette();

/* ---------- CHARACTERISTICS ---------- */

const details = document.createElement("details");

details.className = "wt-details";
details.hidden = true;

const detailsTitle = translated(
    "summary",
    "ХАРАКТЕРИСТИКИ|SPECIFICATIONS|CARACTERÍSTICAS"
);

const detailsBody = element(
    "div","","wt-details-body"
);

details.append(detailsTitle,detailsBody);

hero.appendChild(details);

function specification(label,value) {
    const row = element("div","","wt-detail-row");

    row.append(
        element("span",text(label)),
        element("span",String(value))
    );

    detailsBody.appendChild(row);
}

function displaySpecs(vehicle, close=true) {
    details.hidden = false;

    if (close) details.open = false;

    detailsBody.replaceChildren();

    specification(
        "Машина|Vehicle|Vehículo",
        vehicle.name
    );

    specification(
        "Нация|Nation|Nación",
        text(countries[vehicle.n])
    );

    specification(
        "Ранг|Rank|Rango",
        ranks[vehicle.r-1]
    );

    specification(
        "Класс|Class|Clase",
        text(classes[vehicle.t])
    );

    specification(
        "Боевой рейтинг (РБ)|Battle rating (RB)|BR (Realistas)",
        vehicle.br.toFixed(1)
    );

    specification(
        "Статус|Status|Estado",
        vehicle.p
            ? text("Премиум|Premium|Prémium")
            : text("Обычная|Regular|Normal")
    );

    detailsBody.appendChild(
        translated(
            "div",
            "БР из демонстрационного каталога. Расширенные характеристики будут добавлены позже.|BR from the demo catalog. More specifications will be added later.|BR del catálogo de prueba. Se añadirán más características.",
            "wt-tiny-note"
        )
    );
}

/* ---------- AUDIO SETTINGS ---------- */

const soundPanel = element("div","","panel");

soundPanel.appendChild(
    translated(
        "h2",
        "🔊 Звуки и рулетка|🔊 Sound & roulette|🔊 Sonido y ruleta"
    )
);

function checkbox(label,checked,handler) {
    const row = element("label","","check");
    const input = document.createElement("input");

    input.type = "checkbox";
    input.checked = checked;

    input.onchange = () => handler(input.checked);

    row.append(
        input,
        translated("span",label)
    );

    return {row,input};
}

const soundToggle = checkbox(
    "Звуковые эффекты|Sound effects|Efectos de sonido",
    settings.sound,
    value => {
        settings.sound = value;
        saveSettings();

        if (value) {
            startAudio();
            soundTick();
        }
    }
);

soundPanel.appendChild(soundToggle.row);

soundPanel.appendChild(
    translated(
        "h3",
        "Громкость|Volume|Volumen"
    )
);

const volumeBox = element("div","","wt-volume");

const volumeInput = document.createElement("input");

volumeInput.type = "range";
volumeInput.min = 0;
volumeInput.max = 100;
volumeInput.value = settings.volume;
volumeInput.setAttribute("aria-label","Volume");

const volumeValue = element(
    "span",
    settings.volume+"%",
    "wt-volume-value"
);

volumeInput.oninput = () => {
    settings.volume = +volumeInput.value;
    volumeValue.textContent = settings.volume+"%";
    saveSettings();
};

volumeInput.onchange = () => {
    startAudio();
    soundTick();
};

volumeBox.append(volumeInput,volumeValue);

soundPanel.appendChild(volumeBox);

const testSound = translated(
    "button",
    "Проверить звук|Test sound|Probar sonido",
    "full"
);

testSound.onclick = () => {
    if (!settings.sound) {
        toast(text(
            "Сначала включи звук|Enable sound first|Activa el sonido primero"
        ));
        return;
    }

    startAudio();
    soundStart();

    setTimeout(soundTick,280);
    setTimeout(soundTick,430);
    setTimeout(soundTick,650);
    setTimeout(()=>soundFinish(false),950);
};

soundPanel.appendChild(testSound);

soundPanel.appendChild(
    translated(
        "h3",
        "Продолжительность|Duration|Duración"
    )
);

const speedBox = element("div","","wt-choice");

speedBox.style.gridTemplateColumns =
    "repeat(3,minmax(0,1fr))";

function drawSpeed() {
    speedBox.replaceChildren();

    [2,5,8].forEach(value=>{
        const b = element(
            "button",
            value+" "+text("сек.|sec|s")
        );

        if (Number(settings.duration)===value) {
            b.classList.add("chosen");
        }

        b.onclick=()=>{
            if (busy) return;

            settings.duration=value;
            saveSettings();

            startAudio();
            soundTick();

            drawSpeed();
        };

        speedBox.appendChild(b);
    });
}

drawSpeed();

soundPanel.appendChild(speedBox);

const originalSettingsPanel =
    get("animation").closest(".panel");

originalSettingsPanel.after(soundPanel);

/* ---------- LINEUP SETTINGS ---------- */

const originalSize = get("size");
const originalSpread = get("spread");

originalSize.replaceChildren();

[2,3,4,5,6].forEach(n=>{
    originalSize.add(new Option(n,n));
});

originalSpread.replaceChildren();

["0.3","0.4","0.7","1.0"].forEach(n=>{
    originalSpread.add(new Option(n,n));
});

originalSize.value = settings.slots;
originalSpread.value = settings.spread;

originalSize.hidden = true;
originalSpread.hidden = true;

const slotsBox = element(
    "div","","wt-choice wt-slot-choice"
);

const spreadBox = element(
    "div","","wt-choice"
);

originalSize.after(slotsBox);
originalSpread.after(spreadBox);

function drawSetupSettings() {
    slotsBox.replaceChildren();
    spreadBox.replaceChildren();

    [2,3,4,5,6].forEach(number=>{
        const b = element("button",String(number));

        if (+settings.slots===number) {
            b.classList.add("chosen");
        }

        b.onclick=()=>{
            if (busy) return;

            settings.slots=String(number);
            originalSize.value=settings.slots;

            saveSettings();
            drawSetupSettings();

            startAudio();
            soundTick();
        };

        slotsBox.appendChild(b);
    });

    ["0.3","0.4","0.7","1.0"].forEach(value=>{
        const b = element("button",value);

        if (settings.spread===value) {
            b.classList.add("chosen");
        }

        b.onclick=()=>{
            if (busy) return;

            settings.spread=value;
            originalSpread.value=value;

            saveSettings();
            drawSetupSettings();

            startAudio();
            soundTick();
        };

        spreadBox.appendChild(b);
    });
}

drawSetupSettings();

const setupPanel = originalSize.closest(".panel");

const allowAA = checkbox(
    "Включать ЗСУ|Allow SPAA|Incluir antiaéreos",
    settings.allowAA,
    value=>{
        settings.allowAA=value;

        if (!value) {
            settings.requireAA=false;
            requireAA.input.checked=false;
        }

        saveSettings();
    }
);

const requireAA = checkbox(
    "Обязательная ЗСУ|Require SPAA|Antiaéreo obligatorio",
    settings.requireAA,
    value=>{
        settings.requireAA=value;

        if (value) {
            settings.allowAA=true;
            allowAA.input.checked=true;
        }

        saveSettings();
    }
);

setupPanel.append(
    allowAA.row,
    requireAA.row
);

/* ---------- ROULETTE ANIMATION ---------- */

function animateRoulette(items,winner,duration) {
    return new Promise(resolve=>{

        const position = 32;
        const first = 3;

        const startX = -(first+.5)*cellWidth;
        const endX = -(position+.5)*cellWidth;

        track.replaceChildren();

        const cells=[];

        for (let i=0;i<position+5;i++) {
            const vehicle =
                i===position ? winner : pick(items);

            const cell=makeCell(vehicle);

            cells.push(cell);
            track.appendChild(cell);
        }

        track.style.transform =
            `translate3d(${startX}px,0,0)`;

        get("wtProgress").style.width="0%";

        roulette.classList.remove("wt-winning");

        const reduced =
            window.matchMedia(
                "(prefers-reduced-motion:reduce)"
            ).matches;

        if (!get("animation").checked || reduced) {
            duration=0;
        }

        let startTime=null;
        let previousIndex=first;

        function frame(timestamp) {

            if (startTime===null) startTime=timestamp;

            const progress=duration===0
                ? 1
                : Math.min(
                    1,
                    (timestamp-startTime)/duration
                );

            const eased=1-Math.pow(1-progress,3);

            const x=startX+(endX-startX)*eased;

            track.style.transform=
                `translate3d(${x}px,0,0)`;

            get("wtProgress").style.width=
                (progress*100)+"%";

            const currentIndex=Math.round(
                first+(position-first)*eased
            );

            if (currentIndex!==previousIndex) {
                if (duration>0) soundTick();

                cells[previousIndex]?.classList.remove(
                    "wt-cell-selected"
                );

                cells[currentIndex]?.classList.add(
                    "wt-cell-selected"
                );

                previousIndex=currentIndex;
            }

            if (progress<1) {
                requestAnimationFrame(frame);
            } else {
                cells[position].classList.add(
                    "wt-cell-selected"
                );

                roulette.classList.add("wt-winning");

                resolve();
            }
        }

        requestAnimationFrame(frame);
    });
}

/* ---------- CONTROL LOCK ---------- */

let previousDisabled=[];

function lockControls(on) {

    if (on) {
        previousDisabled=[];

        document.querySelectorAll(
            "button,select,input"
        ).forEach(node=>{

            previousDisabled.push([
                node,
                node.disabled
            ]);

            node.disabled=true;
        });

    } else {

        previousDisabled.forEach(([node,state])=>{
            node.disabled=state;
        });

        previousDisabled=[];
    }
}

function reveal(vehicle) {
    last=vehicle;

    show(vehicle);
    displaySpecs(vehicle);

    hero.classList.remove("wt-spinning");
    hero.classList.remove("wt-result-enter");

    void hero.offsetWidth;

    hero.classList.add("wt-result-enter");
}

/* ---------- SINGLE VEHICLE ---------- */

const lockedIds=new Set();

window.spin=async function() {

    if (busy) return;

    startAudio();

    const list=pool();

    if (!list.length) {
        errorMessage(
            "Нет доступной техники. Проверь фильтры, ангар или сбрось повторения.|No vehicles available. Check filters, hangar or reset repeats.|No hay vehículos disponibles. Revisa los filtros, el hangar o las repeticiones."
        );
        return;
    }

    const winner=pick(list);

    busy=true;
    lockControls(true);

    lastSetup=[];
    lockedIds.clear();

    get("setupResult").replaceChildren();

    details.hidden=true;
    details.open=false;

    hero.classList.add("wt-spinning");

    get("vehicle").textContent="•••";
    get("info").replaceChildren();

    get("status").textContent=text(
        "ПОДБОР ТЕХНИКИ|SELECTING VEHICLE|SELECCIONANDO"
    );

    get("hint").textContent="";

    setRouletteTitle(
        "РУЛЕТКА ЗАПУЩЕНА|ROLLING|GIRANDO"
    );

    try {

        soundStart();

        await animateRoulette(
            list,
            winner,
            Number(settings.duration)*1000
        );

        reveal(winner);

        record(winner);
        rolls++;

        get("status").textContent=text(
            "ТЕХНИКА ВЫБРАНА|VEHICLE SELECTED|VEHÍCULO SELECCIONADO"
        );

        setRouletteTitle(
            "РЕЗУЛЬТАТ|RESULT|RESULTADO"
        );

        get("hint").textContent=
            text("Вероятность|Probability|Probabilidad")+
            ": "+(100/list.length).toFixed(2)+"%";

        soundFinish(winner.p);

    } catch (error) {

        console.error(error);

        toast(text(
            "Ошибка рулетки|Roulette error|Error de ruleta"
        ));

    } finally {

        hero.classList.remove("wt-spinning");

        busy=false;
        lockControls(false);

        refresh();
    }
};

/* ---------- LINEUP GENERATOR ---------- */

function brNumber(vehicle) {
    return Math.round(vehicle.br*10);
}

function shuffle(list) {

    const copy=[...list];

    for (let i=copy.length-1;i>0;i--) {

        const j=Math.floor(Math.random()*(i+1));

        [copy[i],copy[j]]=[copy[j],copy[i]];
    }

    return copy;
}

function createLineup(fixed=[]) {

    const size=Number(settings.slots);

    const spread=Math.round(
        Number(settings.spread)*10
    );

    const permitted=eligible().filter(v=>
        settings.allowAA || v.t!==4
    );

    if (fixed.length>size) return null;

    if (fixed.some(v=>
        !permitted.some(x=>x.id===v.id)
    )) {
        return null;
    }

    const fixedSet=new Set(
        fixed.map(v=>v.id)
    );

    const candidates=pool().filter(v=>
        (settings.allowAA || v.t!==4)&&
        !fixedSet.has(v.id)
    );

    const combined=[...fixed,...candidates];

    const windows=[];
    const seen=new Set();

    combined.forEach(anchor=>{

        const min=brNumber(anchor);

        const key=anchor.n+":"+min;

        if (seen.has(key)) return;

        seen.add(key);

        if (fixed.some(v=>
            v.n!==anchor.n ||
            brNumber(v)<min ||
            brNumber(v)>min+spread
        )) return;

        const matches=candidates.filter(v=>
            v.n===anchor.n &&
            brNumber(v)>=min &&
            brNumber(v)<=min+spread
        );

        if (fixed.length+matches.length<size) {
            return;
        }

        const requireExtraAA =
            settings.requireAA &&
            !fixed.some(v=>v.t===4);

        if (requireExtraAA &&
            (!matches.some(v=>v.t===4) ||
             fixed.length>=size)) {
            return;
        }

        windows.push({
            matches,
            requireExtraAA
        });
    });

    if (!windows.length) return null;

    const chosen=pick(windows);
    const result=[...fixed];

    let remaining=shuffle(chosen.matches);

    if (chosen.requireExtraAA) {

        const aa=pick(
            remaining.filter(v=>v.t===4)
        );

        result.push(aa);

        remaining=remaining.filter(v=>
            v.id!==aa.id
        );
    }

    while (result.length<size) {
        result.push(remaining.pop());
    }

    return {
        vehicles:result,
        animationPool:[
            ...chosen.matches,
            ...fixed
        ]
    };
}

/* ---------- LINEUP CARDS ---------- */

let slotProgress=0;

function drawLineupCards() {

    const box=get("setupResult");

    box.replaceChildren();

    if (!lastSetup.length) return;

    const panel=element("div","","panel");

    panel.appendChild(
        element(
            "h2",
            "⚔️ "+text(countries[lastSetup[0].n])
        )
    );

    const ratings=lastSetup.map(v=>v.br);

    const minimum=Math.min(...ratings);
    const maximum=Math.max(...ratings);

    panel.appendChild(
        element(
            "p",
            "BR "+minimum.toFixed(1)+
            " – "+maximum.toFixed(1)+
            " • Δ "+(maximum-minimum).toFixed(1),
            "muted"
        )
    );

    lastSetup.forEach((vehicle,index)=>{

        const locked=lockedIds.has(vehicle.id);

        const slot=element(
            "div",
            "",
            "wt-slot"+(locked?" locked":"")
        );

        slot.appendChild(
            element(
                "div",
                text("СЛОТ|SLOT|ESPACIO")+
                " "+(index+1),
                "wt-slot-title"
            )
        );

        slot.appendChild(
            element(
                "div",
                (vehicle.p?"⭐ ":"")+vehicle.name,
                "wt-slot-name"
            )
        );

        slot.appendChild(
            element(
                "div",
                text(classes[vehicle.t])+
                " • BR "+vehicle.br.toFixed(1)+
                " • "+ranks[vehicle.r-1],
                "muted"
            )
        );

        const tools=element(
            "div","","wt-slot-tools"
        );

        const lockButton=element(
            "button",
            locked
                ? text(
                    "🔒 Закреплено|🔒 Locked|🔒 Fijado"
                )
                : text(
                    "🔓 Закрепить|🔓 Lock|🔓 Fijar"
                )
        );

        lockButton.onclick=()=>{

            if (busy) return;

            startAudio();
            soundTick();

            if (locked) {
                lockedIds.delete(vehicle.id);
            } else {
                lockedIds.add(vehicle.id);
            }

            drawLineupCards();
        };

        const inspect=translated(
            "button",
            "Характеристики|Specifications|Características"
        );

        inspect.onclick=()=>{

            if (busy) return;

            reveal(vehicle);

            details.open=true;

            get("status").textContent=text(
                "МАШИНА СЕТАПА|LINEUP VEHICLE|VEHÍCULO DE ALINEACIÓN"
            );

            get("hint").textContent="";

            hero.scrollIntoView({
                behavior:"smooth",
                block:"start"
            });
        };

        tools.append(lockButton,inspect);
        slot.appendChild(tools);
        panel.appendChild(slot);
    });

    const reroll=translated(
        "button",
        "↻ Перекрутить незакреплённые|↻ Reroll unlocked|↻ Cambiar no fijados",
        "full"
    );

    reroll.onclick=()=>window.setup();

    const unlock=translated(
        "button",
        "Снять все закрепления|Unlock all|Desbloquear todos",
        "full"
    );

    unlock.onclick=()=>{
        if (busy) return;

        lockedIds.clear();
        drawLineupCards();
    };

    panel.append(reroll,unlock);
    box.appendChild(panel);
}

window.drawSetup=drawLineupCards;

/* ---------- ANIMATED LINEUP ---------- */

window.setup=async function() {

    if (busy) return;

    startAudio();

    const fixed=lastSetup.filter(v=>
        lockedIds.has(v.id)
    );

    if (fixed.length===Number(settings.slots)) {

        errorMessage(
            "Все слоты закреплены.|All slots are locked.|Todos los espacios están fijados."
        );

        return;
    }

    const result=createLineup(fixed);

    if (!result) {

        errorMessage(
            "Недостаточно подходящих машин. Измени фильтры, разницу БР, закрепления или количество слотов.|Not enough matching vehicles. Change filters, BR spread, locks or lineup size.|No hay suficientes vehículos. Cambia filtros, diferencia de BR, bloqueos o tamaño."
        );

        return;
    }

    busy=true;
    lockControls(true);

    details.open=false;
    details.hidden=true;

    const newVehicles=result.vehicles.filter(v=>
        !lockedIds.has(v.id)
    );

    const finished=[...fixed];

    hero.classList.add("wt-spinning");

    get("setupResult").replaceChildren();

    get("info").replaceChildren();

    try {

        soundStart();

        for (let i=0;i<newVehicles.length;i++) {

            const vehicle=newVehicles[i];

            slotProgress=i+1;

            const slotLabel=
                text("СЛОТ|SLOT|ESPACIO")+
                " "+(finished.length+1)+
                " / "+result.vehicles.length;

            get("status").textContent=slotLabel;

            get("vehicle").textContent="•••";

            get("hint").textContent=
                text(countries[vehicle.n]);

            get("wtTitle").textContent=slotLabel;

            const animationList=
                result.animationPool.filter(v=>
                    !finished.some(x=>x.id===v.id)
                );

            const duration=Math.max(
                850,
                Number(settings.duration)*1000/
                Math.max(1,newVehicles.length)
            );

            await animateRoulette(
                animationList.length
                    ? animationList
                    : [vehicle],
                vehicle,
                duration
            );

            finished.push(vehicle);

            show(vehicle);

            tone(440,660,.13,.10,"triangle");

            if (get("animation").checked) {
                await new Promise(resolve=>
                    setTimeout(resolve,220)
                );
            }
        }

        lastSetup=[...result.vehicles];

        newVehicles.forEach(v=>record(v));

        rolls++;

        const highest=[...lastSetup].sort(
            (a,b)=>b.br-a.br
        )[0];

        reveal(highest);

        get("status").textContent=text(
            "СЕТАП СОБРАН|LINEUP READY|ALINEACIÓN LISTA"
        );

        setRouletteTitle(
            "СЕТАП ГОТОВ|LINEUP READY|ALINEACIÓN COMPLETA"
        );

        get("hint").textContent=
            text("Машин|Vehicles|Vehículos")+
            ": "+lastSetup.length+
            " • BR "+highest.br.toFixed(1);

        soundFinish(lastSetup.some(v=>v.p));

        drawLineupCards();

    } catch (error) {

        console.error(error);

        toast(text(
            "Ошибка генерации сетапа|Lineup error|Error de alineación"
        ));

    } finally {

        hero.classList.remove("wt-spinning");

        busy=false;
        lockControls(false);

        refresh();
    }
};

/* ---------- LANGUAGE SUPPORT ---------- */

get("language").addEventListener("change",()=>{

    drawSpeed();

    if (last) {
        displaySpecs(last,false);
    }

    if (lastSetup.length) {
        drawLineupCards();

        get("status").textContent=text(
            "СЕТАП СОБРАН|LINEUP READY|ALINEACIÓN LISTA"
        );

        setRouletteTitle(
            "СЕТАП ГОТОВ|LINEUP READY|ALINEACIÓN COMPLETA"
        );

    } else if (last) {

        setRouletteTitle(
            "РЕЗУЛЬТАТ|RESULT|RESULTADO"
        );

    } else {

        idleRoulette();
    }
});

/* ---------- HANGAR RESET ---------- */

const oldClearOwned=window.clearOwned;

window.clearOwned=function(){

    oldClearOwned();

    if (owned.size===0) {

        lockedIds.clear();

        details.hidden=true;
        details.open=false;

        get("wtProgress").style.width="0%";

        idleRoulette();
    }
};

/* ---------- VERSION ---------- */

const subtitle=document.querySelector(".sub");

if (subtitle) {
    subtitle.textContent=
        "GROUND FORCES • 3.1.0 BETA";
}

const footer=document.querySelector("footer");

if (footer&&footer.firstChild) {
    footer.firstChild.textContent=
        "WT RANDOMIZER • 3.1.0 BETA";
}

saveSettings();

console.log(
    "WT RANDOMIZER 3.1.0 — Roulette module loaded"
);

})();
