import styles from '../style/pages/Page.module.css';

export function Parametres() {
    return (
        <>
            <div className={styles.entete}>
                <h1>Paramètres</h1>
                <p className={styles.chapo}>le budget de référence et les catégories.</p>
            </div>
        </>
    )
}