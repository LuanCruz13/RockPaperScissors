
export default function Header({ score }) {
  return (
    <header className="flex justify-between items-center border-[3px] border-[#333] rounded-[15px] py-4 px-6 max-w-[700px] my-8 mx-auto font-sans bg-[rgb(137,219,192)]">
        <div className="flex flex-col uppercase font-bold text-2xl leading-[1.4] text-[#333]">
            <span>Pedra✊</span>
            <span>Papel✋</span>
            <span>Tesoura✌️</span>
        </div>

        <div className="flex flex-col items-center justify-center bg-[#e8f5e9] border-2 border-[#333] rounded-[10px] py-[0.8rem] px-[2.5rem]">
        <span className="text-[0.8rem] tracking-[1px] uppercase text-[#222]">score</span>
        <strong className="text-[3.5rem] leading-none text-[#333]">{score}</strong>
      </div>

    </header>
  );
}