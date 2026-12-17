import {Bar, BarChart, type BarShapeProps, CartesianGrid, Legend, Tooltip, XAxis, YAxis} from 'recharts';
import {moisParMois} from "../data/moisParMois.ts";
import styles from '../style/composants/MoisParMois.module.css';


function MoisFini(props: BarShapeProps){
    const {x, y, width, height, fill, payload} = props;
    const opacite = payload.complet ? 1 : 0.4;
    return <rect x={x} y={y} width={width} height={height} fill={fill} fillOpacity={opacite} />;
}

export function MoisParMois() {
    return (
        <BarChart
            className={styles.graphique}
            responsive
            data={moisParMois}
        >
            <CartesianGrid/>
            <XAxis dataKey="mois"/>
            <YAxis/>

            <Tooltip/>

            <Legend iconType="circle"/>

            <Bar dataKey="besoins" name="Besoins" barSize={20} fill="var(--couleur-besoins)" shape={MoisFini}/>
            <Bar dataKey="envies" name="Envies" barSize={20} fill="var(--couleur-envies)" shape={MoisFini}/>
            <Bar dataKey="epargneNette" name="Épargne nette" barSize={20} fill="var(--couleur-epargne)" shape={MoisFini}/>

        </BarChart>
    )
}