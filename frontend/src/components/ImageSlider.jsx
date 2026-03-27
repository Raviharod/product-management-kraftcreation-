// components/ImageSlider.jsx
import { useState } from "react";

const ImageSlider = ({ images }) => {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div>
      <img
        src={mainImage}
        className="w-full h-80 object-cover rounded"
      />

      <div className="flex gap-2 mt-2">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setMainImage(img)}
            className="w-16 h-16 cursor-pointer border rounded"
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;