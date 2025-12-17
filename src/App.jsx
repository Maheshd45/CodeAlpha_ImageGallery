import React, { useState } from "react";
import "./App.css";

const images = [
  "https://picsum.photos/id/1011/800/500",
  "https://picsum.photos/id/1015/800/500",
  "https://picsum.photos/id/1016/800/500",
  "https://picsum.photos/id/1020/800/500",
  "https://picsum.photos/id/1024/800/500",
  "https://picsum.photos/id/1035/800/500",
];

function App() {
  const [selectedImg, setSelectedImg] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImg(images[index]);
  };

  const closeLightbox = () => setSelectedImg(null);

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(newIndex);
    setSelectedImg(images[newIndex]);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(newIndex);
    setSelectedImg(images[newIndex]);
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Image Gallery</h2>

      <div className="row g-4">
        {images.map((img, index) => (
          <div className="col-sm-6 col-md-4" key={index}>
            <div className="gallery-card" onClick={() => openLightbox(index)}>
              <img src={img} alt="gallery" className="img-fluid rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div className="lightbox">
          <button className="btn btn-danger close-btn" onClick={closeLightbox}>
            ✕
          </button>

          <button className="btn btn-light nav-btn left" onClick={prevImage}>
            ❮
          </button>

          <img src={selectedImg} alt="preview" className="lightbox-img" />

          <button className="btn btn-light nav-btn right" onClick={nextImage}>
            ❯
          </button>
        </div>
      )}
    </div>
  );
}

export default App;