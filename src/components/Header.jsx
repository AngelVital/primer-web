import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">Mundo de Papel</div>

      <nav>
        <a href="#">Inicio</a>
        <a href="#">Colecciones</a>
        <a href="#">Autores</a>
        <a href="#">Contacto</a>
      </nav>
    </header>
  );
}
