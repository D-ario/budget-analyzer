import {NavLink} from "react-router";
import styles from '../style/composants/BarreNavigation.module.css'

const liens = [
    {to: "/", libelle: "Tableau de board", exact: true},
    {to: "/operations", libelle: "Opérations"},
    {to: "/import", libelle: "Import"},
    {to: "/regles", libelle: "Règles"},
    {to: "/parametres", libelle: "Paramètres"},
]

export function BarreNav() {
    return (
        <header className={styles.barre}>
            <div className={styles.interieur}>
                <NavLink to="/" className={styles.marque}>budget-analyzer</NavLink>

                <nav>
                    <ul className={styles.liens}>
                        {liens.map(({to, libelle, exact}) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    end={exact}
                                    className={({isActive}) =>
                                        isActive ? `${styles.lien} ${styles.actif}` : styles.lien
                                    }
                                >
                                    {libelle}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}