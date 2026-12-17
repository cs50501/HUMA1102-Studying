
// ==============================================
// HUMA1102 EXAM STUDY LAB
// app.js
// ==============================================

"use strict";


// ==============================================
// 1. CONFIGURATION
// ==============================================

const DATA = window.DATA;

const { songs, vocab, facts } = DATA;

const CONFIG = {

    examDate: "2026-12-17T15:00:00+08:00",

    // Temporarily exclude Verdi's La traviata.
    // Change to [] if you obtain a working 08.mp3.

    excludedSongs: [8],

    masteryStreak: 2,

    minimumRandomPlayback: 30,

    audioLoadTimeout: 15000,

    progressKey: "huma-progress-v1",

    settingsKey: "huma-settings-v2"

};


const DEFAULT_SETTINGS = {

    theme: "dark",

    showReferences: true,

    scope: "all",

    answerFormat: "mc",

    vocabularyFormat: "mc",

    listeningType: "title",

    listeningDuration: "unlimited",

    listeningStart: "random",

    autoplay: false,

    roundSize: "20",

    theoryOrder: "chronological",

};


// ==============================================
// 2. GENERAL UTILITY FUNCTIONS
// ==============================================

const $ = id => document.getElementById(id);


function esc(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );

}


function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [result[i], result[j]] =
            [result[j], result[i]];

    }

    return result;

}


function unique(array) {

    return [...new Set(array)];

}


function normalizeAnswer(value) {

    return String(value ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

}


function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    seconds = Math.max(
        0,
        Math.floor(seconds)
    );

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor(
        (seconds % 3600) / 60
    );

    const remaining = seconds % 60;

    if (hours > 0) {

        return (
            hours + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(remaining).padStart(2, "0")
        );

    }

    return (
        minutes + ":" +
        String(remaining).padStart(2, "0")
    );

}


function percentage(correct, total) {

    return total
        ? Math.round(correct / total * 100)
        : 0;

}


function getRecordingSource(song) {

    if (song.video) {

        // Supports either video IDs or complete URLs.

        if (/^https?:\/\//i.test(song.video)) {
            return song.video;
        }

        return (
            "https://www.youtube.com/watch?v=" +
            encodeURIComponent(song.video) +
            "&t=" +
            (song.start ?? 0) +
            "s"
        );

    }

    if (song.external) {
        return song.external;
    }

    return (
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(
            song.composer + " " + song.title
        )
    );

}


function audioPath(song) {

    return song.audio ||
        `audio/${String(song.id).padStart(2, "0")}.mp3`;

}


// ==============================================
// 3. LOCAL STORAGE
// ==============================================

function loadStorage(key, fallback) {

    try {

        const stored = localStorage.getItem(key);

        return stored
            ? JSON.parse(stored)
            : fallback;

    } catch (error) {

        return fallback;

    }

}


function saveStorage(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

    } catch (error) {

        console.warn(
            "Unable to save browser data.",
            error
        );

    }

}


let settings = {

    ...DEFAULT_SETTINGS,

    ...loadStorage(
        CONFIG.settingsKey,
        {}
    )

};


let stats = loadStorage(
    CONFIG.progressKey,
    {}
) || {};


function saveSettings() {

    saveStorage(
        CONFIG.settingsKey,
        settings
    );

}


function saveProgress() {

    saveStorage(
        CONFIG.progressKey,
        stats
    );

}


// ==============================================
// 4. APPLICATION STATE
// ==============================================

let page = "Home";

let round = null;

let current = null;

let currentFormat = "mc";

let activePlayer = null;

let flashcardRevealed = false;

let questionAnswered = false;

let toastTimer = null;

let audioScanning = false;


// Audio availability is cached for this session.
//
// Possible values:
// ready
// unavailable
// invalid
// unknown

const audioAvailability = new Map();


const navigation = [

    { name: "Home", icon: "⌂" },

    { name: "Listening", icon: "♫" },

    { name: "Theory", icon: "▤" },

    { name: "Vocabulary", icon: "Aa" },

    { name: "Mistakes", icon: "↻" },

    { name: "Mock exam", icon: "◷" },

    { name: "Music library", icon: "☷" },

    { name: "Study plan", icon: "✓" }

];


// ==============================================
// 5. QUESTION BANK GENERATION
// ==============================================


// ----------------------------------------------
// 5.1 Vocabulary questions
// ----------------------------------------------

const vocabularyQuestions = vocab.map(
    ([term, definition], index) => {

        const wrongAnswers = shuffle(

            vocab
                .map(item => item[0])
                .filter(item => item !== term)

        ).slice(0, 3);


        return {

            id: "v" + index,

            type: "vocabulary",

            topic: "Vocabulary",

            q: "Which term means: " +
                definition + "?",

            a: term,

            term: term,

            definition: definition,

            options: [
                term,
                ...wrongAnswers
            ],

            why: definition,

            references:
                DATA.getVocabReferences?.(term) || []

        };

    }
);


// ----------------------------------------------
// 5.2 Lecture questions
// ----------------------------------------------

const lectureQuestions = facts.map(

    ([week, question, answer, ...wrongAnswers], index) => {

        return {

            id: "f" + index,

            type: "theory",

            topic: "Week " + week,

            week: Number(week),

            q: question,

            a: answer,

            options: [
                answer,
                ...wrongAnswers
            ],

            why: "Review the relevant lecture material.",

            references:
                DATA.getFactReferences?.(index) || []

        };

    }

);


// ----------------------------------------------
// 5.3 Listening questions
// ----------------------------------------------

// ==============================================
// 5.3 Listening questions
// ==============================================

// Complete repertoire for answer selection.
// Duplicate composers are removed.

const allSongTitles = unique(
    songs.map(song => song.title)
).sort((a, b) => a.localeCompare(b));


const allComposerNames = unique(
    songs.map(song => song.composer)
).sort((a, b) => a.localeCompare(b));


// One question per recording.

const listeningQuestions = songs.map(song => {

    return {

        id: "l" + song.id + "pair",

        type: "listening",

        topic: "Listening",

        song: song,

        kind: "pair",

        q: "Identify the composition and its composer.",

        a: `${song.title} — ${song.composer}`,

        options: [],

        aliases: [],

        why: song.hint,

        references: []

    };

});


// ----------------------------------------------
// 5.4 Combined question bank
// ----------------------------------------------

const theoryQuestions = [

    ...vocabularyQuestions,

    ...lectureQuestions

];


const allQuestions = [

    ...theoryQuestions,

    ...listeningQuestions

];


// ==============================================
// 6. QUESTION AVAILABILITY
// ==============================================

function songEnabled(song) {

    if (CONFIG.excludedSongs.includes(song.id)) {

        return false;

    }

    const status = audioAvailability.get(song.id);

    return (
        status !== "unavailable" &&
        status !== "invalid"
    );

}


function questionEnabled(question) {

    if (!question.song) {
        return true;
    }

    return songEnabled(question.song);

}


function enabledListeningQuestions() {

    return listeningQuestions.filter(
        questionEnabled
    );

}


function getLecturePool() {

    return lectureQuestions.filter(question => {

        const scope = settings.scope;

        if (scope === "all") {
            return true;
        }

        if (scope === "post") {
            return question.week >= 7;
        }

        if (scope === "early") {
            return question.week < 7;
        }

        if (scope.startsWith("week-")) {

            const week = Number(
                scope.replace("week-", "")
            );

            return question.week === week;

        }

        return true;

    });

}


// ==============================================
// 7. PROGRESS AND STATISTICS
// ==============================================

function isMistake(question) {

    const item = stats[question.id];

    return Boolean(

        item &&

        item.wrong > 0 &&

        item.streak < CONFIG.masteryStreak

    );

}


function getMistakes() {

    return allQuestions.filter(question => {

        return (

            isMistake(question) &&

            questionEnabled(question)

        );

    });

}


function getStats(questions = allQuestions) {

    let attempts = 0;

    let correct = 0;

    let mastered = 0;

    let attemptedQuestions = 0;


    questions.forEach(question => {

        const item = stats[question.id];

        if (!item) {
            return;
        }

        attempts += item.n || 0;

        correct += item.c || 0;

        if (item.n > 0) {
            attemptedQuestions++;
        }

        if (
            item.streak >= CONFIG.masteryStreak
        ) {

            mastered++;

        }

    });


    return {

        attempts,

        correct,

        mastered,

        attemptedQuestions,

        accuracy: percentage(correct, attempts)

    };

}


function recordAnswer(question, correct) {

    const item = stats[question.id] || {

        n: 0,

        c: 0,

        wrong: 0,

        streak: 0

    };


    item.n++;

    item.c += Number(correct);

    item.wrong += Number(!correct);


    item.streak = correct

        ? item.streak + 1

        : 0;


    stats[question.id] = item;

    saveProgress();

}


// ==============================================
// 8. THEME AND NOTIFICATIONS
// ==============================================

function applyTheme() {

    const theme = settings.theme === "light"
        ? "light"
        : "dark";

    document.documentElement.dataset.theme = theme;


    if ($("themeToggle")) {

        $("themeToggle").textContent =
            theme === "dark" ? "☀" : "☾";

        $("themeToggle").setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }


    const themeMeta = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (themeMeta) {

        themeMeta.content =
            theme === "dark"
                ? "#111827"
                : "#ffffff";

    }

}


function toggleTheme() {

    settings.theme =
        settings.theme === "dark"
            ? "light"
            : "dark";

    saveSettings();

    applyTheme();

}


function toast(message) {

    const element = $("toast");

    if (!element) {
        return;
    }

    clearTimeout(toastTimer);

    element.textContent = message;

    element.hidden = false;


    toastTimer = setTimeout(() => {

        element.hidden = true;

    }, 3500);

}


// ==============================================
// 9. NAVIGATION
// ==============================================

function renderNavigation() {

    $("nav").innerHTML = navigation.map(item => `

        <button
            type="button"
            data-page="${esc(item.name)}"
            class="${page === item.name ? "active" : ""}"
            ${page === item.name
                ? 'aria-current="page"'
                : ""}
        >

            <span aria-hidden="true">
                ${item.icon}
            </span>

            <span>
                ${esc(item.name)}
            </span>

        </button>

    `).join("");


    $("nav")
        .querySelectorAll("[data-page]")
        .forEach(button => {

            button.onclick = () => {

                go(button.dataset.page);

            };

        });

}


function stopAudio() {

    if (activePlayer) {

        activePlayer.destroy();

        activePlayer = null;

    }

}


function go(newPage) {

    stopAudio();

    page = newPage;

    // Start from the beginning whenever
    // the Theory practice page is opened.

    if (newPage === "Theory") {

        settings.scope = "all";

        settings.theoryOrder = "chronological";

    }

    round = null;

    current = null;

    questionAnswered = false;

    flashcardRevealed = false;


    renderNavigation();

    renderPage();

    window.scrollTo(0, 0);

}


function renderPage() {

    switch (page) {

        case "Home":

            renderHome();

            break;


        case "Listening":
        case "Theory":
        case "Vocabulary":
        case "Mistakes":
        case "Mock exam":

            renderSetup();

            break;


        case "Music library":

            renderLibrary();

            break;


        case "Study plan":

            renderStudyPlan();

            break;


        default:

            renderHome();

    }

}


// ==============================================
// 10. HOME DASHBOARD
// ==============================================

function renderHome() {

    const overall = getStats();

    const theoryStats = getStats(
        theoryQuestions
    );

    const listeningStats = getStats(
        enabledListeningQuestions()
    );

    const enabledSongs = songs.filter(
        songEnabled
    ).length;


    const modes = [

        {

            name: "Listening",

            icon: "♫",

            title: "Listening practice",

            description:
                "Identify compositions, composers, genres and musical periods."

        },

        {

            name: "Theory",

            icon: "▤",

            title: "Theory practice",

            description:
                "Practice lecture questions with slide references."

        },

        {

            name: "Vocabulary",

            icon: "Aa",

            title: "Vocabulary revision",

            description:
                "Study definitions using MC questions, typed answers or flashcards."

        },

        {

            name: "Mistakes",

            icon: "↻",

            title: "Review mistakes",

            description:
                "Focus on questions you previously answered incorrectly."

        },

        {

            name: "Mock exam",

            icon: "◷",

            title: "Mock exam",

            description:
                "Attempt a randomized set of questions without lecture references."

        },

        {

            name: "Music library",

            icon: "☷",

            title: "Music library",

            description:
                "Review recordings and their musical characteristics."

        }

    ];


    $("app").innerHTML = `

        <div class="page-heading">

            <div class="eyebrow">
                HUMA1102 FINAL EXAM
            </div>

            <h2>Study dashboard</h2>

            <p>
                Western classical music revision
            </p>

        </div>


        <div class="stats">

            ${statCard(
                enabledSongs + "/" + songs.length,
                "Enabled recordings"
            )}

            ${statCard(
                theoryQuestions.length,
                "Theory and vocabulary questions"
            )}

            ${statCard(
                listeningStats.attempts
                    ? listeningStats.accuracy + "%"
                    : "—",
                "Listening accuracy"
            )}

            ${statCard(
                theoryStats.attempts
                    ? theoryStats.accuracy + "%"
                    : "—",
                "Theory accuracy"
            )}

            ${statCard(
                overall.mastered,
                "Mastered questions"
            )}

            ${statCard(
                getMistakes().length,
                "Mistakes to review"
            )}

        </div>


        <div class="mode-grid">

            ${modes.map(mode => `

                <button
                    class="mode-card"
                    data-go="${esc(mode.name)}"
                >

                    <div class="mode-icon">
                        ${mode.icon}
                    </div>

                    <h3>${esc(mode.title)}</h3>

                    <p>${esc(mode.description)}</p>

                    <span class="mode-action">
                        Start studying →
                    </span>

                </button>

            `).join("")}

        </div>


        <section class="panel">

            <h2>Study recommendation</h2>

            <p>
                Prioritize listening identification,
                post-midterm lectures and vocabulary.
            </p>

            <p>
                Use the lecture references for
                open-book practice first, then hide
                them to test your memory.
            </p>

            <button data-go="Study plan">
                View study plan
            </button>

        </section>


        <section class="panel">

            <h2>Progress settings</h2>

            <p class="muted">

                ${overall.attempts} total attempts.
                Progress is saved on this browser.

            </p>

            <button
                id="resetProgress"
                class="danger"
            >

                Reset all progress

            </button>

        </section>

    `;


    document
        .querySelectorAll("[data-go]")
        .forEach(button => {

            button.onclick = () => {

                go(button.dataset.go);

            };

        });


    $("resetProgress").onclick = () => {

        if (!confirm(
            "Delete all saved quiz progress?"
        )) {

            return;

        }

        stats = {};

        saveProgress();

        renderHome();

        toast("Progress reset.");

    };

}


function statCard(value, label) {

    return `

        <div class="stat">

            <b>${esc(value)}</b>

            ${esc(label)}

        </div>

    `;

}


// ==============================================
// 11. QUIZ SETUP CONTROLS
// ==============================================

function selectField(
    id,
    label,
    options,
    selected
) {

    return `

        <div class="field">

            <label for="${id}">
                ${esc(label)}
            </label>

            <select id="${id}">

                ${options.map(([value, name]) => `

                    <option
                        value="${esc(value)}"
                        ${
                            String(value) ===
                            String(selected)

                                ? "selected"

                                : ""
                        }
                    >

                        ${esc(name)}

                    </option>

                `).join("")}

            </select>

        </div>

    `;

}


function toggleField(
    id,
    title,
    description,
    checked
) {

    return `

        <div class="toggle-row">

            <div class="toggle-text">

                <strong>
                    ${esc(title)}
                </strong>

                <small>
                    ${esc(description)}
                </small>

            </div>

            <label class="switch">

                <input
                    id="${id}"
                    type="checkbox"
                    aria-label="${esc(title)}"
                    ${checked ? "checked" : ""}
                >

                <span class="switch-track"></span>

            </label>

        </div>

    `;

}


function answerFormatField() {

    return selectField(

        "answerFormat",

        "Answer format",

        [

            ["mc", "Multiple choice"],

            ["typed", "Typed answer"],

            ["mixed", "Mixed"]

        ],

        settings.answerFormat

    );

}


function roundSizeField() {

    return selectField(

        "roundSize",

        "Number of questions",

        [

            ["10", "10 questions"],

            ["20", "20 questions"],

            ["30", "30 questions"],

            ["50", "50 questions"],

            ["all", "All available questions"]

        ],

        settings.roundSize

    );

}


function referenceToggle() {

    return toggleField(

        "showReferences",

        "Show lecture references",

        "Display lecture filenames and slide numbers before answering.",

        settings.showReferences

    );

}


function playbackFields() {

    return `

        ${selectField(

            "listeningDuration",

            "Maximum playback duration",

            [

                ["unlimited", "Unlimited"],

                ["15", "15 seconds"],

                ["30", "30 seconds"],

                ["60", "1 minute"],

                ["120", "2 minutes"]

            ],

            settings.listeningDuration

        )}


        ${selectField(

            "listeningStart",

            "Starting position",

            [

                ["random", "Random timestamp"],

                ["beginning", "Beginning of examinable section"]

            ],

            settings.listeningStart

        )}

    `;

}


// ==============================================
// 12. QUIZ SETUP PAGE
// ==============================================

function renderSetup() {

    let description = "";

    let fields = "";

    let toggles = "";

    let notice = "";


    // ------------------------------------------
    // Listening setup
    // ------------------------------------------

    if (page === "Listening") {

        description =
            "Revise the course chronologically, " +
            "starting from the earliest lecture. " +
            "Questions are randomized within each week, " +
            "with lecture references available before answering.";


        fields = `

            <div class="warning-panel">

                <strong>Listening identification</strong>

                <p>
                    Select the correct composition
                    and composer from the complete
                    listening repertoire.
                </p>

                <p>
                    Both selections must be correct.
                    No partial marks are awarded.
                </p>

            </div>

            ${roundSizeField()}

            ${playbackFields()}

        `;


        toggles = toggleField(

            "autoplay",

            "Automatically play recordings",

            "Playback may require a manual click on Android.",

            settings.autoplay

        );


        notice = `

            <p class="muted">

                ${songs.filter(songEnabled).length}
                recordings currently enabled.

                Track 08 is temporarily excluded.

            </p>

        `;

    }


    // ------------------------------------------
    // Theory setup
    // ------------------------------------------

    if (page === "Theory") {

        description =
            "Read the relevant lecture slides and answer the questions.";


        const weekOptions = [

            ["all", "All lectures"],

            ["post", "Post-midterm: Weeks 7–12"],

            ["early", "Pre-midterm: Weeks 1–6"],

            ...Array.from(

                { length: 12 },

                (_, index) => [

                    "week-" + (index + 1),

                    "Week " + (index + 1)

                ]

            )

        ];


        fields = `

            ${selectField(

                "scope",

                "Lecture scope",

                weekOptions,

                settings.scope

            )}

            ${selectField(

                "theoryOrder",

                "Question order",

                [

                    ["chronological", "Week 1 → Week 12"],

                    ["random", "Randomized questions"],

                    ["reverse", "Week 12 → Week 1"]

                ],

                settings.theoryOrder

            )}

            ${answerFormatField()}

        `;


        toggles = referenceToggle();

    }


    // ------------------------------------------
    // Vocabulary setup
    // ------------------------------------------

    if (page === "Vocabulary") {

        description =
            "Memorize musical terminology and use the lecture references for revision.";


        fields = `

            ${selectField(

                "vocabularyFormat",

                "Study format",

                [

                    ["mc", "Multiple choice"],

                    ["typed", "Typed answer"],

                    ["mixed", "Mixed questions"],

                    ["flashcard", "Flashcards"]

                ],

                settings.vocabularyFormat

            )}

            ${roundSizeField()}

        `;


        toggles = referenceToggle();

    }


    // ------------------------------------------
    // Mistake review setup
    // ------------------------------------------

    if (page === "Mistakes") {

        description =
            "Review previously incorrect questions until you answer them correctly twice in a row.";


        fields = `

            ${answerFormatField()}

            ${roundSizeField()}

            ${playbackFields()}

        `;


        toggles = referenceToggle();


        notice = `

            <p class="muted">

                ${getMistakes().length}
                questions currently need revision.

            </p>

        `;

    }


    // ------------------------------------------
    // Mock exam setup
    // ------------------------------------------

    if (page === "Mock exam") {

        description =
            "Practice without lecture references or immediate answer feedback.";


        fields = `

            ${answerFormatField()}

            ${playbackFields()}

        `;


        notice = `

            <div class="warning-panel">

                The mock exam contains up to 30 questions:

                <p>10 listening questions</p>

                <p>20 theory and vocabulary questions</p>

                <p>
                    Answers and lecture references
                    appear at the end.
                </p>

                <p>
                    This is a practice format,
                    not the lecturer's confirmed
                    question distribution.
                </p>

            </div>

        `;

    }


    $("app").innerHTML = `

        <div class="page-heading">

            <div class="eyebrow">
                STUDY MODE
            </div>

            <h2>${esc(page)}</h2>

            <p>${esc(description)}</p>

        </div>


        <section class="panel">

            <h2>Quiz settings</h2>

            <div class="quiz-settings">

                ${fields}

            </div>

            ${toggles}

            ${notice}

            <button
                id="startQuiz"
                class="primary full-width"
            >

                Start ${page === "Mock exam"
                    ? "mock exam"
                    : "practice"}

            </button>

        </section>


        <section class="panel">

            <h3>Keyboard shortcuts</h3>

            <p>

                A–D: Select a multiple-choice answer

            </p>

            <p>

                Space: Play or pause the recording

            </p>

            <p>

                Enter: Next question after answering

            </p>

        </section>

    `;


    bindSettings();


    $("startQuiz").onclick = startRound;

}


function bindSettings() {

    Object.keys(DEFAULT_SETTINGS).forEach(key => {

        const element = $(key);

        if (!element) {
            return;
        }

        element.onchange = () => {

            settings[key] =
                element.type === "checkbox"

                    ? element.checked

                    : element.value;


            saveSettings();

        };

    });

}


// ==============================================
// 13. BUILD A QUIZ ROUND
// ==============================================

function startRound() {

    stopAudio();

    let pool = [];


    if (page === "Listening") {

        pool = enabledListeningQuestions();

    }


    if (page === "Theory") {

        pool = getLecturePool();

    }


    if (page === "Vocabulary") {

        pool = vocabularyQuestions;

    }


    if (page === "Mistakes") {

        pool = getMistakes();

    }


    if (page === "Mock exam") {

        pool = createMockQuestions();

    } else if (page === "Theory") {

        // First randomize the questions.

        pool = shuffle(pool);


        // Then group them by week if required.

        if (settings.theoryOrder === "chronological") {

            pool.sort(

                (a, b) => a.week - b.week

            );

        } else if (settings.theoryOrder === "reverse") {

            pool.sort(

                (a, b) => b.week - a.week

            );

        }

        // Random mode requires no additional sorting.
        //
        // Theory practice includes every question
        // from the selected lecture scope.

    } else {

        pool = shuffle(pool);

        if (settings.roundSize !== "all") {

            pool = pool.slice(

                0,

                Number(settings.roundSize)

            );

        }




    }


    if (pool.length === 0) {

        toast(

            page === "Mistakes"

                ? "No mistakes currently need revision."

                : "No questions available for this selection."

        );

        return;

    }


    round = {

        mode: page,

        items: pool,

        index: 0,

        results: [],

        startedAt: Date.now(),

        isMock: page === "Mock exam"

    };


    loadQuestion();

}


// ----------------------------------------------
// 13.1 Mock exam question selection
// ----------------------------------------------

function createMockQuestions() {

    const selectedSongs = shuffle(

        songs.filter(songEnabled)

    ).slice(0, 10);


    // One question per selected recording.

    const listeningPart = selectedSongs.map(song => {

        const candidates = listeningQuestions.filter(

            question => question.song.id === song.id

        );

        return shuffle(candidates)[0];

    });


    // Prioritize post-midterm lectures.

    const postMidterm = shuffle(

        lectureQuestions.filter(
            question => question.week >= 7
        )

    ).slice(0, 12);


    const vocabularyPart = shuffle(

        vocabularyQuestions

    ).slice(0, 6);


    const earlyPart = shuffle(

        lectureQuestions.filter(
            question => question.week < 7
        )

    ).slice(0, 2);


    return [

        ...listeningPart,

        ...shuffle([

            ...postMidterm,

            ...vocabularyPart,

            ...earlyPart

        ])

    ];

}


// ==============================================
// 14. LOAD NEXT QUESTION
// ==============================================

function loadQuestion() {

    stopAudio();


    // Automatically bypass recordings that
    // were discovered to be unavailable.

    while (
        round.index < round.items.length &&
        !questionEnabled(round.items[round.index])
    ) {

        round.results.push({

            question: round.items[round.index],

            skipped: true,

            reason: "Recording unavailable"

        });

        round.index++;

    }


    if (round.index >= round.items.length) {

        renderResults();

        return;

    }


    current = round.items[round.index];

    questionAnswered = false;

    flashcardRevealed = false;


    currentFormat =

        round.mode === "Vocabulary"

            ? settings.vocabularyFormat

            : settings.answerFormat;


    if (currentFormat === "mixed") {

        currentFormat =

            Math.random() < 0.65

                ? "mc"

                : "typed";

    }

        // Listening questions use the combination form.

    if (current.type === "listening") {

        currentFormat = "mc";

    }

    renderQuestion();

    window.scrollTo(0, 0);

}


function nextQuestion() {

    if (!round || !questionAnswered) {
        return;
    }

    round.index++;

    loadQuestion();

}


function skipQuestion() {

    if (!round || questionAnswered) {
        return;
    }

    round.results.push({

        question: current,

        skipped: true,

        reason: "Skipped"

    });


    round.index++;

    loadQuestion();

}


// ==============================================
// 15. LECTURE REFERENCES
// ==============================================

function renderReferences(question) {

    if (question.type === "listening") {

        return "";

    }


    const references = question.references || [];


    if (references.length === 0) {

        return `

            <div class="lecture-reference">

                <div class="reference-heading">

                    ▤ Lecture reference

                </div>

                <div class="reference-unavailable">

                    Exact slide reference not verified.

                    ${question.week

                        ? "Review Week " +
                            question.week +
                            " lecture material."

                        : "Consult the course review guide."

                    }

                </div>

            </div>

        `;

    }


    return `

        <div class="lecture-reference">

            <div class="reference-heading">

                ▤ Lecture reference

            </div>


            ${references.map(reference => `

                <div class="reference-item">

                    <div class="reference-file">

                        ${esc(reference.lecture)}

                    </div>

                    <div class="reference-slides">

                        Slide(s) ${esc(reference.slides)}

                    </div>

                </div>

            `).join("")}


            <div class="reference-note">

                Read the relevant lecture slides
                to find the answer.

            </div>

        </div>

    `;

}


// ==============================================
// 16. QUESTION PROGRESS DISPLAY
// ==============================================

function progressHTML() {

    const total = round.items.length;

    const completed = round.results.length;


    const correct = round.results.filter(

        result => result.correct === true

    ).length;


    const answered = round.results.filter(

        result => !result.skipped

    ).length;


    return `

        <div class="quiz-progress">

            <div class="quiz-meta">

                <span>

                    Question ${Math.min(
                        round.index + 1,
                        total
                    )} of ${total}

                </span>

                <span>

                    ${
                        round.isMock

                            ? completed + " completed"

                            : correct + "/" + answered +
                                " correct · " +
                                percentage(correct, answered) +
                                "%"

                    }

                </span>

            </div>


            <div class="progress-track">

                <div
                    class="progress-fill"
                    style="width: ${
                        percentage(completed, total)
                    }%"
                ></div>

            </div>

        </div>

    `;

}


function refreshProgress() {

    if ($("quizProgress")) {

        $("quizProgress").innerHTML =
            progressHTML();

    }

}


// ==============================================
// 17. RENDER QUESTION
// ==============================================

function renderQuestion() {

    if (!round || !current) {
        return;
    }


    const question = current;

    const showReferences =

        !round.isMock &&

        settings.showReferences &&

        question.type !== "listening";


    const isFlashcard =

        currentFormat === "flashcard" &&

        question.type === "vocabulary";


    $("app").innerHTML = `

        <div class="row">

            <button
                id="exitQuiz"
                class="ghost"
            >

                ← Settings

            </button>

            <div class="spacer"></div>

            ${
                !round.isMock &&
                question.type !== "listening"

                    ? `

                        <label>

                            <input
                                type="checkbox"
                                id="referenceToggle"
                                ${
                                    settings.showReferences

                                        ? "checked"

                                        : ""
                                }
                            >

                            Show lecture references

                        </label>

                    `

                    : ""

            }

        </div>


        <section
            class="panel"
            id="quizProgress"
        >

            ${progressHTML()}

        </section>


        <section
            class="panel question-card"
            id="question"
        >

            <div class="question-category">

                <span class="tag">

                    ${esc(question.topic)}

                </span>

                ${
                    round.isMock

                        ? '<span class="tag">Mock exam</span>'

                        : ""

                }

            </div>


            <h2 class="question-title">

                ${
                    isFlashcard

                        ? "Recall the definition."

                        : esc(question.q)

                }

            </h2>


            <div
                id="questionReferences"
                ${showReferences ? "" : "hidden"}
            >

                ${renderReferences(question)}

            </div>


            ${
                question.song

                    ? `

                        <div id="audioContainer">

                            ${audioPlayerHTML(
                                question.song,
                                false
                            )}

                        </div>

                    `

                    : ""

            }


            <div id="answerArea">

                ${
                    isFlashcard

                        ? renderFlashcard(question)

                        : currentFormat === "mc"

                            ? renderOptions(question)

                            : renderTypedAnswer()

                }

            </div>


            <div
                id="feedback"
                aria-live="polite"
            ></div>


            <button
                id="skip"
                class="ghost"
            >

                Skip question

            </button>

        </section>

    `;


    // Exit quiz.

    $("exitQuiz").onclick = () => {

        if (
            round.results.length > 0 &&
            !confirm("Exit this practice round?")
        ) {

            return;

        }

        go(page);

    };


    // Toggle lecture references without
    // restarting the current question.

    if ($("referenceToggle")) {

        $("referenceToggle").onchange = event => {

            settings.showReferences =
                event.target.checked;

            $("questionReferences").hidden =
                !settings.showReferences;

            saveSettings();

        };

    }


    $("skip").onclick = skipQuestion;


    bindAnswerControls();


    // Initialize audio player.

    if (question.song) {

        createAudioPlayer(

            question.song,

            $("audioContainer"),

            {

                revealIdentity: false,

                duration:
                    settings.listeningDuration,

                startMode:
                    settings.listeningStart,

                autoplay:
                    settings.autoplay &&
                    !round.isMock

            }

        );

    }

}


// ==============================================
// 18. ANSWER INPUTS
// ==============================================

// ----------------------------------------------
// Listening identification form
// ----------------------------------------------

function renderListeningAnswer() {

    return `

        <form id="listeningAnswerForm" class="stack">

            <div class="field">

                <label for="selectedSong">

                    Identify the composition

                </label>

                <select
                    id="selectedSong"
                    required
                >

                    <option value="">

                        Select a composition...

                    </option>

                    ${allSongTitles.map(title => `

                        <option value="${esc(title)}">

                            ${esc(title)}

                        </option>

                    `).join("")}

                </select>

                <small class="muted">

                    ${allSongTitles.length}
                    compositions available

                </small>

            </div>


            <div class="field">

                <label for="selectedComposer">

                    Identify the composer

                </label>

                <select
                    id="selectedComposer"
                    required
                >

                    <option value="">

                        Select a composer...

                    </option>

                    ${allComposerNames.map(composer => `

                        <option value="${esc(composer)}">

                            ${esc(composer)}

                        </option>

                    `).join("")}

                </select>

                <small class="muted">

                    ${allComposerNames.length}
                    composers available

                </small>

            </div>


            <button
                id="submitListening"
                class="primary full-width"
                type="submit"
            >

                Submit answer

            </button>


            <p class="answer-hint">

                Both the composition and composer
                must be correct to receive a mark.

            </p>

        </form>

    `;

}

// ----------------------------------------------
// 18.1 Multiple-choice options
// ----------------------------------------------

function renderOptions(question) {

    // Special answer form for listening questions.

    if (question.type === "listening") {

        return renderListeningAnswer();

    }


    // Keep the existing multiple-choice code below.

    const options = shuffle(
        unique(question.options)
    );

    const options = shuffle(
        unique(question.options)
    );


    return `

        <div class="options">

            ${options.map((answer, index) => `

                <button
                    type="button"
                    class="option"
                    data-answer="${esc(answer)}"
                >

                    <span class="option-letter">

                        ${String.fromCharCode(65 + index)}

                    </span>

                    <span class="option-text">

                        ${esc(answer)}

                    </span>

                </button>

            `).join("")}

        </div>

    `;

}


// ----------------------------------------------
// 18.2 Typed answer
// ----------------------------------------------

function renderTypedAnswer() {

    return `

        <form id="answerform">

            <input
                id="typed"
                class="answer-input"
                type="text"
                placeholder="Type your answer..."
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                required
            >

            <button
                id="submit"
                class="primary"
                type="submit"
            >

                Submit answer

            </button>

        </form>

        <p class="answer-hint">

            Capitalization, punctuation and accents
            are ignored. Listening aliases are
            also accepted.

        </p>

    `;

}


// ----------------------------------------------
// 18.3 Vocabulary flashcards
// ----------------------------------------------

function renderFlashcard(question) {

    return `

        <div class="flashcard">

            <div class="eyebrow">

                VOCABULARY TERM

            </div>

            <div class="flashcard-term">

                ${esc(question.term)}

            </div>

            <div
                id="flashDefinition"
                class="flashcard-definition"
                hidden
            >

                ${esc(question.definition)}

            </div>

            <button
                id="revealFlashcard"
                class="primary"
            >

                Reveal definition

            </button>

        </div>


        <div
            class="flashcard-actions"
            id="flashActions"
            hidden
        >

            <button
                id="flashWrong"
                class="danger"
            >

                Still learning

            </button>

            <button
                id="flashCorrect"
                class="primary"
            >

                I knew this

            </button>

        </div>

    `;

}


function revealFlashcard() {

    if (flashcardRevealed) {
        return;
    }

    flashcardRevealed = true;

    $("flashDefinition").hidden = false;

    $("flashActions").hidden = false;

    $("revealFlashcard").hidden = true;

}


// ----------------------------------------------
// 18.4 Bind answer controls
// ----------------------------------------------

function bindAnswerControls() {

    // Listening combination answer submission.

    if ($("listeningAnswerForm")) {

        $("listeningAnswerForm").onsubmit = event => {

            event.preventDefault();

            if (questionAnswered || !current) {
                return;
            }


            const selectedSong =
                $("selectedSong").value;

            const selectedComposer =
                $("selectedComposer").value;


            if (!selectedSong || !selectedComposer) {

                toast(
                    "Please select both the composition and composer."
                );

                return;

            }


            // Evaluate each selection independently.

            const songCorrect =
                selectedSong === current.song.title;

            const composerCorrect =
                selectedComposer === current.song.composer;


            // Both must be correct.

            const correct =
                songCorrect && composerCorrect;


            const answer =
                `${selectedSong} — ${selectedComposer}`;


            // Prevent changes after submission.

            $("selectedSong").disabled = true;

            $("selectedComposer").disabled = true;

            $("submitListening").disabled = true;


            // Submit using existing scoring system.

            submitResult(correct, answer);


            // Show individual feedback during practice,
            // but not during the mock exam.

            if (!round.isMock) {

                const details = document.createElement("div");

                details.className = "panel";

                details.innerHTML = `

                    <p>

                        <strong>Composition:</strong>

                        ${songCorrect
                            ? "✓ Correct"
                            : "✕ Incorrect"}

                    </p>

                    <p>

                        <strong>Composer:</strong>

                        ${composerCorrect
                            ? "✓ Correct"
                            : "✕ Incorrect"}

                    </p>

                    <p>

                        <strong>Score:</strong>

                        ${correct ? "1 / 1" : "0 / 1"}

                    </p>

                `;

                $("feedback").prepend(details);

            }

        };

    }


    // Keep all the original answer controls below.

    document
        .querySelectorAll(".options button")
        .forEach(button => {

            button.onclick = () => {

                checkAnswer(button.dataset.answer);

            };

        });


    if ($("answerform")) {

        $("answerform").onsubmit = event => {

            event.preventDefault();

            checkAnswer(
                $("typed").value
            );

        };

    }


    if ($("revealFlashcard")) {

        $("revealFlashcard").onclick =
            revealFlashcard;


        $("flashWrong").onclick = () => {

            submitResult(

                false,

                "Still learning"

            );

        };


        $("flashCorrect").onclick = () => {

            submitResult(

                true,

                "I knew this"

            );

        };

    }

}


// ==============================================
// 19. ANSWER CHECKING
// ==============================================

function checkAnswer(value) {

    if (

        questionAnswered ||

        !current ||

        !String(value).trim()

    ) {

        return;

    }


    const acceptedAnswers = [

        current.a,

        ...(current.aliases || [])

    ];


    const normalized = normalizeAnswer(value);


    const correct = acceptedAnswers.some(answer => {

        return normalizeAnswer(answer) === normalized;

    });


    submitResult(correct, value);

}


function submitResult(correct, value) {

    if (questionAnswered || !round) {
        return;
    }


    questionAnswered = true;


    recordAnswer(

        current,

        correct

    );


    round.results.push({

        question: current,

        answer: value,

        correct: correct,

        skipped: false

    });


    // Disable multiple-choice options.

    document
        .querySelectorAll(".options button")
        .forEach(button => {

            button.disabled = true;


            if (!round.isMock) {

                if (
                    button.dataset.answer === current.a
                ) {

                    button.classList.add("correct");

                } else if (

                    button.dataset.answer === value

                ) {

                    button.classList.add("wrong");

                }

            } else if (

                button.dataset.answer === value

            ) {

                button.style.borderColor =
                    "var(--primary)";

            }

        });


    // Disable other input controls.

    [

        "typed",

        "submit",

        "flashWrong",

        "flashCorrect"

    ].forEach(id => {

        if ($(id)) {

            $(id).disabled = true;

        }

    });


    $("skip").hidden = true;


    renderFeedback(correct);

    refreshProgress();

}


// ==============================================
// 20. ANSWER FEEDBACK
// ==============================================

function renderFeedback(correct) {

    if (round.isMock) {

        $("feedback").innerHTML = `

            <div class="panel">

                Answer recorded.

                Correct answers will be revealed
                after completing the mock exam.

            </div>

            <button
                id="next"
                class="primary"
            >

                Next question →

            </button>

        `;

    } else {

        const songInformation = current.song

            ? `

                <p>

                    <strong>Composer:</strong>

                    ${esc(current.song.composer)}

                </p>

                <p>

                    <strong>Composition:</strong>

                    ${esc(current.song.title)}

                </p>

                <p>

                    <strong>Period:</strong>

                    ${esc(current.song.period)}

                </p>

                <p>

                    <strong>Genre:</strong>

                    ${esc(current.song.genre)}

                </p>

                <p class="muted">

                    ${esc(current.song.hint)}

                </p>

            `

            : "";


        $("feedback").innerHTML = `

            <div class="feedback-card ${
                correct ? "correct" : "wrong"
            }">

                <div class="feedback-title">

                    ${
                        correct

                            ? "✓ Correct!"

                            : "✕ Incorrect"

                    }

                </div>


                <div class="feedback-answer">

                    ${esc(current.a)}

                </div>


                ${
                    current.type === "vocabulary"

                        ? `

                            <p class="feedback-explanation">

                                ${esc(current.definition)}

                            </p>

                        `

                        : ""

                }

                ${songInformation}

            </div>


            ${
                !settings.showReferences

                    ? renderReferences(current)

                    : ""

            }


            <button
                id="next"
                class="primary"
            >

                ${
                    round.index + 1 >= round.items.length

                        ? "View results"

                        : "Next question →"

                }

            </button>

        `;

    }


    $("next").onclick = nextQuestion;


    // Audio deliberately continues after answering.
    // It stops when the user pauses, changes pages,
    // or proceeds to the next question.

}


// ==============================================
// 21. AUDIO PLAYER HTML
// ==============================================

function audioPlayerHTML(song, revealIdentity) {

    return `

        <div class="audio-player">

            <audio
                preload="metadata"
                data-audio
            ></audio>


            <div class="audio-header">

                <div class="audio-icon">

                    ♫

                </div>


                <div>

                    <div class="audio-title">

                        ${
                            revealIdentity

                                ? esc(song.title)

                                : "Unknown recording"

                        }

                    </div>


                    <div class="audio-subtitle">

                        ${
                            revealIdentity

                                ? esc(song.composer)

                                : "Listen and identify the music"

                        }

                    </div>

                </div>

            </div>


            <div class="audio-timeline">

                <div class="audio-progress">

                    <div
                        class="audio-progress-fill"
                        data-audio-progress
                    ></div>

                </div>


                <div class="audio-time">

                    <span data-elapsed>

                        0:00

                    </span>


                    <span data-duration>

                        Ready

                    </span>

                </div>

            </div>


            <div class="audio-controls">

                <button
                    class="audio-control"
                    data-replay
                    title="Replay from the same timestamp"
                    aria-label="Replay recording"
                >

                    <span class="audio-control-icon">

                        ↺

                    </span>

                    <span class="audio-control-label">

                        Replay

                    </span>

                </button>


                <button
                    class="play-button"
                    data-play
                    title="Play or pause"
                    aria-label="Play recording"
                >

                    ▶

                </button>


                <button
                    class="audio-control"
                    data-random
                    title="Choose another starting timestamp"
                    aria-label="Random starting timestamp"
                >

                    <span class="audio-control-icon">

                        ⤨

                    </span>

                    <span class="audio-control-label">

                        Random

                    </span>

                </button>

            </div>


            <div
                class="audio-status"
                data-audio-status
                aria-live="polite"
            >

                Press play to begin.

            </div>

        </div>

    `;

}


// ==============================================
// 22. AUDIO PLAYER LOGIC
// ==============================================

function createAudioPlayer(
    song,
    container,
    options = {}
) {

    stopAudio();


    const audio = container.querySelector(
        "[data-audio]"
    );

    const playButton = container.querySelector(
        "[data-play]"
    );

    const replayButton = container.querySelector(
        "[data-replay]"
    );

    const randomButton = container.querySelector(
        "[data-random]"
    );

    const statusElement = container.querySelector(
        "[data-audio-status]"
    );

    const progressElement = container.querySelector(
        "[data-audio-progress]"
    );

    const elapsedElement = container.querySelector(
        "[data-elapsed]"
    );

    const durationElement = container.querySelector(
        "[data-duration]"
    );


    let disposed = false;

    let clipStart = null;

    let clipEnd = null;

    let clipFinished = false;

    let pendingAction = null;

    let loadingTimer = null;


    const durationSetting =
        options.duration || "unlimited";


    const maximumDuration =

        durationSetting === "unlimited"

            ? null

            : Number(durationSetting);


    const startMode =
        options.startMode || "random";


    // ------------------------------------------
    // Player utilities
    // ------------------------------------------

    function setStatus(message) {

        if (!disposed) {

            statusElement.textContent = message;

        }

    }


    function metadataReady() {

        return (

            audio.readyState >= 1 &&

            Number.isFinite(audio.duration) &&

            audio.duration > 0

        );

    }


    function bounds() {

        const start = Math.max(

            0,

            Number(song.audioStart ?? 0)

        );


        const end = Math.min(

            audio.duration,

            Number(song.audioEnd ?? audio.duration)

        );


        if (

            !Number.isFinite(start) ||

            !Number.isFinite(end) ||

            end <= start

        ) {

            return null;

        }


        return {

            start,

            end

        };

    }


    function clearLoadingTimer() {

        clearTimeout(loadingTimer);

        loadingTimer = null;

    }


    // ------------------------------------------
    // Generate a new playback position
    // ------------------------------------------

    function chooseClip(mode) {

        const range = bounds();


        if (!range) {

            audioAvailability.set(

                song.id,

                "invalid"

            );

            setStatus(

                "Invalid audio timestamps. " +
                "Check audioStart and audioEnd."

            );

            updateLibraryStatuses();

            return false;

        }


        audioAvailability.set(song.id, "ready");


        // When playing unlimited audio, avoid
        // choosing a starting point too close
        // to the end of the recording.

        const minimumRemaining = Math.min(

            range.end - range.start,

            maximumDuration ??
                CONFIG.minimumRandomPlayback

        );


        const latestStart =

            range.end - minimumRemaining;


        clipStart =

            mode === "beginning"

                ? range.start

                : range.start +
                    Math.random() *
                    Math.max(
                        0,
                        latestStart - range.start
                    );


        clipEnd =

            maximumDuration === null

                ? range.end

                : Math.min(

                    range.end,

                    clipStart + maximumDuration

                );


        clipFinished = false;

        audio.currentTime = clipStart;

        updateTimeline();

        return true;

    }


    // ------------------------------------------
    // Update playback timeline
    // ------------------------------------------

    function updateTimeline() {

        if (

            disposed ||

            clipStart === null ||

            clipEnd === null

        ) {

            return;

        }


        const duration = clipEnd - clipStart;


        const elapsed = Math.max(

            0,

            Math.min(

                duration,

                audio.currentTime - clipStart

            )

        );


        elapsedElement.textContent =
            formatTime(elapsed);


        durationElement.textContent =

            maximumDuration === null

                ? "Unlimited"

                : formatTime(duration);


        progressElement.style.width =

            Math.min(

                100,

                Math.max(
                    0,
                    elapsed / duration * 100
                )

            ) + "%";


        // Enforce audioEnd and optional duration.

        if (audio.currentTime >= clipEnd) {

            audio.pause();

            clipFinished = true;

            setStatus(

                "Playback finished. Replay or choose another timestamp."

            );

        }

    }


    // ------------------------------------------
    // Perform playback action
    // ------------------------------------------

    async function performAction(action) {

        if (disposed) {
            return;
        }


        if (!metadataReady()) {

            pendingAction = action;

            setStatus("Loading recording...");

            clearLoadingTimer();


            loadingTimer = setTimeout(() => {

                pendingAction = null;

                setStatus(

                    "Audio loading timed out. " +
                    "Try again or skip this question."

                );

            }, CONFIG.audioLoadTimeout);


            if (audio.networkState === 0 ||
                audio.networkState === 3) {

                audio.load();

            }

            return;

        }


        clearLoadingTimer();


        // Generate a different random timestamp.

        if (action === "random") {

            audio.pause();

            if (!chooseClip("random")) {

                return;

            }

        }


        // Replay the existing timestamp.

        else if (action === "replay") {

            audio.pause();

            if (clipStart === null) {

                if (!chooseClip(startMode)) {

                    return;

                }

            } else {

                audio.currentTime = clipStart;

                clipFinished = false;

            }

        }


        // Play or resume.

        else {

            if (clipStart === null) {

                if (!chooseClip(startMode)) {

                    return;

                }

            } else if (

                clipFinished ||

                audio.currentTime >= clipEnd

            ) {

                audio.currentTime = clipStart;

                clipFinished = false;

            }

        }


        try {

            await audio.play();


            if (disposed) {

                audio.pause();

                return;

            }


            setStatus("Playing recording...");

        } catch (error) {

            if (!disposed) {

                setStatus(

                    "Playback could not start. " +
                    "Press play again."

                );

            }

        }

    }


    // ------------------------------------------
    // Play / pause toggle
    // ------------------------------------------

    function togglePlayback() {

        if (disposed) {
            return;
        }


        if (pendingAction) {

            pendingAction = null;

            clearLoadingTimer();

            audio.pause();

            setStatus("Playback paused.");

            return;

        }


        if (!audio.paused) {

            audio.pause();

            setStatus("Playback paused.");

            return;

        }


        if (audio.error) {

            audio.load();

        }


        performAction("play");

    }


    // ------------------------------------------
    // Audio event handlers
    // ------------------------------------------

    audio.addEventListener(

        "loadedmetadata",

        () => {

            if (disposed) {
                return;
            }


            clearLoadingTimer();


            const range = bounds();


            if (!range) {

                audioAvailability.set(

                    song.id,

                    "invalid"

                );

                pendingAction = null;

                setStatus(

                    "Invalid starting or ending timestamp."

                );

                updateLibraryStatuses();

                return;

            }


            audioAvailability.set(

                song.id,

                "ready"

            );

            updateLibraryStatuses();


            if (pendingAction) {

                const action = pendingAction;

                pendingAction = null;

                performAction(action);

            } else {

                setStatus("Press play to begin.");

            }

        }

    );


    audio.addEventListener("play", () => {

        if (disposed) {
            return;
        }

        playButton.textContent = "❚❚";

        playButton.setAttribute(

            "aria-label",

            "Pause recording"

        );

    });


    audio.addEventListener("pause", () => {

        playButton.textContent = "▶";

        playButton.setAttribute(

            "aria-label",

            "Play recording"

        );

    });


    audio.addEventListener(

        "timeupdate",

        updateTimeline

    );


    audio.addEventListener("ended", () => {

        clipFinished = true;

        updateTimeline();

        setStatus("Recording finished.");

    });


    audio.addEventListener("error", () => {

        if (disposed) {
            return;
        }

        clearLoadingTimer();

        pendingAction = null;


        audioAvailability.set(

            song.id,

            "unavailable"

        );


        setStatus(

            "Recording unavailable. " +
            "Try again or skip this question."

        );


        updateLibraryStatuses();

    });


    // ------------------------------------------
    // Playback buttons
    // ------------------------------------------

    playButton.onclick = togglePlayback;


    replayButton.onclick = () => {

        performAction("replay");

    };


    randomButton.onclick = () => {

        performAction("random");

    };


    // Extra timer for accurate clip boundaries.

    const playbackTimer = setInterval(

        updateTimeline,

        100

    );


    // ------------------------------------------
    // Player controller
    // ------------------------------------------

    activePlayer = {

        audio,

        toggle: togglePlayback,


        destroy() {

            disposed = true;

            pendingAction = null;

            clearLoadingTimer();

            clearInterval(playbackTimer);

            audio.pause();

            audio.removeAttribute("src");

            audio.load();

        }

    };


    // Load source only after setting up listeners.

    audio.src = audioPath(song);


    if (options.autoplay) {

        performAction("play");

    }

}


// ==============================================
// 23. QUIZ RESULTS
// ==============================================

function renderResults() {

    stopAudio();

    const completedRound = round;


    const answered = completedRound.results.filter(

        result => !result.skipped

    );


    const correct = answered.filter(

        result => result.correct

    );


    const incorrect = answered.filter(

        result => !result.correct

    );


    const skipped = completedRound.results.filter(

        result => result.skipped

    );


    const elapsed = (

        Date.now() - completedRound.startedAt

    ) / 1000;


    const reviewItems =

        completedRound.isMock

            ? completedRound.results

            : [

                ...incorrect,

                ...skipped

            ];


    $("app").innerHTML = `

        <div class="page-heading">

            <div class="eyebrow">
                ROUND COMPLETE
            </div>

            <h2>

                ${
                    completedRound.isMock

                        ? "Mock exam results"

                        : "Practice results"

                }

            </h2>

        </div>


        <div class="stats">

            ${statCard(

                percentage(
                    correct.length,
                    answered.length
                ) + "%",

                "Answer accuracy"

            )}

            ${statCard(

                correct.length +
                "/" +
                completedRound.items.length,

                "Overall score"

            )}

            ${statCard(

                incorrect.length,

                "Incorrect answers"

            )}

            ${statCard(

                skipped.length,

                "Skipped questions"

            )}

            ${statCard(

                formatTime(elapsed),

                "Time spent"

            )}

            ${statCard(

                getMistakes().length,

                "Questions to review"

            )}

        </div>


        <section class="panel">

            <h2>

                ${
                    incorrect.length === 0 &&
                    skipped.length === 0

                        ? "Excellent work!"

                        : "Continue practicing"

                }

            </h2>


            <p>

                Review your incorrect answers
                and return to the relevant
                lecture slides.

            </p>


            <div class="row">

                <button
                    id="repeatRound"
                    class="primary"
                >

                    New randomized round

                </button>


                <button id="reviewMistakes">

                    Review mistakes

                </button>


                <button id="returnHome">

                    Home

                </button>

            </div>

        </section>


        ${
            reviewItems.length

                ? `

                    <section class="panel">

                        <h2>

                            ${
                                completedRound.isMock

                                    ? "Answer review"

                                    : "Questions to revise"

                            }

                        </h2>


                        ${reviewItems.map(
                            renderResultItem
                        ).join("")}

                    </section>

                `

                : ""

        }

    `;


    $("repeatRound").onclick = startRound;

    $("reviewMistakes").onclick =
        () => go("Mistakes");

    $("returnHome").onclick =
        () => go("Home");


    round = null;

    current = null;

    window.scrollTo(0, 0);

}


function renderResultItem(result) {

    const question = result.question;


    const status =

        result.skipped

            ? "Skipped"

            : result.correct

                ? "Correct"

                : "Incorrect";


    return `

        <div class="song-card">

            <div class="row">

                <span class="tag">

                    ${esc(question.topic)}

                </span>


                <span class="tag ${
                    result.correct
                        ? "success"
                        : "warning"
                }">

                    ${status}

                </span>

            </div>


            <strong>

                ${esc(question.q)}

            </strong>


            ${
                question.song

                    ? `

                        <p>

                            ${esc(question.song.composer)}

                            —

                            ${esc(question.song.title)}

                        </p>

                    `

                    : ""

            }


            <p class="muted">

                Your answer:

                ${esc(

                    result.skipped

                        ? result.reason

                        : result.answer

                )}

            </p>


            <p>

                <strong>

                    Correct answer:

                    ${esc(question.a)}

                </strong>

            </p>


            ${
                question.definition

                    ? `<p>${esc(question.definition)}</p>`

                    : ""

            }


            ${renderReferences(question)}

        </div>

    `;

}


// ==============================================
// 24. AUDIO AVAILABILITY CHECKER
// ==============================================

function probeAudio(song) {

    return new Promise(resolve => {

        if (
            CONFIG.excludedSongs.includes(song.id)
        ) {

            resolve("excluded");

            return;

        }


        const audio = new Audio();

        let finished = false;

        let timer = null;


        function finish(status) {

            if (finished) {
                return;
            }

            finished = true;

            clearTimeout(timer);

            audio.onloadedmetadata = null;

            audio.onerror = null;

            audio.pause();

            audio.removeAttribute("src");

            audio.load();


            audioAvailability.set(

                song.id,

                status

            );


            updateLibraryStatuses();

            resolve(status);

        }


        audio.preload = "metadata";


        audio.onloadedmetadata = () => {

            const start = Number(

                song.audioStart ?? 0

            );


            const end = Math.min(

                audio.duration,

                Number(
                    song.audioEnd ?? audio.duration
                )

            );


            if (

                Number.isFinite(audio.duration) &&

                start >= 0 &&

                start < end

            ) {

                finish("ready");

            } else {

                finish("invalid");

            }

        };


        audio.onerror = () => {

            finish("unavailable");

        };


        timer = setTimeout(() => {

            finish("unknown");

        }, CONFIG.audioLoadTimeout);


        audio.src = audioPath(song);

    });

}


async function scanAudioFiles() {

    if (audioScanning) {
        return;
    }

    stopAudio();

    audioScanning = true;


    if ($("scanAudio")) {

        $("scanAudio").disabled = true;

        $("scanAudio").textContent =
            "Checking recordings...";

    }


    const candidates = songs.filter(song =>

        !CONFIG.excludedSongs.includes(song.id)

    );


    // Check four files concurrently instead
    // of downloading everything at once.

    for (let i = 0; i < candidates.length; i += 4) {

        await Promise.all(

            candidates
                .slice(i, i + 4)
                .map(probeAudio)

        );

    }


    audioScanning = false;


    if ($("scanAudio")) {

        $("scanAudio").disabled = false;

        $("scanAudio").textContent =
            "Check audio availability";

    }


    const ready = candidates.filter(song =>

        audioAvailability.get(song.id) === "ready"

    ).length;


    toast(

        ready + "/" +

        candidates.length +

        " enabled recordings verified."

    );

}


function audioStatusText(song) {

    if (

        CONFIG.excludedSongs.includes(song.id)

    ) {

        return "Excluded from quiz";

    }


    const status = audioAvailability.get(song.id);


    switch (status) {

        case "ready":

            return "Audio available";

        case "unavailable":

            return "Audio unavailable";

        case "invalid":

            return "Invalid timestamps";

        default:

            return "Not yet checked";

    }

}


function updateLibraryStatuses() {

    document
        .querySelectorAll("[data-audio-state]")
        .forEach(element => {

            const song = songs.find(item =>

                item.id === Number(
                    element.dataset.audioState
                )

            );


            if (song) {

                element.textContent =
                    audioStatusText(song);

            }

        });

}


// ==============================================
// 25. MUSIC LIBRARY
// ==============================================

function renderLibrary() {

    $("app").innerHTML = `

        <div class="page-heading">

            <div class="eyebrow">

                LISTENING REPERTOIRE

            </div>

            <h2>Music library</h2>

            <p>

                Browse all ${songs.length}
                official listening selections.

            </p>

        </div>


        <section class="panel">

            <input
                id="librarySearch"
                class="search-bar"
                type="search"
                placeholder="Search title, composer, genre or period..."
            >


            <div class="row">

                <button
                    id="scanAudio"
                    ${
                        audioScanning
                            ? "disabled"
                            : ""
                    }
                >

                    ${
                        audioScanning

                            ? "Checking recordings..."

                            : "Check audio availability"

                    }

                </button>

            </div>


            <p class="muted">

                Track 08 is excluded from randomized
                listening quizzes, but remains here
                for revision.

            </p>

        </section>


        <div
            class="library-list"
            id="libraryList"
        ></div>

    `;


    renderLibraryList("");


    $("librarySearch").oninput = event => {

        stopAudio();

        renderLibraryList(

            event.target.value

        );

    };


    $("scanAudio").onclick = scanAudioFiles;

}


function renderLibraryList(query) {

    const search = normalizeAnswer(query);


    const filtered = songs.filter(song => {

        const text = normalizeAnswer(

            [

                song.composer,

                song.title,

                song.period,

                song.genre

            ].join(" ")

        );

        return text.includes(search);

    });


    $("libraryList").innerHTML =

        filtered.length

            ? filtered.map(renderSongCard).join("")

            : `

                <div class="panel empty-state">

                    No matching recordings.

                </div>

            `;


    document
        .querySelectorAll("[data-preview]")
        .forEach(button => {

            button.onclick = () => {

                const song = songs.find(item =>

                    item.id === Number(
                        button.dataset.preview
                    )

                );


                if (!song) {
                    return;
                }


                stopAudio();


                document
                    .querySelectorAll("[data-preview-slot]")
                    .forEach(element => {

                        element.innerHTML = "";

                    });


                const slot = $(

                    "preview-" + song.id

                );


                slot.innerHTML = audioPlayerHTML(

                    song,

                    true

                );


                createAudioPlayer(

                    song,

                    slot,

                    {

                        revealIdentity: true,

                        duration: "unlimited",

                        startMode: "beginning",

                        autoplay: true

                    }

                );

            };

        });

}


function renderSongCard(song) {

    const excluded = CONFIG.excludedSongs.includes(

        song.id

    );


    return `

        <article class="song-card">

            <div class="song-header">

                <div class="song-number">

                    ${String(song.id).padStart(2, "0")}

                </div>


                <div class="song-information">

                    <div class="song-title">

                        ${esc(song.title)}

                    </div>


                    <div class="song-composer">

                        ${esc(song.composer)}

                    </div>

                </div>

            </div>


            <div class="song-tags">

                <span class="tag">

                    ${esc(song.period)}

                </span>

                <span class="tag">

                    ${esc(song.genre)}

                </span>

            </div>


            <div class="song-hint">

                ${esc(song.hint)}

            </div>


            <p class="muted">

                Audio start:

                ${formatTime(song.audioStart ?? 0)}

                · Audio end:

                ${
                    song.audioEnd == null

                        ? "End of recording"

                        : formatTime(song.audioEnd)

                }

            </p>


            <small data-audio-state="${song.id}">

                ${esc(audioStatusText(song))}

            </small>


            <div class="row">

                ${
                    !excluded

                        ? `

                            <button
                                class="primary"
                                data-preview="${song.id}"
                            >

                                ▶ Play recording

                            </button>

                        `

                        : ""

                }


                <a
                    class="button"
                    href="${esc(getRecordingSource(song))}"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    Original recording ↗

                </a>

            </div>


            <div
                id="preview-${song.id}"
                data-preview-slot
            ></div>

        </article>

    `;

}


// ==============================================
// 26. STUDY PLAN
// ==============================================

function renderStudyPlan() {

    const days = [

        {

            title: "16 December — Main revision",

            tasks: [

                ["Priority 1", "Listen to all available examinable recordings."],

                ["Priority 2", "Review Weeks 8–12 lecture questions using slide references."],

                ["Priority 3", "Practice musical terminology and definitions."],

                ["Priority 4", "Complete a mock exam without references."],

                ["Priority 5", "Review incorrect answers and earlier lectures."]

            ]

        },


        {

            title: "17 December — Exam day",

            tasks: [

                ["09:00–10:00", "Blind listening practice."],

                ["10:00–11:00", "Vocabulary and typed answers."],

                ["11:15–12:15", "Musical periods, forms and composers."],

                ["12:15–13:00", "Lunch and break."],

                ["13:00–13:30", "Review persistent mistakes."],

                ["13:30 onwards", "Prepare and travel to the exam venue."],

                ["15:00–17:00", "Final examination."]

            ]

        }

    ];


    $("app").innerHTML = `

        <div class="page-heading">

            <h2>Study plan</h2>

            <p>

                Focused final exam revision.

                All scheduled times are Hong Kong time.

            </p>

        </div>


        ${days.map((day, dayIndex) => `

            <section class="panel">

                <h2>${esc(day.title)}</h2>

                <div class="study-day">

                    ${day.tasks.map(
                        ([time, description], taskIndex) => {

                            const key =

                                "huma-task-" +

                                dayIndex +

                                "-" +

                                taskIndex;


                            const completed = loadStorage(

                                key,

                                false

                            );


                            return `

                                <div class="study-task ${
                                    completed
                                        ? "completed"
                                        : ""
                                }">

                                    <input
                                        type="checkbox"
                                        data-task="${key}"
                                        aria-label="${esc(description)}"
                                        ${
                                            completed
                                                ? "checked"
                                                : ""
                                        }
                                    >


                                    <div class="study-time">

                                        ${esc(time)}

                                    </div>


                                    <div class="study-description">

                                        ${esc(description)}

                                    </div>

                                </div>

                            `;

                        }
                    ).join("")}

                </div>

            </section>

        `).join("")}

    `;


    document
        .querySelectorAll("[data-task]")
        .forEach(input => {

            input.onchange = () => {

                saveStorage(

                    input.dataset.task,

                    input.checked

                );


                input.closest(".study-task")
                    .classList.toggle(

                        "completed",

                        input.checked

                    );

            };

        });

}


// ==============================================
// 27. KEYBOARD SHORTCUTS
// ==============================================

document.addEventListener("keydown", event => {

    if (event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.repeat) {

        return;

    }


    const target = event.target;


    // Do not interfere with typing or
    // changing quiz settings.

    if (

        target instanceof HTMLElement &&

        (

            ["INPUT", "TEXTAREA", "SELECT"]

                .includes(target.tagName) ||

            target.isContentEditable

        )

    ) {

        return;

    }


    const key = event.key.toLowerCase();


    // A, B, C, D: Select MC option.

    if (

        round &&

        current &&

        !questionAnswered &&

        ["a", "b", "c", "d"].includes(key)

    ) {

        const index =

            key.charCodeAt(0) - 97;


        const button = document.querySelectorAll(

            ".options button"

        )[index];


        if (button && !button.disabled) {

            event.preventDefault();

            button.click();

        }

    }


    // Enter: Proceed after answering.

    if (

        key === "enter" &&

        round &&

        questionAnswered &&

        $("next")

    ) {

        event.preventDefault();

        nextQuestion();

    }


    // Space: Play / pause.
    // Preserve native button keyboard behaviour.

    if (

        event.code === "Space" &&

        activePlayer &&

        !(target instanceof HTMLElement &&

            ["BUTTON", "A", "SUMMARY"]

                .includes(target.tagName))

    ) {

        event.preventDefault();

        activePlayer.toggle();

    }

});


// ==============================================
// 28. EXAM COUNTDOWN
// ==============================================

function updateCountdown() {

    const element = $("countdown");

    if (!element) {
        return;
    }


    const remaining =

        Date.parse(CONFIG.examDate) -

        Date.now();


    if (remaining <= 0) {

        element.textContent = "Exam started";

        return;

    }


    const totalMinutes = Math.floor(

        remaining / 60000

    );


    const days = Math.floor(

        totalMinutes / 1440

    );


    const hours = Math.floor(

        totalMinutes / 60

    ) % 24;


    const minutes = totalMinutes % 60;


    element.textContent =

        (days > 0 ? days + "d " : "") +

        hours + "h " +

        minutes + "m left";

}


// ==============================================
// 29. INITIALIZE APPLICATION
// ==============================================

function initialize() {

    applyTheme();


    if ($("themeToggle")) {

        $("themeToggle").onclick = toggleTheme;

    }


    updateCountdown();

    setInterval(

        updateCountdown,

        30000

    );


    renderNavigation();

    renderHome();

}


if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initialize

    );

} else {

    initialize();

}
