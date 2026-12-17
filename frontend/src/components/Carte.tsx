import type {ReactNode} from "react";
import styles from "../style/composants/Carte.module.css";

type CarteProps = {
    titre?: string,
    note?: string,
    children: ReactNode,
}

export function Carte({titre, note, children}: CarteProps) {
    return (
        <section className={styles.carte}>
            {titre && <h2 className={styles.titre}>{titre}</h2>}
            {note && <p className={styles.note}>{note}</p>}
            {children}
        </section>
    )
}