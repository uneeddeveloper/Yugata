
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import Gallery from "./app/Gallery.tsx";
  import "./styles/index.css";

  const isGallery = new URLSearchParams(window.location.search).has("gallery");

  createRoot(document.getElementById("root")!).render(isGallery ? <Gallery /> : <App />);
