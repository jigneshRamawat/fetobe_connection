import React, { useEffect, useState } from "react";

function Herosection() {

    const [product, setProduct] = useState([]);

    const fetchProduct = async()=>{
        try{
            const responce = await fetch("http://localhost:3000/products")
            const data = await responce.json();
            console.log(data);
            setProduct(data.products);
        }catch(error){
            console.log(error)
        }
    } 
    useEffect(()=>{
    fetchProduct();

    },[]);

  return (

    <div className=" absolute top-15 w-full min-h-screen flex flex-col items-center bg-white">

      <h1 className="text-4xl font-extrabold my-10 text-center">
        Trending
      </h1>
    {product.map((p)=>(
      <div key={p._id} className="flex w-[90%] h-[65vh] rounded-3xl overflow-hidden shadow-2xl">  
        <div className="w-1/2  flex items-center justify-center p-10">
          <img
            className="h-full object-contain"
            src={p.image}
            alt={p.name}
          />
        </div>
        <div className="w-1/2 flex flex-col items-center justify-center text-center p-10 gap-6">
          <h1 className="text-4xl font-bold">
            {p.name}
          </h1>
          <p className="text-lg max-w-md"> 
        {p.description}
          </p>
          <h3 className="text-2xl font-semibold">
             ₹ {p.price}
          </h3>
        </div>
      </div>
            ))}
    </div>
  );
}
export default Herosection;