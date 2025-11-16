import { useState, useEffect } from "react";
import "./App.css";
import Home from "./components/Home";

function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setData(data.products));
  }, []);
console.log(data)
  return (
    <>
      <div className="home-container">
        <h1>Welcome to Shopping Cart</h1>
        <Home data={data} />
      </div>
    </>
  );
}

export default App;
