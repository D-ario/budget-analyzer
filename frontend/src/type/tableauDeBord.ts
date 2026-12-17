export type Groupe = "BESOIN" | "ENVIE" | "EPARGNE";

export const libelles: Record<Groupe, string> = {
    BESOIN: "Besoins",
    ENVIE: "Envies",
    EPARGNE: "Épargne",
}

export type Sens = "PLAFOND" | "MINIMUM";

export type Poste = {
    groupe: Groupe,
    moyenne: number,
    cible: number,
    partReelle: number,
    partCible: number,
    ecart: number,
    sens: Sens,
    respecte: boolean,
}

export type Regle503020 = {
    salaireNet: number,
    nbMois: number,
    premierMois: string | null,
    dernierMois: string | null,
    postes: Poste[],
}

export type MoisBudget = {
    mois: string,
    complet: boolean,
    revenus: number,
    besoins: number,
    envies: number,
    epargneNette: number,
    echanges: number,
}