import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [newProductsForm, setNewProductsForm] = useState({
    id: "",
    name: "",
    price: "",
    desc: "",
    img: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const handleNewProductsFormChange = (e) => {
    setNewProductsForm({
      ...newProductsForm,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const apiRes = await axios.get("http://localhost:8000/products");
      setProducts(apiRes.data);
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  async function saveProduct(e) {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/products", {
        id: parseInt(newProductsForm.id),
        name: newProductsForm.name,
        price: parseInt(newProductsForm.price),
        desc: newProductsForm.desc,
        img: newProductsForm.img,
      });
      alert("Product saved successfully!");
      fetchProducts();
      setNewProductsForm({
        id: "",
        name: "",
        price: "",
        desc: "",
        img: "",
      });
    } catch (err) {
      alert("Error saving product!");
    }
  }

  async function updateProduct(e) {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8000/products/${editingId}`, {
        name: newProductsForm.name,
        price: parseInt(newProductsForm.price),
        desc: newProductsForm.desc,
        img: newProductsForm.img,
      });
      alert("Product updated successfully!");
      fetchProducts();
      setNewProductsForm({
        id: "",
        name: "",
        price: "",
        desc: "",
        img: "",
      });
      setIsEditing(false);
      setEditingId(null);
    } catch (err) {
      alert("Error updating product!");
    }
  }

  async function deleteProduct(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:8000/products/${id}`);
        alert("Product deleted successfully!");
        fetchProducts();
      } catch (err) {
        alert("Error deleting product!");
      }
    }
  }

  function handleEdit(product) {
    setIsEditing(true);
    setEditingId(product.id);
    setNewProductsForm({
      id: product.id,
      name: product.name,
      price: product.price,
      desc: product.desc,
      img: product.img,
    });
  }

  return (
    <>
      <h1>Complete Products E Commerce CRUD</h1>

      <form onSubmit={isEditing ? updateProduct : saveProduct}>
        <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>

        <input
          type="number"
          name="id"
          placeholder="Product ID"
          value={newProductsForm.id}
          onChange={handleNewProductsFormChange}
          disabled={isEditing}
          required
        />
        <br />

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={newProductsForm.name}
          onChange={handleNewProductsFormChange}
          required
        />
        <br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={newProductsForm.price}
          onChange={handleNewProductsFormChange}
          required
        />
        <br />

        <textarea
          name="desc"
          placeholder="Description"
          value={newProductsForm.desc}
          onChange={handleNewProductsFormChange}
          required
        />
        <br />

        <input
          type="text"
          name="img"
          placeholder="Image URL"
          value={newProductsForm.img}
          onChange={handleNewProductsFormChange}
        />
        <br />

        <button type="submit">
          {isEditing ? "Update Product" : "Add Product"}
        </button>
      </form>

      <hr />

      {products.length === 0 ? (
        <p>No products yet. Add your first product!</p>
      ) : (
        <div>
          {products.map((pr) => (
            <div key={pr.id}>
              <img
                src={pr.img || "https://via.placeholder.com/150"}
                alt={pr.name}
                width="150"
              />
              <h3>{pr.name}</h3>
              <p>Price: ${pr.price}</p>
              <p>{pr.desc}</p>
              <button onClick={() => handleEdit(pr)}>Edit</button>
              <button onClick={() => deleteProduct(pr.id)}>Delete</button>
              <hr />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default App;
