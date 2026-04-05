import { useNavigate } from 'react-router-dom'

export default function Play({setUserChoice}){

    const navigate = useNavigate();

    const handleChoice = (choice) => {
        setUserChoice(choice)
        navigate('/game')
    }

    //Centralizando as classes comuns
    const baseBtnClass = "absolute w-[120px] h-[120px] rounded-full text-[3.5rem] cursor-pointer flex justify-center items-center shadow-[0_6px_0_rgba(0,0,0,0.15)] transition-all duration-100 ease-in-out active:translate-y-[6px] active:shadow-none"

    return(
        <section className="flex justify-center items-center mt-[4rem]">
            <div className="relative w-[320px] h-[280px]">

                <button className={`${baseBtnClass} top-0 left-0 bg-[#60d394]`} type="button" onClick={() => handleChoice('paper')}>
                    ✋
                </button>

                <button className={`${baseBtnClass} top-0 right-0 bg-[#ffaa5e]`} type="button" onClick={() => handleChoice('rock')}>
                    ✊  
                </button>

                <button className={`${baseBtnClass} bottom-0 left-1/2 -translate-x-1/2 bg-[#5ea8ff]`} type="button" onClick={() => handleChoice('scissors')}>
                    ✌️
                </button>

            </div>
        </section>
    )
}