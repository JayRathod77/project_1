import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";

function Home() {
  let [product, setProduct] = useState([]);
  async function getData() {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProduct(res.data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-6 px-8 py-8 bg-gray-50  ">
      {product.map((item, idx) => (
        <Card key={item.id} data={item} />
      ))}
    </div>
  );
}

export default Home;
