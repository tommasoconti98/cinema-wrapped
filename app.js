// =========================================================================
// 1. CONFIGURAZIONE FIREBASE
// =========================================================================
const firebaseConfig = {
    apiKey: "AIzaSyCPwnWxWopD-uB6hLZlpgCooJUextd6HEk",
    authDomain: "cinema-wrapped.firebaseapp.com",
    databaseURL: "https://cinema-wrapped-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "cinema-wrapped",
    storageBucket: "cinema-wrapped.firebasestorage.app",
    messagingSenderId: "434382710805",
    appId: "1:434382710805:web:e5a1566a13c0c76b77461c"
};

const ADMIN_EMAIL = "tommasoconti98@gmail.com";

let db = null;
let auth = null;

if (typeof firebase !== "undefined") {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    auth = firebase.auth();
}

// =========================================================================
// 2. GESTIONE E VALIDAZIONE SESSIONE DA URL
// =========================================================================
const urlParams = new URLSearchParams(window.location.search);
const salaParam = urlParams.get("sala");
const previewParam = urlParams.get("preview");
const orarioParam = urlParams.get("orario");
const dataParam = urlParams.get("data");
const isAdmin = urlParams.get("admin") === "true";

const todayStr = new Date().toISOString().split("T")[0];
const hasValidParams = Boolean(
    salaParam &&
    HALLS[salaParam] &&
    orarioParam &&
    /^\d{4}$/.test(orarioParam) &&
    dataParam &&
    /^\d{4}-\d{2}-\d{2}$/.test(dataParam)
);

const activeHallKey = (previewParam && HALLS[previewParam]) ? previewParam : salaParam;
const currentHall = HALLS[activeHallKey] || HALLS["1"];

const sessionId = hasValidParams
    ? `${dataParam}_SALA_${salaParam}_${orarioParam}`.replace(/[^a-zA-Z0-9_-]/g, "_")
    : "INVALID";

const STORAGE_KEY = `cw_saved_${sessionId}`;

const sessionDisplayLabel = isAdmin
    ? "REGISTA"
    : (hasValidParams
        ? `SALA ${salaParam} • ORE ${orarioParam.replace(/(\d{2})(\d{2})/, "$1:$2")}`
        : (previewParam && HALLS[previewParam] ? `ANTEPRIMA ${currentHall.name.toUpperCase()}` : "SESSIONE NON ATTIVA"));

document.getElementById("session-label").innerText = sessionDisplayLabel;

// =========================================================================
// 3. DEFINIZIONE DELLE 6 CATEGORIE E ZONE DELLA SALA
// =========================================================================
const CATEGORIES = {
    immersion: {
        id: "immersion",
        name: "I Registi da Prima Fila",
        color: "#E63946",
        desc: "Vuoi che lo schermo riempia tutto il tuo campo visivo e che i bassi ti facciano vibrare la poltrona. Il cinema per te è immersione totale."
    },
    aesthete: {
        id: "aesthete",
        name: "Gli Esteti del Cinema",
        color: "#F4A261",
        desc: "Cerchi la simmetria perfetta, la fotografia impeccabile e la regia d'autore. Al cinema non si parla, si contempla."
    },
    popcorn: {
        id: "popcorn",
        name: "I Divoratori di Popcorn",
        color: "#F77F00",
        desc: "Blockbuster, commedie, azione pura e secchiello XXL sempre a portata di mano. Il cinema è la tua festa settimanale."
    },
    detective: {
        id: "detective",
        name: "I Detective della Trama",
        color: "#00B4D8",
        desc: "Ami i thriller, i viaggi nel tempo e i colpi di scena. Hai bisogno di una visuale panoramica per cogliere ogni singolo indizio nascosto."
    },
    nostalgic: {
        id: "nostalgic",
        name: "I Nostalgici della Pellicola",
        color: "#9B5DE5",
        desc: "Ti emozioni con le grandi colonne sonore, i classici intramontabili e le storie che ti restano addosso anche il giorno dopo."
    },
    critic: {
        id: "critic",
        name: "I Critici dell'Ultima Fila",
        color: "#2EC4B6",
        desc: "Sguardo panoramico su tutta la sala, commento ironico pronto e resistenza eroica fino all'ultima scena dopo i titoli di coda."
    }
};

// =========================================================================
// 4. DOMANDE DEL QUIZ E LOGICA PUNTEGGI
// =========================================================================
const QUESTIONS = [
    {
        q: "Come inizi la tua serata al cinema?",
        options: [
            { text: "Arrivo 20 minuti prima per godermi tutti i trailer", points: { immersion: 2, aesthete: 1 } },
            { text: "Coda al bar per popcorn salati e bibita ghiacciata", points: { popcorn: 3 } },
            { text: "Entro al buio esatto mentre parte il logo della produzione", points: { critic: 2, detective: 1 } },
            { text: "Controllo chi è il regista e il compositore della colonna sonora", points: { nostalgic: 2, aesthete: 2 } }
        ]
    },
    {
        q: "Il film dura 3 ore e 20 minuti senza intervallo. La tua reazione?",
        options: [
            { text: "Capolavoro annunciato, più dura meglio è", points: { aesthete: 3, nostalgic: 1 } },
            { text: "Solo se ci sono esplosioni, inseguimenti o supereroi", points: { immersion: 2, popcorn: 2 } },
            { text: "Perfetto, così la trama ha il tempo di intrecciarsi bene", points: { detective: 3 } },
            { text: "Mi preparo mentalmente a fare una recensione spietata", points: { critic: 3 } }
        ]
    },
    {
        q: "Quale genere ti fa comprare il biglietto a occhi chiusi?",
        options: [
            { text: "Thriller psicologico, sci-fi o giallo pieno di misteri", points: { detective: 3 } },
            { text: "Azione spettacolare, avventura o horror adrenalinico", points: { immersion: 3, popcorn: 1 } },
            { text: "Drammatico d'autore o biopic storico", points: { aesthete: 2, nostalgic: 2 } },
            { text: "Commedia brillante o cult movie da rivedere con gli amici", points: { critic: 2, popcorn: 2 } }
        ]
    },
    {
        q: "Qualcuno accende lo schermo dello smartphone due file davanti a te:",
        options: [
            { text: "Lo fulmino con lo sguardo finché non lo spegne", points: { aesthete: 3, immersion: 1 } },
            { text: "Non ci faccio caso, sono troppo preso dal film", points: { popcorn: 2, nostalgic: 2 } },
            { text: "Spero che non mi distragga proprio nel momento chiave", points: { detective: 2 } },
            { text: "Lo inserisco mentalmente tra i motivi per cui preferisco l'ultima fila", points: { critic: 3 } }
        ]
    },
    {
        q: "Cosa rende un film davvero indimenticabile per te?",
        options: [
            { text: "Un finale che ti lascia a bocca aperta e ribalta tutto", points: { detective: 3 } },
            { text: "Una colonna sonora da brividi e personaggi iconici", points: { nostalgic: 3 } },
            { text: "Effetti visivi mozzafiato e scene d'azione epiche", points: { immersion: 3 } },
            { text: "Dialoghi taglienti da citare per mesi", points: { critic: 2, aesthete: 1 } }
        ]
    },
    {
        q: "Partono i titoli di coda. Cosa fai?",
        options: [
            { text: "Resto incollato alla poltrona fino all'ultima scena post-credit", points: { immersion: 2, detective: 2 } },
            { text: "Ascolto la musica finale per metabolizzare le emozioni", points: { nostalgic: 3, aesthete: 1 } },
            { text: "Inizio subito a dibattere su cosa ha funzionato e cosa no", points: { critic: 3 } },
            { text: "Raccolgo i resti dei popcorn e scatto verso l'uscita", points: { popcorn: 3 } }
        ]
    }
];

// =========================================================================
// 5. STATO DEL GIOCO, MEMORIA SESSIONE E CONTROLLO ACCESSO
// =========================================================================
let currentUsername = "";
let currentNormalizedKey = "";
let currentWinningKey = "";
let currentQuestionIdx = 0;
let scores = { immersion: 0, aesthete: 0, popcorn: 0, detective: 0, nostalgic: 0, critic: 0 };

function switchScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
}

function getSavedSessionState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function saveSessionState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
}

function clearSavedSessionState() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
}

async function initApp() {
    if (isAdmin) {
        auth.onAuthStateChanged(user => {
            if (user) {
                switchScreen("screen-admin");
                initAdminPanel();
            } else {
                switchScreen("screen-admin-login");
            }
        });

        const handleAdminLogin = async () => {
            const pass = document.getElementById("admin-password").value;
            const errEl = document.getElementById("admin-login-error");

            if (!pass) {
                errEl.innerText = "Inserisci la password.";
                return;
            }

            try {
                errEl.innerText = "Verifica password...";
                await auth.signInWithEmailAndPassword(ADMIN_EMAIL, pass);
                errEl.innerText = "";
            } catch (e) {
                errEl.innerText = "Errore: " + e.message;
            }
        };

        document.getElementById("admin-login-btn").addEventListener("click", handleAdminLogin);
        document.getElementById("admin-password").addEventListener("keypress", (e) => {
            if (e.key === "Enter") handleAdminLogin();
        });

        document.getElementById("admin-logout-btn").addEventListener("click", () => {
            auth.signOut();
        });
        return;
    }

    // MODALITÀ ANTEPRIMA MAPPA IN LOCALE (?preview=5 o ?preview=5&cat=all)
    if (previewParam && HALLS[previewParam]) {
        const catParam = urlParams.get("cat");
        currentUsername = "Anteprima";
        document.getElementById("retry-quiz-btn").classList.add("hidden");

        if (catParam === "all") {
            renderAllCategoriesPreview();
            return;
        }

        const catKey = (catParam && CATEGORIES[catParam]) ? catParam : "aesthete";
        renderResultScreen(CATEGORIES[catKey], currentHall.zones[catKey], 1);
        return;
    }

    // Controllo anti-sale fantasma per gli spettatori
    if (!hasValidParams) {
        switchScreen("screen-invalid");
        return;
    }

    try {
        const activeSnap = await db.ref(`active_sessions/${sessionId}`).once("value");
        if (!activeSnap.exists()) {
            clearSavedSessionState();
            document.getElementById("session-label").innerText = "SESSIONE NON ATTIVA";
            switchScreen("screen-invalid");
            return;
        }

        // Controlla se questo dispositivo ha già completato il quiz per questa proiezione
        const saved = getSavedSessionState();
        if (saved && saved.username && saved.normalizedKey && saved.winningKey && CATEGORIES[saved.winningKey]) {
            const userSnap = await db.ref(`sessions/${sessionId}/users/${saved.normalizedKey}`).once("value");
            if (userSnap.exists()) {
                currentUsername = saved.username;
                currentNormalizedKey = saved.normalizedKey;
                currentWinningKey = saved.winningKey;

                const countSnap = await db.ref(`sessions/${sessionId}/counts/${saved.winningKey}`).once("value");
                const tribeCount = countSnap.val() || 1;

                renderResultScreen(
                    CATEGORIES[saved.winningKey],
                    currentHall.zones[saved.winningKey],
                    tribeCount
                );
                return;
            } else {
                clearSavedSessionState();
            }
        }

        switchScreen("screen-welcome");
    } catch (e) {
        switchScreen("screen-invalid");
    }
}

initApp();

document.getElementById("start-btn").addEventListener("click", async () => {
    const input = document.getElementById("username-input");
    const errorMsg = document.getElementById("error-msg");
    const rawName = input.value.trim();

    if (rawName.length < 2) {
        errorMsg.innerText = "Inserisci almeno 2 caratteri per il tuo nickname.";
        return;
    }

    const normalizedKey = rawName.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!normalizedKey) {
        errorMsg.innerText = "Usa lettere o numeri validi.";
        return;
    }

    errorMsg.innerText = "Verifica disponibilità in sala...";

    const isTaken = await checkAndReserveUsername(normalizedKey, rawName);
    if (isTaken) {
        errorMsg.innerText = `"${rawName}" è già usato in questa sala! Aggiungi un numero o cambialo.`;
        return;
    }

    currentUsername = rawName;
    currentNormalizedKey = normalizedKey;
    errorMsg.innerText = "";
    startQuiz();
});

// Pulsante "Riprova il quiz" nella schermata finale
document.getElementById("retry-quiz-btn").addEventListener("click", async () => {
    if (currentWinningKey && db && hasValidParams) {
        const oldCountRef = db.ref(`sessions/${sessionId}/counts/${currentWinningKey}`);
        await oldCountRef.transaction(current => Math.max(0, (current || 1) - 1));
    }
    currentWinningKey = "";
    clearSavedSessionState();
    startQuiz();
});

async function checkAndReserveUsername(normalizedKey, displayName) {
    const userRef = db.ref(`sessions/${sessionId}/users/${normalizedKey}`);
    const snapshot = await userRef.once("value");
    if (snapshot.exists()) {
        return true;
    }
    await userRef.set({
        name: displayName,
        joinedAt: Date.now()
    });
    return false;
}

// =========================================================================
// 6. ESECUZIONE QUIZ E CALCOLO CATEGORIA
// =========================================================================
function startQuiz() {
    currentQuestionIdx = 0;
    scores = { immersion: 0, aesthete: 0, popcorn: 0, detective: 0, nostalgic: 0, critic: 0 };
    switchScreen("screen-quiz");
    renderQuestion();
}

function renderQuestion() {
    const qObj = QUESTIONS[currentQuestionIdx];
    const progress = ((currentQuestionIdx + 1) / QUESTIONS.length) * 100;
    
    document.getElementById("progress-fill").style.width = `${progress}%`;
    document.getElementById("question-counter").innerText = `DOMANDA ${currentQuestionIdx + 1} DI ${QUESTIONS.length}`;
    document.getElementById("question-text").innerText = qObj.q;

    const container = document.getElementById("options-container");
    container.innerHTML = "";

    qObj.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt.text;
        btn.onclick = () => {
            btn.blur();
            handleAnswer(opt.points);
        };
        container.appendChild(btn);
    });
}

function handleAnswer(points) {
    for (const [cat, val] of Object.entries(points)) {
        scores[cat] = (scores[cat] || 0) + val;
    }

    currentQuestionIdx++;
    if (currentQuestionIdx < QUESTIONS.length) {
        renderQuestion();
    } else {
        finishQuiz();
    }
}

async function finishQuiz() {
    let winningKey = "aesthete";
    let maxScore = -1;

    for (const [key, val] of Object.entries(scores)) {
        if (val > maxScore) {
            maxScore = val;
            winningKey = key;
        }
    }

    currentWinningKey = winningKey;
    const category = CATEGORIES[winningKey];
    const zoneConfig = currentHall.zones[winningKey];
    const tribeCount = await registerCategoryResult(winningKey);

    saveSessionState({
        username: currentUsername,
        normalizedKey: currentNormalizedKey,
        winningKey: winningKey
    });

    renderResultScreen(category, zoneConfig, tribeCount);
}

async function registerCategoryResult(catKey) {
    const countRef = db.ref(`sessions/${sessionId}/counts/${catKey}`);
    await countRef.transaction(current => (current || 0) + 1);
    const snap = await countRef.once("value");
    return snap.val() || 1;
}

// =========================================================================
// 7. RENDERING RISULTATO E MAPPA ESATTA DELLA SALA
// =========================================================================
function formatZoneText(rawText) {
    const parts = rawText.split("•").map(p => p.trim());
    if (parts.length >= 2) {
        return `<span class="seat-rows-main">${parts[0]}</span><span class="seat-sector-sub">${parts.slice(1).join(" • ")}</span>`;
    }
    return `<span class="seat-rows-main">${rawText}</span>`;
}

function renderResultScreen(category, zoneConfig, tribeCount) {
    switchScreen("screen-result");

    const card = document.getElementById("wrapped-card");
    card.style.setProperty("--cat-color", category.color);

    document.getElementById("res-username").innerText = `@${currentUsername}`;
    document.getElementById("res-session").innerText = sessionDisplayLabel;
    document.getElementById("res-category-name").innerText = category.name;
    document.getElementById("res-category-desc").innerText = category.desc;
    document.getElementById("res-zone-text").innerHTML = formatZoneText(zoneConfig.text);
    document.getElementById("tribe-count").innerText = tribeCount;

    drawDynamicHallMap(currentHall.layout, zoneConfig.match);
}

function renderAllCategoriesPreview() {
    switchScreen("screen-result");

    const card = document.getElementById("wrapped-card");
    card.style.setProperty("--cat-color", "#38bdf8");

    document.getElementById("res-username").innerText = `@AnteprimaCompleta`;
    document.getElementById("res-session").innerText = sessionDisplayLabel;
    document.getElementById("res-category-name").innerText = `${currentHall.name} • Tutte le Zone`;
    document.getElementById("res-category-desc").innerText = "Mappa completa delle 6 tribù cinematografiche sovrapposte.";
    document.getElementById("res-zone-text").innerHTML = formatZoneText("TUTTI I SETTORI ATTIVI");

    drawDynamicHallMap(currentHall.layout, null, true);

    const statsBox = document.getElementById("live-stats");
    statsBox.style.textAlign = "left";
    statsBox.innerHTML = Object.values(CATEGORIES).map(cat => {
        const zoneTxt = currentHall.zones[cat.id]?.text || "";
        return `<div style="margin:4px 0; font-size:0.75rem; display:flex; align-items:center; gap:6px;">
            <span style="display:inline-block; width:10px; height:10px; border-radius:2px; background:${cat.color}; flex-shrink:0;"></span>
            <span><strong style="color:${cat.color};">${cat.name}:</strong> ${zoneTxt}</span>
        </div>`;
    }).join("");
}

function drawDynamicHallMap(layout, matchFn, showAllColors = false) {
    const mapContainer = document.getElementById("cinema-map");
    mapContainer.innerHTML = "";

    layout.forEach((rowObj) => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "map-row";
        if (rowObj.gapAfter) rowDiv.classList.add("cross-aisle-after");

        const label = document.createElement("span");
        label.className = "row-letter";
        label.innerText = rowObj.row;
        rowDiv.appendChild(label);

        const seatNumbers = new Array(rowObj.map.length).fill(0);
        let currentSeatNum = 1;
        for (let i = rowObj.map.length - 1; i >= 0; i--) {
            if (rowObj.map[i] !== "_") {
                seatNumbers[i] = currentSeatNum;
                currentSeatNum++;
            }
        }
        const totalSeats = currentSeatNum - 1;

        for (let colIdx = 0; colIdx < rowObj.map.length; colIdx++) {
            const char = rowObj.map[colIdx];
            if (char === "_") {
                const aisle = document.createElement("div");
                aisle.className = "seat aisle";
                rowDiv.appendChild(aisle);
            } else if (char === ".") {
                const empty = document.createElement("div");
                empty.className = "seat empty-slot";
                rowDiv.appendChild(empty);
            } else if (char === "S") {
                const seatDiv = document.createElement("div");
                seatDiv.className = "seat";
                const seatNum = seatNumbers[colIdx];

                if (showAllColors) {
                    const matchedCats = Object.values(CATEGORIES).filter(cat =>
                        currentHall.zones[cat.id]?.match(rowObj.row, seatNum, totalSeats)
                    );
                    if (matchedCats.length > 0) {
                        const mainCat = matchedCats[0];
                        seatDiv.style.background = mainCat.color;
                        seatDiv.style.boxShadow = `0 0 5px ${mainCat.color}`;
                        if (matchedCats.length > 1) {
                            seatDiv.style.outline = "1.5px solid #ffffff";
                        }
                    }
                } else if (matchFn && matchFn(rowObj.row, seatNum, totalSeats)) {
                    seatDiv.classList.add("highlighted");
                }

                rowDiv.appendChild(seatDiv);
            }
        }

        mapContainer.appendChild(rowDiv);
    });
}

// =========================================================================
// 8. PANNELLO ADMIN (ATTIVAZIONE SESSIONE, QR, SESSIONI ATTIVE E RESET)
// =========================================================================
let activeAdminSessionId = "";

function selectAdminSession(sessionKey, sala, orario, data) {
    activeAdminSessionId = sessionKey;

    const hallName = HALLS[sala]?.name || `Sala ${sala}`;
    const formattedTime = orario ? orario.replace(/(\d{2})(\d{2})/, "$1:$2") : "";
    const baseUrl = window.location.origin + window.location.pathname;
    const targetUrl = `${baseUrl}?sala=${encodeURIComponent(sala)}&orario=${orario}&data=${data}`;

    const qrBox = document.getElementById("qr-output-box");
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";
    qrBox.classList.remove("hidden");

    new QRCode(qrContainer, {
        text: targetUrl,
        width: 220,
        height: 220
    });

    document.getElementById("generated-url").innerText = targetUrl;
    document.getElementById("admin-stats-title").innerText = `Live • ${hallName} (${formattedTime})`;
    listenToAdminStats(sessionKey);

    // Evidenzia la sessione selezionata nell'elenco
    document.querySelectorAll(".active-session-item").forEach(el => {
        el.classList.toggle("selected", el.dataset.sessionId === sessionKey);
    });
}

async function deleteAdminSession(targetSessionId) {
    if (!targetSessionId) return;
    if (!confirm(`Vuoi davvero cancellare tutti i nickname e disattivare la sessione ${targetSessionId}?`)) return;

    await db.ref(`sessions/${targetSessionId}`).remove();
    await db.ref(`active_sessions/${targetSessionId}`).remove();

    if (activeAdminSessionId === targetSessionId) {
        activeAdminSessionId = "";
        if (currentStatsRef) currentStatsRef.off();
        document.getElementById("qr-output-box").classList.add("hidden");
        document.getElementById("admin-stats-title").innerText = "Distribuzione Live Sessione Attuale";
        document.getElementById("admin-stats-list").innerText = "Seleziona o genera una sessione.";
    }
}

function initAdminPanel() {
    const salaSelect = document.getElementById("admin-sala");
    salaSelect.innerHTML = "";
    Object.entries(HALLS).forEach(([id, hall]) => {
        const opt = document.createElement("option");
        opt.value = id;
        opt.innerText = hall.name;
        salaSelect.appendChild(opt);
    });

    document.getElementById("admin-data").value = dataParam || todayStr;

    document.getElementById("generate-qr-btn").addEventListener("click", async () => {
        const sala = salaSelect.value || "1";
        const orario = document.getElementById("admin-orario").value.replace(":", "") || "2030";
        const data = document.getElementById("admin-data").value || todayStr;

        const newSessionId = `${data}_SALA_${sala}_${orario}`.replace(/[^a-zA-Z0-9_-]/g, "_");

        await db.ref(`active_sessions/${newSessionId}`).set({
            sala: sala,
            orario: orario,
            data: data,
            createdAt: Date.now()
        });

        selectAdminSession(newSessionId, sala, orario, data);
    });

    document.getElementById("reset-session-btn").addEventListener("click", async () => {
        await deleteAdminSession(activeAdminSessionId);
    });

    listenToActiveSessionsList();
}

let activeSessionsRef = null;
function listenToActiveSessionsList() {
    if (activeSessionsRef) activeSessionsRef.off();
    activeSessionsRef = db.ref("active_sessions");

    activeSessionsRef.on("value", async (snap) => {
        const sessionsObj = snap.val() || {};
        const entries = Object.entries(sessionsObj).sort((a, b) => {
            const keyA = `${a[1].data || ""}_${a[1].orario || ""}_${a[1].sala || ""}`;
            const keyB = `${b[1].data || ""}_${b[1].orario || ""}_${b[1].sala || ""}`;
            return keyB.localeCompare(keyA);
        });

        document.getElementById("active-sessions-count").innerText = entries.length;
        const listContainer = document.getElementById("active-sessions-list");

        if (entries.length === 0) {
            listContainer.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">Nessuna sessione attiva al momento.</p>`;
            return;
        }

        // Recupera il numero di spettatori registrati per ogni sessione attiva
        const countsSnaps = await Promise.all(
            entries.map(([key]) => db.ref(`sessions/${key}/users`).once("value"))
        );

        listContainer.innerHTML = "";
        entries.forEach(([key, info], idx) => {
            const hallName = HALLS[info.sala]?.name || `Sala ${info.sala}`;
            const formattedTime = (info.orario || "").replace(/(\d{2})(\d{2})/, "$1:$2");
            const usersCount = countsSnaps[idx].numChildren();

            const item = document.createElement("div");
            item.className = "active-session-item";
            item.dataset.sessionId = key;
            if (key === activeAdminSessionId) item.classList.add("selected");

            item.innerHTML = `
                <div class="active-session-info">
                    <div>
                        <div class="active-session-title">${hallName} • Ore ${formattedTime}</div>
                        <div class="active-session-meta">Data: ${info.data} • Spettatori: <strong>${usersCount}</strong></div>
                    </div>
                </div>
                <div class="active-session-actions">
                    <button type="button" class="btn-session-select">Apri / QR</button>
                    <button type="button" class="btn-session-delete">Svuota</button>
                </div>
            `;

            item.querySelector(".btn-session-select").addEventListener("click", () => {
                selectAdminSession(key, info.sala, info.orario, info.data);
                document.getElementById("qr-output-box").scrollIntoView({ behavior: "smooth", block: "nearest" });
            });

            item.querySelector(".btn-session-delete").addEventListener("click", () => {
                deleteAdminSession(key);
            });

            listContainer.appendChild(item);
        });
    });
}

let currentStatsRef = null;
function listenToAdminStats(targetSessionId) {
    if (currentStatsRef) currentStatsRef.off();
    currentStatsRef = db.ref(`sessions/${targetSessionId}/counts`);
    currentStatsRef.on("value", snap => {
        const data = snap.val() || {};
        const listDiv = document.getElementById("admin-stats-list");
        listDiv.innerHTML = Object.values(CATEGORIES).map(cat => {
            const count = data[cat.id] || 0;
            return `<div style="margin:6px 0; font-size:0.85rem;">
                <span style="color:${cat.color}; font-weight:900;">●</span> ${cat.name}: <strong>${count}</strong>
            </div>`;
        }).join("");
    });
}