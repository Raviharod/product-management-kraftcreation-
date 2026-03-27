import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import ImageSlider from "../components/ImageSlider";

const URL = import.meta.env.VITE_BACKEND_URL;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  //Fetch product
  useEffect(() => {
    API.get(`${URL}/api/product/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => alert("Error loading product"));
  }, [id]);

  //Delete product
  const handleDelete = async () => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    try {
      await API.delete(`${URL}/api/product/${id}`);
      alert("Product deleted");
      navigate("/");
    } catch {
      alert("Delete failed");
    }
  };

  //Update redirect
  const handleUpdate = () => {
    navigate(`/edit/${id}`);
  };

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 grid sm:grid-cols-1 md:grid-cols-2 gap-6">

      {/*Image Slider */}
      <ImageSlider images={product.images} />

      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>

        <p className="text-green-600 text-xl mt-2">
          ₹<span className="line-through decoration-red-600">{product.price}</span>
          <span> {product.price - product.discountedPrice} ₹({product.discountedPrice} inst. Disc.)</span>
        </p>

        {/* Description (CKEditor HTML) */}
        <div
          className="mt-4 text-gray-700"
          dangerouslySetInnerHTML={{ __html: product.description }}
        />

        {/*Buttons */}
        <div className="flex gap-4 mt-6">
          
          <button
            onClick={handleUpdate}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Update
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;