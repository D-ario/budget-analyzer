import {
    Bar,
    BarChart,
    type BarShapeProps,
    CartesianGrid,
    Legend,
    Tooltip,
    type TooltipContentProps,
    XAxis,
    YAxis
} from 'recharts';
import {moisParMois} from "../data/moisParMois.ts";
import styles from '../style/composants/MoisParMois.module.css';
import {formatDate, formatEuro, formatMois} from "../utils/format.ts";
import type {MoisBudget} from "../type/tableauDeBord.ts";


function MoisFini(props: BarShapeProps){
    const {x, y, width, height, fill, payload} = props;
    const opacite = payload.complet ? 1 : 0.4;

    return <rect x={x} y={y} width={width} height={height} fill={fill} fillOpacity={opacite} />;
}

function DetailMois({active, payload}: TooltipContentProps) {
    if(!active || payload.length === 0) return null;

    const mois: MoisBudget  = payload[0].payload;

    return (
        <div className={styles.detail}>
            <p className={styles.titre}>{formatDate(mois.mois)}</p>
            <p className={styles.ligne}><span>Revenus</span><span>{formatEuro(mois.revenus)}</span></p>
            <p className={styles.ligne}><span>Besoins</span><span>{formatEuro(mois.besoins)}</span></p>
            <p className={styles.ligne}><span>Envies</span><span>{formatEuro(mois.envies)}</span></p>
            <p className={styles.ligne}><span>Épargne nette</span><span>{formatEuro(mois.epargneNette)}</span></p>
            <p className={styles.ligne}><span>Échanges</span><span>{formatEuro(mois.echanges)}</span></p>
            <p className={styles.mention}>{mois.complet ? "Mois complet" : "Mois incomplet"}</p>
        </div>
    )
}

export function MoisParMois() {
    return (
        <BarChart
            className={styles.graphique}
            responsive
            data={moisParMois}
        >
            <CartesianGrid/>
            <XAxis dataKey="mois" tickFormatter={formatMois} />
            <YAxis tickFormatter={formatEuro}/>

            <Tooltip content={DetailMois}/>

            <Legend iconType="square" verticalAlign="top" align="left"/>

            <Bar dataKey="besoins" name="Besoins" barSize={20} fill="var(--couleur-besoins)" shape={MoisFini}/>
            <Bar dataKey="envies" name="Envies" barSize={20} fill="var(--couleur-envies)" shape={MoisFini}/>
            <Bar dataKey="epargneNette" name="Épargne nette" barSize={20} fill="var(--couleur-epargne)" shape={MoisFini}/>

        </BarChart>
    )
}