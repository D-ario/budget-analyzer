import {Link, Route, Routes} from "react-router";
import {Layout} from "./components/Layout.tsx";
import {Operations} from "./page/Operations.tsx";
import {TableauDeBord} from "./page/TableauDeBord.tsx";
import {Import} from "./page/Import.tsx";
import {Regles} from "./page/Regles.tsx";
import {Parametres} from "./page/Parametres.tsx";

function NotFund() {
    return (
        <>
            <h1>Page introuvable</h1>
            <p>l'adresse /n'import-quoi ne correspond à aucun écran.</p>
            <Link to="/">Retour au tableau de bord</Link>
        </>
    )
}

function App() {

    return (
        <Routes>
            <Route element={<Layout/>}>
                <Route index element={<TableauDeBord/>}/>
                <Route path="operations" element={<Operations/>}/>
                <Route path="import" element={<Import/>}/>
                <Route path="regles" element={<Regles/>}/>
                <Route path="parametres" element={<Parametres/>}/>
                <Route path="*" element={<NotFund/>}/>
            </Route>
        </Routes>
    )
}

export default App
