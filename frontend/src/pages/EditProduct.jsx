import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const URL = import.meta.env.VITE_BACKEND_URL;

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    metaTitle: "",
    name: "",
    slug: "",
    price: "",
    discountedPrice: "",
    images: "",
    description: "",
  });

  const [errors, setErrors] = useState([]);

  //Fetching existing product
  useEffect(() => {
    API.get(`${URL}/api/product/${id}`)
      .then((res) => {
        const data = res.data;
        // console.log(res.data)
        setForm({
          metaTitle: data.metaTitle || "",
          name: data.name || "",
          slug: data.slug || "",
          price: data.price || "",
          discountedPrice: data.discountedPrice || "",
          images: data.images.join(","),
          description: data.description || "",
        });
      })
      .catch(() => alert("Error loading product"));
  }, [id]);

  //Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //Update API
  const handleSubmit = async () => {
    try {
      await API.put(`${URL}/api/product/${id}`, {
        ...form,
        images: form.images.split(","), // string → array
      });

      alert("✅ Product Updated");
      navigate(`/product/${id}`);
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert("Please Login to Continue");
        navigate("/login");
      }
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded">

      <h2 className="text-xl font-bold mb-4">Edit Product</h2>

      {/*Validation Errors */}
      {errors.length > 0 && (
        <div className="bg-red-100 text-red-600 p-2 mb-3 rounded">
          {errors.map((e, i) => (
            <p key={i}>• {e.msg}</p>
          ))}
        </div>
      )}

      {/* Meta Title */}
      <input
        name="metaTitle"
        value={form.metaTitle}
        onChange={handleChange}
        placeholder="Meta Title"
        className="border p-2 w-full mb-3"
      />

      {/* Name */}
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Product Name"
        className="border p-2 w-full mb-3"
      />

      {/* Slug */}
      <input
        name="slug"
        value={form.slug}
        onChange={handleChange}
        placeholder="Slug"
        className="border p-2 w-full mb-3"
      />

      {/* Price */}
      <input
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
        className="border p-2 w-full mb-3"
      />

      {/* Discount Price */}
      <input
        name="discountedPrice"
        value={form.discountedPrice}
        onChange={handleChange}
        placeholder="Discount Price"
        className="border p-2 w-full mb-3"
      />

      {/* Images */}
      <input
        name="images"
        value={form.images}
        onChange={handleChange}
        placeholder="Image URLs (comma separated)"
        className="border p-2 w-full mb-3"
      />

      {/* CKEditor */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Description</label>

        <CKEditor
          editor={ClassicEditor}
          data={form.description}
          onChange={(event, editor) => {
            const data = editor.getData();
            setForm({ ...form, description: data });
          }}
        />
      </div>

      <button
        onClick={handleSubmit}
        className="bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Update Product
      </button>
    </div>
  );
};

export default EditProduct;