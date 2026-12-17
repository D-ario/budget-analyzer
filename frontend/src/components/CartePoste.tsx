import {Carte} from "./Carte.tsx";
import styles from "../style/composants/CartePoste.module.css";
import {libelles, type Groupe, type Poste} from "../type/tableauDeBord.ts";
import {formatEcart, formatEuro} from "../utils/format.ts";

type CartePosteProps = {
    poste: Poste,
}

const classeGroupe: Record<Groupe, string> = {
    BESOIN: styles.besoin,
    ENVIE: styles.envie,
    EPARGNE: styles.epargne,
}

// RG15 : besoins et envies sont des plafonds, l'épargne est un minimum.
function libelleStatut(poste: Poste): string {
    if (poste.sens === "PLAFOND") {
        return poste.respecte ? "dans les clous" : "au-dessus";
    }
    return poste.respecte ? "objectif atteint" : "sous la cible";
}

export function CartePoste({poste}: CartePosteProps) {
    // 100 % de la jauge = 125 % du plus grand des deux, pour que le trait et le remplissage tiennent toujours.
    const echelle = Math.max(poste.moyenne, poste.cible) * 1.25;
    const largeur = (poste.moyenne / echelle) * 100;
    const positionCible = (poste.cible / echelle) * 100;

    return (
        <Carte titre={`${libelles[poste.groupe]} · ${Math.round(poste.partCible * 100)} %`}>
            <p className={styles.chiffre}>
                {formatEuro(poste.moyenne)} <span className={styles.unite}>/ mois</span>
            </p>
            <p className={styles.detail}>
                {Math.round(poste.partReelle * 100)} % · cible {formatEuro(poste.cible)}
            </p>
            <div className={styles.jauge}>
                <div className={`${styles.remplissage} ${classeGroupe[poste.groupe]}`} style={{width: `${largeur}%`}}/>
                <div className={styles.cible} style={{left: `${positionCible}%`}}/>
            </div>
            <p className={`${styles.statut} ${poste.respecte ? styles.ok : styles.ko}`}>
                {formatEcart(poste.ecart)} {libelleStatut(poste)}
            </p>
        </Carte>
    )
}
