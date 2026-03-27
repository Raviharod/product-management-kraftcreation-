// pages/AddProduct.jsx
import { useState } from "react";
import API from "../services/api";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useNavigate } from "react-router-dom";

const URL = import.meta.env.VITE_BACKEND_URL;

const AddProduct = () => {
  const navigate = useNavigate()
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

  //Auto slug generator
  const generateSlug = (name) => {
    return name.toLowerCase().replace(/ /g, "-");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // auto slug from name
    if (name === "name") {
      setForm({
        ...form,
        name: value,
        slug: generateSlug(value),
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async () => {
    try {
      await API.post(`${URL}/api/addProduct`, {
        ...form,
        images: form.images.split(","), // convert string → array
      })

      alert("Product Added");
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert("User Not Login!");
        navigate("/login")
      }
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>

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
        placeholder="Meta Title"
        onChange={handleChange}
        className="border p-2 w-full mb-3"
      />

      {/* Product Name */}
      <input
        name="name"
        placeholder="Product Name"
        onChange={handleChange}
        className="border p-2 w-full mb-3"
      />

      {/* Slug*/}
      <input
        name="slug"
        value={form.slug}
        readOnly
        className="border p-2 w-full mb-3 bg-gray-100"
      />

      {/* Price */}
      <input
        name="price"
        placeholder="Price"
        onChange={handleChange}
        className="border p-2 w-full mb-3"
      />

      {/* Discount Price */}
      <input
        name="discountedPrice"
        placeholder="Discounted Price"
        onChange={handleChange}
        className="border p-2 w-full mb-3"
      />

      {/* Images */}
      <input
        name="images"
        placeholder="Image URLs (comma separated)"
        onChange={handleChange}
        className="border p-2 w-full mb-3"
      />

      {/*CKEditor */}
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
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Product
      </button>
    </div>
  );
};

export default AddProduct;
