import React from "react";

// A single reusable card. It only knows how to display
// whatever image/title/description it's handed via props.
function ImageCard({ image, title, description }) {
  return (
    <>
      <div className="image-card">
        <span className="image-card__pin" aria-hidden="true"></span>

        <div className="image-card__frame">
          <img
            className="image-card__img"
            src={image}
            alt={title}
            loading="lazy"
          />
        </div>

        <div className="image-card__caption">
          <h3 className="image-card__title">{title}</h3>
          <p className="image-card__desc">{description}</p>
        </div>
      </div>
    </>
  );
}

export default ImageCard;
