// =========================================================================
// CONFIGURAZIONE DELLE 11 SALE DEL CINEMA
// =========================================================================

// Helper per sale compatte a blocco unico (Sala 1, 2, 3, 4, 9, 10, 11)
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

// Helper per sale grandi a 3 blocchi (Sala 5, 6 XL, 7, 8)
function createThreeBlockZones(frontEndIdx, midStartIdx, midEndIdx, detStartIdx, detEndIdx, backStartIdx, labels) {
    return {
        immersion: { text: labels.immersion, match: (r, b) => r <= frontEndIdx && b === 1 },
        aesthete:  { text: labels.aesthete,  match: (r, b) => r >= midStartIdx && r <= midEndIdx && b === 1 },
        popcorn:   { text: labels.popcorn,   match: (r, b) => r <= frontEndIdx && (b === 0 || b === 2) },
        detective: { text: labels.detective, match: (r, b) => r >= detStartIdx && r <= detEndIdx && b === 1 },
        nostalgic: { text: labels.nostalgic, match: (r, b) => r > frontEndIdx && b === 0 },
        critic:    { text: labels.critic,    match: (r, b) => r >= backStartIdx && b === 1 }
    };
}

const SALA_1_DATA = {
    name: "Sala 1",
    layout: [
        { row: "A", map: "SSSSSSSSSSSSSSSS" },
        { row: "B", map: "SSSSSSSSSSSSSSSS" },
        { row: "C", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
        { row: "D", map: "SSSSSSSSS..SSS" },
        { row: "E", map: "SSSSSSSSSSSSSSS" },
        { row: "F", map: "SSSSSSSSSSSSSSS" },
        { row: "G", map: "SSSSSSSSSSSSSSS" },
        { row: "H", map: "SSSSSSSSSSSSSSS" },
        { row: "J", map: "SSSSSSSSSSSSSSS" },
        { row: "K", map: "SSSSSSSSSSSSSSS" }
    ],
    zones: createSingleBlockZones(2, 3, 5, 8, {
        immersion: "FILE A – C • PRIME FILE",
        aesthete:  "FILE D – F • ZONA CENTRALE",
        popcorn:   "FILE A – F • POSTI LATERALI",
        detective: "FILE G – H • ZONA CENTRALE",
        nostalgic: "FILE J – K • LATO SINISTRO",
        critic:    "FILE J – K • ULTIMA FILA CENTRALE"
    })
};

const HALLS = {
    "1": SALA_1_DATA,

    "2": {
        name: "Sala 2",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "C", map: "SSSSSSSS..SSS" },
            { row: "D", map: "SSSSSSSSSSSSSSS" },
            { row: "E", map: "SSSSSSSSSSSSSSS" },
            { row: "F", map: "SSSSSSSSSSSSSSS" },
            { row: "G", map: "SSSSSSSSSSSSSSS" },
            { row: "H", map: "SSSSSSSSSSSSSSS" },
            { row: "J", map: "SSSSSSSSSSSSSSS" }
        ],
        zones: createSingleBlockZones(1, 2, 4, 7, {
            immersion: "FILE A – B • PRIME FILE",
            aesthete:  "FILE C – E • ZONA CENTRALE",
            popcorn:   "FILE A – E • POSTI LATERALI",
            detective: "FILE F – G • ZONA CENTRALE",
            nostalgic: "FILE H – J • LATO SINISTRO",
            critic:    "FILE H – J • ULTIMA FILA CENTRALE"
        })
    },

    // Placeholder temporaneo in attesa di Sala 3
    "3": { ...SALA_1_DATA, name: "Sala 3" },

    // Placeholder temporaneo in attesa di Sala 4
    "4": { ...SALA_1_DATA, name: "Sala 4" },

    "5": {
        name: "Sala 5",
        layout: [
            { row: "A", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "E", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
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

    "6": {
        name: "Sala 6 XL",
        layout: [
            { row: "A", map: "...._.SSSSSSSSSSSSS_SSSSSSSSSSSS." },
            { row: "B", map: "...._SSSSSSSSSSSSSS_SSSSSSSSSSSSS" },
            { row: "C", map: "...._SSSSSSSSSSSSSS_SSSSSSSSSSSSS" },
            { row: "D", map: "...._SSSSSSSSSSSSSS_SSSSSSSSSSSSS" },
            { row: "E", map: "...._SSSSSSSSSSSSSS_SSSSSSSSSSSSS", gapAfter: true },
            { row: "F", map: "SSSS_SSS..SSSSSSSSSS..SS_SSSS" },
            { row: "G", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "H", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "J", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "K", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "L", map: "SSSS_......SSSSSSSSSSSSS_SSSS" },
            { row: "M", map: "SSSS_......SSSSSSSSSSSSS_SSSS" },
            { row: "N", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "O", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "P", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "Q", map: "SSSS_SSSSSSSSSSSSSSSSSSS_SSSS" }
        ],
        zones: {
            immersion: { text: "FILE A – E • PLATEA ANTERIORE", match: (r) => r <= 4 },
            aesthete:  { text: "FILE F – K • BLOCCO CENTRALE",   match: (r, b) => r >= 5 && r <= 9 && b === 1 },
            popcorn:   { text: "FILE F – Q • ALA DESTRA",         match: (r, b) => r >= 5 && b === 2 },
            detective: { text: "FILE L – N • BLOCCO CENTRALE",   match: (r, b) => r >= 10 && r <= 12 && b === 1 },
            nostalgic: { text: "FILE F – Q • ALA SINISTRA",       match: (r, b) => r >= 5 && b === 0 },
            critic:    { text: "FILE O – Q • ULTIME FILE CENTRALI", match: (r, b) => r >= 13 && b === 1 }
        }
    },

    "7": {
        name: "Sala 7",
        layout: [
            { row: "A", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "E", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "F", map: "SSSS_SSSSSSSSSSSS..SSS_...." },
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

    "8": {
        name: "Sala 8",
        layout: [
            { row: "A", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS_SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "E", map: "SSSS_SSSSSSSSSSSS..SSS_...." },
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

    "9": {
        name: "Sala 9",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSSS" },
            { row: "D", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "E", map: "SSSSSSSSS...SSS" },
            { row: "F", map: "SSSSSSSSSSSSSSS" },
            { row: "G", map: "SSSSSSSSSSSSSSS" },
            { row: "H", map: "SSSSSSSSSSSSSSS" },
            { row: "J", map: "SSSSSSSSSSSSSSS" },
            { row: "K", map: "SSSSSSSSSSSSSSS" },
            { row: "L", map: "SSSSSSSSSSSSSSS" }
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

    "10": {
        name: "Sala 10",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "C", map: "SS...SSSSSSSSSS" },
            { row: "D", map: "SSSSSSSSSSSSSSS" },
            { row: "E", map: "SSSSSSSSSSSSSSS" },
            { row: "F", map: "SSSSSSSSSSSSSSS" },
            { row: "G", map: "SSSSSSSSSSSSSSS" },
            { row: "H", map: "SSSSSSSSSSSSSSS" },
            { row: "J", map: "SSSSSSSSSSSSSSS" }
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

    "11": {
        name: "Sala 11",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "D", map: "SS...SSSSSSSSSS" },
            { row: "E", map: "SSSSSSSSSSSSSSS" },
            { row: "F", map: "SSSSSSSSSSSSSSS" },
            { row: "G", map: "SSSSSSSSSSSSSSS" },
            { row: "H", map: "SSSSSSSSSSSSSSS" },
            { row: "J", map: "SSSSSSSSSSSSSSS" },
            { row: "K", map: "SSSSSSSSSSSSSSS" }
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