import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import App from "./App.jsx";
import { AIProvider } from "./context/AIContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AIProvider>
      <App />
      <ToastContainer/>
    </AIProvider>
  </StrictMode>,
);
