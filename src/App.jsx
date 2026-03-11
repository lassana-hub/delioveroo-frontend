import "./App.css";
// import d'axios pour aller chercher la data :
import axios from "axios";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Main from "./components/Main";

function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://site--deliveroo-backend--qh7hjdj6cnms.code.run/",
        );
        // console.log(response.data); // OK
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return isLoading ? (
    <p>Loading...</p>
  ) : (
    <>
      <Header />
      <Main data={data} />
    </>
  );
}

export default App;
