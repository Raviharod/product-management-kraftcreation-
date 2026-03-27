
import { Link } from "react-router-dom";
const URL = import.meta.env.VITE_BACKEND_URL;

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition">
      <img
        src={product.images[0]}
        className="h-70 w-full object-cover rounded-lg bg-cover"
      />

      <h2 className="text-lg font-semibold mt-2">{product.name}</h2>

      <p className="text-green-600 font-bold">₹{product.price}</p>

      <Link to={`/product/${product._id}`}>
        <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded">
          View
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;