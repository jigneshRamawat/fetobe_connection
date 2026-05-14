import React, { useEffect, useState } from "react";

function Edit() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingProductId, setEditingProductId] =
    useState(null);

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const API = "http://localhost:3000";

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    DiscountedPrice: "",
    description: "",
    image: null,
    category: "",
  });

  const [editFormData, setEditFormData] =
    useState({
      name: "",
      price: "",
      DiscountedPrice: "",
      description: "",
      image: null,
      category: "",
    });
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API}/products`);

      const data = await res.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(
        `${API}/category/get`
      );

      const data = await res.json();

      if (data.success) {
        setCategories(data.categories);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleDeleteProduct = async (id) => {
    try {
      await fetch(
        `${API}/product/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditClick = (product) => {
    setEditingProductId(product._id);

    setEditFormData({
      name: product.name,
      price: product.price,
      DiscountedPrice:
        product.DiscountedPrice,
      description: product.description,
      image: null,
      category:
        product.category?._id || "",
    });
  };

  const handleEditInputChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNewProductChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddProduct = async () => {
    try {
      setError("");

      const formData = new FormData();

      formData.append(
        "name",
        newProduct.name
      );

      formData.append(
        "price",
        newProduct.price
      );

      formData.append(
        "DiscountedPrice",
        newProduct.DiscountedPrice
      );

      formData.append(
        "description",
        newProduct.description
      );

      formData.append(
        "category",
        newProduct.category
      );

      // IMAGE
      if (newProduct.image) {
        formData.append(
          "image",
          newProduct.image
        );
      }

      const res = await fetch(
        `${API}/product/add`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.message || "Add failed"
        );
        return;
      }

      // RESET FORM
      setNewProduct({
        name: "",
        price: "",
        DiscountedPrice: "",
        description: "",
        image: null,
        category: "",
      });

      setShowAddForm(false);

      fetchProducts();

    } catch (err) {
      console.log(err);
      setError(err.message || "Something went wrong");
    }
  };

  const handleUpdateProduct = async () => {
    try {
      setLoading(true);

      setError("");

      const formData = new FormData();

      formData.append(
        "name",
        editFormData.name
      );

      formData.append(
        "price",
        editFormData.price
      );

      formData.append(
        "DiscountedPrice",
        editFormData.DiscountedPrice
      );

      formData.append(
        "description",
        editFormData.description
      );

      formData.append(
        "category",
        editFormData.category
      );

      // IMAGE
      if (editFormData.image) {
        formData.append(
          "image",
          editFormData.image
        );
      }

      const res = await fetch(
        `${API}/product/update/${editingProductId}`,
        {
          method: "PUT",
          body: formData,
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.message ||
            "Update failed"
        );
     return;
      }
      setEditingProductId(null);
      fetchProducts();
    } catch (err) {
      console.log(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute top-15 w-full min-h-screen p-10 bg-gray-100">

      
      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Product Management
        </h1>

        <button
          onClick={() =>
            setShowAddForm(true)
          }
          className="bg-green-600 text-white px-5 py-2 rounded-xl"
        >
          Add Product
        </button>
      </div>

      {error && (
        <div className="bg-red-500 text-white p-3 rounded mb-5">
          {error}
        </div>
      )}

      <div className="bg-white shadow rounded-xl overflow-x-auto">

        <table className="w-full">

          <thead className="bg-black text-white">

            <tr>
              <th className="p-3">
                Image
              </th>

              <th className="p-3">
                Name
              </th>

              <th className="p-3">
                Price
              </th>

              <th className="p-3">
                Discount
              </th>

              <th className="p-3">
                Category
              </th>

              <th className="p-3">
                Description
              </th>

              <th className="p-3">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p._id}
                className="text-center border-b"
              >
                <td className="p-3">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-20 h-20 object-cover mx-auto rounded"
                  />
                </td>

                <td>{p.name}</td>

                <td>
                  ₹{p.price}
                </td>

                <td>
                  ₹
                  {
                    p.DiscountedPrice
                  }
                </td>

                <td>
                  {
                    p.category?.name
                  }
                </td>

                <td>
                  {p.description}
                </td>

                <td>
                  <button
                    onClick={() =>
                      handleEditClick(
                        p
                      )
                    }
                    className="bg-blue-500 text-white px-3 py-1 m-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteProduct(
                        p._id
                      )
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {showAddForm && (
        <div className="bg-white p-5 mt-5 rounded-xl">

          <h2 className="text-2xl mb-3">
            Add Product
          </h2>

          <input
            type="text"
            name="name"
            value={newProduct.name}
            onChange={
              handleNewProductChange
            }
            placeholder="Name"
            className="border p-2 w-full mb-2"
          />

          <input
            type="number"
            name="price"
            value={newProduct.price}
            onChange={
              handleNewProductChange
            }
            placeholder="Price"
            className="border p-2 w-full mb-2"
          />

          <input
            type="number"
            name="DiscountedPrice"
            value={
              newProduct.DiscountedPrice
            }
            onChange={
              handleNewProductChange
            }
            placeholder="Discount"
            className="border p-2 w-full mb-2"
          />

          <input
            type="file"
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                image:
                  e.target.files[0],
              })
            }
            className="border p-2 w-full mb-2"
          />

          <textarea
            name="description"
            value={
              newProduct.description
            }
            onChange={
              handleNewProductChange
            }
            placeholder="Description"
            className="border p-2 w-full mb-2"
          />

          <select
            name="category"
            value={
              newProduct.category
            }
            onChange={
              handleNewProductChange
            }
            className="border p-2 w-full mb-2"
          >
            <option value="">
              Select Category
            </option>

            {categories.map((c) => (
              <option
                key={c._id}
                value={c._id}
              >
                {c.name}
              </option>
            ))}
          </select>

          <button
            onClick={
              handleAddProduct
            }
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      )}

      {editingProductId && (
        <div className="bg-white p-5 mt-5 rounded-xl">

          <h2 className="text-2xl mb-3">
            Update Product
          </h2>

          <label>
            Title
          </label>

          <input
            type="text"
            name="name"
            value={
              editFormData.name
            }
            onChange={
              handleEditInputChange
            }
            className="border p-2 w-full mb-2"
          />

          <label>
            Price
          </label>

          <input
            type="number"
            name="price"
            value={
              editFormData.price
            }
            onChange={
              handleEditInputChange
            }
            className="border p-2 w-full mb-2"
          />

          <label>
            Discount
          </label>

          <input
            type="number"
            name="DiscountedPrice"
            value={
              editFormData.DiscountedPrice
            }
            onChange={
              handleEditInputChange
            }
            className="border p-2 w-full mb-2"
          />

          <label>
            Image
          </label>

          <input
            type="file"
            onChange={(e) =>
              setEditFormData({
                ...editFormData,
                image:
                  e.target.files[0],
              })
            }
            className="border p-2 w-full mb-2"
          />

          <label>
            Description
          </label>

          <textarea
            name="description"
            value={
              editFormData.description
            }
            onChange={
              handleEditInputChange
            }
            className="border p-2 w-full mb-2"
          />

          <select
            name="category"
            value={
              editFormData.category
            }
            onChange={
              handleEditInputChange
            }
            className="border p-2 w-full mb-2"
          >
            <option value="">
              Select Category
            </option>

            {categories.map((c) => (
              <option
                key={c._id}
                value={c._id}
              >
                {c.name}
              </option>
            ))}
          </select>

          <button
            onClick={
              handleUpdateProduct
            }
            className="bg-blue-600 text-white px-4 py-2 rounded"
            disabled={loading}
          >
            {loading
              ? "Updating..."
              : "Save Changes"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Edit;