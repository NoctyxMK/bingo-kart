import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import '../styles/Header.css'
import '../styles/Login.css'
import Header from '../components/Header.jsx'


function Register(){
    
    useBackground()
    
    return(
        <>

        <Header />
        
        <div className="login">
            <h1 className="login_title">Register</h1>
            <form action="/register" method="post" className="form_login">
                <div className="field">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" name="username" placeholder="Entrez votre username" className="form_input" />
                </div>
                <div className="field">
                    <label htmlFor="email">E-mail</label>
                    <input type="text" id="email" name="email" placeholder="Entrez votre e-mail" className="form_input" />
                </div>
                <div className="field">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Entrez votre mot de passe" className="form_input" />
                </div>
                <div className="field">
                    <label htmlFor="password">Confirm Password</label>
                    <input type="password" id="password_confirm" name="password_confirm" placeholder="Confirmez votre mot de passe" className="form_input" />
                </div>
                
                <input type="submit" value="Register" className="submit_btn" />
            </form>


        </div>

        </>
    )
}


function useBackground(){

   useEffect(() => {
        document.title = "Bingo Kart - Register";

    
  }, []);  


}

export default Register