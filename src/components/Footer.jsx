export default function Footer({ toggleModal }) {
    return (
      <footer className="w-full flex justify-center items-center py-12">
        <button className="bg-transparent border-2 border-[#333] text-[#333] py-[0.6rem] px-[2.5rem] rounded-lg text-base font-bold uppercase tracking-[2px] cursor-pointer transition-all duration-200 ease-in-out focus:outline-none hover:bg-[#333] hover:text-white hover:-translate-y-[3px] hover:shadow-[0_6px_15px_rgba(0,0,0,0.15)] active:translate-y-0 active:shadow-[0_2px_5px_rgba(0,0,0,0.15)]" onClick={toggleModal}>
          Regras
        </button>
      </footer>
    );
  }