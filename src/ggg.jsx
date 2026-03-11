import { useState, useEffect } from "react";
import Header from "./components/Header";
import "./App.css";
// il nous faut un client pour pouvoir effectuer des requêtes :
import axios from "axios";
import { ClipLoader } from "react-spinners";

function App() {
  // créer un state pour recupérer le data
  const [data, setData] = useState(null);
  const [isLoading, setisLoading] = useState(true); // pour déterminer si la data est là ou pas

  // fetchData signifie litéralement "récupérer la data":

  // On va utiliser le hook uyseEffect pour gérer la reqêute :
  // deux paramètres:
  // une fonction (callback)
  // un tableau (appelé "rtableau de dépendances")

  // Le useEffect ne se re-déclenche au rafraichissement du composant
  // UNIQUEMENT si une de valeurs de son tableau de dépendance a changé !
  // Si le tableau est vide, le useEffect ne déclachera qu'au montage (ou à la naisssance) du composant : c'est à dire UNE SEULE FOIS
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://site--deliveroo-backend--qh7hjdj6cnms.code.run/",
        );
        console.log(response.data);
        setData(response.data);
        setisLoading(false);
      } catch (error) {
        error.message && console.log(error.message);
        error.response && console.log(error.response.data);
      }
    };
    fetchData();
  }, []);
  return isLoading ? (
    <ClipLoader
      color={"red"}
      loading={isLoading}
      size={150}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  ) : (
    // <p>Chargement...</p>
    <main>
      <Header />
      <div className="restaurant">
        <div>
          <h2>{data.restaurant.name}</h2>
          <p>{data.restaurant.description}</p>
        </div>
        <img src={data.restaurant.picture} alt="picture" />
      </div>
      <div className="menu">
        {data.categories.map((category, index) => {
          return (
            <div>
              <h3 key={index}>{category.name}</h3>

              {category.meals.map((meal) => {
                return (
                  <div>
                    <div key={meal.id}>
                      <h4>{meal.title}</h4>
                      <p>{meal.description}</p>
                      <p>{meal.price}</p>
                      <img src={meal.picture} alt="" />
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default App;
