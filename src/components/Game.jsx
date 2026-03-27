import { Link } from "react-router-dom";
import './Game.css'


export default function Game({ userChoice }){
    return(
        <section className="game-section">
            <h2>Você escolheu: {userChoice}</h2>
            <Link to="/" className="play-again-link">Voltar para o inicio</Link>
        </section>
    )
}