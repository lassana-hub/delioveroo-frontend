import Basket from "./Basket";
import Category from "./Category";
import { useState } from "react";
const Menu = ({ data }) => {
  const [basket, setBasket] = useState([]);
  const [quantities, setQuantities] = useState({});
  // data => data.categories originel !

  return (
    <section className="menu">
      <div className="container">
        <div className="left-menu">
          {data.map((category, index) => {
            // console.log(category);
            // {
            // "name": "Brunchs",
            // "meals": []
            // }
            // on va conditionner le return du .map au fait que category.meal ne soit pas un tableau vide
            return (
              category.meals.length > 0 && (
                <Category
                  category={category}
                  key={category.name + index}
                  setBasket={setBasket}
                  quantities={quantities}
                  setQuantities={setQuantities}
                />
              )
            );
          })}
        </div>
        <Basket
          basket={basket}
          quantities={quantities}
          setQuantities={setQuantities}
        />
      </div>
    </section>
  );
};

export default Menu;
