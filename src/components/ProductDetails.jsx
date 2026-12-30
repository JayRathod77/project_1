import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

function ProductDetails() {
    let {id} =useParams()
    let [product, setProduct] = useState(null);
  async function getData() {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setProduct(res.data);
  }

  useEffect(() => {
    getData();
  }, []);
  return  (
    product ? 
    <div>
        {product.title}
    </div> : <div>jay</div>
  )
}

export default ProductDetails
