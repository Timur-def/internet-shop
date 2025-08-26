import { useState, useRef, useEffect } from "react";
import ProductList from "../components/ProductList";
const AddProductForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const imageInputRef = useRef(null);
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductAdded = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("image", image);

    try {
      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newProduct = await response.json();
      handleProductAdded(newProduct);

      setName("");
      setPrice("");
      setImage(null);

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div>
    <form
      className="product-form"
      onSubmit={handleSubmit}
      encType="multipart/form-data"
    >
      <label>Название:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Цена:</label>
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <label>Фото товара:</label>
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
        ref={imageInputRef}
      />

      <button type="submit">Добавить товар</button>
    </form>
    <ProductList />
    </div>

  );
};

export default AddProductForm;
