// src/components/Footer.jsx
export default function Footer({ toggleModal }) {
    return (
      <footer className="footer">
        <button className="rules-btn" onClick={toggleModal}>
          Regras
        </button>
      </footer>
    );
  }