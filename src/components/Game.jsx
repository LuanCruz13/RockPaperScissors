import { useState, useEffect, useRef} from 'react';
import { Link } from "react-router-dom";


export default function Game({ userChoice, score, setScore }){

    const [machineChoice, setMachineChoice] = useState('');
    const [resultText, setResultText] = useState('');

    //trava para o StrictMode
    const gamePlayed = useRef(false);

    const icons = {
        paper: '✋',
        rock: '✊',
        scissors: '✌️'
    }

    const bgColors = {
        paper: 'bg-[#60d394]',
        rock: 'bg-[#ffaa5e]',
        scissors: 'bg-[#5ea8ff]'
    };

    //useEffect que roda quando a tela abre
    useEffect(() => {

        //verificando se o jogo já rodou, então a função para aqui
        if (gamePlayed.current) return;
        //Travando a porta para não rodar uma segunda vez
        gamePlayed.current = true;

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

    //Classe padrão para o círculo da jogada
    const tokenBaseClass = "w-[140px] h-[140px] rounded-full flex justify-center items-center text-[4rem] shadow-[0_4px_10px_rgba(0,0,0,0.15)]";

    return(
        <section className="flex justify-center mt-8 md:mt-20 font-sans px-4">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 w-full max-w-4xl justify-center" >

                {/* Coluna do player- "usuário"*/}
                <div className=" flex flex-col items-center gap-4 md:gap-6 font-bold text-xl text-[#333] w-full md:w-[220px] text-center order-2">
                    <p>Player 1</p>
                    <div className={`${tokenBaseClass} ${bgColors[userChoice]}`}>
                        {icons[userChoice]}
                    </div>
                </div>

                {/* Coluna do centro: Resultado e botão*/}
                <div className="flex flex-col items-center gap-4 mt-4 md:mt-0 order-1 md:order-2">
                    <h2 className="text-[2.5rem] m-0 uppercase whitespace-nowrap text-[#333] text-center">{resultText}</h2>
                    <Link to="/" className="bg-[#90caf9] text-[#333] px-8 py-3 rounded-md font-bold uppercase tracking-[1px] transition-transform duration-100 ease-in-out active:scale-95 text-center w-[220px]">Jogar de novo</Link>
                </div>

                {/* Coluna da Direita: máquina*/}
                <div className="flex flex-col items-center gap-4 md:gap-6 font-bold text-xl w-full md:w-[220px] text-[#333] text-center order-3 md:order-3">
                    <p>Player 2(máquina)</p>
                    <div className={`${tokenBaseClass} ${bgColors[machineChoice]}`}>
                        {icons[machineChoice]}
                    </div>
                </div>

            </div>
        </section>
    )
}