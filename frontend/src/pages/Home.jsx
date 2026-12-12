import '../styles/Home.css'
import { useEffect, useState } from "react";
import Header from '../components/Header.jsx'
import bingo_kart_logo from '../../assets/BINGO_KART_logo-removebg-preview.png'
import { LayoutGrid, Gamepad2, Target, Users, Radio, Download } from "lucide-react";

function Home(){
    
    useBackground()
    
    return (
        <>
        <Header />

        <div className="home_page">

            <section className="hero">
                <h1>Bienvenue sur <span>BINGO KART</span></h1>
                
            </section>

            <section className="overview">
                <ul className="overview_list">
                    <li>
                        <Target className="overview_icon" />
                        <p>Plus de <b className="big">100</b> objectifs, sur <b>8</b> catégories et par difficulté</p>
                    </li>
                    <li>
                        <LayoutGrid className="overview_icon" />
                        <p>Grilles de <b>3x3</b>, <b>4x4</b> ou <b>5x5</b>, créées ou générées, toujours modifiables</p>
                    </li>
                    <li>
                        <Gamepad2 className="overview_icon" />
                        <p><b>Mario Kart Retro Rewind</b>, <b>Mario Kart 8 Deluxe</b> et <b>Mario Kart World</b></p>
                    </li>
                    <li>
                        <Users className="overview_icon" />
                        <p>Solo ou en coop : <b>partage</b> ta grille avec un ou plusieurs joueurs</p>
                    </li>
                    <li>
                        <Radio className="overview_icon" />
                        <p>Overlay <b>Twitch</b> modifiable en <b>temps réel</b></p>
                    </li>
                    <li>
                        <Download className="overview_icon" />
                        <p>Templates par difficulté ou thème, export en <b>PNG</b> / <b>Excel</b></p>
                    </li>
                </ul>

                {/* colonne de droite, à utiliser plus tard : logo, aperçu de grille, capture... */}
                {/* <div className="overview_visual"></div> */}
            </section>

            <section className="dashboard">
                <h2>Dashboard</h2>
                <div className="dashboard_grid">
                    {/* liste des grilles actives : appel BD plus tard */}
                    <div className="select_grid"></div>

                    <div className="create_grid">
                        <div className="create_preview">
                            <span className="create_plus" aria-hidden="true">+</span>
                        </div>
                        <div className="create_btn_container">
                            <button className="create_btn">Créer une grille</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className='how_to_play'>
                <h2>Comment jouer</h2>
                <div className='steps'>
                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>1</div>
                            <h3>Authentification</h3>
                        </div>
                        <p>Créez un compte ou connectez-vous afin de créer, voir, partager et jouer vos grilles</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>2</div>
                            <h3>Création de grille</h3>
                        </div>
                        <p>Cliquez sur "Créer une grille" de l'entête afin d'arriver sur la page de création d'une grille</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>3</div>
                            <h3>Paramètres de création</h3>
                        </div>
                        <p>Modifiez les paramètres : taille de la grille, le jeu, la difficulté ou la catégorie d'un objectif</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>4</div>
                            <h3>Choisir les objectifs</h3>
                        </div>
                        <p>Drag and Drop : Cliquez sur un objectif afin de le placer sur la grille, vous pouvez également modifier la position d'un objectif en cliquant sur celui-ci et en le glissant sur la case voulue</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>5</div>
                            <h3>Créer la grille</h3>
                        </div>
                        <p>Une fois la grille remplie : cliquez sur le bouton "Créer" afin de créer la grille, si vous êtes en manque d'inspiration, vous pouvez générer aléatoirement une grille en cliquant sur le bouton "Générer aléatoirement"</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>6</div>
                            <h3>Partager une grille</h3>
                        </div>
                        <p>En cliquant sur "Partager une grille" de l'entête, vous pouvez partager une grille avec quelqu'un en renseignant son pseudo</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>7</div>
                            <h3>Voir ses grilles</h3>
                        </div>
                        <p>Vous pouvez accéder à n'importe quelle grille en cliquant sur "Voir mes grilles" de l'entête</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>8</div>
                            <h3>Valider un objectif</h3>
                        </div>
                        <p>En cliquant sur un objectif, celui-ci sera en état "Complété"</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>9</div>
                            <h3>Exporter une grille</h3>
                        </div>
                        <p>Sur votre grille actuelle, vous pouvez exporter celle-ci en PNG / Excel</p>
                    </div>

                    <div className='step'>
                        <div className='step_title'>
                            <div className='step_num'>10</div>
                            <h3>Overlay Twitch</h3>
                        </div>
                        <p>Vous avez la possibilité de relier la grille sur OBS afin de voir la grille sur twitch en direct</p>
                    </div>
                    

                    
                </div>
            </section>

        </div>

        </>
    )
}


function useBackground(){

   useEffect(() => {
        document.title = "Bingo Kart - Home";

    
  }, []);  


}

export default Home;