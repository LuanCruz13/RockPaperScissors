import { useNavigate } from 'react-router-dom'
import './Play.css'

export default function Play({setUserChoice}){

    const navigate = useNavigate();

    const handleChoice = (choice) => {
        setUserChoice(choice)
        navigate('/game')
    }

    return(
        <section className="play-section">
            <div className="play-triangle">

                <button className="play-btn paper-btn" type="button" onClick={() => handleChoice('paper')}>
                    ✋
                </button>

                <button className="play-btn rock-btn" type="button" onClick={() => handleChoice('rock')}>
                    ✊  
                </button>

                <button className="play-btn scissors-btn" type="button" onClick={() => handleChoice('scissors')}>
                    ✌️
                </button>

            </div>
        </section>
    )
}