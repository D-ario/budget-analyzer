import styles from '../style/pages/Page.module.css';

export function Import() {
    return (
        <>
            <div className={styles.entete}>
                <h1>Importer un relevé</h1>
                <p className={styles.chapo}>Un fichier CSV exporté depuis une Banque, 2 Mo au plus.</p>
            </div>
        </>
    )
}