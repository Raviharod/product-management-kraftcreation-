
import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

const URL = import.meta.env.VITE_BACKEND_URL;

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get(`${URL}/api/products`).then((res) => setProducts(res.data.products));
  }, []);


  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
};

export default Dashboard;