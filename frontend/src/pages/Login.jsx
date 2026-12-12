import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import '../styles/Header.css'
import '../styles/Login.css'
import Header from '../components/Header.jsx'

function Login(){

    useBackground()

    return(
        <>

        <Header />
        
        <div className="login">
            <h1 className="login_title">Login</h1>
            <form action="/login" method="post" className="form_login">
                <div className="field">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" name="username" placeholder="Entrez votre username" className="form_input" />
                </div>
                <div className="field">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Entrez votre mot de passe" className="form_input" />
                </div>
                <a href="#" className="forgot" onClick={(e) => e.preventDefault()}>Mot de passe oublié ?</a>
                <input type="submit" value="Login" className="submit_btn" />
            </form>

            <p className="register">
                <Link to="/register">Pas de compte ? → Créer un compte</Link>
            </p>

        </div>

        </>
    )

}

function useBackground(){

   useEffect(() => {
        document.title = "Bingo Kart - Login";

    
  }, []);  


}


export default Login