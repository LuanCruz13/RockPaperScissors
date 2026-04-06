export default function Modal({ toggleModal }){
    return(
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000]" onClick={toggleModal}>
            <div className="bg-white p-8 rounded-[10px] w-[90%] max-w-[400px] shadow-[0_5px_15px_rgba(0,0,0,0.3)]" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold uppercase text-[#333] m-0">Regras</h2>
                    <button className="bg-transparent border-none text-2xl cursor-pointer text-[#ccc] hover:text-[#333] transition-colors focus:outline-none" onClick={toggleModal}>X</button>    
                </div>
                

                <div className="flex flex-col gap-4 text-center text-xl font-bold text-[#333]">
                    <p>✋Papel vence ✊Pedra</p>
                    <p>✊Pedra vence ✌️Tesoura</p>
                    <p>✌️Tesoura vence ✋Papel</p>
                </div>
            </div>
        </div>
    )
}