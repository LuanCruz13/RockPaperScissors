import "./Footer.css"

export default function Footer({ toggleModal }) {
    return (
      <footer className="footer-container">
        <button className="rules-btn" onClick={toggleModal}>
          Regras
        </button>
      </footer>
    );
  }