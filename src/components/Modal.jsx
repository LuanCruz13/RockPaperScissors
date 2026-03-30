import "./Modal.css"

export default function Modal({ toggleModal }){
    return(
        <div className="modal-overlay" onClick={toggleModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Regras</h2>
                    <button className="close-btn" onClick={toggleModal}>X</button>    
                </div>
                

                <div className="rules-body">
                    <p>✋Papel vence ✊Pedra</p>
                    <p>✊Pedra vence ✌️Tesoura</p>
                    <p>✌️Tesoura vence ✋Papel</p>
                </div>
            </div>
        </div>
    )
}