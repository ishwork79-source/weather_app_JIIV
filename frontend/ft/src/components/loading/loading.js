import React from "react";
import "./loading.css";
import logo3 from "../assets/logo3.png";

function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-logo">
        <img src={logo3} alt="Weather Quest Logo" /><span className="bname">Weather Quest</span>
      </div>
      <div className="spinner"></div>
      <p className="loading-text">Your trusted path to clear weather</p>
    </div>  
  );
}

export default Loading;