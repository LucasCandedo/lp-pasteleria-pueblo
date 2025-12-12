import "./Hero.css";
import heroImage from "../assets/hero-image.png";

export const Hero = () => {
  return (
    <main className="hero" id="inicio">
      <div className="hero-left">
        <h1 className="hero-title">
          La dulzura, <span className="hero-title-span">Eleva.</span>
        </h1>
        <p className="hero-subtitle">
          Disfrute de la calidez de nuestro horno y el arte de nuestros chefs.
          Desde crujientes croissants de matcha hasta deliciosas tartas de yuzu,
          creamos tus momentos de placer.
        </p>
        <div className="hero-buttons">
          <a href="" className="hero-buttons-view-menu">
            Ver menú
          </a>
          <a href="" className="hero-buttons-order-online">
            Ordenar en línea
          </a>
        </div>
      </div>
      <div className="hero-right">
        <img src={heroImage} alt="Hero" />
      </div>
    </main>
  );
};
