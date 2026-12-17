import {BarreNav} from "./BarreNav.tsx";
import styles from '../style/composants/Layout.module.css'
import {Outlet} from "react-router";

export function Layout() {
    return (
        <div className={styles.layout}>
            <BarreNav />
            <main className={styles.contenu}>
                <Outlet />
            </main>
        </div>
    )
}