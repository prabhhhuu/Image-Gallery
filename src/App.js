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
          <p>
            Curated with care by{" "}
            <span className="page__footer-name">Prabhu</span>
          </p>
          <p className="page__footer-sub">
            A small board of places worth remembering.
          </p>
        </footer>
      </div>
    </>
  );
}

export default App;
