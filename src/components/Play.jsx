import './Play.css'

export default function Play(){
    return(
        <section className="play-section">
            <div className="play-triangle">

                <button className="play-btn paper-btn" type="button">
                    ✋
                </button>

                <button className="play-btn rock-btn" type="button">
                    ✊  
                </button>

                <button className="play-btn scissors-btn" type="button">
                    ✌️
                </button>

            </div>
        </section>
    )
}