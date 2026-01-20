import type test from "node:test";
import React from "react";
type testimonialCard = {
  name: string;
  stars: number;
  photo: string;
  text: string;
};

export default function TestimonialCard({
  name,
  stars,
  photo,
  text,
}: testimonialCard) {
  return (
    <div
      className="review-card"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        background: "#e9e9e9",
        color: "black",
        width: "200px",
        height: "250px",
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <div
        className="review-header"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <img
          src={photo}
          alt=""
          className="review-photo"
          style={{
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            objectFit: "cover",
          }}
        />
        <h3 className="reviewer-name" style={{ margin: 0 }}>
          {name}
        </h3>
      </div>
      <div className="reviewer-stars" style={{ marginTop: "8px" }}>
        {"★".repeat(stars)}
        {"☆".repeat(5 - stars)}
      </div>
      <p className="review-text">"{text}"</p>
    </div>
  );
}
