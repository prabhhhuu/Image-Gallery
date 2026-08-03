import React from "react";
import "./App.css";
import ImageCard from "./components/ImageCard";
import galleryData from "./data/galleryData";

function App() {
  return (
    <>
      <div className="page">
        <header className="page__header">
          <p className="page__eyebrow">Field Notes</p>
          <h1 className="page__title">Wanderlust Frames</h1>
          <p className="page__subtitle">
            A small board of places worth remembering — {galleryData.length}{" "}
            photos and counting.
          </p>
        </header>

        <main className="gallery">
          {galleryData.map((item) => (
            <ImageCard
              key={item.id}
              image={item.image}
              title={item.title}
              description={item.description}
            />
          ))}
        </main>

        <footer className="page__footer">
          <p>Add a new object to galleryData.js and a new card appears here automatically.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
