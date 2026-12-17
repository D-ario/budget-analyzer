import styles from '../style/pages/Page.module.css';

export function Regles() {
    return (
        <>
            <div className={styles.entete}>
                <h1>Règles de classement</h1>
                <p className={styles.chapo}>xx règles, dont xx actives.</p>
            </div>
        </>
    )
}