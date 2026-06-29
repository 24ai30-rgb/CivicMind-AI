import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";
import "leaflet/dist/leaflet.css";

import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AIProvider } from "./context/AIContext";
import { AuthProvider } from "./auth/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <AuthProvider>

        <AIProvider>

          <App />

          <Toaster
            position="top-right"
            reverseOrder={false}
          />

        </AIProvider>

      </AuthProvider>

    </BrowserRouter>

  </React.StrictMode>
);