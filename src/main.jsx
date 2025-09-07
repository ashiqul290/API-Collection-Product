import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <>
  <div className="container">
     <div className="headline">
      <h1>Fashion & Lifestyle Collection</h1>
      <p>
        Our Fashion & Lifestyle Collection is designed with your style and needs
        in mind. Here you’ll find trendy T-shirts, practical bags, and many
        other attractive items. Each product is crafted with modern design and
        comfortable materials, making your everyday life more stylish and
        effortless.
      </p>
     </div>
  </div>
    <div className="main-content">
      <App />
    </div>
  </>
);
