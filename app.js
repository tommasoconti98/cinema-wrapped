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

let db = null;
const isFirebaseConfigured = firebaseConfig.apiKey !== "INSERISCI_LA_TUA_API_KEY";

if (isFirebaseConfigured && typeof firebase !== "undefined") {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
}
// =========================================================================
// 2. GESTIONE SESSIONE DA URL (?sala=1&orario=2030&data=2026-12-04)
// =========================================================================
const urlParams = new URLSearchParams(window.location.search);
const salaParam = urlParams.get("sala") || "DEMO";
const orarioParam = urlParams.get("orario") || "TEST";
const dataParam = urlParams.get("data") || new Date().toISOString().split("T")[0];
const isAdmin = urlParams.get("admin") === "true";

// ID univoco della sessione sul database
const sessionId = `${dataParam}_SALA_${salaParam}_${orarioParam}`.replace(/[^a-zA-Z0-9_-]/g, "_");
const sessionDisplayLabel = salaParam === "DEMO" 
    ? "MODALITÀ DEMO" 
    : `SALA ${salaParam} • ORE ${orarioParam.replace(/(\d{2})(\d{2})/, "$1:$2")}`;

document.getElementById("session-label").innerText = sessionDisplayLabel;

// =========================================================================
// 3. DEFINIZIONE DELLE 6 CATEGORIE E ZONE DELLA SALA (Basata sulla piantina)
// =========================================================================
// La sala ha 14 file: A(0) fino a N(13).
// Posti: 1-4 (Blocco Sx), 5-20/22 (Blocco Centro), 21-23 (Blocco Dx)
const CATEGORIES = {
    immersion: {
        id: "immersion",
        name: "I Registi da Prima Fila",
        color: "#E63946", // Rosso Scarlatto
        desc: "Vuoi che lo schermo riempia tutto il tuo campo visivo e che i bassi ti facciano vibrare la poltrona. Il cinema per te è immersione totale.",
        zoneText: "FILE A – C • POSTI CENTRALI (5 – 20)",
        matchSeat: (rowIdx, seatNum) => rowIdx >= 0 && rowIdx <= 2 && seatNum >= 5 && seatNum <= 20
    },
    aesthete: {
        id: "aesthete",
        name: "Gli Esteti del Cinema",
        color: "#F4A261", // Oro Senape
        desc: "Cerchi la simmetria perfetta, la fotografia impeccabile e la regia d'autore. Al cinema non si parla, si contempla.",
        zoneText: "FILE D – G • POSTI CENTRALI (5 – 20)",
        matchSeat: (rowIdx, seatNum) => rowIdx >= 3 && rowIdx <= 6 && seatNum >= 5 && seatNum <= 20
    },
    popcorn: {
        id: "popcorn",
        name: "I Divoratori di Popcorn",
        color: "#F77F00", // Arancione Vivo
        desc: "Blockbuster, commedie, azione pura e secchiello XXL sempre a portata di mano. Il cinema è la tua festa settimanale.",
        zoneText: "FILE A – G • ALI LATERALI (1–4 e 21–23)",
        matchSeat: (rowIdx, seatNum) => rowIdx >= 0 && rowIdx <= 6 && (seatNum <= 4 || seatNum >= 21)
    },
    detective: {
        id: "detective",
        name: "I Detective della Trama",
        color: "#00B4D8", // Blu Elettrico
        desc: "Ami i thriller, i viaggi nel tempo e i colpi di scena. Hai bisogno di una visuale panoramica per cogliere ogni singolo indizio nascosto.",
        zoneText: "FILE H – K • POSTI CENTRALI (5 – 22)",
        matchSeat: (rowIdx, seatNum) => rowIdx >= 7 && rowIdx <= 10 && seatNum >= 5 && seatNum <= 22
    },
    nostalgic: {
        id: "nostalgic",
        name: "I Nostalgici della Pellicola",
        color: "#9B5DE5", // Viola Magenta
        desc: "Ti emozioni con le grandi colonne sonore, i classici intramontabili e le storie che ti restano addosso anche il giorno dopo.",
        zoneText: "FILE H – N • ALA SINISTRA (POSTI 1 – 4)",
        matchSeat: (rowIdx, seatNum) => rowIdx >= 7 && rowIdx <= 13 && seatNum >= 1 && seatNum <= 4
    },
    critic: {
        id: "critic",
        name: "I Critici dell'Ultima Fila",
        color: "#2EC4B6", // Verde Smeraldo
        desc: "Sguardo panoramico su tutta la sala, commento ironico pronto e resistenza eroica fino all'ultima scena dopo i titoli di coda.",
        zoneText: "FILE L – N • POSTI CENTRALI (5 – 22)",
        matchSeat: (rowIdx, seatNum) => rowIdx >= 11 && rowIdx <= 13 && seatNum >= 5 && seatNum <= 22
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
// 5. STATO DEL GIOCO E LOGICA DI CONTROLLO NICKNAME
// =========================================================================
let currentUsername = "";
let currentQuestionIdx = 0;
let scores = { immersion: 0, aesthete: 0, popcorn: 0, detective: 0, nostalgic: 0, critic: 0 };

function switchScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
}

// Se è modalità Admin, mostra subito la regia
if (isAdmin) {
    switchScreen("screen-admin");
    initAdminPanel();
}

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
    errorMsg.innerText = "";
    startQuiz();
});

async function checkAndReserveUsername(normalizedKey, displayName) {
    if (db) {
        // Controllo su Firebase nella stanza specifica (sessionId)
        const userRef = db.ref(`sessions/${sessionId}/users/${normalizedKey}`);
        const snapshot = await userRef.once("value");
        if (snapshot.exists()) {
            return true; // Nome già preso in questa sessione
        }
        await userRef.set({
            name: displayName,
            joinedAt: Date.now()
        });
        return false;
    } else {
        // Fallback locale (localStorage) se Firebase non è ancora collegato
        const localKey = `cinema_users_${sessionId}`;
        const existing = JSON.parse(localStorage.getItem(localKey) || "[]");
        if (existing.includes(normalizedKey)) {
            return true;
        }
        existing.push(normalizedKey);
        localStorage.setItem(localKey, JSON.stringify(existing));
        return false;
    }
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
        btn.onclick = () => handleAnswer(opt.points);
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
    // Trova la categoria con il punteggio più alto
    let winningKey = "aesthete";
    let maxScore = -1;

    for (const [key, val] of Object.entries(scores)) {
        if (val > maxScore) {
            maxScore = val;
            winningKey = key;
        }
    }

    const category = CATEGORIES[winningKey];
    const tribeCount = await registerCategoryResult(winningKey);

    renderResultScreen(category, tribeCount);
}

async function registerCategoryResult(catKey) {
    if (db) {
        const countRef = db.ref(`sessions/${sessionId}/counts/${catKey}`);
        await countRef.transaction(current => (current || 0) + 1);
        const snap = await countRef.once("value");
        return snap.val() || 1;
    } else {
        const localCountKey = `cinema_counts_${sessionId}_${catKey}`;
        const nextVal = parseInt(localStorage.getItem(localCountKey) || "0") + 1;
        localStorage.setItem(localCountKey, nextVal);
        return nextVal;
    }
}

// =========================================================================
// 7. RENDERING RISULTATO E MAPPA ESATTA DELLA SALA
// =========================================================================
function renderResultScreen(category, tribeCount) {
    switchScreen("screen-result");

    const card = document.getElementById("wrapped-card");
    card.style.setProperty("--cat-color", category.color);

    document.getElementById("res-username").innerText = `@${currentUsername}`;
    document.getElementById("res-session").innerText = sessionDisplayLabel;
    document.getElementById("res-category-name").innerText = category.name;
    document.getElementById("res-category-desc").innerText = category.desc;
    document.getElementById("res-zone-text").innerText = category.zoneText;
    document.getElementById("tribe-count").innerText = tribeCount;

    drawCinemaMap(category);
}

function drawCinemaMap(category) {
    const mapContainer = document.getElementById("cinema-map");
    mapContainer.innerHTML = "";

    const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N"];

    rows.forEach((letter, rowIdx) => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "map-row";

        const label = document.createElement("span");
        label.className = "row-letter";
        label.innerText = letter;
        rowDiv.appendChild(label);

        // Disegna i 23 slot orizzontali fedeli alla piantina
        for (let seatNum = 1; seatNum <= 23; seatNum++) {
            // Corridoio sinistro dopo il posto 4
            if (seatNum === 5) {
                const aisle = document.createElement("div");
                aisle.className = "seat aisle";
                rowDiv.appendChild(aisle);
            }

            // Corridoio destro dopo il posto 20 (solo nelle file anteriori A-E)
            if (rowIdx <= 4 && seatNum === 21) {
                const aisle = document.createElement("div");
                aisle.className = "seat aisle";
                rowDiv.appendChild(aisle);
            }

            // Nelle file F-N non c'è il blocco destro oltre il 22
            if (rowIdx >= 5 && seatNum > 22) continue;

            // Spazio ingresso laterale file I-J (rowIdx 8 e 9) posti 5-10
            if ((rowIdx === 8 || rowIdx === 9) && seatNum >= 5 && seatNum <= 10) {
                const emptySlot = document.createElement("div");
                emptySlot.className = "seat aisle";
                rowDiv.appendChild(emptySlot);
                continue;
            }

            const seatDiv = document.createElement("div");
            seatDiv.className = "seat";

            if (category.matchSeat(rowIdx, seatNum)) {
                seatDiv.classList.add("highlighted");
            }

            rowDiv.appendChild(seatDiv);
        }

        mapContainer.appendChild(rowDiv);
    });
}

// =========================================================================
// 8. PANNELLO ADMIN (GENERAZIONE QR E RESET SESSIONE)
// =========================================================================
function initAdminPanel() {
    document.getElementById("admin-data").value = dataParam;

    document.getElementById("generate-qr-btn").addEventListener("click", () => {
        const sala = document.getElementById("admin-sala").value.trim() || "1";
        const orario = document.getElementById("admin-orario").value.replace(":", "") || "2030";
        const data = document.getElementById("admin-data").value || dataParam;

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
    });

    document.getElementById("reset-session-btn").addEventListener("click", async () => {
        if (!confirm(`Vuoi davvero cancellare tutti i nickname e i punteggi della sessione ${sessionId}?`)) return;
        
        if (db) {
            await db.ref(`sessions/${sessionId}`).remove();
        } else {
            localStorage.clear();
        }
        alert("Sessione svuotata con successo!");
    });

    // Mostra statistiche live se Firebase è attivo
    if (db) {
        db.ref(`sessions/${sessionId}/counts`).on("value", snap => {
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
}