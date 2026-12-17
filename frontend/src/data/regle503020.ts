import type {Regle503020} from "../type/tableauDeBord.ts";

// Données fictives : même forme que GET /api/tableau-de-bord/regle-50-20-30 (07-contrat-api.md).
export const regle503020: Regle503020 = {
    salaireNet: 1800.00,
    nbMois: 6,
    premierMois: "2026-05",
    dernierMois: "2026-10",
    postes: [
        {groupe: "BESOIN", moyenne: 870.00, cible: 900.00, partReelle: 0.4833, partCible: 0.5, ecart: -30.00, sens: "PLAFOND", respecte: true},
        {groupe: "ENVIE", moyenne: 450.00, cible: 360.00, partReelle: 0.25, partCible: 0.2, ecart: 90.00, sens: "PLAFOND", respecte: false},
        {groupe: "EPARGNE", moyenne: 412.00, cible: 540.00, partReelle: 0.2289, partCible: 0.3, ecart: -128.00, sens: "MINIMUM", respecte: false},
    ],
};
