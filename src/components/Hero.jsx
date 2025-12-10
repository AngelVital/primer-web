import "./Hero.css";
import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Descubre historias que inspiran</h1>

        <p>
          Bienvenido a Mundo de Papel, tu refugio de lectura. Encuentra libros de
          todos los géneros y comienza tu próxima aventura literaria.
        </p>

        <div className="buttons">
          <button className="primary">Explorar libros</button>
          <button className="secondary">Autores destacados</button>
        </div>
      </div>

      <div className="hero-img">
        <img src={heroImg} alt="Books" />
      </div>
    </section>
  );
}
