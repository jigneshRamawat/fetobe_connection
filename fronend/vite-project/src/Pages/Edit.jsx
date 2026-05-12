import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Edit() {
  const [products, setProducts] = useState([]);
  const [editingProductId, setEditingProductId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    DiscountedPrice: "",
    description: "",
    image: "",
  });

  const [editFormData, setEditFormData] = useState({
    name: "",
    price: "",
    DiscountedPrice: "",
    description: "",
    image: "",
  });

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/products");
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDeleteProduct = async (id) => {
    try {
      await fetch(`http://localhost:3000/product/delete/${id}`, {
        method: "DELETE",
      });

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditClick = (product) => {
    setEditingProductId(product._id);

    setEditFormData({
      name: product.name,
      price: product.price,
      DiscountedPrice: product.DiscountedPrice,
      description: product.description,
      image: product.image,
    });
  };

  const handleEditInputChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateProduct = async () => {
    try {
      await fetch(
        `http://localhost:3000/product/update/${editingProductId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editFormData),
        }
      );

      setEditingProductId(null);

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleNewProductChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddProduct = async () => {
    try {
      await fetch("http://localhost:3000/product/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      setShowAddForm(false);

      setNewProduct({
        name: "",
        price: "",
        DiscountedPrice: "",
        description: "",
        image: "",
      });

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" absolute top-20 w-full min-h-screen  p-10">
      
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-5xl font-extrabold">
          Product Management
        </h1>
        

        <button
          onClick={() => setShowAddForm(true)}
          className="bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-xl"
        >
          Add Product
        </button>

      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-2xl">
        <table className="w-full">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-5">Image</th>
              <th className="p-5">Name</th>
              <th className="p-5">Price</th>
              <th className="p-5">Discount Price</th>
              <th className="p-5">Description</th>
              <th className="p-5">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product._id}
                className="text-center border-b"
              >
                <td className="p-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl mx-auto"
                  />
                </td>

                <td className="p-5 font-bold">
                  {product.name}
                </td>

                <td className="p-5">
                  ₹ {product.price}
                </td>

                <td className="p-5 text-green-600 font-bold">
                  ₹ {product.DiscountedPrice}
                </td>

                <td className="p-5 max-w-md">
                  {product.description}
                </td>

                <td className="p-5">
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => handleEditClick(product)}
                      className="bg-blue-500 hover:bg-blue-400 text-white px-5 py-2 rounded-xl"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDeleteProduct(product._id)
                      }
                      className="bg-red-500 hover:bg-red-400 text-white px-5 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddForm && (
        <div className="mt-10 bg-white p-10 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">
            Add Product
          </h2>

          <div className="flex flex-col gap-5">
            <input
              type="text"
              name="name"
              value={newProduct.name}
              onChange={handleNewProductChange}
              placeholder="Product Name"
              className="border p-4 rounded-xl"
            />

            <input
              type="number"
              name="price"
              value={newProduct.price}
              onChange={handleNewProductChange}
              placeholder="Price"
              className="border p-4 rounded-xl"
            />

            <input
              type="number"
              name="DiscountedPrice"
              value={newProduct.DiscountedPrice}
              onChange={handleNewProductChange}
              placeholder="Discounted Price"
              className="border p-4 rounded-xl"
            />

            <input
              type="text"
              name="image"
              value={newProduct.image}
              onChange={handleNewProductChange}
              placeholder="Image URL"
              className="border p-4 rounded-xl"
            />

            <textarea
              name="description"
              value={newProduct.description}
              onChange={handleNewProductChange}
              placeholder="Description"
              className="border p-4 rounded-xl"
            />

            <button
              onClick={handleAddProduct}
              className="bg-green-500 hover:bg-green-400 text-white py-4 rounded-xl text-lg"
            >
              Add Product
            </button>
          </div>
        </div>
      )}

      {editingProductId && (
        <div className="mt-10 bg-white p-10 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">
            Update Product
          </h2>

          <div className="flex flex-col gap-5">
            <input
              type="text"
              name="name"
              value={editFormData.name}
              onChange={handleEditInputChange}
              placeholder="Product Name"
              className="border p-4 rounded-xl"
            />

            <input
              type="number"
              name="price"
              value={editFormData.price}
              onChange={handleEditInputChange}
              placeholder="Price"
              className="border p-4 rounded-xl"
            />

            <input
              type="number"
              name="DiscountedPrice"
              value={editFormData.DiscountedPrice}
              onChange={handleEditInputChange}
              placeholder="Discounted Price"
              className="border p-4 rounded-xl"
            />

            <input
              type="text"
              name="image"
              value={editFormData.image}
              onChange={handleEditInputChange}
              placeholder="Image URL"
              className="border p-4 rounded-xl"
            />

            <textarea
              name="description"
              value={editFormData.description}
              onChange={handleEditInputChange}
              placeholder="Description"
              className="border p-4 rounded-xl"
            />

            <button
              onClick={handleUpdateProduct}
              className="bg-blue-500 hover:bg-blue-400 text-white py-4 rounded-xl text-lg"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Edit;