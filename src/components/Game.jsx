import { Link } from "react-router-dom";
import './Game.css'


export default function Game({ userChoice }){

    const icons = {
        paper: '✋',
        rock: '✊',
        scissors: '✌️'
    }

    //mock de dados para montar a tela (temporariamente)
    const machineChoice = 'scissors';
    const resultText = 'Você perdeu';



    return(
        <section className="game-section">
            <div className="battlefield">
                
                {/* Coluna do player- visitante*/}
                <div className="player-column">
                    <p>Player 1</p>
                    <div className={`game-token ${userChoice}`}>
                        {icons[userChoice]}
                    </div>
                </div>

                {/* Coluna do centro: Resultado e botão*/}
                <div className="result-column">
                    <h2>{resultText}</h2>
                    <Link to="/" className="play-again-btn">Jogar denovo</Link>
                </div>

                {/* Coluna da Direita: máquina*/}
                <div className="player-column">
                    <p>Player 2(máquina)</p>
                    <div className={`game-token ${machineChoice}`}>
                        {icons[machineChoice]}
                    </div>
                </div>

            </div>
        </section>
    )
}