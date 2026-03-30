import { useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import './Game.css'


export default function Game({ userChoice, score, setScore }){

    const [machineChoice, setMachineChoice] = useState('');
    const [resultText, setResultText] = useState('');

    const icons = {
        paper: '✋',
        rock: '✊',
        scissors: '✌️'
    }

    //useEffect que roda quando a tela abre
    useEffect(() => {
        const choices = ['rock', 'paper', 'scissors']
        const randomChoice = choices[Math.floor(Math.random() * choices.length)];
        setMachineChoice(randomChoice);

        // Verificando e definindo o vencedor da batalha
        if (userChoice === randomChoice){
            setResultText('Empate');
        } else if (
            (userChoice === 'rock' && randomChoice === 'scissors') ||
            (userChoice === 'paper' && randomChoice === 'rock') ||
            (userChoice === 'scissors' && randomChoice === 'paper')
        ) {
            setResultText('Você ganhou')
            setScore(prevScore => prevScore + 1);
        } else {
            setResultText('Você perdeu!')
        }

    }, []);

    if (!machineChoice) return null;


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