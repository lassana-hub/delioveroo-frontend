import defaultImage from "../assets/images/default-image.webp";
import { IoIosStar } from "react-icons/io";

const Meal = ({ meal, setBasket, quantities }) => {
  // cette fonction sert à raccourcir les strings si besoin :
  const formatingString = (str) => {
    if (str.length > 65) {
      return str.slice(0, 60) + "...";
    } else {
      return str;
    }
  };

  // const addToBasket = (meal) => {
  //   setBasket((prevBasket) => [
  //     ...prevBasket,
  //     {
  //       id: meal.id,
  //       title: meal.title,
  //       price: meal.price,
  //       quantity: 1,
  //     },
  //   ]);
  // };

  const addToBasket = (meal) => {
    setBasket((prevBasket) => {
      const existingItem = prevBasket.find((item) => item.id === meal.id);

      if (existingItem) {
        return prevBasket.map((item) =>
          item.id === meal.id
            ? { ...item, quantities: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...prevBasket,
        {
          id: meal.id,
          title: meal.title,
          price: meal.price,
          quantity: 1,
        },
      ];
    });
  };

  return (
    <>
      <article
        onClick={() => {
          addToBasket(meal);
        }}
      >
        <div>
          <h3>{meal.title}</h3>
          <p className="article-description">
            {formatingString(meal.description)}
          </p>
          <div className="price">
            <p>{meal.price} €</p>
            {meal.popular && (
              <p className="popular">
                <IoIosStar /> Populaire
              </p>
            )}
          </div>
        </div>

        {meal.picture ? (
          <img src={meal.picture} alt="plat" />
        ) : (
          <img src={defaultImage} alt="default meal" />
        )}
      </article>
    </>
  );
};

export default Meal;
