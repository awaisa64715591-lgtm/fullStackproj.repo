"use client";
import { useEffect, useState } from "react";
import axios from "axios";

function Products() {

  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");

  const [price, setPrice] = useState("");


  // GET PRODUCTS
  const getProducts = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      const res = await axios.get(
        "http://localhost:5000/api/products",
        {
          headers: {
            authorization: `Bearer ${token}`
          }
        }
      );

      setProducts(res.data);

    } catch (err) {

      console.log(
        err.response?.data || err.message
      );

    }

  };


  // CREATE PRODUCT
  const createProduct = async () => {

    console.log(name);
    console.log(price);

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/products",
        {
          name,
          price
        },
        {
          headers: {
            authorization: `Bearer ${token}`
          }
        }
      );

      // refresh products
      getProducts();

      // clear input fields
      setName("");
      setPrice("");

    } catch (err) {

      console.log(
        err.response?.data || err.message
      );

    }

  };


  // LOGOUT
  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };


  useEffect(() => {

    getProducts();

  }, []);


  return (

    <div className="p-10">

      <div className="flex justify-between items-center mb-5">

        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>


      <div className="flex gap-3 mb-5">

        <input
          type="text"
          placeholder="Product Name"
          className="border p-2"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-2"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <button
          type="button"
          onClick={createProduct}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add
        </button>

      </div>


      {
        products.map((item) => (

          <div
            key={item._id}
            className="border p-3 mb-3 rounded"
          >

            <h2 className="font-bold">
              {item.name}
            </h2>

            <p>
              ${item.price}
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default Products;