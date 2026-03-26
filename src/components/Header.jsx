import './Header.css';

export default function Header({ score }) {
  return (
    <header className="header">
        <div className="header-title">
            <span>Pedra🗿</span>
            <span>Papel📄</span>
            <span>Tesoura✂️</span>
        </div>

        <div className="header-scoreboard">
            <span className="scoreboard-label">score</span>
            <strong className="scoreboard-number">{score}</strong>
        </div>

    </header>
  );
}