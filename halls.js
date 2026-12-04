// =========================================================================
// CONFIGURAZIONE DELLE 11 SALE DEL CINEMA
// Attualmente tutte e 11 usano la piantina della Sala 1 a scopo di test.
// =========================================================================

const BASE_HALL_TEMPLATE = {
    layout: [
        { row: "A", map: "..SSSS_SSSSSSSSSSSSSSS.._SSS" },
        { row: "B", map: "..SSSS_SSSSSSSSSSSSSSS.._SSS" },
        { row: "C", map: "..SSSS_SSSSSSSSSSSSSSS.._SSS" },
        { row: "D", map: "..SSSS_SSSSSSSSSSSSSSS.._SSS" },
        { row: "E", map: "..SSSS_SSSSSSSSSSSSSSS.._SSS", gapAfter: true },
        { row: "F", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." },
        { row: "G", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." },
        { row: "H", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." },
        { row: "I", map: "SSSS.._......SSSSSSSSSSS_..." },
        { row: "J", map: "SSSS.._......SSSSSSSSSSS_..." },
        { row: "K", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." },
        { row: "L", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." },
        { row: "M", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." },
        { row: "N", map: "SSSS.._SSSSSSSSSSSSSSSSS_..." }
    ],
    zones: {
        immersion: { text: "FILE A – C • BLOCCO CENTRALE", match: (r, b) => r <= 2 && b === 1 },
        aesthete:  { text: "FILE D – G • BLOCCO CENTRALE", match: (r, b) => r >= 3 && r <= 6 && b === 1 },
        popcorn:   { text: "FILE A – E • ALI LATERALI (SX E DX)", match: (r, b) => r <= 4 && (b === 0 || b === 2) },
        detective: { text: "FILE H – K • BLOCCO CENTRALE", match: (r, b) => r >= 7 && r <= 10 && b === 1 },
        nostalgic: { text: "FILE F – N • ALA SINISTRA", match: (r, b) => r >= 5 && b === 0 },
        critic:    { text: "FILE L – N • BLOCCO CENTRALE", match: (r, b) => r >= 11 && b === 1 }
    }
};

const HALLS = {};

for (let i = 1; i <= 11; i++) {
    HALLS[String(i)] = {
        name: `Sala ${i}`,
        layout: BASE_HALL_TEMPLATE.layout,
        zones: BASE_HALL_TEMPLATE.zones
    };
}