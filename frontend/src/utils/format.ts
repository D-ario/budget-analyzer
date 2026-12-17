const formateurEuro = new Intl.NumberFormat("fr-FR", {style: "currency", currency: "EUR", maximumFractionDigits: 0});
const formateurEcart = new Intl.NumberFormat("fr-FR", {style: "currency", currency: "EUR", maximumFractionDigits: 0, signDisplay: "exceptZero"});
const formateurDate = new Intl.DateTimeFormat("fr-FR", {month: "long", year: "numeric"});
const formateurMois = new Intl.DateTimeFormat("fr-FR", {month: "long"});

export function formatEuro(montant: number): string {
    return formateurEuro.format(montant);
}

// Avec le signe : « +90 € », « −30 € » (écart de la règle 50 / 20 / 30).
export function formatEcart(montant: number): string {
    return formateurEcart.format(montant);
}

export function formatDate(date: string): string {
    return formateurDate.format(new Date(date));
}

export function formatMois(date: string): string {
    return formateurMois.format(new Date(date));
}
