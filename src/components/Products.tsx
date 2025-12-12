import "./Productos.css";
import leftArrow from "../assets/arrow-big-left.svg";
import rightArrow from "../assets/arrow-big-right.svg";
import strawberryMintTart from "../assets/strawberry-mint-tart.png";
import almondCroissant from "../assets/almond-croissant.png";
import midnightEclair from "../assets/midnight_eclair.png";

export const Productos = () => {
  const productsList = [
    {
      name: "Tarta de Fresas y Menta",
      description:
        "Deliciosa tarta fresca con fresas jugosas y un toque de menta.",
      price: "$6.50",
      Image: strawberryMintTart,
    },
    {
      name: "Croissant de Almendra",
      description:
        "Crujiente croissant relleno de crema de almendra y cubierto con almendras laminadas.",
      price: "$4.00",
      Image: almondCroissant,
    },
    {
      name: "Éclair de Medianoche",
      description:
        "Un éclair decadente relleno de rica crema de chocolate y cubierto con un glaseado de chocolate brillante.",
      price: "$5.00",
      Image: midnightEclair,
    },
  ];

  const handleLeftClick = () => {
    const list = document.querySelector(".products-list") as HTMLElement | null;
    if (!list) return;

    const scrollAmount = list.clientWidth / 3;
    list.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const handleRightClick = () => {
    const list = document.querySelector(".products-list") as HTMLElement | null;
    if (!list) return;

    const scrollAmount = list.clientWidth / 3;
    list.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="products" id="productos">
      <div className="products-container">
        <div className="products-navigation">
          <h2 className="products-title">Los favoritos</h2>
          <nav>
            <ul className="products-menu">
              <li className="products-menu-item">
                <button className="menu-left-arrow" onClick={handleLeftClick}>
                  <img src={leftArrow} alt="" />
                </button>
              </li>
              <li>
                <button className="menu-right-arrow" onClick={handleRightClick}>
                  <img src={rightArrow} alt="" />
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <div className="products-list">
          {productsList.map((product, index) => (
            <div className="products-card" key={index}>
              <div className="products-card-top">
                <img
                  className="products-card-image"
                  src={product.Image}
                  alt={product.name}
                />
                <span className="products-card-price">{product.price}</span>
              </div>
              <h3 className="products-card-title">{product.name}</h3>
              <p className="products-card-description">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
