import styles from '../style/pages/Page.module.css';

export function Operations() {
    return (
        <>
            <div className={styles.entete}>
                <h1>Opérations</h1>
                <p className={styles.chapo}>Liste de tes opérations.</p>
            </div>
        </>
    )
}