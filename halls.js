// =========================================================================
// CONFIGURAZIONE ESATTA DELLE 11 SALE DEL CINEMA
// =========================================================================

function createSingleBlockZones(frontEndIdx, midStartIdx, midEndIdx, backStartIdx, labels) {
    return {
        immersion: {
            text: labels.immersion,
            match: (r) => r <= frontEndIdx
        },
        aesthete: {
            text: labels.aesthete,
            match: (r, _b, s, total) => r >= midStartIdx && r <= midEndIdx && s >= 3 && s < total - 3
        },
        popcorn: {
            text: labels.popcorn,
            match: (r, _b, s, total) => r <= midEndIdx && (s < 3 || s >= total - 3)
        },
        detective: {
            text: labels.detective,
            match: (r, _b, s, total) => r >= midEndIdx + 1 && r < backStartIdx && s >= 3 && s < total - 3
        },
        nostalgic: {
            text: labels.nostalgic,
            match: (r, _b, s) => r >= backStartIdx && s < 4
        },
        critic: {
            text: labels.critic,
            match: (r, _b, s) => r >= backStartIdx && s >= 4
        }
    };
}

function createThreeBlockZones(frontEndIdx, midStartIdx, midEndIdx, detStartIdx, detEndIdx, backStartIdx, labels) {
    return {
        immersion: { text: labels.immersion, match: (r, b) => r <= frontEndIdx && b === 1 },
        aesthete:  { text: labels.aesthete,  match: (r, b) => r >= midStartIdx && r <= midEndIdx && b === 1 },
        popcorn:   { text: labels.popcorn,   match: (r, b) => r <= frontEndIdx && (b === 0 || b === 2) },
        detective: { text: labels.detective, match: (r, b) => r >= detStartIdx && r <= detEndIdx && b === 1 },
        nostalgic: { text: labels.nostalgic, match: (r, b) => r > frontEndIdx && (b === 0 || b === 2) },
        critic:    { text: labels.critic,    match: (r, b) => r >= backStartIdx && b === 1 }
    };
}

// SALA 1:
// A-C: 16 posti (col 1-16)
// D-K: rientrati di 1 a sx e 1 a dx (14 posti: col 2-15). Fila D: 9 posti + 2 vuoti + 3 posti
const SALA_1_DATA = {
    name: "Sala 1",
    layout: [
        { row: "A", map: "SSSSSSSSSSSSSSSS" },
        { row: "B", map: "SSSSSSSSSSSSSSSS" },
        { row: "C", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
        { row: "D", map: ".SSSSSSSSS..SSS." },
        { row: "E", map: ".SSSSSSSSSSSSSS." },
        { row: "F", map: ".SSSSSSSSSSSSSS." },
        { row: "G", map: ".SSSSSSSSSSSSSS." },
        { row: "H", map: ".SSSSSSSSSSSSSS." },
        { row: "J", map: ".SSSSSSSSSSSSSS." },
        { row: "K", map: ".SSSSSSSSSSSSSS." }
    ],
    zones: createSingleBlockZones(2, 3, 5, 8, {
        immersion: "FILE A – C • PRIME FILE",
        aesthete:  "FILE D – F • ZONA CENTRALE",
        popcorn:   "FILE A – F • POSTI LATERALI",
        detective: "FILE G – H • ZONA CENTRALE",
        nostalgic: "FILE J – K • LATO SINISTRO",
        critic:    "FILE J – K • ULTIME FILE CENTRALI"
    })
};

const HALLS = {
    "1": SALA_1_DATA,

    // SALA 2:
    // A-B: 16 posti (col 1-16)
    // C-J: rientrati di 1 a sx e 1 a dx (14 posti: col 2-15). Fila C: 9 posti + 2 vuoti + 3 posti
    "2": {
        name: "Sala 2",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "C", map: ".SSSSSSSSS..SSS." },
            { row: "D", map: ".SSSSSSSSSSSSSS." },
            { row: "E", map: ".SSSSSSSSSSSSSS." },
            { row: "F", map: ".SSSSSSSSSSSSSS." },
            { row: "G", map: ".SSSSSSSSSSSSSS." },
            { row: "H", map: ".SSSSSSSSSSSSSS." },
            { row: "J", map: ".SSSSSSSSSSSSSS." }
        ],
        zones: createSingleBlockZones(1, 2, 4, 7, {
            immersion: "FILE A – B • PRIME FILE",
            aesthete:  "FILE C – E • ZONA CENTRALE",
            popcorn:   "FILE A – E • POSTI LATERALI",
            detective: "FILE F – G • ZONA CENTRALE",
            nostalgic: "FILE H – J • LATO SINISTRO",
            critic:    "FILE H – J • ULTIME FILE CENTRALI"
        })
    },

    // Placeholder temporaneo in attesa di Sala 3
    "3": { ...SALA_1_DATA, name: "Sala 3" },

    // Placeholder temporaneo in attesa di Sala 4
    "4": { ...SALA_1_DATA, name: "Sala 4" },

    // SALA 5:
    // A-E: Sx 4 | Centro 16 (allineato a destra col blocco F-P) | Dx 4
    // F-P: Sx vuoto (4) | Centro 18 (sporge di 2 a sx rispetto al centro A-E) | Dx 4
    // K-L: 12 posti a destra (6 spazi vuoti a sx del blocco centrale)
    "5": {
        name: "Sala 5",
        layout: [
            { row: "A", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "E", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "F", map: "...._SSS..SSSSSSSSSSSSS_SSSS" },
            { row: "G", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "H", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "J", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "K", map: "...._......SSSSSSSSSSSS_SSSS" },
            { row: "L", map: "...._......SSSSSSSSSSSS_SSSS" },
            { row: "M", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "N", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "O", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "P", map: "...._SSSSSSSSSSSSSSSSSS_SSSS" }
        ],
        zones: createThreeBlockZones(4, 5, 8, 9, 11, 12, {
            immersion: "FILE A – E • BLOCCO CENTRALE",
            aesthete:  "FILE F – J • BLOCCO CENTRALE",
            popcorn:   "FILE A – E • ALI LATERALI",
            detective: "FILE K – M • BLOCCO CENTRALE",
            nostalgic: "FILE F – P • ALA DESTRA",
            critic:    "FILE N – P • ULTIME FILE CENTRALI"
        })
    },

    // SALA 6 XL (ricontata al pixel dalla foto):
    // A: 14 posti (rientrati di 1 a sx) _ 15 posti (rientrati di 1 a dx)
    // B-E: 15 posti _ 16 posti (allineati col bordo esterno della sala)
    // F-Q: Sx 4 | Centro 18 | Dx 4
    // Fila F centrale: 3 posti + 3 vuoti + 6 posti + 3 vuoti + 3 posti = 18 colonne
    // File L-M centrali: 6 vuoti + 12 posti rosa = 18 colonne
    "6": {
        name: "Sala 6 XL",
        layout: [
            { row: "A", map: ".SSSSSSSSSSSSSS_SSSSSSSSSSSSSSS." },
            { row: "B", map: "SSSSSSSSSSSSSSS_SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSS_SSSSSSSSSSSSSSSS" },
            { row: "D", map: "SSSSSSSSSSSSSSS_SSSSSSSSSSSSSSSS" },
            { row: "E", map: "SSSSSSSSSSSSSSS_SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "F", map: "SSSS_SSS...SSSSSS...SSS_SSSS" },
            { row: "G", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "H", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "J", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "K", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "L", map: "SSSS_......SSSSSSSSSSSS_SSSS" },
            { row: "M", map: "SSSS_......SSSSSSSSSSSS_SSSS" },
            { row: "N", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "O", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "P", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "Q", map: "SSSS_SSSSSSSSSSSSSSSSSS_SSSS" }
        ],
        zones: {
            immersion: { text: "FILE A – E • PLATEA ANTERIORE",      match: (r) => r <= 4 },
            aesthete:  { text: "FILE F – K • BLOCCO CENTRALE",        match: (r, b) => r >= 5 && r <= 9 && b === 1 },
            popcorn:   { text: "FILE F – Q • ALA DESTRA",              match: (r, b) => r >= 5 && b === 2 },
            detective: { text: "FILE L – N • BLOCCO CENTRALE",        match: (r, b) => r >= 10 && r <= 12 && b === 1 },
            nostalgic: { text: "FILE F – Q • ALA SINISTRA",            match: (r, b) => r >= 5 && b === 0 },
            critic:    { text: "FILE O – Q • ULTIME FILE CENTRALI",   match: (r, b) => r >= 13 && b === 1 }
        }
    },

    // SALA 7:
    // A-E: Sx 4 | Centro 16 (allineato a destra col blocco F-P) | Dx 4
    // F-P: Sx 4 | Centro 18 (sporge di 2 a sx rispetto al centro A-E; F: 13 posti + 2 vuoti + 3 posti) | Dx vuoto (4)
    "7": {
        name: "Sala 7",
        layout: [
            { row: "A", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "E", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "F", map: "SSSS_SSSSSSSSSSSSS..SSS_...." },
            { row: "G", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "H", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "J", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "K", map: "SSSS_......SSSSSSSSSSSS_...." },
            { row: "L", map: "SSSS_......SSSSSSSSSSSS_...." },
            { row: "M", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "N", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "O", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "P", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." }
        ],
        zones: createThreeBlockZones(4, 5, 8, 9, 11, 12, {
            immersion: "FILE A – E • BLOCCO CENTRALE",
            aesthete:  "FILE F – J • BLOCCO CENTRALE",
            popcorn:   "FILE A – E • ALI LATERALI",
            detective: "FILE K – M • BLOCCO CENTRALE",
            nostalgic: "FILE F – P • ALA SINISTRA",
            critic:    "FILE N – P • ULTIME FILE CENTRALI"
        })
    },

    // SALA 8:
    // A-D: Sx 4 | Centro 16 (allineato a destra col blocco E-M) | Dx 4
    // E-M: Sx 4 | Centro 18 (sporge di 2 a sx rispetto al centro A-D; E: 13 posti + 2 vuoti + 3 posti) | Dx vuoto (4)
    "8": {
        name: "Sala 8",
        layout: [
            { row: "A", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS_..SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "E", map: "SSSS_SSSSSSSSSSSSS..SSS_...." },
            { row: "F", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "G", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "H", map: "SSSS_......SSSSSSSSSSSS_...." },
            { row: "J", map: "SSSS_......SSSSSSSSSSSS_...." },
            { row: "K", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "L", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." },
            { row: "M", map: "SSSS_SSSSSSSSSSSSSSSSSS_...." }
        ],
        zones: createThreeBlockZones(3, 4, 6, 7, 9, 10, {
            immersion: "FILE A – D • BLOCCO CENTRALE",
            aesthete:  "FILE E – G • BLOCCO CENTRALE",
            popcorn:   "FILE A – D • ALI LATERALI",
            detective: "FILE H – K • BLOCCO CENTRALE",
            nostalgic: "FILE E – M • ALA SINISTRA",
            critic:    "FILE L – M • ULTIME FILE CENTRALI"
        })
    },

    // SALA 9:
    // A-D: 16 posti (col 1-16)
    // E-L: allineati a sx (col 1-14 = 14 posti), rientrati di 2 a dx. Fila E: 9 posti + 3 vuoti + 2 posti
    "9": {
        name: "Sala 9",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSSS" },
            { row: "D", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "E", map: "SSSSSSSSS...SS.." },
            { row: "F", map: "SSSSSSSSSSSSSS.." },
            { row: "G", map: "SSSSSSSSSSSSSS.." },
            { row: "H", map: "SSSSSSSSSSSSSS.." },
            { row: "J", map: "SSSSSSSSSSSSSS.." },
            { row: "K", map: "SSSSSSSSSSSSSS.." },
            { row: "L", map: "SSSSSSSSSSSSSS.." }
        ],
        zones: createSingleBlockZones(3, 4, 6, 9, {
            immersion: "FILE A – D • PRIME FILE",
            aesthete:  "FILE E – G • ZONA CENTRALE",
            popcorn:   "FILE A – G • POSTI LATERALI",
            detective: "FILE H – J • ZONA CENTRALE",
            nostalgic: "FILE K – L • LATO SINISTRO",
            critic:    "FILE K – L • ULTIME FILE CENTRALI"
        })
    },

    // SALA 10:
    // A-B: 16 posti (col 1-16)
    // C-J: rientrati di 2 a sx (col 3-16 = 14 posti), allineati a dx. Fila C: 2 posti + 3 vuoti + 9 posti
    "10": {
        name: "Sala 10",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "C", map: "..SS...SSSSSSSSS" },
            { row: "D", map: "..SSSSSSSSSSSSSS" },
            { row: "E", map: "..SSSSSSSSSSSSSS" },
            { row: "F", map: "..SSSSSSSSSSSSSS" },
            { row: "G", map: "..SSSSSSSSSSSSSS" },
            { row: "H", map: "..SSSSSSSSSSSSSS" },
            { row: "J", map: "..SSSSSSSSSSSSSS" }
        ],
        zones: createSingleBlockZones(1, 2, 4, 7, {
            immersion: "FILE A – B • PRIME FILE",
            aesthete:  "FILE C – E • ZONA CENTRALE",
            popcorn:   "FILE A – E • POSTI LATERALI",
            detective: "FILE F – G • ZONA CENTRALE",
            nostalgic: "FILE H – J • LATO SINISTRO",
            critic:    "FILE H – J • ULTIME FILE CENTRALI"
        })
    },

    // SALA 11:
    // A-C: 16 posti (col 1-16)
    // D-K: rientrati di 2 a sx (col 3-16 = 14 posti), allineati a dx. Fila D: 2 posti + 3 vuoti + 9 posti
    "11": {
        name: "Sala 11",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "D", map: "..SS...SSSSSSSSS" },
            { row: "E", map: "..SSSSSSSSSSSSSS" },
            { row: "F", map: "..SSSSSSSSSSSSSS" },
            { row: "G", map: "..SSSSSSSSSSSSSS" },
            { row: "H", map: "..SSSSSSSSSSSSSS" },
            { row: "J", map: "..SSSSSSSSSSSSSS" },
            { row: "K", map: "..SSSSSSSSSSSSSS" }
        ],
        zones: createSingleBlockZones(2, 3, 5, 8, {
            immersion: "FILE A – C • PRIME FILE",
            aesthete:  "FILE D – F • ZONA CENTRALE",
            popcorn:   "FILE A – F • POSTI LATERALI",
            detective: "FILE G – H • ZONA CENTRALE",
            nostalgic: "FILE J – K • LATO SINISTRO",
            critic:    "FILE J – K • ULTIME FILE CENTRALI"
        })
    }
};