
import React from "react";
import ImageCard from "./components/ImageCard.jsx";
import { images } from "./data/images.js";
import "./App.css";

const App = () => {
  return (
    <>
      <h1 className="title">Image Gallery</h1>

      <div className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            url={img.url}
            title={img.title}
            description={img.description}
          />
        ))}
      </div>
    </>
  );
};

export default App;



 