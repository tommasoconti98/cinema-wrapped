// =========================================================================
// LEGENDA:
//   S = Poltrona disponibile
//   . = Posto non disponibile / disabili / salto numerazione (VIENE CONTATO)
//   _ = Corridoio o spazio esterno (NON viene contato nella numerazione)
//
// Numerazione posti: parte da 1 all'estrema DESTRA verso SINISTRA.
// =========================================================================

// SALA 1 (6 blocchi rettangolari compatti da ~21-26 posti ciascuno, zero gruppi isolati)
// File A-C: posti 1..16 (1..8 Dx | 9..16 Sx)
// File D-K: posti 1..14 (1..7 Dx | 8..14 Sx)
const SALA_1_DATA = {
    name: "Sala 1",
    layout: [
        { row: "A", map: "SSSSSSSSSSSSSSSS" },
        { row: "B", map: "SSSSSSSSSSSSSSSS" },
        { row: "C", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
        { row: "D", map: "_SSSSSSSS....SS_" },
        { row: "E", map: "_SSSSSSSSSSSSSS_" },
        { row: "F", map: "_SSSSSSSSSSSSSS_" },
        { row: "G", map: "_SSSSSSSSSSSSSS_" },
        { row: "H", map: "_SSSSSSSSSSSSSS_" },
        { row: "J", map: "_SSSSSSSSSSSSSS_" },
        { row: "K", map: "_SSSSSSSSSSSSSS_" }
    ],
    zones: {
        immersion: { text: "FILE A – C • LATO DESTRO (1 – 8)",     match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto <= 8 },
        popcorn:   { text: "FILE A – C • LATO SINISTRO (9 – 16)",  match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto >= 9 },
        aesthete:  { text: "FILE D – G • LATO DESTRO (1 – 7)",     match: (fila, posto) => ["D", "E", "F", "G"].includes(fila) && posto <= 7 },
        detective: { text: "FILE D – G • LATO SINISTRO (8 – 14)",  match: (fila, posto) => ["D", "E", "F", "G"].includes(fila) && posto >= 8 },
        nostalgic: { text: "FILE H – K • LATO DESTRO (1 – 7)",     match: (fila, posto) => ["H", "J", "K"].includes(fila) && posto <= 7 },
        critic:    { text: "FILE H – K • LATO SINISTRO (8 – 14)",  match: (fila, posto) => ["H", "J", "K"].includes(fila) && posto >= 8 }
    }
};

const HALLS = {
    "1": SALA_1_DATA,

    // SALA 2 (6 blocchi rettangolari compatti da ~18-24 posti ciascuno)
    // File A-B: posti 1..16 (1..8 Dx | 9..16 Sx)
    // File C-J: posti 1..14 (1..7 Dx | 8..14 Sx)
    "2": {
        name: "Sala 2",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "C", map: "_SSSSSSSS....SS_" },
            { row: "D", map: "_SSSSSSSSSSSSSS_" },
            { row: "E", map: "_SSSSSSSSSSSSSS_" },
            { row: "F", map: "_SSSSSSSSSSSSSS_" },
            { row: "G", map: "_SSSSSSSSSSSSSS_" },
            { row: "H", map: "_SSSSSSSSSSSSSS_" },
            { row: "J", map: "_SSSSSSSSSSSSSS_" }
        ],
        zones: {
            immersion: { text: "FILE A – C • LATO DESTRO",            match: (fila, posto) => (["A", "B"].includes(fila) && posto <= 8) || (fila === "C" && posto <= 7) },
            popcorn:   { text: "FILE A – C • LATO SINISTRO",          match: (fila, posto) => (["A", "B"].includes(fila) && posto >= 9) || (fila === "C" && posto >= 8) },
            aesthete:  { text: "FILE D – F • LATO DESTRO (1 – 7)",    match: (fila, posto) => ["D", "E", "F"].includes(fila) && posto <= 7 },
            detective: { text: "FILE D – F • LATO SINISTRO (8 – 14)", match: (fila, posto) => ["D", "E", "F"].includes(fila) && posto >= 8 },
            nostalgic: { text: "FILE G – J • LATO DESTRO (1 – 7)",    match: (fila, posto) => ["G", "H", "J"].includes(fila) && posto <= 7 },
            critic:    { text: "FILE G – J • LATO SINISTRO (8 – 14)", match: (fila, posto) => ["G", "H", "J"].includes(fila) && posto >= 8 }
        }
    },

    // Placeholder temporaneo in attesa di Sala 3 e Sala 4
    "3": { ...SALA_1_DATA, name: "Sala 3" },
    "4": { ...SALA_1_DATA, name: "Sala 4" },

    // SALA 5
    "5": {
        name: "Sala 5",
        layout: [
            { row: "A", map: "SSSS___SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "SSSS___SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "SSSS___SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "SSSS___SSSSSSSSSSSSSSSS_SSSS" },
            { row: "E", map: "SSSS___SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "F", map: "_____SS....SSSSSSSSSSSS_SSSS" },
            { row: "G", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "H", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "J", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "K", map: "_____......SSSSSSSSSSSS_SSSS" },
            { row: "L", map: "_____......SSSSSSSSSSSS_SSSS" },
            { row: "M", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "N", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "O", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" },
            { row: "P", map: "_____SSSSSSSSSSSSSSSSSS_SSSS" }
        ],
        zones: {
            immersion: { text: "FILE A – D • BLOCCO CENTRALE",          match: (fila, posto) => ["A", "B", "C", "D"].includes(fila) && posto >= 5 && posto <= 20 },
            aesthete:  { text: "FILE E – H • BLOCCO CENTRALE",          match: (fila, posto) => (fila === "E" && posto >= 5 && posto <= 20) || (["F", "G", "H"].includes(fila) && posto >= 5 && posto <= 22) },
            popcorn:   { text: "FILE A – E • ALI LATERALI",             match: (fila, posto) => ["A", "B", "C", "D", "E"].includes(fila) && (posto <= 4 || posto >= 21) },
            detective: { text: "FILE J – M • BLOCCO CENTRALE",          match: (fila, posto) => ["J", "K", "L", "M"].includes(fila) && posto >= 5 && posto <= 22 },
            nostalgic: { text: "FILE F – P • INTERA ALA DESTRA (1 – 4)",  match: (fila, posto) => fila >= "F" && posto >= 1 && posto <= 4 },
            critic:    { text: "FILE N – P • ULTIME FILE CENTRALI",     match: (fila, posto) => ["N", "O", "P"].includes(fila) && posto >= 5 && posto <= 22 }
        }
    },

    // SALA 6 XL (con la tua mappa originale esatta!)
    // File A: 2..15 (Dx) | 18..31 (Sx) -- File B-E: 1..15 (Dx) | 18..32 (Sx)
    // File F-Q: 1..4 (Ala Dx) | 8..25 (Centro) | 28..31 (Ala Sx)
    "6": {
        name: "Sala 6 XL",
        layout: [
            { row: "A", map: ".SSSSSSSSSSSSSS..SSSSSSSSSSSSSS." },
            { row: "B", map: "SSSSSSSSSSSSSSS..SSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSS..SSSSSSSSSSSSSSS" },
            { row: "D", map: "SSSSSSSSSSSSSSS..SSSSSSSSSSSSSSS" },
            { row: "E", map: "SSSSSSSSSSSSSSS..SSSSSSSSSSSSSSS", gapAfter: true },
            { row: "F", map: "SSSS._.SS....SSSSSS....SS...SSSS" },
            { row: "G", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "H", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "J", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "K", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "L", map: "SSSS._.......SSSSSSSSSSSS...SSSS" },
            { row: "M", map: "SSSS._.......SSSSSSSSSSSS...SSSS" },
            { row: "N", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "O", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "P", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" },
            { row: "Q", map: "SSSS._.SSSSSSSSSSSSSSSSSS...SSSS" }
        ],
        zones: {
            immersion: { text: "FILE A – E • PLATEA ANTERIORE DESTRA",   match: (fila, posto) => ["A", "B", "C", "D", "E"].includes(fila) && posto <= 16 },
            aesthete:  { text: "FILE A – E • PLATEA ANTERIORE SINISTRA", match: (fila, posto) => ["A", "B", "C", "D", "E"].includes(fila) && posto >= 17 },
            popcorn:   { text: "FILE F – Q • ALA DESTRA (1 – 4)",        match: (fila, posto) => fila >= "F" && posto >= 1 && posto <= 4 },
            detective: { text: "FILE F – K • BLOCCO CENTRALE (8 – 25)",  match: (fila, posto) => ["F", "G", "H", "J", "K"].includes(fila) && posto >= 8 && posto <= 25 },
            nostalgic: { text: "FILE F – Q • ALA SINISTRA (28 – 31)",    match: (fila, posto) => fila >= "F" && posto >= 28 && posto <= 31 },
            critic:    { text: "FILE L – Q • BLOCCO CENTRALE (8 – 25)",  match: (fila, posto) => ["L", "M", "N", "O", "P", "Q"].includes(fila) && posto >= 8 && posto <= 25 }
        }
    },

    // SALA 7
    "7": {
        name: "Sala 7",
        layout: [
            { row: "A", map: "__SSSS__SSSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "__SSSS__SSSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "__SSSS__SSSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "__SSSS__SSSSSSSSSSSSSSSS_SSSS" },
            { row: "E", map: "__SSSS__SSSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "F", map: "SSSS__SSSSSSSSSSSS....SS_____" },
            { row: "G", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" },
            { row: "H", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" },
            { row: "J", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" },
            { row: "K", map: "SSSS__......SSSSSSSSSSSS_____" },
            { row: "L", map: "SSSS__......SSSSSSSSSSSS_____" },
            { row: "M", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" },
            { row: "N", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" },
            { row: "O", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" },
            { row: "P", map: "SSSS__SSSSSSSSSSSSSSSSSS_____" }
        ],
        zones: {
            immersion: { text: "FILE A – D • BLOCCO CENTRALE",          match: (fila, posto) => ["A", "B", "C", "D"].includes(fila) && posto >= 5 && posto <= 20 },
            aesthete:  { text: "FILE E – H • BLOCCO CENTRALE",          match: (fila, posto) => (fila === "E" && posto >= 5 && posto <= 20) || (["F", "G", "H"].includes(fila) && posto >= 1 && posto <= 18) },
            popcorn:   { text: "FILE A – E • ALI LATERALI",             match: (fila, posto) => ["A", "B", "C", "D", "E"].includes(fila) && (posto <= 4 || posto >= 21) },
            detective: { text: "FILE J – M • BLOCCO CENTRALE",          match: (fila, posto) => ["J", "K", "L", "M"].includes(fila) && posto >= 1 && posto <= 18 },
            nostalgic: { text: "FILE F – P • INTERA ALA SINISTRA",      match: (fila, posto) => fila >= "F" && posto >= 19 && posto <= 22 },
            critic:    { text: "FILE N – P • ULTIME FILE CENTRALI",     match: (fila, posto) => ["N", "O", "P"].includes(fila) && posto >= 1 && posto <= 18 }
        }
    },

    // SALA 8
    "8": {
        name: "Sala 8",
        layout: [
            { row: "A", map: "__SSSS__SSSSSSSSSSSSSSS_SSSS" },
            { row: "B", map: "__SSSS__SSSSSSSSSSSSSSS_SSSS" },
            { row: "C", map: "__SSSS__SSSSSSSSSSSSSSS_SSSS" },
            { row: "D", map: "__SSSS__SSSSSSSSSSSSSSS_SSSS", gapAfter: true },
            { row: "E", map: "SSSS__SSSSSSSSSSS....SS_____" },
            { row: "F", map: "SSSS__SSSSSSSSSSSSSSSSS_____" },
            { row: "G", map: "SSSS__SSSSSSSSSSSSSSSSS_____" },
            { row: "H", map: "SSSS__.....SSSSSSSSSSSS_____" },
            { row: "J", map: "SSSS__.....SSSSSSSSSSSS_____" },
            { row: "K", map: "SSSS__SSSSSSSSSSSSSSSSS_____" },
            { row: "L", map: "SSSS__SSSSSSSSSSSSSSSSS_____" },
            { row: "M", map: "SSSS__SSSSSSSSSSSSSSSSS_____" }
        ],
        zones: {
            immersion: { text: "FILE A – C • BLOCCO CENTRALE",          match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto >= 5 && posto <= 19 },
            aesthete:  { text: "FILE D – F • BLOCCO CENTRALE",          match: (fila, posto) => (fila === "D" && posto >= 5 && posto <= 19) || (["E", "F"].includes(fila) && posto >= 1 && posto <= 17) },
            popcorn:   { text: "FILE A – D • ALI LATERALI",             match: (fila, posto) => ["A", "B", "C", "D"].includes(fila) && (posto <= 4 || posto >= 20) },
            detective: { text: "FILE G – K • BLOCCO CENTRALE",          match: (fila, posto) => ["G", "H", "J", "K"].includes(fila) && posto >= 1 && posto <= 17 },
            nostalgic: { text: "FILE E – M • INTERA ALA SINISTRA",      match: (fila, posto) => fila >= "E" && posto >= 18 && posto <= 21 },
            critic:    { text: "FILE L – M • ULTIME FILE CENTRALI",     match: (fila, posto) => ["L", "M"].includes(fila) && posto >= 1 && posto <= 17 }
        }
    },

    // SALA 9 (6 blocchi rettangolari compatti)
    "9": {
        name: "Sala 9",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSSS" },
            { row: "D", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "E", map: "SSSSSSSS....SS__" },
            { row: "F", map: "SSSSSSSSSSSSSS__" },
            { row: "G", map: "SSSSSSSSSSSSSS__" },
            { row: "H", map: "SSSSSSSSSSSSSS__" },
            { row: "J", map: "SSSSSSSSSSSSSS__" },
            { row: "K", map: "SSSSSSSSSSSSSS__" },
            { row: "L", map: "SSSSSSSSSSSSSS__" }
        ],
        zones: {
            immersion: { text: "FILE A – C • LATO DESTRO (1 – 8)",     match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto <= 8 },
            popcorn:   { text: "FILE A – C • LATO SINISTRO (9 – 16)",  match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto >= 9 },
            aesthete:  { text: "FILE D – G • LATO DESTRO",            match: (fila, posto) => (fila === "D" && posto <= 8) || (["E", "F", "G"].includes(fila) && posto <= 7) },
            detective: { text: "FILE D – G • LATO SINISTRO",          match: (fila, posto) => (fila === "D" && posto >= 9) || (["E", "F", "G"].includes(fila) && posto >= 8) },
            nostalgic: { text: "FILE H – L • LATO DESTRO (1 – 7)",     match: (fila, posto) => ["H", "J", "K", "L"].includes(fila) && posto <= 7 },
            critic:    { text: "FILE H – L • LATO SINISTRO (8 – 14)",  match: (fila, posto) => ["H", "J", "K", "L"].includes(fila) && posto >= 8 }
        }
    },

    // SALA 10 (6 blocchi rettangolari compatti)
    "10": {
        name: "Sala 10",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "C", map: "__SS....SSSSSSSS" },
            { row: "D", map: "__SSSSSSSSSSSSSS" },
            { row: "E", map: "__SSSSSSSSSSSSSS" },
            { row: "F", map: "__SSSSSSSSSSSSSS" },
            { row: "G", map: "__SSSSSSSSSSSSSS" },
            { row: "H", map: "__SSSSSSSSSSSSSS" },
            { row: "J", map: "__SSSSSSSSSSSSSS" }
        ],
        zones: {
            immersion: { text: "FILE A – C • LATO DESTRO",            match: (fila, posto) => (["A", "B"].includes(fila) && posto <= 8) || (fila === "C" && posto <= 7) },
            popcorn:   { text: "FILE A – C • LATO SINISTRO",          match: (fila, posto) => (["A", "B"].includes(fila) && posto >= 9) || (fila === "C" && posto >= 8) },
            aesthete:  { text: "FILE D – F • LATO DESTRO (1 – 7)",    match: (fila, posto) => ["D", "E", "F"].includes(fila) && posto <= 7 },
            detective: { text: "FILE D – F • LATO SINISTRO (8 – 14)", match: (fila, posto) => ["D", "E", "F"].includes(fila) && posto >= 8 },
            nostalgic: { text: "FILE G – J • LATO DESTRO (1 – 7)",    match: (fila, posto) => ["G", "H", "J"].includes(fila) && posto <= 7 },
            critic:    { text: "FILE G – J • LATO SINISTRO (8 – 14)", match: (fila, posto) => ["G", "H", "J"].includes(fila) && posto >= 8 }
        }
    },

    // SALA 11 (6 blocchi rettangolari compatti)
    "11": {
        name: "Sala 11",
        layout: [
            { row: "A", map: "SSSSSSSSSSSSSSSS" },
            { row: "B", map: "SSSSSSSSSSSSSSSS" },
            { row: "C", map: "SSSSSSSSSSSSSSSS", gapAfter: true },
            { row: "D", map: "__SS....SSSSSSSS" },
            { row: "E", map: "__SSSSSSSSSSSSSS" },
            { row: "F", map: "__SSSSSSSSSSSSSS" },
            { row: "G", map: "__SSSSSSSSSSSSSS" },
            { row: "H", map: "__SSSSSSSSSSSSSS" },
            { row: "J", map: "__SSSSSSSSSSSSSS" },
            { row: "K", map: "__SSSSSSSSSSSSSS" }
        ],
        zones: {
            immersion: { text: "FILE A – C • LATO DESTRO (1 – 8)",     match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto <= 8 },
            popcorn:   { text: "FILE A – C • LATO SINISTRO (9 – 16)",  match: (fila, posto) => ["A", "B", "C"].includes(fila) && posto >= 9 },
            aesthete:  { text: "FILE D – G • LATO DESTRO (1 – 7)",     match: (fila, posto) => ["D", "E", "F", "G"].includes(fila) && posto <= 7 },
            detective: { text: "FILE D – G • LATO SINISTRO (8 – 14)",  match: (fila, posto) => ["D", "E", "F", "G"].includes(fila) && posto >= 8 },
            nostalgic: { text: "FILE H – K • LATO DESTRO (1 – 7)",     match: (fila, posto) => ["H", "J", "K"].includes(fila) && posto <= 7 },
            critic:    { text: "FILE H – K • LATO SINISTRO (8 – 14)",  match: (fila, posto) => ["H", "J", "K"].includes(fila) && posto >= 8 }
        }
    }
};