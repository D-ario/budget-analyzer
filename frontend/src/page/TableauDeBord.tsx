import styles from '../style/pages/Page.module.css';
import {CartePoste} from "../components/CartePoste.tsx";
import {regle503020} from "../data/regle503020.ts";
import {formatDate, formatEuro} from "../utils/format.ts";
import {Link} from "react-router";
import {MoisParMois} from "../components/MoisParMois.tsx";
import {Carte} from "../components/Carte.tsx";
import {moisParMois} from "../data/moisParMois.ts";

export function TableauDeBord() {

    const epargne = regle503020.postes.find((pos) => pos.groupe === "EPARGNE")

    if (!epargne || regle503020.premierMois == null || regle503020.dernierMois == null) {
        return (
            <section className={styles.vide}>
                <p>Pas encore de mois complet. Importe un relevé pour voir ton budget.</p>
                <Link to="/import" className={styles.lienBouton}>Importer un relevé</Link>
            </section>
        )
    }

    return (
        <>
            <div className={styles.entete}>
                <h1>Mon budget</h1>
                <p className={styles.chapo}>Sur les {regle503020.nbMois} derniers mois complets : épargne
                    moyenne {formatEuro(epargne.moyenne)} / mois ({Math.round(epargne.partReelle * 100)} %), pour un objectif de {Math.round(epargne.partCible * 100)} %</p>
            </div>

            <section className={styles.section}>
                <h2>Règle 50 / 20 / 30</h2>
                <p className={styles.chapo}>
                    Moyennes mensuelles de {formatDate(regle503020.premierMois)} à {formatDate(regle503020.dernierMois)}, comparées
                    au salaire net de référence ({formatEuro(regle503020.salaireNet)}). Le trait noir marque la cible.
                </p>
                <ul className={styles.grille}>
                    {regle503020.postes.map((pos) => (
                        <li key={pos.groupe}>
                            <CartePoste poste={pos}/>
                        </li>
                    ))}
                </ul>
            </section>

            <Carte titre={"Mois par mois"} note={`De ${formatDate(moisParMois[0].mois)} à ${formatDate(moisParMois[moisParMois.length - 1].mois)} · le mois en cours est plus pâle`}>
                <MoisParMois/>
            </Carte>
        </>
    )
}
