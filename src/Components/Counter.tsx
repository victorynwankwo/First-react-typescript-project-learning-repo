import "./Counter.css"
import { useState,useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment, incrementByAmount } from "../Global/Slice.ts";
import type { AppDispatch, RootState } from "../Global/Store.ts";

interface Product {
  id: number;
  name: string;
  price: number;
}

const Counter = () => {

  const count = useSelector((state: RootState) => state.count.value)

const dispatch:AppDispatch = useDispatch();

const [product, setProduct] = useState<Product[]>([])


useEffect(() => { 
  fetchProducts();
}, [])

const fetchProducts = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data  = await response.json();
    setProduct(data);
    if(response.ok){
      console.log("data", data)
    }
console.log(response)
  }catch (error) {
    console.error('Error fetching products:', error);
  }
}
  
  return (
    <div className="counter-container">
      <button onClick={() => dispatch(increment())}>+</button>
      <p>{count}</p>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={()=> dispatch(incrementByAmount(5))}>+5</button>
    </div>
  )

}
export default Counter



