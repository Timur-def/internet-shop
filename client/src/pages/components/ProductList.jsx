import { useState, useEffect } from "react";


const ProductList = () => {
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

  const handleDeleteProduct = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setProducts(products.filter((product) => product._id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };


  return (
    <ul className="product-list">
      {products.map((product) => (
        <li className="product-list-item" key={product._id}>
          {product.image && (
            <img
              className="product-image"
              src={`http://localhost:5000/uploads/${product.image}`}
              alt={product.name}
            />
          )}
          <div>
            <strong>{product.name}</strong> - ₽{product.price}
            <button onClick={() => handleDeleteProduct(product._id)}>
              Удалить
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
