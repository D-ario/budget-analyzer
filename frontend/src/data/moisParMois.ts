import type {MoisBudget} from "../type/tableauDeBord.ts";

// Données fictives : même forme que GET /api/tableau-de-bord/mois?nb=12 (07-contrat-api.md).
// Du plus ancien au plus récent ; le dernier mois est incomplet (RG12).
export const moisParMois: MoisBudget[] = [
    {mois: "2025-12", complet: true, revenus: 1800.00, besoins: 890.40, envies: 520.10, epargneNette: 300.00, echanges: -35.00},
    {mois: "2026-01", complet: true, revenus: 1800.00, besoins: 905.25, envies: 380.60, epargneNette: 450.00, echanges: 0.00},
    {mois: "2026-02", complet: true, revenus: 1800.00, besoins: 880.00, envies: 295.30, epargneNette: 540.00, echanges: 20.00},
    {mois: "2026-03", complet: true, revenus: 1850.00, besoins: 912.80, envies: 410.45, epargneNette: 500.00, echanges: -15.00},
    {mois: "2026-04", complet: true, revenus: 1800.00, besoins: 868.90, envies: 465.00, epargneNette: 350.00, echanges: 42.50},
    {mois: "2026-05", complet: true, revenus: 1800.00, besoins: 874.15, envies: 340.80, epargneNette: 540.00, echanges: 0.00},
    {mois: "2026-06", complet: true, revenus: 1800.00, besoins: 861.70, envies: 612.35, epargneNette: 200.00, echanges: -60.00},
    {mois: "2026-07", complet: true, revenus: 1800.00, besoins: 877.60, envies: 538.90, epargneNette: 250.00, echanges: 10.00},
    {mois: "2026-08", complet: true, revenus: 1800.00, besoins: 893.30, envies: 455.20, epargneNette: 400.00, echanges: 0.00},
    {mois: "2026-09", complet: true, revenus: 1860.00, besoins: 901.45, envies: 372.75, epargneNette: 480.00, echanges: -25.00},
    {mois: "2026-10", complet: true, revenus: 1860.00, besoins: 905.30, envies: 402.10, epargneNette: 450.00, echanges: -20.00},
    {mois: "2026-11", complet: false, revenus: 0.00, besoins: 1181.64, envies: 22.40, epargneNette: 200.00, echanges: 15.00},
];
