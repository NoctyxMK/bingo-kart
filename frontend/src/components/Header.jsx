import { Link } from "react-router-dom";
import '../styles/Header.css'
import '../styles/Home.css'
import bingo_kart_logo from '../../assets/BINGO_KART_logo-removebg-preview.png'
import bingo_kart_logo2 from "../../assets/bingo-kart-logo.png"
import bingo_kart_logo_bg from "../../assets/bingo-kart-logo-bgtheme.png"

function Header(){

    return (
        <header>
            <nav>
                <ul>
                    <li><Link to="/"><img src={bingo_kart_logo_bg} alt="mk8dx logo"></img></Link></li>
                    <li><Link to="/"><span>Accueil</span></Link></li>
                    <li><Link to="/grids"><span>Créer une grille</span></Link></li>
                    <li><span>Voir mes grilles</span></li>
                    <li><span>Partager une grille</span></li>
                    <li><Link to="/login"><span>Login / Register</span></Link></li>
                </ul>
            </nav>
        </header>
    )

}


export default Header